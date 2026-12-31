# Start ChatOps

Turn one repeated read-only task into a bot command in a shared channel, with rules for adding more.

This page as Markdown: https://process-bible.koeda.me/start/chatops.md

This kit starts [ChatOps](../processes/chatops.md) with one command. That page has the sources and the reasons.

## Before you start

**Our reading:** have these first.

- A chat tool the team already uses during operational work.
- A place to run a bot with its own, narrow access to the systems.
- Someone who will maintain the commands.

## Smallest version

One bot, one command for a task the team repeats, run in a shared channel so others see the request and the result. **Our reading:** add a written rule for who may run it.

## First day

**Our reading:** this order ends the day with one working command.

1. List the tasks people did more than once this month. A common log query is the example in GitHub's account.
2. Pick one that only reads.
3. Write its row in [the command register](chatops.md#file-command-registermd).
4. Give the bot an account that can do that task and nothing else.
5. Build the command with a bot framework your team can maintain. GitHub uses Hubot.
6. Make the reply short: what was asked, by whom, the result and where to see more.
7. Run it in the shared channel.

## First two weeks

**Our reading:** work through these in order.

1. Post [the channel rules](chatops.md#file-channel-rulesmd) in the channel.
2. Use the command instead of the old way, and note where people still go around it.
3. Add a help command that lists what exists.
4. Add a second and third command from the repeated tasks.
5. Before the first command that changes anything, require confirmation. Hubot's command system asks for it when a command declares side effects.
6. Move notifications that few people need out of the shared channel.

## Templates

The template files of the starter kits are released under the [MIT License](https://github.com/koedame/process-bible/blob/main/LICENSE). The text of the kit pages is licensed under CC BY 4.0.

- [Command register](chatops.md#file-command-registermd): what each command does, who may run it and who owns it.
- [Channel rules](chatops.md#file-channel-rulesmd): where to run commands and what to post.

## Signs it is working, signs it is not

**Our reading:** check these after a month.

| Working | Not working |
|---|---|
| A new engineer finds a command and runs it | Only its author uses it |
| Others see what was run and join in | People run it in private messages |
| Commands are fixed when the system changes | A command returns stale or wrong results |
| People read the channel | People mute it |

## What to add next

**Our reading:** add one when the first commands are in daily use.

- Commands for the steps of your most frequent incident, used by the [on-call rotation](on-call-rotation.md).
- A record of runs outside the chat, if auditors need more than chat history.
- A link from each alert to the command that gathers its first facts.

## Hand it to your agent

Save the two templates into `docs/chatops/` in your repository, then paste this to your coding agent.

```text
Prepare ChatOps for this repository. The templates are in docs/chatops/:
command-register.md and channel-rules.md. If one is missing, create it: a table
of commands with what they do, read or change, who may run them, confirmation
and owner; short rules for the shared channel.

1. Read the README, scripts, task runner and CI files and any runbooks.
2. In command-register.md, add up to eight candidate commands taken from scripts
   or documented steps in the repository, read-only ones first. Give the source
   file for each. Mark each "read" or "change" after reading what it runs, and
   "change" when unsure. Mark all of them "proposed". Leave owners as TODO.
3. Create docs/chatops/first-command.md: for the best read-only candidate, the
   command name, its arguments, the script it runs, the access the bot needs and
   an example reply.
4. Write no bot code, run none of the scripts and add no credentials.
5. Do not ask me questions. End with a list of what a person has to decide or set
   up, such as the bot account and the channel.
```

## Template files

Each block below is one template file of this kit. Its heading gives the file name, and the file holds the lines between the fences, unchanged.

### File: channel-rules.md

```markdown
# Rules for the operations channel

- Run commands here, not in private messages, so that others can see them.
- Say why before you run a command that changes something.
- Keep discussion of one incident in one thread or channel.
- The bot posts here only what someone here has to act on.
- Do not paste passwords, tokens or personal data.
- If a command gives a wrong result, tell its owner and mark it in the register.
```

### File: command-register.md

```markdown
# Chat command register

| Command | What it does | Read or change | Who may run it | Confirmation | Runs | Owner | Status |
|---|---|---|---|---|---|---|---|
| TODO `logs errors <service>` | Last errors of one service | read | the team | no | TODO script | TODO | proposed |

## Before a command is added

- The task has been done by hand more than once.
- The bot has only the access this command needs.
- A change command asks for confirmation and names what it will change.
- The reply hides secrets and personal data.
- It has an owner who updates it when the system changes.
```

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
