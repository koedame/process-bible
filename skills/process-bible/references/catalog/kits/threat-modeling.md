# Start threat modeling

One feature, one drawing, four questions and a list of threats with a decision for each.

This page as Markdown: https://process-bible.koeda.me/start/threat-modeling.md

This kit runs [threat modeling](../processes/threat-modeling.md) on one feature. It uses the four questions of the Threat Modeling Manifesto and the four responses the OWASP cheat sheet lists.

## Before you start

**Our reading:** check these first.

- A feature that is still being designed, or one that takes input from outside.
- Two to five people who know how it works, including someone who will write it.
- A person who can put a mitigation into the backlog.
- If nobody knows security, invite someone who does for the first session. OWASP suggests inviting a security team member.

## Smallest version

A drawing of the data flows and trust boundaries, the four questions, and a decision for each threat. **Our reading:** a list of threats without decisions is not finished.

## First day

**Our reading:** 90 minutes is enough for one feature.

1. Copy [the model sheet](threat-modeling.md#file-threat-modelmd) next to the design document of the feature.
2. Follow [the session agenda](threat-modeling.md#file-session-agendamd). Draw first, then ask what can go wrong.
3. For each threat, choose to eliminate, mitigate, transfer or accept it.
4. Turn each mitigation into a backlog item that can be tested.
5. Name who accepted each accepted risk.

## First two weeks

**Our reading:** do these in order.

1. Build the mitigations that are cheap, and date the rest.
2. Write a test for each one that is built.
3. Compare the drawing with what was built, and correct the drawing.
4. Hold a second session on another feature. Let a different person draw.
5. Agree when a model is reopened: a new feature, a security incident or a change of architecture.

## Templates

The template files of the starter kits are released under the [MIT License](https://github.com/koedame/process-bible/blob/main/LICENSE). The text of the kit pages is licensed under CC BY 4.0.

- [Model sheet](threat-modeling.md#file-threat-modelmd): the drawing, the threats and the decisions.
- [Session agenda](threat-modeling.md#file-session-agendamd): the four questions with time for each.

## Signs it is working, signs it is not

**Our reading:** check these after the second session.

| Working | Not working |
|---|---|
| People disagree about the drawing and then fix it | One expert talks and the others listen |
| Mitigations appear in the backlog | The session ends with a list of worries |
| A design changed | The sheet is filled in to pass a gate |
| The model is opened again when the design changes | Nobody can find it |

## What to add next

The manifesto prefers several representations to one ideal picture. **Our reading:** add a second view, such as a sequence of one sign-in, when the first drawing stops producing new threats. A threat list from a public catalog can then prompt what the room did not think of.

## Hand it to your agent

Save the two templates into `docs/threat-model/`, then paste this to your coding agent. Treat what it writes as a draft to argue with. If other people can read the repository, keep the filled threat model in a private place, because it lists threats that nothing stops yet.

```text
Draft a threat model for this repository. Work only on files; do not push, and do not run the application against outside systems.

1. Read the README, the configuration and the code that receives input from outside (HTTP, files, queues, command line).
2. Write a new file, docs/threat-model/draft.md, in the shape of threat-model.md in that folder, and leave that blank sheet unchanged. If the sheet is missing, use these sections: What we are working on (a Mermaid flowchart with trust boundaries), What can go wrong (a table: id, threat, where, evidence, response, action, owner, test), Did we do a good enough job.
3. Put only parts and data flows that you can point to in the code, and name the file for each threat in the Evidence column. Mark anything you infer with "unconfirmed".
4. Leave the response and owner columns as TODO. A person chooses whether to eliminate, mitigate, transfer or accept.
5. Do not ask me questions. End with the three things in the drawing I should check first.
```

## Template files

Each block below is one template file of this kit. Its heading gives the file name, and the file holds the lines between the fences, unchanged.

### File: session-agenda.md

```markdown
# Threat modeling session, 90 minutes

| Minutes | Question | Do |
|---|---|---|
| 0 to 30 | What are we working on? | One person draws the data flows and trust boundaries. Others correct it. |
| 30 to 60 | What can go wrong? | Walk along each arrow that crosses a boundary. Write each threat, without judging it yet. |
| 60 to 80 | What are we going to do about it? | Eliminate, mitigate, transfer or accept. Name an owner. |
| 80 to 90 | Did we do a good enough job? | Check the drawing and the list. Pick the next date. |

Prompts for an arrow that crosses a boundary:

- Who can send this, and how do we know it is them?
- What if it is changed on the way, or sent twice?
- What does the answer reveal to someone who should not see it?
- What if a very large number of these arrive?
- Would we know afterwards who did it?
```

### File: threat-model.md

````markdown
# Threat model: <feature>

Date:
People:
Design document:

## What are we working on?

```mermaid
flowchart LR
  user([User])
  subgraph boundary [Trust boundary: our servers]
    service[Service]
    store[(Data store)]
  end
  user -->|request| service
  service -->|read and write| store
```

Data we have to protect:

## What can go wrong, and what are we going to do about it?

Response is one of: eliminate, mitigate, transfer, accept.

| Id | Threat | Where in the drawing | Evidence | Response | Action or reason | Owner | Test |
|---|---|---|---|---|---|---|---|
| T1 | | | | | | | |

## Did we do a good enough job?

- [ ] The drawing matches what is built or planned.
- [ ] Every threat has a response.
- [ ] Every mitigation can be tested.
- [ ] Every accepted risk names who accepted it.

Open this model again when:
````

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
