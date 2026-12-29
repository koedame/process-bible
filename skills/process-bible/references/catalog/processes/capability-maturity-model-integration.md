# Capability Maturity Model Integration

`capability-maturity-model-integration` · framework · Steering and improving · also called CMMI

A model of practices, with appraisals, that rates how well an organization performs its work and guides what to improve next.

* This page as Markdown: https://process-bible.koeda.me/processes/capability-maturity-model-integration.md
* Origin: Software Engineering Institute, 1991
* Starter kit: nothing to start: The model text is licensed and was not read, and a rating comes from a formal appraisal, so the public descriptions are too little to set it up from.
* With AI (no-change-reported): The CMMI Institute's overview and levels pages do not mention AI.[^overview]

## Words used here

| Word | What it means here |
|---|---|
| Practice area | A topic of work under which the model groups practices. An organization's capability is rated one practice area at a time.[^levels] |
| Capability level | A rating from 0 to 3 for a single practice area.[^levels] |
| Maturity level | A rating from 0 to 5 for a predefined set of practice areas. Each level builds on the ones before.[^levels] **Our reading:** ask which kind someone means when they say "level 3". |
| Appraisal | The formal assessment of an organization against the model.[^overview] |

## What it solves

- **Every project inventing its own way.** Level 3 means that standards for the whole organization guide projects.[^levels]
- **Not knowing what to improve first.** The institute says organizations do best when improvement effort goes to a ranked and manageable set of practice areas at one time, and that improvement goals should come from business objectives.[^levels]
- **Our reading:** an appraisal by a defined method gives a customer something firmer than a supplier's own word.

## What it does not solve

- **Our reading:** it does not say what product to build or whether anyone wants it.
- **Our reading:** the model names what to achieve without teaching each practice. A team still needs methods for design, testing and delivery. A project that ran Extreme Programming had to add practices to reach level 2 in an unofficial assessment that left out supplier agreement management.[^kahkonen-2004]

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| Customers require a rating or an audit trail | fits | **Our reading:** appraisals produce evidence that others can inspect. |
| Many projects in one organization | fits | Organization-wide standards are part of level 3.[^levels] |
| Agile teams | strains | A 2020 paper finds that version 2.0 answers most known alignment problems, but organizations must still close some gaps themselves.[^henriquez-2020] |
| One small team | strains | **Our reading:** there is little organization to standardize. |

## Strengths and weaknesses

- **Strength:** published evidence exists. The abstract of a 2006 institute report says CMMI-based improvement can improve schedule, cost, quality and return on investment.[^gibson-2006]
- **Our reading:** the published results may not show the typical outcome. The case descriptions in the 2006 report come from ten organizations that had achieved notable quantitative results, and only its abstract was read for this page.[^gibson-2006]
- **Our reading:** appraisals and documents cost time and money, which weighs most on small suppliers.

## How to adopt it

Steps 2 to 5 are our reading of what follows once the areas in step 1 are chosen.

1. Start from business objectives and pick a few practice areas.[^levels]
2. Compare current practice with the model to find the largest gaps.
3. Change the work, then collect evidence from real projects.
4. Ask for an appraisal when the change is normal work, not before.
5. Repeat with the next set of areas.

## How it goes wrong

- **Our reading:** the level becomes the goal, and people write documents for the appraisal that nobody uses afterwards.
- **Agile practices read too literally.** The assessment of an Extreme Programming project found that interpreting the model in an agile context was not always straightforward, partly over tacit knowledge.[^kahkonen-2004]
- **Existing habits resist change.** Studies summarized in 2020 say that alignment with agile work is hard where a company's processes are too ingrained to question or change easily.[^henriquez-2020]

## Problems it addresses

* `process-inconsistent`: At maturity level 3, standards for the whole organization guide how projects work. (the proposer's own material)[^levels]
* `no-regular-improvement`: The levels give an order for improving, and the highest level is about continuous improvement. (the proposer's own material)[^levels]

## Problems it is named as not solving

* `building-unwanted-things`: **Our reading:** The levels describe how work is managed and measured, and not whether the product is wanted.

## The rows the chooser weighs

* Fits `audit=traceability-required`: **Our reading:** The model comes with a formal appraisal method, so an organization can show a rating.
* Fits `team-count=many`: Standards for the whole organization give many projects a common base. (the proposer's own material)[^levels]
* Strains `team-count=one`: **Our reading:** A single small team has little organization-wide process to standardize.

## Relations

* this used-with [Scrum](scrum.md): The CMMI Institute offers guidance on strengthening agile projects that use Scrum.
* [Automotive SPICE](automotive-spice.md) confused-with this: Both rate capability on levels, but CMMI also rates an organization's maturity, and Automotive SPICE has no level for a project or company.
* [Team Software Process](team-software-process.md) used-with this: The 2000 report describes how TSP relates to the Capability Maturity Model and to the Personal Software Process.

## Comparisons, combinations and tools

* Tool: [Azure Boards processes (Basic, Agile, Scrum, CMMI)](../tools/azure-boards.md)

## Sources

[^overview]: CMMI Institute (n.d.). [What is CMMI?](https://cmmiinstitute.com/cmmi). Primary source, accessed 2026-12-27.

[^levels]: CMMI Institute (n.d.). [CMMI levels of capability and performance](https://cmmiinstitute.com/learning/appraisals/levels). Primary source, accessed 2026-12-27.

[^gibson-2006]: Diane Gibson, Dennis Goldenson, Keith Kost (2006). [Performance Results of CMMI-Based Process Improvement (abstract)](https://www.sei.cmu.edu/library/performance-results-of-cmmi-based-process-improvement/). Field study or report, accessed 2026-12-27.

[^kahkonen-2004]: Tuomo Kähkönen, Pekka Abrahamsson (2004). [Achieving CMMI Level 2 with Enhanced Extreme Programming Approach](https://arxiv.org/abs/1709.06822). Field study or report, accessed 2026-12-27.

[^henriquez-2020]: Valeria Henriquez, Jose A. Calvo-Manzano, Tomas San Feliu, Ana M. Moreno (2020). [Agile-CMMI Alignment: CMMI V2.0 Contributions and To-dos for Organizations](https://arxiv.org/abs/2110.00399). Field study or report, accessed 2026-12-27.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
