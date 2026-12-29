---
type: Guide
title: Names that mean more than one thing
description: Words that teams use in a different sense from their definition, and a question that shows which sense someone has in mind.
x-pb-id: names
x-pb-sources:
  - key: fowler-diffusion
    title: "SemanticDiffusion"
    author: Martin Fowler
    year: 2006
    url: https://martinfowler.com/bliki/SemanticDiffusion.html
    kind: commentary
    accessed: 2026-12-29
  - key: manifesto
    title: "Manifesto for Agile Software Development"
    author: [Kent Beck, and 16 others]
    year: 2001
    url: https://agilemanifesto.org/
    kind: primary
    accessed: 2026-12-29
  - key: ries-mvp
    title: "Minimum Viable Product: a guide (Startup Lessons Learned)"
    author: Eric Ries
    year: 2009
    url: http://www.startuplessonslearned.com/2009/08/minimum-viable-product-guide.html
    kind: primary
    accessed: 2026-12-29
  - key: firesmith
    title: "Four Types of Shift Left Testing"
    author: Donald Firesmith
    year: 2015
    url: https://www.sei.cmu.edu/blog/four-types-of-shift-left-testing/
    kind: primary
    accessed: 2026-12-29
  - key: fowler-ci
    title: "Continuous Integration"
    author: Martin Fowler
    year: 2024
    url: https://martinfowler.com/articles/continuousIntegration.html
    kind: field
    accessed: 2026-12-29
  - key: leite
    title: A Survey of DevOps Concepts and Challenges
    author: [Leonardo Leite, Carla Rocha, Fabio Kon, Dejan Milojicic, Paulo Meirelles]
    year: 2019
    url: https://arxiv.org/abs/1909.05409
    kind: field
    accessed: 2026-12-29
  - key: larman
    title: "Iterative and Incremental Development: A Brief History (IEEE Computer, June 2003)"
    author: [Craig Larman, Victor R. Basili]
    year: 2003
    url: https://www.cs.umd.edu/~basili/publications/journals/J90.pdf
    kind: commentary
    accessed: 2026-12-29
---
You can know the definition of a word and still talk past the person who uses it. A colleague who says "we do CI" may mean a daily habit or a server. Before you argue about a name, or copy what another team does under it, find out which sense they have in mind.

Martin Fowler calls one cause semantic diffusion: a term spreads from person to person, as in the telephone game, and its definition weakens on the way.[^fowler-diffusion]

This page is not a glossary. Each page of the catalog defines the words it uses in the sense of its own field, so one word can have two meanings on two pages. Here are names whose use often parts from the definition.

## The names

### Agile

- **As defined:** Valuing response to change over following a plan, while still seeing value in the plan.[^manifesto]
- **Also used for:** Doing no planning.[^fowler-diffusion]
- **Ask:** When did the plan last change, and what changed it?

### Minimum viable product (MVP)

- **As defined:** The version of a new product that lets a team learn the most about customers with the least effort.[^ries-mvp]
- **Also used for:** A first release, in one case costing 12 million dollars.[^fowler-diffusion] Ries himself warns that, despite the name, it is not about making minimal products.[^ries-mvp]
- **Ask:** What will we know after this that we do not know now?

### Shift left

- **As defined:** Testing as early in the life cycle as is practical.[^firesmith]
- **Also used for:** Four different approaches, listed below.[^firesmith]
- **Ask:** Which test moves, and from when to when?

### Continuous Integration

- **As defined:** Everyone merges into the mainline at least daily.[^fowler-ci]
- **Also used for:** A service that builds feature branches.[^fowler-ci]
- **Ask:** How long does a change wait before it is on the mainline?

The page: [Continuous Integration](../processes/continuous-integration.md).

### DevOps

- **As defined:** No widely accepted definition; the survey's own is a collaborative effort across an organization.[^leite]
- **Also used for:** A job title, or a separate team.[^leite]
- **Ask:** Who is called when a release breaks at night?

The page: [DevOps](../processes/devops.md).

### Waterfall

- **As defined:** Royce's 1970 article recommended doing the work twice.[^larman]
- **Also used for:** A single strict sequence of stages.[^larman]
- **Ask:** What happens when testing finds a mistake in the requirements?

The page: [Waterfall](../processes/waterfall-model.md).

**Our reading:** the questions are ours. Each asks for something you can observe, so it works even when nobody in the room agrees on the definition.

## One name, four approaches: shift left

Donald Firesmith wrote in 2015 that different people use "shift left" for different approaches, and named four.[^firesmith]

| Type | What moves |
|---|---|
| Traditional | The emphasis goes from acceptance and system tests down to unit and integration tests[^firesmith] |
| Incremental | One large V becomes a few shorter ones, and part of the testing moves into the earlier increments[^firesmith] |
| Agile/DevOps | Many short Vs replace the few[^firesmith] |
| Model-based | Requirements, architecture and design models are made executable and tested[^firesmith] |

**Our reading:** two teams can both shift left and have nothing to copy from each other. A team that writes more unit tests gets no help from a guide to executable models.

## When the use differs from the definition

**Our reading:** a different use is not always a mistake. Sort it into one of three cases before you act.

- **They adapted it on purpose.** They can say what they changed and why. Learn from the change.
- **They have part of it.** The part may be worth keeping. Do not expect the benefits that come from the missing part.
- **They mean something else.** Use their word when you talk with them, and describe the practice you want in plain steps.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^fowler-diffusion]: Martin Fowler (2006). [SemanticDiffusion](https://martinfowler.com/bliki/SemanticDiffusion.html). Commentary, accessed 2026-12-29.

[^manifesto]: Kent Beck, and 16 others (2001). [Manifesto for Agile Software Development](https://agilemanifesto.org/). Primary source, accessed 2026-12-29.

[^ries-mvp]: Eric Ries (2009). [Minimum Viable Product: a guide (Startup Lessons Learned)](http://www.startuplessonslearned.com/2009/08/minimum-viable-product-guide.html). Primary source, accessed 2026-12-29.

[^firesmith]: Donald Firesmith (2015). [Four Types of Shift Left Testing](https://www.sei.cmu.edu/blog/four-types-of-shift-left-testing/). Primary source, accessed 2026-12-29.

[^fowler-ci]: Martin Fowler (2024). [Continuous Integration](https://martinfowler.com/articles/continuousIntegration.html). Field study or report, accessed 2026-12-29.

[^leite]: Leonardo Leite, Carla Rocha, Fabio Kon, Dejan Milojicic, Paulo Meirelles (2019). [A Survey of DevOps Concepts and Challenges](https://arxiv.org/abs/1909.05409). Field study or report, accessed 2026-12-29.

[^larman]: Craig Larman, Victor R. Basili (2003). [Iterative and Incremental Development: A Brief History (IEEE Computer, June 2003)](https://www.cs.umd.edu/~basili/publications/journals/J90.pdf). Commentary, accessed 2026-12-29.
