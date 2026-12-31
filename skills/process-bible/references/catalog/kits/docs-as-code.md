# Start docs as code

Put one set of documents in the repository, review them in pull requests and check that a code change brings its documentation.

This page as Markdown: https://process-bible.koeda.me/start/docs-as-code.md

This kit starts [Docs as Code](../processes/docs-as-code.md) with one set of documents in one repository. It draws on the Write the Docs guide, Google's book and Michelin's account, cited on that page.

## Before you start

**Our reading:** have these first.

- A repository with pull or merge requests.
- One set of documents that describes the code and that someone already needs, such as setup steps or a runbook.
- Its writers are willing to learn to branch, commit and open a pull request, or have someone who will help.

## Smallest version

**Our reading:** plain-text documents in version control, changed through the same review as code. A site generator and a CI check can come later.

## First day

**Our reading:** this order gets one real document through review.

1. Create `docs/` and move that one set into it as Markdown. Michelin's team wrote new documents this way and improved old ones gradually.
2. Use the [page template](docs-as-code.md#file-pagemd) for anything new, so people fill in a known structure.
3. Add the [pull request template](docs-as-code.md#file-pull_request_templatemd) where your host reads it. On GitHub, `.github/pull_request_template.md` works.
4. Link `docs/` from the README, and replace the old copy with a link.
5. Merge one correction to a document through a pull request.

## First two weeks

1. Review document changes as you review code, including whether a reader will understand them.
2. Publish where readers without the tools can see the pages. **Our reading:** check this with one such reader.
3. Decide whether a change without documentation may merge.
4. If the answer is no, add the [check](docs-as-code/docs-check.yml) to `.github/workflows/`. **Our reading:** edit its folder names first, and keep the label that skips it.
5. To block merging, mark the check as required in the branch settings of your host.

## Templates

The template files of the starter kits are released under the [MIT License](https://github.com/koedame/process-bible/blob/main/LICENSE). The text of the kit pages is licensed under CC BY 4.0.

- [Page](docs-as-code.md#file-pagemd)
- [Pull request template](docs-as-code.md#file-pull_request_templatemd)
- [GitHub Actions check](docs-as-code/docs-check.yml): fails a pull request that changes `src/` and nothing in `docs/`.

## Signs it is working, signs it is not

**Our reading:** check after a month.

| Working | Not working |
|---|---|
| Code and its document change in one pull request | Documents are updated in a clean-up later |
| People outside the team read the published pages | Readers ask for copies |
| Writers open pull requests themselves | One person pastes everyone's text in |
| Pages gain content | Commits go to the site setup and none to the pages |

## What to add next

**Our reading:** the last two of these are our suggestions.

- [Architecture Decision Records](../processes/architecture-decision-records.md), which were a first content for Michelin's team.
- A link checker and a spelling check in CI.
- A named owner for each key page.

## Hand it to your agent

Copy the three templates into the root of your repository, then paste this to your coding agent.

```text
Set up docs as code in this repository. page.md, pull_request_template.md and docs-check.yml
should be in the root. If one is missing, create it: a page with purpose, steps and owner; a
pull request template that asks which documents changed; a GitHub Actions workflow that fails
a pull request that changes source code and no file under docs/, with only the permission
contents: read.

1. Read the README, the source layout and any existing documentation.
2. Move page.md to docs/templates/page.md, pull_request_template.md to
   .github/pull_request_template.md and docs-check.yml to .github/workflows/docs-check.yml.
   If a target exists already, merge into it and keep what it says. If you cannot move a
   file, write the copy and list the original for me to delete.
3. In the workflow, replace src/ with the folders that hold source code here.
4. Write docs/index.md listing the documentation that exists. Add one page, from the template,
   on how to set up and test the project, using only commands you find in the repository.
   Mark the owner as TODO.
5. Do not ask me questions. End with what a person has to set on the host, such as a required
   check and the skip label, and anything you could not verify.
```

## Template files

Each block below is one template file of this kit. Its heading gives the file name, and the file holds the lines between the fences, unchanged.

### File: page.md

```markdown
# <what the reader wants to do or know>

Owner: TODO
Checked: YYYY-MM-DD

Who this is for, and when they need it.

## Before you start

-

## Steps

1.

## How to tell it worked

## If it does not

## Related
```

### File: pull_request_template.md

```markdown
## What changes

## Documentation

- [ ] Updated in this pull request: <pages>
- [ ] Not needed, because: <reason>, and the label `no-docs-needed` is set

## For the reviewer

- Can someone who did not write the code follow the changed pages?
- Do the commands and examples match the change?
```

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
