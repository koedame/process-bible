# Start ResearchOps

A shared consent and data text, a participant register, a findings library and an owner for each.

This page as Markdown: https://process-bible.koeda.me/start/researchops.md

The [ResearchOps page](../processes/researchops.md) has the reasons and the sources. This kit starts it without a dedicated role. It deals with the pain your researchers name first.

## Before you start

- People run user research more than once or twice a year, and set up the same things each time.
- Someone who can answer questions about personal data, such as a privacy or legal contact. **Our reading:** do not write consent wording or retention periods without them.
- A place with access control for participant data, separate from shared findings.

## Smallest version

One current consent and data text, one list of who has taken part and agreed to what, one place to find past findings, and a named owner for each. **Our reading:** a shared drive with no owner is storage, not this.

## First day

**Our reading:** the order of these steps, and of the first two weeks, is ours. Where a step names a source, the point is theirs.

1. Name an owner for research operations and the hours they have.
2. Ask the people who run research what takes their time. Nielsen Norman Group (NN/g) advises studying them and starting with the biggest pain points.
3. Collect every consent form and information sheet in use.
4. Put them side by side and note where they differ.

## First two weeks

NN/g is behind the early look at participants in step 2 and the users' help in step 4. Giving a new researcher the guidance, in step 3, follows a UK Home Office team. The rest is our reading.

1. Agree one text for [consent and data handling](researchops.md#file-consent-and-datamd), with your privacy contact, and name who keeps it current. It says whether AI tools process the data: a UK environment department pilot had to update its consent forms for that.
2. Start the [participant register](researchops.md#file-participantsmd). NN/g calls participant management often low-hanging fruit.
3. Give the [study checklist](researchops.md#file-study-checklistmd) to the next study and to the next new researcher.
4. Put the last five studies into the [findings library](researchops.md#file-librarymd), with their users' help on the labels.
5. Ask the researchers again which pain is now the biggest.

## Templates

The template files of the starter kits are released under the [MIT License](https://github.com/koedame/process-bible/blob/main/LICENSE). The text of the kit pages is licensed under CC BY 4.0.

- [Consent and data handling](researchops.md#file-consent-and-datamd): the headings your text needs.
- [Participant register](researchops.md#file-participantsmd)
- [Study checklist](researchops.md#file-study-checklistmd): before, during and after.
- [Findings library](researchops.md#file-librarymd): one row per finding, with its evidence.

## Signs it is working, signs it is not

**Our reading:** check these after the next two studies.

| Working | Not working |
|---|---|
| A new study reuses the consent text | Each researcher edits a private copy |
| Someone finds an earlier finding before planning | The same question is researched twice |
| Participants are not asked too often | Nobody knows who was contacted last |
| Each shared file has an owner | The library grows and nobody opens it |

## What to add next

- NN/g names six areas: participants, governance, knowledge, tools, competency and advocacy. Add one when its pain comes first.
- If design work has the same kind of problem, see [DesignOps](../processes/designops.md).

## Hand it to your agent

Paste this into a coding agent in an access-controlled repository. Keep real participant data out of it.

```text
Set up research operations files in this repository. Work only on files; do not push and do not send anything.

1. Read the repository for consent forms, discussion guides, research reports and notes.
2. Create docs/research-ops/consent-and-data.md with headings: what we collect, why, who sees it, which tools process it including AI tools, where it is stored, when it is deleted, how to withdraw, contact, owner, last reviewed. Write TODO for every answer a privacy contact has to give. Do not draft legal wording.
3. Create docs/research-ops/participants-template.md: a table with an ID instead of a name, consent version, date consented, last session, may contact again, delete by. Say in the file that the filled register is kept outside this repository.
4. Create docs/research-ops/study-checklist.md for before, during and after a study.
5. Create docs/research-ops/library.md: one row per finding with study, date, method, number of participants, the finding, link to the evidence. Fill rows only from reports found in the repository, and name the file. Copy no names or other personal data.
6. Do not ask me questions. End by listing what I and the privacy contact must decide, and any files where you saw personal data.
```

## Template files

Each block below is one template file of this kit. Its heading gives the file name, and the file holds the lines between the fences, unchanged.

### File: consent-and-data.md

```markdown
# Consent and data handling

Fill this with your privacy or legal contact. It is a list of headings, not legal wording.

- **What we collect** (notes, audio, video, screen, contact details):
- **Why:**
- **Who sees raw data, and who sees findings:**
- **Tools that process it, including AI tools and transcription:**
- **Where it is stored:**
- **When it is deleted:**
- **How a participant withdraws:**
- **Contact:**
- **Version, owner and next review date:**
```

### File: library.md

```markdown
# Findings library

Owner: TODO. Only findings go here. Recordings and names stay in the restricted place.

| Finding | Topic | Study | Date | Method and number of people | Evidence |
|---|---|---|---|---|---|
| | | | | | |
```

### File: participants.md

```markdown
# Participant register

Keep this where only the people who recruit can open it. Keep contact details apart, linked by ID.

| ID | Consent version | Consented on | Last session | May contact again | Delete by |
|---|---|---|---|---|---|
| | | | | | |
```

### File: study-checklist.md

```markdown
# Study checklist

## Before

- [ ] Search the findings library for the question
- [ ] Write the question and the decision it informs
- [ ] Use the current consent text
- [ ] Check the participant register before contacting anyone

## During

- [ ] Record consent before recording anything else
- [ ] Label files with the participant ID, not the name

## After

- [ ] Check transcripts against the recording where you quote them
- [ ] Add findings to the library, without names
- [ ] Set the delete-by date and update the register
```

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
