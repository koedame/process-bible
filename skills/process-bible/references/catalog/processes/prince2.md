# PRINCE2

`prince2` · framework · Steering and improving · also called Projects IN Controlled Environments

A structured project management method in which a project board authorizes one stage at a time and steps in when an agreed tolerance limit is reached.

* This page as Markdown: https://process-bible.koeda.me/processes/prince2.md
* Origin: UK Civil Service, 1996
* Starter kit: nothing to start: The official manual is sold and was not read for this page, and a training provider's summary does not say what a project must keep for it to count as PRINCE2.
* With AI (no-change-reported): The training provider's pages cited here do not mention AI.[^principles]

## Words used here

| Word | What it means here |
|---|---|
| Project board | The group that makes the key decisions and authorizes each stage, while the project manager runs the work.[^principles] |
| Stage | A manageable part of the project that is planned, monitored and controlled, and that the board must authorize.[^principles] |
| Tolerance | An agreed limit, for example on time or cost. Reaching it is what brings the board in.[^principles] |
| Exception | A matter that goes to the board because an agreed tolerance limit is reached.[^principles] **Our reading:** it is not a software error. |
| Business case | The case used to support decisions, by checking that the project is still desirable, viable and achievable.[^principles] |
| Tailoring | Adapting the method, including its roles and documents, to the size and setting of the project.[^principles] |

## What it solves

- **Projects that continue by habit.** At each stage boundary the board reviews and decides whether to continue.[^principles]
- **Unclear decisions.** The board makes the key decisions, and the project manager runs the project.[^principles]
- **Managers pulled into every detail.** The board should only need to step in when an agreed tolerance limit is reached.[^principles]

## What it does not solve

- **Our reading:** it does not say how to design, build or test the product. A delivery method has to do that, which is why some authors place Scrum inside it.[^tomanek-2014]
- **Our reading:** a business case written at the start does not check itself. Someone has to question it at each boundary.

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| Regulated work or fixed scope | fits | **Our reading:** written stages and decisions give auditors a trail. |
| Small projects | strains | The thesis says the documents and processes can outweigh the benefits.[^przedzinski-2020] |
| Requirements that keep changing | strains | The thesis says the method is not suited to this without a modified version.[^przedzinski-2020] |
| Research with unknown payoff | strains | The same author argues that a business case cannot be estimated for such work.[^przedzinski-2020] |

## Strengths and weaknesses

- **Strength:** tailoring is one of the principles, so the method is meant to be scaled to the project.[^principles]
- **Strength:** the amount of detail spares teams from defining stages and documents themselves, according to the thesis.[^przedzinski-2020]
- **Weakness:** the same detail becomes overhead where the project is small.[^przedzinski-2020]

The statements about small and research projects come from one author judging the method against one kind of work. They are not a measurement of PRINCE2 projects.[^przedzinski-2020]

## How to adopt it

**Our reading:** steps 1 and 2 are where we would start. The later steps carry their sources.

1. Write a short business case and name the project board and project manager.
2. Plan the project in stages and plan only the next one in detail.
3. Agree tolerances for time, cost, quality, scope, benefits and risk.[^przedzinski-2020]
4. Tailor the method to the project.[^principles] **Our reading:** drop documents it does not need.
5. At each boundary, ask the board to authorize the next stage or stop.[^principles]

## How it goes wrong

- **Our reading:** every document is produced and nobody tailors. The method then costs more than the project needs.
- **Our reading:** the board signs off each stage without asking whether the business case still holds.
- **Our reading:** tolerances are so tight that almost everything becomes an exception.

## Problems it addresses

* `investment-unchecked`: **Our reading:** A project must keep a business justification, and the board decides at each stage boundary whether to continue.[^principles]
* `authority-unclear`: **Our reading:** Roles, responsibilities and relationships are defined and agreed, with a project board that makes the key decisions.[^principles]

## Problems it is named as not solving

* `defects-found-late`: **Our reading:** It sets how a project is directed and leaves engineering practice to the delivery method.

## The rows the chooser weighs

* Fits `audit=traceability-required`: **Our reading:** Stages, products and decisions are written down and reviewed.
* Strains `team-count=one`: A thesis on research software argues that the documents and processes outweigh the benefit in small projects. (a study or report)[^przedzinski-2020]
* Strains `requirements=evolving`: The same thesis says it is not suited to constant change of requirements without a modified version. (a study or report)[^przedzinski-2020]

## Relations

* this used-with [Scrum](scrum.md): Researchers have proposed running Scrum for delivery inside the PRINCE2 processes.
* this confused-with [Stage-Gate®](stage-gate.md): Both stop at stage boundaries to decide on going on, but PRINCE2 manages any kind of project and the Stage-Gate® process manages new products.
* [Dynamic Systems Development Method](dynamic-systems-development-method.md) used-with this: A 2019 literature review says DSDM is designed to be tailored easily to traditional methods such as PRINCE2.
* [ITIL](itil.md) confused-with this: Both belonged to the UK government's Best Management Practice portfolio. PRINCE2 is about managing projects and ITIL about IT services.

## Comparisons, combinations and tools

The catalog has none that names it.

## Sources

[^principles]: ILX Marketing Team (2016). [The 7 principles, practices and processes of PRINCE2](https://www.prince2.com/uk/blog/the-7-principles-themes-and-processes-of-prince2). Commentary, accessed 2026-12-27.

[^tomanek-2014]: Martin Tomanek, Radim Cermak, Zdenek Smutny (2014). [A Conceptual Framework for Web Development Projects Based on Project Management and Agile Development Principles](https://arxiv.org/abs/1502.04297). Commentary, accessed 2026-12-27.

[^przedzinski-2020]: Tomasz Przedziński (2020). [Methodology for development of scientific software and test frameworks in function of precision of the expected results](https://arxiv.org/abs/2203.11650). Field study or report, accessed 2026-12-27.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
