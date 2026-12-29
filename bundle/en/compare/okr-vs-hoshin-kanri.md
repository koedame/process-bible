---
type: Comparison
title: OKR and Hoshin Kanri
description: OKR publishes goals and grades them within a quarter; Hoshin Kanri negotiates a year's plan down and back up, then reviews it monthly.
x-pb-id: okr-vs-hoshin-kanri
x-pb-items: [okr, hoshin-kanri]
x-pb-sources:
  - key: rework
    title: Set goals with OKRs
    author: [The re:Work Editorial Team]
    year: 2016
    url: https://rework.withgoogle.com/intl/en/guides/set-goals-with-okrs
    kind: primary
    accessed: 2026-12-27
  - key: okr-faq
    title: What is an OKR? Definition and examples
    author: [Ryan Panchadsaram]
    year: n.d.
    url: https://www.whatmatters.com/faqs/okr-meaning-definition-example
    kind: primary
    accessed: 2026-12-27
  - key: butler-2023
    title: "Objectives and Key Results in Software Teams: Challenges, Opportunities and Impact on Development"
    author: [Jenna Butler, Thomas Zimmermann, Christian Bird]
    year: 2023
    url: https://arxiv.org/abs/2311.00236
    kind: field
    accessed: 2026-12-27
  - key: pavlickova
    title: "Hoshin Kanri Process: A Review and Bibliometric Analysis on the Connection of Theory and Practice"
    author: [Marcela Pavlíčková, Andrea Mojžišová, Jana Pócsová]
    year: 2022
    url: https://www.mdpi.com/2227-9717/10/9/1854
    kind: field
    accessed: 2026-12-27
  - key: alic
    title: "Hoshin Kanri, the Japanese way of piloting (master's thesis, Jönköping University)"
    author: [Adina Alic, Johan Ideskog]
    year: 2016
    url: https://www.diva-portal.org/smash/get/diva2:930907/FULLTEXT01.pdf
    kind: field
    accessed: 2026-12-27
x-pb-reviewed: 2026-12-27
---
[OKR](../processes/okr.md) states an objective and a few measurable key results that show how far a team has got.[^okr-faq] [Hoshin Kanri](../processes/hoshin-kanri.md) sets a few objectives and works them down through an organization, each level discussing them with the next before they are fixed.[^pavlickova] **Our reading:** ask how soon you need to drop a wrong goal, and how much one department's plan depends on another's. Pick OKR when teams must be able to change course within the year. Pick Hoshin Kanri when a few yearly objectives need many departments to agree on who can carry what.

## At a glance

![The same year drawn twice. OKR teams publish objectives, connect them to one above, and grade them every quarter. Hoshin Kanri sends plans down and back up before the year, reviews progress monthly and judges the year at its end](okr-vs-hoshin-kanri.svg)

**Our reading:** both rows cover one year, and each arc runs from setting a goal to judging it. In the OKR row, objectives are public and a team's objectives should connect to at least one of the organization's.[^rework] A quarter is typical,[^okr-faq] progress is checked during it and key results are graded at its end.[^rework] Google also sets annual objectives, drawn as the large arc.[^rework] In the Hoshin Kanri row, plans go down and back up before they are fixed. The year then has monthly and annual reviews, and what is learned guides the next year's objectives.[^pavlickova] The arrows stand for the direction of the exchange, not for its length or number of rounds.

## Side by side

| Question | OKR | Hoshin Kanri |
|---|---|---|
| What gets written down? | Objectives, each with a few measurable key results.[^okr-faq] | A few objectives, then targets and action plans at each level.[^pavlickova] |
| How do levels come to agree? | Objectives are published to everyone, and a team's should connect to one above.[^rework] | Catchball: each level discusses them with the next before they are fixed.[^pavlickova] |
| When is a goal judged? | Graded at the end of the cycle, with progress checked during it.[^rework] | A review at least monthly, one thesis says, citing Kesterson.[^alic] An annual review closes the year.[^pavlickova] |
| What happens to a goal that cannot be met? | Teams drop objectives that are clearly not going to happen.[^rework] | **Our reading:** the time to object is during catchball, before targets are fixed. |
| How does it go hollow? | Teams set objectives they can meet without using all their capacity.[^rework] | In one studied subsidiary, headquarters set the objectives with no influence from lower levels.[^alic] |
| What does it cost? | In a study at one software company, creating and setting OKRs was by far the most reported challenge.[^butler-2023] | In one case, catchball across nine processes with 700 managers lasted 12 months and was very demanding.[^pavlickova] |

## Which one to pick

- **Our reading:** pick OKR when what matters shifts during the year, and teams can write their own objectives without waiting for a company plan to settle.
- **Our reading:** pick Hoshin Kanri when the few goals that matter cut across departments, and someone will hold the monthly reviews. A review reports one company where neglected review meetings left the practice struggling.[^pavlickova]
- **Our reading:** pick neither on one small site where people already talk about goals daily. A thesis supposes, from one subsidiary with fewer than 10 employees, that informal talk may give the effect of catchball.[^alic]
- **Our reading:** do not pick OKR to rate people. The guide keeps grades apart from employee evaluation.[^rework]
- **Our reading:** do not pick Hoshin Kanri as a way to send targets down. Without the return path it is a different thing with the same forms.

## How they relate

Both have a line back to Management by Objectives. Andy Grove built what became OKR from it at Intel,[^okr-faq][^butler-2023] and a review describes Hoshin Kanri as developed in Japan as a form of it.[^pavlickova] What Matters lists quarterly cycles and separation from pay among Grove's changes.[^okr-faq]

**Our reading:** an organization could set yearly objectives by catchball and let teams write quarterly OKRs under them. None of the sources cited here describes that pairing, so treat it as a trial and watch for teams keeping two lists.

## What the choice leaves open

- **Our reading:** neither says whether the objectives are the right ones.
- **Our reading:** neither supplies the numbers. In the OKR study, data access and data pipelines were among the main challenges reported.[^butler-2023]
- **Our reading:** which works better is not known from these sources. The OKR study looks at one company, and nothing cited here compares the two.[^butler-2023][^pavlickova]

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^rework]: The re:Work Editorial Team (2016). [Set goals with OKRs](https://rework.withgoogle.com/intl/en/guides/set-goals-with-okrs). Primary source, accessed 2026-12-27.

[^okr-faq]: Ryan Panchadsaram (n.d.). [What is an OKR? Definition and examples](https://www.whatmatters.com/faqs/okr-meaning-definition-example). Primary source, accessed 2026-12-27.

[^butler-2023]: Jenna Butler, Thomas Zimmermann, Christian Bird (2023). [Objectives and Key Results in Software Teams: Challenges, Opportunities and Impact on Development](https://arxiv.org/abs/2311.00236). Field study or report, accessed 2026-12-27.

[^pavlickova]: Marcela Pavlíčková, Andrea Mojžišová, Jana Pócsová (2022). [Hoshin Kanri Process: A Review and Bibliometric Analysis on the Connection of Theory and Practice](https://www.mdpi.com/2227-9717/10/9/1854). Field study or report, accessed 2026-12-27.

[^alic]: Adina Alic, Johan Ideskog (2016). [Hoshin Kanri, the Japanese way of piloting (master's thesis, Jönköping University)](https://www.diva-portal.org/smash/get/diva2:930907/FULLTEXT01.pdf). Field study or report, accessed 2026-12-27.
