# Spotify Model

`spotify-model` · framework · Many teams together

Cross-functional squads grouped into tribes, with chapters and guilds that connect people who share a skill.

* This page as Markdown: https://process-bible.koeda.me/processes/spotify-model.md
* Origin: Henrik Kniberg, Anders Ivarsson, 2012
* Starter kit: [Start from the Spotify Model](../kits/spotify-model.md)
* With AI (no-change-reported): The sources read for this page do not discuss AI, so this page records no change.

## What people mean by it

The name "Spotify Model" came after the 2012 article, from others. In 2015 Kniberg wrote that the article "wasn’t actually intended to be a generic framework or “model” at all" and was "just an example of how one company works". He also wrote that he did not invent it and was only the messenger.[^kniberg-2015] In a 2016 talk, summarized by InfoQ, Spotify chapter lead Marcin Floryan argued that imitating it is "a really tricky path to take".[^linders-2016]

| What "we use the Spotify model" can mean | How to tell | What to expect |
|---|---|---|
| The arrangement in the 2012 article | They point to squads, tribes, chapters and guilds as the article lists them | A picture of one company at one time, which its authors said had already changed.[^kniberg-ivarsson-2012] Joakim Sundén, an agile coach at Spotify from 2011 to 2017, is quoted by Lee: "Even at the time we wrote it, we weren’t doing it. It was part ambition, part approximation."[^lee-2020] |
| A framework to copy, starting with the names | **Our reading:** teams are renamed to squads | Ivarsson is quoted as saying in a 2016 podcast that it worried him when people "think it’s a framework they can just copy and implement".[^lee-2020] **Our reading:** renaming teams to squads leaves managers, dependencies and release rights where they were. |

**Our reading:** ask what changed when the organization adopted it: who can release, who manages whom, and which teams still wait for each other.

## Words used here

| Word | What it means here |
|---|---|
| Autonomy | A squad's room to run its mission in its own way, with as few blocking dependencies as possible.[^kniberg-ivarsson-2012] Later research describes it as bounded by some constraints.[^smite-2023] |
| Alignment | **Our reading:** teams working toward the same goals, so that their separate choices fit together. |
| Dependency | Work of one squad that is blocked or slowed by another.[^kniberg-ivarsson-2012] |
| Release | Putting a change into production, which squads are meant to do themselves.[^kniberg-ivarsson-2012] |
| System owner | A role added to reduce the risk that shared code ownership leaves a system's architecture in a mess.[^kniberg-ivarsson-2012] |

## What it solves

- The authors name a risk of full autonomy: a tester in one squad may struggle with a problem that a tester in another solved last week. Chapters and guilds are their answer to that loss of shared practice.[^kniberg-ivarsson-2012]
- The article describes a common source of delay elsewhere, a handoff from development to operations. At Spotify the operations team did not release for squads. It gave them infrastructure, scripts and routines to release themselves.[^kniberg-ivarsson-2012]
- The article reports that, based on surveys and retrospectives, the model seemed to be working quite well so far, and that employee satisfaction was 4.4 out of 5 in April 2012. These are the company's own early observations, not a comparison with another way of working.[^kniberg-ivarsson-2012]
- A study of four Spotify guilds, co-written by two Spotify employees, concluded that guilds are an important support for squads and bring knowledge, perspectives and coordination.[^smite-guilds-2020]

## What it does not solve

- Dependencies remain. The 2012 article says Spotify regularly asked squads which dependencies blocked or slowed them, and discussed how to remove them.[^kniberg-ivarsson-2012] A study of six squads, published in 2023, found that all of them named technical dependencies as the major challenge.[^smite-2023]
- Accountability for engineering may be spread thin. Jeremiah Lee, a former product manager at Spotify, reports that in a team with backend, web and mobile engineers, at least three engineering managers might need to get involved in a disagreement. He argues that no single person was accountable for the engineers' delivery.[^lee-2020]
- Autonomy does not create a shared way of collaborating. Lee reports that Spotify did not define a common process for work between teams.[^lee-2020]
- Guilds need time to work. In the four guilds studied, the top challenge named in the survey was engagement and attendance. On average only 20% of members regularly attended guild meetings, and respondents reported a lack of dedicated time. The authors add that low attendance is not by itself a sign of failure.[^smite-guilds-2020]

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| Many teams on one product organization | Fits | The article describes it as Spotify's way of staying agile with over 30 teams.[^kniberg-ivarsson-2012] |
| An ongoing product with lasting areas | Fits | Squads keep one mission and become experts in it.[^kniberg-ivarsson-2012] |
| Continuous releases | Fits | Squads are meant to hold the skills and tools to release on their own.[^kniberg-ivarsson-2012] |
| One team | Strains | **Our reading:** Tribes, chapters and guilds connect squads, so a single team has nothing for them to connect. |
| Copied without its surroundings | Strains | At one financial services company, early interviews showed no shared understanding of why the change was made. The authors report that the method was eventually abandoned.[^carroll-conboy-2019] |

## Strengths and weaknesses

### Strengths

- Squads choose their own method, so a team can use Scrum, Kanban or a mix.[^kniberg-ivarsson-2012]
- The structure separates what to build, led by the product owner, from how to build it well, supported by the chapter lead.[^kniberg-ivarsson-2012]
- Later research describes autonomy at Spotify as bounded rather than unlimited: squads are expected to coordinate, align and respect a few enabling constraints, such as a list of accepted technologies.[^smite-2023]

### Weaknesses

- The 2012 article itself says that shared code ownership risks a messed-up architecture, and adds a system owner role to reduce it, plus a chief architect for issues across systems.[^kniberg-ivarsson-2012]
- Not all squads in the 2023 study felt equally autonomous, and some members strongly objected to the technology list as "anti-autonomy".[^smite-2023]
- Guild engagement suffered as the company grew, including detachment and difficulty in finding common interests.[^smite-guilds-2020]

## How to adopt it

1. **Our reading:** Write down the problem you want to solve first, such as waiting between teams or specialists with no peers. Without it there is no way to tell whether the change helped.
2. **Our reading:** Form teams around lasting missions, and give each the skills and the permission to release its part. A new name for a team that still needs three others to ship changes little.
3. Track which teams block which, as Spotify did in 2012, and change priorities, organization or architecture to remove the worst blocks.[^kniberg-ivarsson-2012]
4. **Our reading:** Decide who is accountable for each team's engineering work, and how teams negotiate shared priorities, before widening their autonomy. Lee's account names both as gaps.[^lee-2020]
5. **Our reading:** Give guild and chapter work time on the calendar. The guild study reports lack of dedicated time as a challenge.[^smite-guilds-2020]
6. **Our reading:** Review the arrangement regularly and change the parts that do not help. The source article presents itself as one stage of a changing organization.[^kniberg-ivarsson-2012]

## How it goes wrong

- **Autonomy without alignment.** Floryan is reported to have said that "autonomy is futile without alignment".[^linders-2016]
- **Adopting without saying why.** In the case study, a project manager said there was no roadmap and no clear idea of success. A senior vice president named a lack of executive training for the transformation.[^carroll-conboy-2019]

Kniberg's own view in 2015 was more positive than these reports. He had yet to see a company that ended up worse off after copying, and said copying can help as long as companies adapt to their local context, which most eventually do.[^kniberg-2015] That is one author's observation and not a study.

## Problems it addresses

* `shared-practice-lost`: Chapters and guilds bring together people with the same skill who sit in different squads. (the proposer's own material)[^kniberg-ivarsson-2012]
* `dev-ops-wall`: Squads release their own code, and an operations team supplies infrastructure, scripts and routines so that they can. (the proposer's own material)[^kniberg-ivarsson-2012]

## Problems it is named as not solving

* `cross-team-dependencies`: A study of six squads found that all of them named technical dependencies on other squads as the major challenge. (a study or report)[^smite-2023]
* `authority-unclear`: A former Spotify product manager reports that no single person was accountable for a team's engineering delivery. (a study or report)[^lee-2020]

## The rows the chooser weighs

* Fits `team-count=many`: The article describes the arrangement as Spotify's way of staying agile with over 30 teams in three cities. (the proposer's own material)[^kniberg-ivarsson-2012]
* Fits `work-type=ongoing-product`: Each squad keeps one long-term mission and one part of the product, and so becomes expert in it. (the proposer's own material)[^kniberg-ivarsson-2012]
* Fits `release-cadence=continuous`: Squads are meant to hold the skills and tools to release to production themselves. (the proposer's own material)[^kniberg-ivarsson-2012]
* Strains `team-count=one`: **Our reading:** Tribes, chapters and guilds exist to connect many squads, so one team has nothing for them to connect.

## Relations

* this used-with [Scrum](scrum.md): The 2012 article calls a squad similar to a Scrum team, and some squads ran Scrum sprints.
* this used-with [Kanban Method](kanban-method.md): Each squad chose its own way of working, and some used Kanban or a mix.
* this used-with [Lean Startup](lean-startup.md): Squads were encouraged to apply its ideas of releasing early and testing with metrics.
* this alternative-to [Scrum of Scrums](scrum-of-scrums.md): The 2012 article says Spotify did not usually hold a Scrum of Scrums; it coordinated on demand, as in one project with a daily sync.
* this alternative-to [Team Topologies](team-topologies.md): Both give a vocabulary for arranging teams; one former Spotify product manager lists the Team Topologies book among his recommendations.

## Comparisons, combinations and tools

The catalog has none that names it.

## Sources

[^kniberg-ivarsson-2012]: Henrik Kniberg, Anders Ivarsson (2012). [Scaling Agile @ Spotify with Tribes, Squads, Chapters & Guilds](https://blog.crisp.se/wp-content/uploads/2012/11/SpotifyScaling.pdf). Primary source, accessed 2026-12-27.

[^kniberg-2015]: Henrik Kniberg (2015). [No, I didn’t invent the Spotify model](https://blog.crisp.se/2015/06/07/henrikkniberg/no-i-didnt-invent-the-spotify-model). Primary source, accessed 2026-12-27.

[^linders-2016]: Ben Linders (2016). [Don't Copy the Spotify Model](https://www.infoq.com/news/2016/10/no-spotify-model/). Commentary, accessed 2026-12-27.

[^carroll-conboy-2019]: Noel Carroll, Kieran Conboy (2019). [Applying Normalization Process Theory to Explain Large-Scale Agile Transformations](https://arxiv.org/abs/2004.10431). Field study or report, accessed 2026-12-27.

[^lee-2020]: Jeremiah Lee (2020). [Spotify's Failed #SquadGoals](https://www.jeremiahlee.com/posts/failed-squad-goals/). Field study or report, accessed 2026-12-27.

[^smite-guilds-2020]: Darja Šmite, Nils Brede Moe, Marcin Floryan, Georgiana Levinta, Panagiota Chatzipetrou (2020). [Spotify Guilds](https://www.diva-portal.org/smash/get/diva2:1414743/FULLTEXT01.pdf). Field study or report, accessed 2026-12-27.

[^smite-2023]: Darja Šmite, Nils Brede Moe, Marcin Floryan, Javier Gonzalez-Huerta, Michael Dorner, Aivars Sablis (2023). [Decentralized decision-making and scaled autonomy at Spotify](https://www.diva-portal.org/smash/get/diva2:1745611/FULLTEXT01.pdf). Field study or report, accessed 2026-12-27.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
