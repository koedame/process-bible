---
type: Comparison
title: SAFe, LeSS, Nexus and Scrum@Scale
description: Four ways to run many Scrum-style teams, which differ in what they add above the teams and how often the whole is planned.
x-pb-id: scaling-scrum
x-pb-items: [scaled-agile-framework, large-scale-scrum, nexus, scrum-at-scale]
x-pb-sources:
  - key: leff-art
    title: "Scaling Software Agility, posts in the category Agile Release Train"
    author: Dean Leffingwell
    year: 2011
    url: https://scalingsoftwareagility.wordpress.com/category/agile-release-train/
    kind: primary
    accessed: 2026-12-27
  - key: less-intro
    title: "LeSS framework introduction (a chapter of Large-Scale Scrum: More with LeSS)"
    author: [Craig Larman, Bas Vodde]
    year: n.d.
    url: https://less.works/less/framework/introduction
    kind: primary
    accessed: 2026-12-27
  - key: nexus-guide
    title: "Nexus Guide, The Definitive Guide to Nexus: The exoskeleton of scaled Scrum development (version 1.0, July 2015)"
    author: [Ken Schwaber, Scrum.org]
    year: 2015
    url: https://kenschwaber.files.wordpress.com/2015/06/nexusguide_v1-0.pdf
    kind: primary
    accessed: 2026-12-27
  - key: sas-guide
    title: The Official Scrum@Scale Guide (English source file in the official repository)
    author: [Jeff Sutherland, Scrum Inc.]
    year: 2022
    url: https://raw.githubusercontent.com/scrumatscale/official-guide/master/guide-us-english.tex
    kind: primary
    accessed: 2026-12-27
  - key: verwijs-2023
    title: Do Agile Scaling Approaches Make A Difference? An Empirical Comparison of Team Effectiveness Across Popular Scaling Approaches
    author: [Christiaan Verwijs, Daniel Russo]
    year: 2023
    url: https://arxiv.org/abs/2310.06599
    kind: field
    accessed: 2026-12-27
  - key: tengstrand
    title: Challenges of Adopting SAFe in the Banking Industry, A Study Two Years after its Introduction
    author: [Sara Nilsson Tengstrand, Piotr Tomaszewski, Markus Borg, Ronald Jabangwe]
    year: 2021
    url: https://arxiv.org/abs/2104.13992
    kind: field
    accessed: 2026-12-27
  - key: less-rules
    title: LeSS Rules (April 2018), in the LeSS complete picture
    author: The LeSS Company
    year: 2018
    url: https://less.works/resources/LeSS-complete-picture.pdf
    kind: primary
    accessed: 2026-12-27
  - key: leff-posts
    title: "Scaling Software Agility, posts in the category Scaled Agile Framework/Big Picture"
    author: Dean Leffingwell
    year: 2011
    url: https://scalingsoftwareagility.wordpress.com/category/scaled-agile-frameworkbig-picture/
    kind: primary
    accessed: 2026-12-27
  - key: sas-interview
    title: "Scrum@Scale: An Interview with Agile Manifesto Co-Author and Scrum Co-Founder Jeff Sutherland"
    author: Shaaron A Alvares
    year: 2019
    url: https://www.infoq.com/articles/sutherland-scrum/
    kind: commentary
    accessed: 2026-12-27
  - key: nexus-qa
    title: Nexus Guide for Scrum is Published
    author: Ben Linders
    year: 2015
    url: https://www.infoq.com/news/2015/09/nexus-guide-scrum-published/
    kind: commentary
    accessed: 2026-12-27
  - key: conboy-2019
    title: "Implementing Large-Scale Agile Frameworks: Challenges and Recommendations"
    author: [Kieran Conboy, Noel Carroll]
    year: 2019
    url: https://arxiv.org/abs/1901.08130
    kind: field
    accessed: 2026-12-27
  - key: leff-intro
    title: Introducing the Scaled Agile Framework
    author: Dean Leffingwell
    year: 2011
    url: https://scalingsoftwareagility.wordpress.com/2011/10/23/introducing-the-scaled-agile-framework%E2%84%A2/
    kind: primary
    accessed: 2026-12-27
x-pb-reviewed: 2026-12-27
---
The [Scaled Agile Framework](../processes/scaled-agile-framework.md) (SAFe) runs many agile teams as one program on a shared cadence.[^leff-art] [Large-Scale Scrum](../processes/large-scale-scrum.md) (LeSS) is Scrum applied to many teams on one product, without a layer on top.[^less-intro] [Nexus](../processes/nexus.md) adds an integration team around about three to nine Scrum Teams that share one backlog.[^nexus-guide] [Scrum@Scale](../processes/scrum-at-scale.md) builds larger units of teams that behave like a team.[^sas-guide] **Our reading:** first count the products. For one product, start with LeSS, or with Nexus if integration is what keeps failing. Take SAFe when many teams must move as one program with a plan that reaches weeks ahead. Take Scrum@Scale when the leaders who can remove obstacles are the missing part.

## At a glance

![Four frameworks over the same ten weeks: SAFe has one long arc from plan to judgement, the other three have a two-week arc each Sprint, Nexus and Scrum@Scale show daily cross-team meetings, and a direction arriving in week 3 waits seven weeks under SAFe and one under the others](scaling-scrum.svg)

**Our reading:** each row is the same ten weeks. The arcs run from the plan of the whole to the moment the whole is judged. The SAFe row draws one increment of ten weeks, inside the eight to twelve that its author describes, with two-week iterations inside it.[^leff-art] The other rows assume two-week Sprints, and their teams keep the Sprint's plan once it has started. A direction that arrives in week 3 is planned at the next Sprint in three rows and at the next increment in SAFe. The increment is not a release date: under SAFe, teams may release at any time, subject to quality and governance criteria.[^leff-art]

## Words used here

| Word or thing | SAFe | LeSS | Nexus | Scrum@Scale |
|---|---|---|---|---|
| Increment | What each interval of about eight to twelve weeks ends in, if not a release.[^leff-art] "Program Increment" names the interval itself.[^tengstrand] | The integrated product at the end of a Sprint.[^less-rules] | All the integrated work of the teams, usable and potentially releasable.[^nexus-guide] | **Our reading:** what it means in Scrum, on which the guide builds.[^sas-guide] |
| The teams that work as one | An Agile Release Train.[^leff-art] | The teams of one product. In LeSS Huge they are grouped by Requirement Area.[^less-rules] | A Nexus.[^nexus-guide] | A Scrum of Scrums, which here is a team made of teams.[^sas-guide] |

## Side by side

| Question | SAFe | LeSS | Nexus | Scrum@Scale |
|---|---|---|---|---|
| What is added above the teams? | An Agile Release Train as a program,[^leff-art] and in later descriptions a portfolio level.[^verwijs-2023] | No layer of something different on top.[^less-intro] | An Integration Team and events for planning, daily check, review and retrospective.[^nexus-guide] | A Scrum of Scrums, a Product Owner team, an Executive Action Team and an Executive MetaScrum.[^sas-guide] |
| What size is it made for? | Its author recommended 5 to 15 teams with one mission.[^leff-art] | Two to about eight teams; LeSS Huge for eight or more.[^less-rules] | About three to nine teams.[^nexus-guide] | Scrum of Scrums of ideally four or five teams, nested as teams grow.[^sas-guide] |
| How often is the whole planned? | Once per increment of about eight to twelve weeks.[^leff-art] | Once per Sprint, with all teams.[^less-rules] | Once per Sprint, in Nexus Sprint Planning.[^nexus-guide] | Executives set direction in a MetaScrum at least every Sprint.[^sas-guide] |
| When does the work come together? | Continuous system integration, with forced synchronization every two weeks.[^leff-art] | Continuously, and each Sprint ends in an integrated product.[^less-rules] | Frequently into a shared environment, and at least once a Sprint as one Increment.[^nexus-guide] | **Our reading:** the guide describes organization and meetings and leaves engineering practice to the teams.[^sas-guide] |
| Where can it break? | Unfinished work is pushed into the hardening sprint, which its author warns against.[^leff-posts] | One Product Owner eventually cannot keep an overview.[^less-intro] | **Our reading:** the Integration Team ends up integrating for the others, although the teams are to integrate their own work.[^nexus-guide] | Managers run waterfall above agile teams and use scaling to insulate themselves, Sutherland says.[^sas-interview] |

## Which one to pick

- **Our reading:** pick LeSS when you can give several teams one Product Owner and one backlog, and can let those teams become cross-functional. The authors say they have not seen the smaller form work beyond eight teams.[^less-intro]
- **Our reading:** pick Nexus when the teams already run Scrum on one backlog and what fails is that their work does not fit together. The guide adds an accountable team for exactly that.[^nexus-guide]
- **Our reading:** pick SAFe when the organization has many teams with one mission, needs a plan visible to leadership for a few months and accepts that a change of direction waits for the next planning.
- **Our reading:** pick Scrum@Scale when teams run Scrum well and their impediments need executives to remove them. The guide asks to run Scrum well before scaling.[^sas-guide]
- **Our reading:** do not pick a framework because it is said to perform better. A survey of 4,013 teams compared SAFe, LeSS, Scrum of Scrums, home-grown methods and no scaling, and the differences it found were too small to matter in practice.[^verwijs-2023] It did not list Nexus or Scrum@Scale, and it cannot show cause.[^verwijs-2023]

## How they relate

Schwaber said that the appearance of SAFe and DaD motivated him to write Nexus, which covers how to scale the software work itself.[^nexus-qa] He also said that the [Scrum of Scrums](../processes/scrum-of-scrums.md) is taken up by the Nexus Daily Scrum.[^nexus-qa] Scrum@Scale uses the Scrum of Scrums as its basic unit.[^sas-guide] **Our reading:** LeSS and Nexus are the closest pair, since both keep one backlog, and they differ mainly in whether a team owns integration.

A study of 13 large-scale implementations of several frameworks found the framework often chosen on the reading or the talk of one or two people, and abstract terms understood inconsistently.[^conboy-2019]

## What the choice leaves open

- **Our reading:** none of the four decides what is worth building or gives a method for studying users.
- **Our reading:** none of them makes a code base easy to change from many teams at once. That takes tests and architecture.
- **Which version you are reading about.** The SAFe claims here come from posts of 2011,[^leff-intro] and the Nexus claims from version 1.0 of 2015.[^nexus-guide] Check the current guides before you adopt either.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^leff-art]: Dean Leffingwell (2011). [Scaling Software Agility, posts in the category Agile Release Train](https://scalingsoftwareagility.wordpress.com/category/agile-release-train/). Primary source, accessed 2026-12-27.

[^less-intro]: Craig Larman, Bas Vodde (n.d.). [LeSS framework introduction (a chapter of Large-Scale Scrum: More with LeSS)](https://less.works/less/framework/introduction). Primary source, accessed 2026-12-27.

[^nexus-guide]: Ken Schwaber, Scrum.org (2015). [Nexus Guide, The Definitive Guide to Nexus: The exoskeleton of scaled Scrum development (version 1.0, July 2015)](https://kenschwaber.files.wordpress.com/2015/06/nexusguide_v1-0.pdf). Primary source, accessed 2026-12-27.

[^sas-guide]: Jeff Sutherland, Scrum Inc (2022). [The Official Scrum@Scale Guide (English source file in the official repository)](https://raw.githubusercontent.com/scrumatscale/official-guide/master/guide-us-english.tex). Primary source, accessed 2026-12-27.

[^verwijs-2023]: Christiaan Verwijs, Daniel Russo (2023). [Do Agile Scaling Approaches Make A Difference? An Empirical Comparison of Team Effectiveness Across Popular Scaling Approaches](https://arxiv.org/abs/2310.06599). Field study or report, accessed 2026-12-27.

[^tengstrand]: Sara Nilsson Tengstrand, Piotr Tomaszewski, Markus Borg, Ronald Jabangwe (2021). [Challenges of Adopting SAFe in the Banking Industry, A Study Two Years after its Introduction](https://arxiv.org/abs/2104.13992). Field study or report, accessed 2026-12-27.

[^less-rules]: The LeSS Company (2018). [LeSS Rules (April 2018), in the LeSS complete picture](https://less.works/resources/LeSS-complete-picture.pdf). Primary source, accessed 2026-12-27.

[^leff-posts]: Dean Leffingwell (2011). [Scaling Software Agility, posts in the category Scaled Agile Framework/Big Picture](https://scalingsoftwareagility.wordpress.com/category/scaled-agile-frameworkbig-picture/). Primary source, accessed 2026-12-27.

[^sas-interview]: Shaaron A Alvares (2019). [Scrum@Scale: An Interview with Agile Manifesto Co-Author and Scrum Co-Founder Jeff Sutherland](https://www.infoq.com/articles/sutherland-scrum/). Commentary, accessed 2026-12-27.

[^nexus-qa]: Ben Linders (2015). [Nexus Guide for Scrum is Published](https://www.infoq.com/news/2015/09/nexus-guide-scrum-published/). Commentary, accessed 2026-12-27.

[^conboy-2019]: Kieran Conboy, Noel Carroll (2019). [Implementing Large-Scale Agile Frameworks: Challenges and Recommendations](https://arxiv.org/abs/1901.08130). Field study or report, accessed 2026-12-27.

[^leff-intro]: Dean Leffingwell (2011). [Introducing the Scaled Agile Framework](https://scalingsoftwareagility.wordpress.com/2011/10/23/introducing-the-scaled-agile-framework%E2%84%A2/). Primary source, accessed 2026-12-27.
