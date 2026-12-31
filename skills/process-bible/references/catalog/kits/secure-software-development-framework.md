# Start with the SSDF

Describe how you build software today against the four SSDF groups, pick the riskiest gaps and give each an owner.

This page as Markdown: https://process-bible.koeda.me/start/secure-software-development-framework.md

This kit makes a first pass of the [Secure Software Development Framework](../processes/secure-software-development-framework.md) (SSDF) over one product. The process page cites NIST SP 800-218, version 1.1.

## Before you start

- [NIST SP 800-218](https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-218.pdf) open. This kit does not repeat its practices and tasks.
- **Our reading:** one person with time to own the worksheet, and people who know how code is built, released and fixed.
- A life cycle you already follow. The SSDF is added to it and does not replace it.

## Smallest version

A record of which practices apply, how you do each today, the gaps you chose to close and who owns them. NIST says the document is meant as a basis for a risk-based approach and not as a checklist.

## First day

**Our reading:** this order gives a picture of today before any new work is planned.

1. Define your "sensitive data" and "well-secured", which the document leaves to each organization. List your environments.
2. Under each of the four groups in the [worksheet](secure-software-development-framework.md#file-worksheetmd), write how you work now: prepare the organization, protect the software, produce well-secured software, respond to vulnerabilities.
3. Copy in the practice identifiers and names from the NIST document.
4. Mark which apply, weighing risk, cost, feasibility and applicability, and write why the others do not.

## First two weeks

Step 2 follows what NIST's document says about sharing tasks with providers, and the policy in step 4 is one of its response tasks. Steps 1, 3 and 5 are our reading.

1. For each practice that applies, name the evidence: a file, a setting or a record.
2. Where a cloud or platform provider does part of the work, agree who performs which task and write it down.
3. Choose the few gaps with the highest risk. Record them in the [gap plan](secure-software-development-framework.md#file-gap-planmd) and put them into the backlog you already use.
4. Check that you have a policy for vulnerability disclosure and remediation, which one response task calls for.
5. Set the date to review the worksheet again.

## Templates

The template files of the starter kits are released under the [MIT License](https://github.com/koedame/process-bible/blob/main/LICENSE). The text of the kit pages is licensed under CC BY 4.0.

- [Worksheet](secure-software-development-framework.md#file-worksheetmd): the four groups, applicability, evidence and owner.
- [Gap plan](secure-software-development-framework.md#file-gap-planmd): the few gaps you will close first.

## Signs it is working, signs it is not

**Our reading:** check at the next review.

| Working | Not working |
|---|---|
| Evidence points to things that exist | Cells say "yes" with nothing behind them |
| Gaps appear in the ordinary backlog | The sheet changes only before an audit |
| A fixed vulnerability leads to a change that prevents the next one | The same class of flaw returns |
| Practices marked as not applying have a reason | Rows are blank |

## What to add next

- **Checks by hand do not keep up:** [DevSecOps](../processes/devsecops.md).
- **Design risks:** [threat modeling](../processes/threat-modeling.md).
- **You build AI models or systems that use them:** NIST's SP 800-218A community profile adds tasks for that, to be used with version 1.1.

## Hand it to your agent

Save the two templates into `docs/ssdf/`, then paste this to your coding agent. Applicability, risk and owners are your decisions. If other people can read the repository, keep the filled worksheet and gap plan in a private place, because they show which protections are missing.

```text
Start an SSDF (NIST SP 800-218 version 1.1) self-description for this repository.
Templates may be in docs/ssdf/: worksheet.md and gap-plan.md. If one is missing,
create it. The worksheet has four sections (prepare the organization PO, protect the
software PS, produce well-secured software PW, respond to vulnerabilities RV), each a
table with practice, applies, what we do, evidence, owner. The gap plan lists gap,
risk, action, owner, review date.

1. Read the README, CI configuration, dependency files, release files and any
   security policy.
2. In each section, record what the repository shows we do, with the file as
   evidence. Write "not found" rather than assume.
3. Leave the practice identifier column empty unless the NIST document is in the
   repository. Do not write identifiers or task names from memory.
4. In the gap plan, list up to five possible gaps you saw, marked "proposed", with
   owner and date as TODO.
5. Claim no conformance. Do not ask me questions. End with a list of what a person
   has to decide, define or check outside the repository.
```

## Template files

Each block below is one template file of this kit. Its heading gives the file name, and the file holds the lines between the fences, unchanged.

### File: gap-plan.md

```markdown
# Gaps we will close first

| Gap (practice) | What could happen | Action in our backlog | Owner | Review on |
|---|---|---|---|---|
| | | | | |
```

### File: worksheet.md

```markdown
# SSDF worksheet (NIST SP 800-218, version 1.1)

Product:
Review date:
What we mean by "sensitive data":
What we mean by "well-secured":
Our environments:

Copy practice identifiers and names from the NIST document. For "applies", give yes or no and the reason.

## Prepare the organization (PO)

| Practice | Applies, and why | What we do now | Evidence | Owner (us or a provider) |
|---|---|---|---|---|
| | | | | |

## Protect the software (PS)

| Practice | Applies, and why | What we do now | Evidence | Owner (us or a provider) |
|---|---|---|---|---|
| | | | | |

## Produce well-secured software (PW)

| Practice | Applies, and why | What we do now | Evidence | Owner (us or a provider) |
|---|---|---|---|---|
| | | | | |

## Respond to vulnerabilities (RV)

| Practice | Applies, and why | What we do now | Evidence | Owner (us or a provider) |
|---|---|---|---|---|
| | | | | |
```

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
