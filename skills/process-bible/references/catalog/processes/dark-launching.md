# Dark launching

`dark-launching` · practice · Delivery and operations · also called dark launch, shadow launch

New back-end behavior is called by real users' requests without them seeing it, to learn how it behaves before it is announced.

* This page as Markdown: https://process-bible.koeda.me/processes/dark-launching.md
* Origin: Facebook (credited as pioneer by Schermann and colleagues), 2018
* Starter kit: [Start a dark launch](../kits/dark-launching.md)
* With AI (no-change-reported): Martin Fowler's note on dark launching does not mention AI agents.[^fowler-dark]

## What people mean by it

Fowler writes that the term's use has drifted since it first appeared. He has heard people say "dark launch" for canary releases and other forms of partial release.[^fowler-dark]

| What "we dark launched it" can mean | How to tell | What to expect |
|---|---|---|
| Existing users trigger the new code and cannot tell | No user sees a result from the new code | Evidence about load and performance before the announcement[^fowler-dark] |
| Some users already have the feature | Those users can see or use it | A canary or another partial release, which can also test what users choose to do[^fowler-dark] |

**Our reading:** ask whether any user can see the result of the new code today. If the answer is yes, plan for user-facing faults and support questions.

## Words used here

| Word | What it means here |
|---|---|
| Launch | Here, making the new capability visible and announcing it, which can come well after its code is in production.[^fowler-dark] |
| Load | **Our reading:** the work that the hidden calls put on the running system, seen as added time and demand on resources. |
| Feature flag | A switch that turns the hidden call on and off in production.[^fowler-dark] |
| Canary release | A release to some users first. Fowler points to it for features that depend on a user's choice.[^fowler-dark] |
| Traffic teeing | **Our reading:** sending a copy of live traffic to a separate test environment. A dark launch runs the new code in production.[^fowler-dark] |

## What it solves

- **Seeing the load before the launch.** The new code does all the work it would do when released, so its effect on the site can be watched.[^fowler-dark]
- **Comparing a rewrite with the original.** The system can run the old code and the new, compare what they produce and send the user only one answer.[^fowler-dark]
- **Tuning unseen.** With a feature flag the call can be switched off before anyone notices a problem, then tuned and tried again.[^fowler-dark]

## What it does not solve

- **It does not test what users choose to do.** Fowler says it works best for processes that enhance existing interactions, and points to a canary release for anything that depends on a user's choice.[^fowler-dark]
- **Our reading:** dropping the result checks nothing. Without a comparison or a metric, a wrong answer from the new code goes unnoticed.
- **Our reading:** it does not make writes safe. A hidden call that sends a message or changes stored data still does so.

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| New work can hang behind an action users already take | fits | The hidden call rides on that interaction.[^fowler-dark] |
| The feature depends on the user choosing it | strains | A canary release is the way to test that.[^fowler-dark] |
| The team lacks the scale for dark launches | strains | One interviewee in the study gave that as the reason for not using them.[^schermann] |
| The new code shares a cache or another store with the old | strains | The Google SRE Workbook warns, for traffic teeing to a test system, that a shared cache can invalidate performance measurements.[^sre-canary] |

## Strengths and weaknesses

- **Strength:** users are not shown an unfinished feature while its performance is studied.[^fowler-dark]
- **Weakness:** the hidden calls add time and load to the system, which is what the method is there to measure.[^fowler-dark]
- **Weakness:** a related technique, traffic teeing to a test environment, is often more complicated to set up than a canary and does not adequately identify risk in stateful systems.[^sre-canary]

The same 2018 study found dark launches rarely used among its interviewees. One said the company lacked the necessary scale, and another saw no pressing need.[^schermann]

## How to adopt it

1. Build the new behavior into production releases with no user interface for it.[^fowler-dark]
2. Call it from the existing flow as you would when it is live, and do not show the result.[^fowler-dark]
3. Put the call behind a feature flag so it can be switched off in production.[^fowler-dark]
4. **Our reading:** check that the hidden call cannot write, charge or send anything.
5. Add the entry point once performance is acceptable.[^fowler-dark]

## How it goes wrong

- **The hidden call hurts real users.** It can slow the checkout and the whole site. A flag that switches it off limits the damage.[^fowler-dark]
- **Our reading:** the hidden call stays in place after the launch, and nobody remembers why the old path still calls two services.

## Problems it addresses

* `bad-release-hits-everyone`: The extra load of a new back-end feature can be measured before the feature is announced. (a study or report)[^fowler-dark]

## Problems it is named as not solving

* `user-needs-unknown`: **Our reading:** Users cannot tell the new behavior is there, so a dark launch says nothing about whether they want it.

## The rows the chooser weighs

* Fits `work-type=ongoing-product`: **Our reading:** The method needs existing user interactions that can call the new behavior.
* Strains `work-type=new-product`: **Our reading:** A product with no users yet has no real traffic to copy.

## Relations

* this confused-with [Canary release](canary-release.md): Some people say dark launch when they mean a canary, which shows the change to a few users.
* this used-with [Feature toggles](feature-toggles.md): A flag switches the hidden call off quickly if it hurts performance.

## Comparisons, combinations and tools

The catalog has none that names it.

## Sources

[^fowler-dark]: Martin Fowler (2020). [Dark Launching](https://martinfowler.com/bliki/DarkLaunching.html). Primary source, accessed 2026-12-27.

[^schermann]: Gerald Schermann, Jürgen Cito, Philipp Leitner, Uwe Zdun, Harald C. Gall (2018). [We're Doing It Live: A Multi-Method Empirical Study on Continuous Experimentation](https://eprints.cs.univie.ac.at/5953/1/paper-1.pdf). Field study or report, accessed 2026-12-27.

[^sre-canary]: Alec Warner, Štěpán Davidovič (2018). [Canarying Releases (Site Reliability Workbook, chapter 16)](https://sre.google/workbook/canarying-releases/). Field study or report, accessed 2026-12-27.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
