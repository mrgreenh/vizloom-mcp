# AI Assistants

Vizloom can be driven by the AI assistant you already use. Ask it in your own words, and it works in the app in front of you: it opens a song, moves tracks, swaps visuals, looks at the preview and tries again.

Some things to ask for:

- "Which of my songs have no template yet? Pick one for each, based on what they sound like."
- "Tag every visual in this folder by mood and color."
- "Reset the keyframe pickers to their defaults and save the current composition as a template."
- "Fix the song structure: the breakdown starts too early."

The assistant can do nearly everything you can do from the interface. Vizloom has no AI chat of its own: the assistant runs in its own app, on the plan you have with it.

## Step 1: Turn It On

Open **Settings** (the gear at the top right) and switch on **AI Assistants**. It is off until you do.

Picture: `assets/ai-assistants-settings-switch.jpg`. Open it, or show it, when the user can't find the AI Assistants switch, or asks how to tell that the plugin works. (The AI Assistants switch in the Settings dialog, turned on, with a note saying that Claude Code connected last)

While it is on, assistants running on this computer can reach Vizloom. Nothing is reachable from the internet or from other devices on your network. An assistant works in Vizloom while it is open, and can open it for you when it is closed.

## Step 2: Install the Plugin

The plugin teaches your assistant how Vizloom works and connects the two. It is the same plugin for every app.

The quickest way is to ask the assistant itself. Paste this in a new conversation:

```
Install the Vizloom plugin from https://github.com/mrgreenh/vizloom-mcp (the plugin is named vizloom). If you can't do that yourself, give me the steps for this app.
```

Or follow the steps for your app.

### Claude and ChatGPT Desktop Apps

1. Download [vizloom-plugin.zip](https://github.com/mrgreenh/vizloom-mcp/releases/latest/download/vizloom-plugin.zip).
2. In the app, open the **Plugins** page. In Claude, if the sidebar shows **Customize** instead, open that first.
3. Choose **Add**, then **Upload plugin**, and pick the file you downloaded.

Then start a new conversation for it to load. In Claude, use a Cowork task that runs **on your computer**: one that runs in the cloud can't reach Vizloom.

### Claude Code

```
/plugin marketplace add mrgreenh/vizloom-mcp
/plugin install vizloom@vizloom
```

### Codex

In a terminal:

```
codex plugin marketplace add mrgreenh/vizloom-mcp
codex plugin add vizloom@vizloom
```

Then start a new session.

> **Note:** Regular chats (on the web, on a phone, or the Chat tab of the Claude app) can read what the plugin knows about Vizloom, so they can answer questions, but they can't reach the app on your computer.

To check that everything works, ask your assistant which songs are in your library, then open **Settings**: under **AI Assistants**, Vizloom shows which assistant connected last, and when.

## Ready-Made Commands

The plugin comes with a few commands to start from. Type `/` and pick one, or ask for the same thing in words:

| Command             | What it does                                                                                                                                       |
| ------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/assign-templates` | Gives a random template to each song of the collection you are viewing that you haven't started working on. It asks before replacing a rack that already has tracks |
| `/fine-tune`        | Finds the drops and breakdowns of a song, and corrects its Song Structure where it doesn't match them                                              |
| `/visuals-research` | Asks what you are looking for, finds free images and videos online, and adds them to a new folder of your library, with a list of who to credit    |
| `/auto-tag`         | Looks at your visuals and gives them those of your tags that fit                                                                                   |
| `/nodes-layout`     | Arranges the nodes of the nodes editor you have open, or the one you name, in a tidy layout                                                        |

## Undo and Checkpoints

Most of what an assistant changes is one step of the undo history: press **Cmd+Z** (**Ctrl+Z** on Windows) to take it back, as you would with your own edits.

Some changes are out of undo's reach, with or without an assistant: deleting something, applying a template over a rack, saving over a template. So when you ask for something that changes your library, the assistant first makes a **checkpoint**, a copy of your whole library's state that it can bring back if you ask: you can go back to how things were before that request.

Vizloom keeps the last five checkpoints, each with a description of what was about to change. Ask the assistant to list them, and tell it which one to go back to. Going back also undoes everything done after that checkpoint, your own edits included, and checkpoints don't hold media files.

Your assistant's app will also ask for your permission as it works. How often depends on its own settings.

## Good to Know

- Assistants make mistakes. Look at the preview before you render.
- An assistant that looks at your visuals or at the preview sends those pictures to the company that runs it, like anything else you show it.
- On the free version of Vizloom, the videos and full resolution pictures an assistant makes carry the watermark, as yours do.

## Troubleshooting

Ask your assistant first: the plugin tells it how to find out what is wrong.

- **The assistant has no Vizloom tools.** The plugin needs **Node.js**, a free program it uses to reach Vizloom. Install the version marked **LTS** from [nodejs.org](https://nodejs.org), then quit and reopen your assistant's app.
- **The assistant says Vizloom is not reachable.** Open Vizloom, and check that **AI Assistants** is on in **Settings**: an assistant can open Vizloom, but not turn that on.
