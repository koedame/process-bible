# Error budget policy

`error-budget-policy` · management-cycle · Delivery and operations · also called Error budget

A written agreement on what a team does when a service has used up the unreliability its reliability target allows.

* This page as Markdown: https://process-bible.koeda.me/processes/error-budget-policy.md
* Origin: Google SRE, 2015
* Starter kit: [Start an error budget policy](../kits/error-budget-policy.md)
* With AI (re-evaluated): DORA's 2024 report estimates lower delivery stability as AI adoption rises.[^dora-2024]

## Words used here

| Word | What it means here |
|---|---|
| SLO | Service level objective: the reliability target for a service. In Google's account, Product Management sets one for each quarter.[^risk] |
| Indicator | **Our reading:** a measurement of what users experience, on which a target is set. |
| Halt | In the example policy, to stop all changes and releases apart from the most urgent issues and security fixes.[^example] |
| Postmortem | **Our reading:** a written review of an incident and the actions that follow from it. |

## What it solves

- **No rule for when to stop shipping.** The example policy halts all changes and releases, apart from the most urgent issues and security fixes, when the budget for the last four weeks is exceeded.[^example]
- **Endless argument after each outage.** The example escalates disagreements about the budget or the required actions to the chief technology officer.[^example]
- **One large incident hidden in the average.** In the example, an incident that uses more than 20% of the four-week budget needs a postmortem with at least one top-priority action.[^example]

## What it does not solve

- **Our reading:** it does not prevent the defects that spend the budget. It reacts to them.
- **Agreement.** The workbook lists approval of the SLO by all stakeholders, and an organization-wide commitment to use the budget, as preconditions. The policy records the commitment; the people still have to make it.[^slos]
- **Punishment or blame.** The example states that the policy is not meant as a punishment for missing targets.[^example]

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| Releases go out continuously | fits | **Our reading:** there is a stream of changes to slow or stop. |
| A service with steady use | fits | **Our reading:** the measurements exist to compute the budget. |
| One delivery, then nothing | strains | **Our reading:** there are no later releases to hold back. |
| A new product with little traffic | strains | **Our reading:** a few failures swing the percentage widely. |

## Strengths and weaknesses

- **Strength:** developers manage their own risk, because a spent budget would stall their launch.[^risk]
- **Strength:** the rule can be written with exceptions. The example lets a team keep working on features after a company-wide network problem or a failure of another team's service that is already frozen.[^example]
- **Weakness:** outages outside the team's control still use the budget. The book says the number of releases may then fall for the rest of the quarter.[^risk]
- **Weakness:** a simple on/off rule is blunt. The book says that slowing releases, or rolling them back, as the budget nears zero is more subtle and effective.[^risk]

## How to adopt it

Steps 2 to 4 draw on the Site Reliability Workbook. Steps 1 and 5, on setting and revisiting the target, are our reading.

1. Define one indicator of what users experience, and a target for it.
2. Get the product owner, the developers and the people who run the service to accept the target.[^slos]
3. Write down what happens when the budget is spent, which changes are exempt, and who decides disputes.[^example]
4. Name the authors, reviewers, approvers, approval date and next review date in the document.[^slos]
5. Review the target when it stops matching what users need.

Measuring can start before releases are tied to the result. The Home Depot described regular reviews of its objectives across hundreds of services, with a budget that stops features named as its next step.[^cases]

Evernote uses the budget to allocate work: a month that misses the SLO helps set which fixes come first. Teams from Evernote and Google also review SLO performance every month.[^cases]

## How it goes wrong

- **Nobody can enforce it.** The book's mechanism depends on the SRE team having the authority to stop launches.[^risk]
- **Approval without agreement.** If the parties will not all agree to enforce the policy, the workbook says to iterate on the indicators and objectives until they do.[^slos]
- **Our reading:** the policy is waived each time it applies, until nobody expects it to hold.

## Problems it addresses

* `reliability-vs-features`: It says in advance when releases stop and reliability work starts. (the proposer's own material)[^example]
* `scope-priority-fights`: It names who decides when people disagree about the budget or what the policy requires. (the proposer's own material)[^example]

## Problems it is named as not solving

* `regressions`: **Our reading:** It says what to do after failures have used the budget and does not by itself stop defects from being written.
* `user-needs-unknown`: **Our reading:** It depends on a target for what users need and gives no method for finding that out.

## The rows the chooser weighs

* Fits `release-cadence=continuous`: **Our reading:** Frequent releases give the team something to slow down or stop.
* Fits `work-type=ongoing-product`: **Our reading:** A service in use produces the measurements the budget is computed from.
* Strains `release-cadence=single-delivery`: **Our reading:** There are no later releases to hold back.
* Strains `work-type=new-product`: **Our reading:** A service with little traffic gives a weak measure of its own reliability.

## Relations

* this part-of [Site Reliability Engineering](site-reliability-engineering.md): Google's SRE book introduces the error budget as the way SRE settles the conflict between release speed and stability.

## Comparisons, combinations and tools

The catalog has none that names it.

## Sources

[^risk]: Marc Alvidrez (2017). [Embracing Risk (Site Reliability Engineering, chapter 3)](https://sre.google/sre-book/embracing-risk/). Primary source, accessed 2026-12-27.

[^example]: Steven Thurgood (2018). [Example Error Budget Policy (The Site Reliability Workbook, appendix B)](https://sre.google/workbook/error-budget-policy/). Primary source, accessed 2026-12-27.

[^slos]: Steven Thurgood, David Ferguson (2018). [Implementing SLOs (The Site Reliability Workbook, chapter 2)](https://sre.google/workbook/implementing-slos/). Primary source, accessed 2026-12-27.

[^cases]: Ben McCormack, William Bonnell (2018). [SLO Engineering Case Studies (The Site Reliability Workbook, chapter 3)](https://sre.google/workbook/slo-engineering-case-studies/). Field study or report, accessed 2026-12-27.

[^dora-2024]: DORA (2024). [Accelerate State of DevOps Report 2024](https://dora.dev/research/2024/dora-report/2024-dora-accelerate-state-of-devops-report.pdf). Field study or report, accessed 2026-12-27.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
