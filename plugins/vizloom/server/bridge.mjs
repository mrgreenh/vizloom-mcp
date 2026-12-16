#!/usr/bin/env node
// Vizloom's bridge for AI assistants.
//
// The assistant's app starts this script and talks to it over stdin/stdout (the Model
// Context Protocol, one JSON message per line). The script passes each request to the
// Vizloom app running on this computer, over HTTP on 127.0.0.1, with the port and token
// Vizloom writes in its data folder while "AI Assistants" is on in its settings.
//
// When Vizloom is closed, or the setting is off, the script keeps answering: it lists the
// tools from the copy shipped next to it, and answers a call with what to do about it.
// No dependencies: Node 18 or later.
import { readFileSync } from 'node:fs'
import { homedir } from 'node:os'
import { dirname, join } from 'node:path'
import { createInterface } from 'node:readline'
import { fileURLToPath } from 'node:url'

const SUPPORTED_PROTOCOL_VERSIONS = ['2025-11-25', '2025-06-18', '2025-03-26', '2024-11-05']
const CONNECTION_FILE_NAME = 'agent-connection.json'
const NOT_REACHABLE =
  'Vizloom is not reachable. Ask the user to open Vizloom and turn on "AI Assistants" in its ' +
  'settings (the gear button at the top right), then call the tool again.'
const INSTRUCTIONS =
  'Tools for Vizloom, the desktop app that makes music videos from songs and loops. They act on ' +
  'the app the user has open, who sees every change. Read the "vizloom-intro" skill before the first ' +
  'change, and call get_app_state to know what the user is looking at.'

const bundled = JSON.parse(
  readFileSync(join(dirname(fileURLToPath(import.meta.url)), 'tools.json'), 'utf-8')
)

/** Where Vizloom keeps its data: the folder Electron gives an app named "Vizloom" */
function userDataDir() {
  if (process.env.VIZLOOM_USER_DATA) return process.env.VIZLOOM_USER_DATA
  if (process.platform === 'darwin') {
    return join(homedir(), 'Library', 'Application Support', 'Vizloom')
  }
  if (process.platform === 'win32') {
    return join(process.env.APPDATA ?? join(homedir(), 'AppData', 'Roaming'), 'Vizloom')
  }
  return join(process.env.XDG_CONFIG_HOME ?? join(homedir(), '.config'), 'Vizloom')
}

/** The port and token of the running app, or null when it isn't serving */
function readConnection() {
  try {
    const { port, token } = JSON.parse(
      readFileSync(join(userDataDir(), CONNECTION_FILE_NAME), 'utf-8')
    )
    return typeof port === 'number' && typeof token === 'string' ? { port, token } : null
  } catch {
    return null
  }
}

let protocolVersion = SUPPORTED_PROTOCOL_VERSIONS[0]
// The assistant's app, as it introduced itself
let clientName = null

/**
 * The JSON messages of a text/event-stream body. An event's data lines make one message
 * together, and events without data (the server may open the stream with one) are skipped,
 * as is any that doesn't parse.
 */
function eventStreamMessages(text) {
  return text
    .split(/\r?\n\r?\n/)
    .map((event) =>
      event
        .split(/\r?\n/)
        .filter((line) => line.startsWith('data:'))
        .map((line) => line.slice('data:'.length).replace(/^ /, ''))
        .join('\n')
    )
    .filter((data) => data.trim())
    .flatMap((data) => {
      try {
        return [JSON.parse(data)]
      } catch {
        return []
      }
    })
}

/**
 * Sends one request to the app and returns its response message, or null when the app
 * can't be reached (closed, the setting off, or a file left by a session that crashed). An
 * answer that isn't one to the request becomes an error saying so.
 */
async function forward(message, isRetry = false) {
  const connection = readConnection()
  if (!connection) return null
  let response
  try {
    response = await fetch(`http://127.0.0.1:${connection.port}/mcp`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json, text/event-stream',
        Authorization: `Bearer ${connection.token}`,
        'MCP-Protocol-Version': protocolVersion,
        // So Vizloom's settings can say which assistant last used it
        ...(clientName && { 'Vizloom-Client': encodeURIComponent(clientName) })
      },
      body: JSON.stringify(message)
    })
  } catch {
    return null
  }
  // A token from before the app restarted, or the switch was turned off and on during the
  // call: by now the file may hold the new one
  if (response.status === 401) return isRetry ? null : forward(message, true)
  let messages = []
  try {
    const text = await response.text()
    messages = (response.headers.get('content-type') ?? '').includes('text/event-stream')
      ? eventStreamMessages(text)
      : [JSON.parse(text)]
  } catch {
    // Not JSON, or cut off: there is no answer in it
  }
  const own = messages.find((answer) => answer?.id === message.id)
  if (own) return own
  // What the server refuses before reading the request's id comes without one
  const reason = messages.find((answer) => answer?.error?.message)?.error.message
  return {
    jsonrpc: '2.0',
    id: message.id,
    error: {
      code: -32000,
      message:
        `Vizloom did not answer the request (HTTP ${response.status}${reason ? `: ${reason}` : ''}). ` +
        'It may have been carried out: look at the state of the app before trying again. If this ' +
        'goes on, ask the user to restart Vizloom.'
    }
  }
}

const result = (id, value) => ({ jsonrpc: '2.0', id, result: value })

async function answer(message) {
  const { id, method, params } = message
  switch (method) {
    case 'initialize': {
      clientName = params?.clientInfo?.title || params?.clientInfo?.name || null
      const asked = params?.protocolVersion
      protocolVersion = SUPPORTED_PROTOCOL_VERSIONS.includes(asked)
        ? asked
        : SUPPORTED_PROTOCOL_VERSIONS[0]
      return result(id, {
        protocolVersion,
        capabilities: { tools: {} },
        serverInfo: { name: 'vizloom', title: 'Vizloom', version: bundled.version },
        instructions: INSTRUCTIONS
      })
    }
    case 'ping':
      return result(id, {})
    case 'tools/list': {
      const list = await forward(message)
      return list?.result ? list : result(id, { tools: bundled.tools })
    }
    case 'tools/call':
      return (
        (await forward(message)) ??
        result(id, { content: [{ type: 'text', text: NOT_REACHABLE }], isError: true })
      )
    default:
      return { jsonrpc: '2.0', id, error: { code: -32601, message: `Method not found: ${method}` } }
  }
}

const send = (message) => process.stdout.write(`${JSON.stringify(message)}\n`)

createInterface({ input: process.stdin }).on('line', (line) => {
  if (!line.trim()) return
  let message
  try {
    message = JSON.parse(line)
  } catch {
    send({ jsonrpc: '2.0', id: null, error: { code: -32700, message: 'Parse error' } })
    return
  }
  const answerOrError = (request) =>
    answer(request).catch((error) => ({
      jsonrpc: '2.0',
      id: request.id,
      error: { code: -32603, message: String(error) }
    }))
  // Notifications (no id) need no answer; neither do answers to requests we never make
  const isRequest = (candidate) => candidate?.id != null && Boolean(candidate.method)
  // A batch (protocol versions up to 2025-03-26): one array of answers, for its requests
  if (Array.isArray(message)) {
    const requests = message.filter(isRequest)
    if (requests.length > 0) Promise.all(requests.map(answerOrError)).then(send)
    return
  }
  if (!isRequest(message)) return
  answerOrError(message).then(send)
})
