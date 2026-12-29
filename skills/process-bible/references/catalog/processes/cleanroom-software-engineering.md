# Cleanroom Software Engineering

`cleanroom-software-engineering` · lifecycle-model · The whole effort · also called Cleanroom, Cleanroom method

Developers verify increments by reasoning without running them, and usage-based statistical testing certifies reliability.

* This page as Markdown: https://process-bible.koeda.me/processes/cleanroom-software-engineering.md
* Origin: Harlan D. Mills, Michael Dyer, Richard C. Linger, 1987
* Starter kit: [Start Cleanroom Software Engineering](../kits/cleanroom-software-engineering.md)
* With AI (no-change-reported): The 1987 paper relies on people verifying designs. It says automatic verification may one day be practical, and that there is no need to wait until then.[^mills-1987]

## Words used here

| Word | What it means here |
|---|---|
| Verification | Developers checking a design against its specification by mathematical reasoning, without running it.[^mills-1987] **Our reading:** in many teams the word includes running tests; here it comes before any test run. |
| Increment | A part of the system that is designed, verified and then tested together with the parts delivered before it.[^mills-1987] |
| Usage model | The description of how the software is expected to be used, as probabilities of usage histories. Testers draw their tests from it.[^mills-1987] |
| Certified | Said of a reliability figure, the mean time to failure, that statistical testing produced.[^mills-1987] **Our reading:** no authority issues a certificate here. |

## What it solves

- **Defects found late.** The authors report that in their three projects more than 90 percent of defects were found before first execution, against a customary 60 percent.[^mills-1987]
- **Debugging as the way to quality.** Human verification, though fallible, could replace debugging in their three projects.[^mills-1987]
- **Reliability nobody can state.** Usage-based testing gives the producer and the buyer a measured figure that can be part of a contract.[^mills-1987]
- **Late integration and hidden progress.** Increments accumulate and are tested as they arrive, so managers see quality while the work is under way.[^mills-1987]

## What it does not solve

- **Unsettled requirements.** The process requires stable specifications as its basis. The authors argue that it still applies when specifications are not fully known, because its discipline forces the gaps into the open.[^mills-1987]
- **A skill your team does not have.** The authors say their form of verification is initially harder to teach than the axiomatic kind taught at universities, and that in top-level design it scales up to reasoning about million-line systems.[^mills-1987]
- **Our reading:** a certified MTTF holds for the usage that was modeled. If real use differs, the figure says less.

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| The specification can be stable within each increment | fits | Verification is against that specification, and the authors ask for exactly this.[^mills-1987] |
| Nobody can yet say what the software should do | strains | **Our reading:** expect friction. The process requires stable specifications as its basis, although the authors argue that it still applies because it forces gaps into the open.[^mills-1987] |
| Failures in use are costly | fits | **Our reading:** a measured reliability figure and defect prevention justify the training here. |
| A small in-house project | fits | Earlier NASA studies found greater success with projects under 50,000 developed lines built in-house.[^pajerski-1995] |
| Larger work with contractors | strains | Earlier NASA analysis of large projects with contractor or joint teams gave less promising results, and lower development error rates had appeared only on smaller projects. Then a fourth project of 140,000 developed lines had the lowest rate of the four.[^pajerski-1995] |

## Strengths and weaknesses

- The authors report productivity equal to or better than expected in all three projects, and a drop in total defects of up to half.[^mills-1987] These are the proposers' own results.
- A NASA flight-dynamics project of about 31,000 lines had 3.3 errors per thousand lines in testing, against a typical 6. Its authors warn that the Cleanroom figure is artificially high for this comparison, since it includes errors that unit testing would usually catch first.[^sel-1990]
- On that project, productivity from predesign through system test was about 4.9 source lines per staff hour, against a typical 2.9. The report calls this analysis preliminary, and it is one project.[^sel-1990]
- Across four NASA projects, including that one, development error rates were all below the 1989 baseline. Productivity was mixed: the first project was above the baseline, the two second-generation ones slightly below it, and the last 33 percent above it. A chart of errors in operation, drawn against a 1994 baseline, puts the first project above it, and the paper reports a downward trend over the three generations.[^pajerski-1995]
- The 1995 paper says it is unclear how much various factors, such as reuse and earlier Cleanroom experience, contributed to the last project's favorable results.[^pajerski-1995]
- The 1990 report also summarizes an earlier University of Maryland experiment with graduate student teams. Cleanroom teams passed more test cases than teams that could test. Most developers said they would feel comfortable using it again, although they missed testing their code.[^sel-1990]

## How to adopt it

The NASA team applied a tailored version successfully and concluded that further tailoring was needed.[^sel-1990] In 1995 the NASA laboratory was taking parts of it into its general approach: independent development and test teams, more peer review, less developer unit testing and operational scenarios in acceptance testing.[^pajerski-1995]

**Our reading:** start with one component that has a stable specification. Train people in verifying by reasoning before removing their tests. Name the testers, write the usage model with the customer and agree on the MTTF target before the first increment.

## How it goes wrong

- **Reviews go to syntax errors.** Earlier NASA project teams, whose developers could not compile, reported that much review time went into errors a compiler would have shown. The fourth project let its developers compile before inspection.[^pajerski-1995]
- **Developers get stuck.** The NASA report warns that without mainframe access, tracking down a solution in documents or from a colleague may take longer than a trial-and-error session would.[^sel-1990]
- **Specification changes reach one team only.** The NASA authors say the development and test teams need frequent communication, including about specification changes.[^sel-1990]
- **Our reading:** review turns into approval. If nobody has to state why a design meets its specification, you have only removed the developers' tests.

## Problems it addresses

* `defects-found-late`: Designs are verified by mathematical argument before anything runs, and the authors report most defects found before first execution. (the proposer's own material)[^mills-1987]
* `late-integration`: Accumulating increments let system testing run throughout development, not only at the end. (the proposer's own material)[^mills-1987]
* `progress-invisible`: Incremental releases with measured mean time to failure show managers the quality reached so far. (the proposer's own material)[^mills-1987]

## Problems it is named as not solving

* `requirements-unstatable`: **Our reading:** The process requires stable specifications as its basis. The authors argue that its discipline forces gaps in them into the open and gives management control of the specification process.[^mills-1987]

## The rows the chooser weighs

* Fits `requirements=fixed-upfront`: Developers verify each design against a specification, and the authors ask for specifications that stay stable within an increment. (the proposer's own material)[^mills-1987]
* Strains `requirements=unknown`: **Our reading:** The process requires stable specifications as its basis, although the authors argue that it still applies, because its discipline forces specification gaps into the open.[^mills-1987]
* Fits `cost-of-late-change=high`: **Our reading:** Removing faults early matters most where late fixes are expensive. On one NASA project, design took more of the effort than is usual there, and nearly 90 percent of faults were removed before the first test case ran.[^sel-1990]

## Relations

* this implements [Iterative and incremental development](iterative-and-incremental-development.md): Cleanroom builds and certifies product increments that accumulate into the delivered system.
* this alternative-to [Test-Driven Development](test-driven-development.md): In this site's view they pull in opposite directions, since Cleanroom developers reason about code and leave running it to testers.

## Comparisons, combinations and tools

The catalog has none that names it.

## Sources

[^mills-1987]: Harlan D. Mills, Michael Dyer, Richard C. Linger (1987). [Cleanroom Software Engineering](https://trace.tennessee.edu/utk_harlan/18/). Primary source, accessed 2026-12-27.

[^sel-1990]: Scott Green, Ara Kouchakdjian, Victor Basili, David Weidow (1990). [The Cleanroom Case Study in the Software Engineering Laboratory: Project Description and Early Analysis](https://ntrs.nasa.gov/api/citations/19910008271/downloads/19910008271.pdf). Field study or report, accessed 2026-12-27.

[^pajerski-1995]: Rose Pajerski, Scott Green, Donald Smith (1995). [What's Happening in the Software Engineering Laboratory?](https://ntrs.nasa.gov/api/citations/19990027798/downloads/19990027798.pdf). Field study or report, accessed 2026-12-27.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
