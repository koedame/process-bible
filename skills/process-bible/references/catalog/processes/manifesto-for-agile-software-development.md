# Manifesto for Agile Software Development

`manifesto-for-agile-software-development` · value-set · How a team runs · also called Agile Manifesto

Four value statements and twelve principles that seventeen practitioners agreed on in 2001 for building software.

* This page as Markdown: https://process-bible.koeda.me/processes/manifesto-for-agile-software-development.md
* Origin: Kent Beck, Mike Beedle, Arie van Bennekum, Alistair Cockburn, Ward Cunningham, Martin Fowler, James Grenning, Jim Highsmith, Andrew Hunt, Ron Jeffries, Jon Kern, Brian Marick, Robert C. Martin, Steve Mellor, Ken Schwaber, Jeff Sutherland, Dave Thomas, 2001
* Starter kit: nothing to start: It states values and principles rather than steps; start with a method that applies them.
* With AI (re-evaluated): A vision paper by authors at Ericsson proposes new value statements for large-scale work where AI takes part.[^britto-2026]

## What people mean by it

Teams that say they are "agile" can mean different things. Arie van Bennekum, one of the authors, distinguishes "doing agile", rituals without real change, from being agile.[^hohl-2018]

| What "we are agile" can mean | How to tell | What to expect |
|---|---|---|
| The people and the organization have changed how they work | Someone can point to a decision made differently because of the values | What van Bennekum calls being agile[^hohl-2018] |
| Rituals without real change | The meetings happen, and priorities and hand-offs are as before | What van Bennekum calls doing agile[^hohl-2018] |
| A management approach | Managers adopt it as a programme from above | Ron Jeffries, another author, claims agile has become this, sold at the highest management levels[^hohl-2018] |

**Our reading:** ask when a changed requirement last altered what the team built next, and who decided.

## Words used here

| Word | What it means here |
|---|---|
| Value | To hold something worthwhile. The manifesto finds value in both sides of each pair and values the left side more.[^manifesto] |
| Working software | **Our reading:** software that runs, so that people can use and judge it. The principles call it the primary measure of progress.[^principles] |
| Business people | **Our reading:** those on the business side who know what the software is for. The principles ask them to work with developers daily.[^principles] |

## What it solves

- **Plans that cannot take in news.** The principles welcome changing requirements, even late in development.[^principles]
- **Judgement that comes too late.** They ask for working software frequently and treat it as the main measure of progress.[^principles]
- **Distance from the business.** Business people and developers are to work together daily.[^principles]
- **No habit of adjusting.** At regular intervals the team reflects and changes its behaviour.[^principles]
- **Overwork.** The principles ask for a pace that sponsors, developers and users can keep indefinitely.[^principles]

## What it does not solve

- **Our reading:** it gives no step-by-step method. A team needs a method such as [Scrum](scrum.md) or [Extreme Programming](extreme-programming.md) to act on it.
- **Management.** An author, unnamed in the study, notes that it does not claim to support executives and business owners.[^hohl-2018]
- **Our reading:** coordinating several teams, writing contracts and running software after release are outside what it covers.

## When it fits, when it strains

- **Our reading:** it fits when what is wanted will change and people who can judge the result are close by. The principles welcome changing requirements and ask business people and developers to work together daily.[^principles]
- **Our reading:** it strains where failure is dangerous. Jon Kern, one of the authors, hoped that software that can kill would not follow the same process as a start-up web page. He still asked for as much agility as the work allows.[^hohl-2018]
- **Our reading:** it strains when customers can be reached only at milestones, because daily collaboration cannot happen.

## Strengths and weaknesses

- A majority of its authors, asked years later, would not change the wording.[^hohl-2018] That is their view of their own text. It does not show that the text works better than another approach.
- **Weakness:** Mike Beedle and Arie van Bennekum say many people misread it, and give documentation as the example. It does not forbid documents; it values them less than working software.[^hohl-2018]
- **Our reading:** because it gives no steps, many different practices can claim to follow it.
- **Our reading:** a strength is that it is short and names priorities instead of steps, so teams that use very different methods can test their habits against it.

## How to adopt it

**Our reading:** read the twelve principles with the team, pick the one the team breaks most often, choose a practice that serves it, and look again after a few weeks.

## How it goes wrong

- **Testing pushed back.** Van Bennekum also reports teams that deliver and then test in the next sprint.[^hohl-2018]

The study behind this point, and behind those under What people mean by it, gathered the views of the authors themselves, with 11 survey answers, 14 interviews and a workshop with van Bennekum, who also co-wrote the study. It reports their views and does not measure how often these failures happen.[^hohl-2018]

## Problems it addresses

* `plan-cannot-change`: It asks teams to welcome changing requirements, even late in development. (the proposer's own material)[^principles]
* `stakeholder-feedback-late`: It asks for working software every few weeks or months and for daily work with business people. (the proposer's own material)[^principles]
* `no-regular-improvement`: It asks the team to reflect at regular intervals and change how it works. (the proposer's own material)[^principles]

## Problems it is named as not solving

* `process-inconsistent`: **Our reading:** It states values and principles and defines no process that an organization could compare or assess.
* `cross-team-dependencies`: **Our reading:** It speaks of a team and gives no way to coordinate several.

## The rows the chooser weighs

* Fits `requirements=evolving`: Changing requirements are welcomed, even late. (the proposer's own material)[^principles]
* Fits `customer-access=continuous`: Business people and developers are asked to work together daily. (the proposer's own material)[^principles]
* Strains `customer-access=milestones-only`: **Our reading:** Daily work with business people is not available.
* Strains `cost-of-late-change=high`: **Our reading:** Where a late change is dangerous or costly, welcoming it needs checks that the statement does not describe.

## Relations

* this derived-from [Extreme Programming](extreme-programming.md): Its history names representatives of Extreme Programming among those at the meeting that produced it.
* this derived-from [Scrum](scrum.md): Its history names representatives of Scrum among those at the meeting that produced it.
* this derived-from [Dynamic Systems Development Method](dynamic-systems-development-method.md): Its history names representatives of this method among those at the meeting that produced it.
* this derived-from [Adaptive Software Development](adaptive-software-development.md): Its history names representatives of this approach among those at the meeting that produced it.
* this derived-from [Crystal](crystal.md): Its history names representatives of Crystal among those at the meeting that produced it.
* this derived-from [Feature-Driven Development](feature-driven-development.md): Its history names representatives of this method among those at the meeting that produced it.
* [DevOps](devops.md) derived-from this: John Willis says the movement's main ideas were heavily influenced by the Agile Manifesto.
* [Sprint Retrospective](sprint-retrospective.md) implements this: One of the principles behind the Manifesto asks the team to reflect at regular intervals and adjust.

## Comparisons, combinations and tools

The catalog has none that names it.

## Sources

[^manifesto]: Kent Beck, Mike Beedle, Arie van Bennekum, Alistair Cockburn, Ward Cunningham, Martin Fowler, James Grenning, Jim Highsmith, Andrew Hunt, Ron Jeffries, Jon Kern, Brian Marick, Robert C. Martin, Steve Mellor, Ken Schwaber, Jeff Sutherland, Dave Thomas (2001). [Manifesto for Agile Software Development](https://agilemanifesto.org/). Primary source, accessed 2026-12-26.

[^principles]: The authors of the Agile Manifesto (2001). [Principles behind the Agile Manifesto](https://agilemanifesto.org/principles.html). Primary source, accessed 2026-12-26.

[^hohl-2018]: Philipp Hohl, Jil Klünder, Arie van Bennekum, Ryan Lockard, James Gifford, Jürgen Münch, Michael Stupperich, Kurt Schneider (2018). [Back to the future: origins and directions of the Agile Manifesto, views of the originators](https://repo.uni-hannover.de/bitstream/123456789/5023/1/Hohl2018_Article_BackToTheFutureOriginsAndDirec.pdf). Field study or report, accessed 2026-12-26.

[^britto-2026]: Ricardo Britto, Fredrik Palmgren, Nishrith Saini, Marcus Ohlin (2026). [The AI-Native Large-Scale Agile Software Development Manifesto](https://arxiv.org/abs/2605.07717). Commentary, accessed 2026-12-26.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
