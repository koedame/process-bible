---
type: Process
title: Quality Function Deployment
description: A Japanese method for carrying what customers need down into design targets, parts, processes and the work of each department, of which the House of Quality is one table.
x-pb-id: quality-function-deployment
x-pb-kind: standard
x-pb-layer: deciding-what
x-pb-aliases: [QFD, Hinshitsu Kino Tenkai]
x-pb-origin:
  by: [Yoji Akao, Shigeru Mizuno]
  year: 1965
  source: mazur-1994
x-pb-relations:
  - to: stage-gate
    type: used-with
    note: Glenn Mazur describes fitting the tools of Comprehensive QFD into the activities of Cooper's Stage-Gate® process.
  - to: hoshin-kanri
    type: used-with
    note: Mazur's account of ISO 16355 starts the voice of the business with strategic planning by hoshin kanri.
  - to: pdca-pdsa-cycle
    type: used-with
    note: Mazur reports that Mizuno's quality assurance system diagram lays out the steps of new product development as a PDCA cycle.
x-pb-solves:
  - problem: requirements-misread
    how: It translates what consumers demand into design targets and quality assurance points that are used through production.
    evidence: origin
    source: mazur-1994
  - problem: user-needs-unknown
    how: The Blitz form has the team visit customers where they are and translate their words into needs.
    evidence: origin
    source: mazur-2012
  - problem: scope-priority-fights
    how: The Blitz form ranks customer needs and carries the few most important ones through to the end.
    evidence: origin
    source: mazur-2012
x-pb-does-not-solve:
  - problem: stakeholder-feedback-late
    how: "Tables record what was learned about customers; they do not by themselves put a working product in front of them."
    evidence: reading
  - problem: dates-slip
    how: "Ranking needs does not by itself make the work fit the date. Mazur says Blitz QFD uses a Maximum Value table so that tasks for critical needs are not cut to meet schedules; the team still has to estimate and track them."
    evidence: reading
    source: mazur-2010
x-pb-fit:
  - when: { work-type: new-product }
    effect: fits
    why: Mazur presents it as a system for managing quality in new product development.
    evidence: origin
    source: mazur-2010
  - when: { team-count: several }
    effect: fits
    why: The QFD Institute says it ties what customers need to the work of design, engineering, marketing, manufacturing and service.
    evidence: origin
    source: qfdi-what
  - when: { audit: traceability-required }
    effect: fits
    why: A chain from customer need to design target to work control can show where a requirement went.
    evidence: reading
  - when: { customer-access: milestones-only }
    effect: strains
    why: The current practice Mazur teaches relies on visits to customers where they use or need the product.
    evidence: reading
    source: mazur-2017
  - when: { release-cadence: continuous }
    effect: strains
    why: Mazur says large classical matrices are not useful until completed, which suits frequent releases poorly.
    evidence: reading
    source: mazur-2012
x-pb-ai-era:
  status: re-evaluated
  summary: A preprint of December 2026 tests language model agents that use a house of quality to rank design decisions for aircraft.
  source: acdc-2026
x-pb-sources:
  - key: mazur-2017
    title: "Transitioning from JIS Q 9025 to ISO 16355 (23rd International QFD Symposium)"
    author: Glenn H. Mazur
    year: 2017
    url: https://static1.squarespace.com/static/5eb315d2b0e6914ba0419e47/t/5eb9f5795f22c75dffa4fbb8/1589245309034/mazur_2017_transitioning_from_jis_9025_to_iso_16355.pdf
    kind: primary
    accessed: 2026-12-27
  - key: mazur-2014
    title: "Driving QFD with ISO 16355 (26th Symposium on QFD)"
    author: Glenn H. Mazur
    year: 2014
    url: https://static1.squarespace.com/static/5eb315d2b0e6914ba0419e47/t/5eb9f3f4ecacd53d16e55199/1589244917806/mazur_2014_driving_qfd_with_iso_16355.pdf
    kind: primary
    accessed: 2026-12-27
  - key: mazur-2012
    title: "Blitz QFD: The Lean Approach to Product Development (ASQ World Conference on Quality and Improvement)"
    author: Glenn H. Mazur
    year: 2012
    url: https://static1.squarespace.com/static/5eb315d2b0e6914ba0419e47/t/5eb9f74aaee89f3e0efe3bd8/1589245791840/mazur_2012_blitz_qfd_as_lean_npd.pdf
    kind: primary
    accessed: 2026-12-27
  - key: mazur-2010
    title: "Integrating QFD into Phase-Gate Product Design"
    author: Glenn H. Mazur
    year: 2010
    url: https://static1.squarespace.com/static/5eb315d2b0e6914ba0419e47/t/5eb9f825c90dce0849b8f4df/1589245991492/mazur_2010_integrating_qfd_into_phase-gate_product_design.pdf
    kind: primary
    accessed: 2026-12-27
  - key: mazur-2005
    title: "Modern QFD in North America: 2005 Update (11th International Symposium on QFD)"
    author: Glenn H. Mazur
    year: 2005
    url: https://static1.squarespace.com/static/5eb315d2b0e6914ba0419e47/t/5eb9fc408d80961f40257959/1589247041112/modern_qfd_in_north_america_2005.pdf
    kind: primary
    accessed: 2026-12-27
  - key: mazur-1994
    title: "QFD for Small Business: A Shortcut through the 'Maze of Matrices' (Sixth Symposium on QFD)"
    author: Glenn H. Mazur
    year: 1994
    url: https://static1.squarespace.com/static/5eb315d2b0e6914ba0419e47/t/5eb9f1010189d12cbd9f3848/1589244163449/sme_qfd.pdf
    kind: primary
    accessed: 2026-12-27
  - key: qfdi-what
    title: "What is QFD?"
    author: QFD Institute
    year: n.d.
    url: https://www.qfdi.org/what-is-qfd
    kind: primary
    accessed: 2026-12-27
  - key: carnevalli-2004
    title: "Aplicação do QFD no desenvolvimento de produtos: levantamento sobre seu uso e perspectivas para pesquisas futuras (Gestão & Produção 11(1), in Portuguese)"
    author: [José Antonio Carnevalli, Andreza Celi Sassi, Paulo A. Cauchick Miguel]
    year: 2004
    url: https://www.scielo.br/j/gp/a/TTzrsvxCJ8WsC9x88xL4HLJ/?format=html&lang=pt
    kind: field
    accessed: 2026-12-27
  - key: griffin-hauser-1992
    title: "Patterns of Communication Among Marketing, Engineering and Manufacturing: A Comparison Between Two New Product Teams (Management Science 38(3), abstract)"
    author: [Abbie Griffin, John R. Hauser]
    year: 1992
    url: https://econpapers.repec.org/RePEc:inm:ormnsc:v:38:y:1992:i:3:p:360-373
    kind: field
    accessed: 2026-12-27
  - key: ettlie-johnson
    title: "Product Development Benchmarking Versus Customer Focus in Applications of Quality Function Deployment (Cornell eCommons)"
    author: [John E. Ettlie, Michael D. Johnson]
    year: n.d.
    url: https://ecommons.cornell.edu/server/api/core/bitstreams/2d4348ba-6e21-4c85-a842-3bdc38ec98d0/content
    kind: field
    accessed: 2026-12-27
  - key: acdc-2026
    title: "Aircraft Conceptual Design Chat (ACDC): An Agentic GraphRAG Framework Bridging Requirements and Design (arXiv preprint, abstract)"
    author: [Jinsu Ra, Sunwoong Yang, Namwoo Kang]
    year: 2026
    url: https://arxiv.org/abs/2612.40937
    kind: field
    accessed: 2026-12-27
  - key: voc-2026
    title: "Transforming the Voice of the Customer: Large Language Models for Identifying Customer Needs (arXiv preprint, version 2)"
    author: [Artem Timoshenko, Chengfeng Mao, John R. Hauser]
    year: 2026
    url: https://arxiv.org/abs/2503.01870
    kind: field
    accessed: 2026-12-27
x-pb-kit: quality-function-deployment
x-pb-reviewed: 2026-12-27
---
Quality Function Deployment (QFD) is a Japanese method for turning what consumers want into design targets and into quality checks used through production.[^mazur-1994] The House of Quality is one of its tables. Yoji Akao's "broadly defined" QFD covers the deployment of quality, technology, cost and reliability, and also the job functions that achieve quality.[^mazur-2010]

## At a glance

![A line steps down over time from a customer's words to work controls; the House of Quality spans one step, and technology, cost and reliability run alongside](quality-function-deployment.svg)

Time runs from left to right, and each step down restates the customer's need more concretely. The House of Quality links customer needs to functional requirements, which Japanese standards call quality characteristics.[^mazur-2017] The four-phase model cascades from it to parts, processes and production.[^mazur-2014] Comprehensive QFD also deploys technology, cost and reliability, each from its own starting point, linked through needs, functions, parts and processes.[^mazur-2014] **Our reading:** the value is the unbroken line, so a team can ask why a shop-floor check exists and follow it back to a customer.

## Words used here

| Word | What it means here |
|---|---|
| Deployment | **Our reading:** carrying something, such as a customer need, step by step into more concrete items. In software, the word usually means releasing to servers. |
| Quality characteristics | The name in Japanese standards for functional requirements.[^mazur-2017] |
| House of Quality | The table that links customer needs to functional requirements.[^mazur-2017] It is one of the tables of QFD, not the whole method.[^mazur-2010] |
| Voice of the customer | What customers say, which a team gathers, analyzes and translates into their true needs.[^mazur-2017] |
| Positive quality | Quality that makes things right, beyond preventing problems: in Mazur's words, "nothing wrong ≠ anything right".[^mazur-2012] |

## Where it comes from

Glenn Mazur, who translated works by Akao and Mizuno[^mazur-2010] and convened the ISO working group, dates the first published article to 1966.[^mazur-2017] That article was by K. Oshiumi.[^mazur-2017] Mazur also writes that Akao developed QFD from 1965 to 1967 with Katsuyo Ishihara of Matsushita Electric.[^mazur-1994] He credits its development to Shigeru Mizuno, Akao and other quality experts in Japan.[^mazur-1994] We did not read Akao's or Mizuno's own books; this page knows them through Mazur and other authors.

Mizuno applied the idea of "function" to the human functions that achieve quality: who does what, when, where, why and how.[^mazur-2010] Akao called that part "narrowly defined" QFD.[^mazur-2010] Mitsubishi Heavy Industries was the first to publish its use of the quality table, in 1972.[^mazur-2017]

A narrower form spread in the United States. The four-phase model, promoted in the 1980s to suppliers of auto parts who built to print, started at the House of Quality and went straight to parts and manufacturing.[^mazur-2014][^mazur-2010] It bypassed the design, function, technology, cost and reliability deployments.[^mazur-2014] Its first phase "has since become synonymous with QFD".[^mazur-2012]

ISO published ISO 16355-1 in 2015.[^mazur-2017] The series is titled "Applications of statistical and related methods to new technology and product development process".[^mazur-2017] In 2017 Mazur listed eight parts, some of them not yet published, on matters such as the voice of the customer, analysis, solution strategy and commercialization.[^mazur-2017] We did not read the standard. Mazur describes it as descriptive guidance built on Akao's comprehensive model, without "shall" requirements.[^mazur-2017]

## What it solves

- **Customer wants that get lost on the way to production.** Akao's definition, as Mazur gives it, carries consumer demands into design targets and quality assurance points.[^mazur-1994]
- **Only preventing defects.** Mazur writes that QFD was developed to assure positive quality, not only to prevent what is bad.[^mazur-2012]
- **Departments working from separate pictures.** In a Brazilian mail survey, users reported the most benefit in customer satisfaction, communication between functions, teamwork, and quality and reliability.[^carnevalli-2004] These are the users' own judgments. Most of them (60%) rated the overall results good or very good.[^carnevalli-2004]
- **Talk that goes up through managers.** A comparison of two matched teams, one using a phase-review process and one QFD, suggests QFD shifted communication inside the core team to direct, sideways contact.[^griffin-hauser-1992] We read the abstract only.

## What it does not solve

- **Contact outside the team.** In the same comparison, the QFD team communicated less on planning information and less with people in the firm outside the team.[^griffin-hauser-1992] The authors say this is positive if the team already has the information it needs, and a concern if it makes the team insular when it needs outside sources.[^griffin-hauser-1992]
- **Our reading:** poor input about customers. A matrix filled with the team's guesses gives precise-looking priorities for needs nobody observed.
- **Our reading:** proof that the product works. QFD sets targets and checks; building and testing against them is still to be done.

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| A new product | fits | Mazur presents it as a system for quality in new product development.[^mazur-2010] |
| Many departments must act on one need | fits | The QFD Institute says it ties what customers need to the work of design, engineering, marketing, manufacturing and service.[^qfdi-what] |
| A small business | fits | Mazur describes a small team that used a shortcut and laid out its framework in five two-hour sessions.[^mazur-1994] |
| Little time or staff | strains | Mazur says new uses in North America began to slow by the early 1990s, as downsizing made exhaustive studies hard.[^mazur-2005] |
| Every change needs a trail | fits | **Our reading:** the chain of tables can show where a requirement went. |
| Releases every few days | strains | **Our reading:** large matrices pay off only when finished, which a short cycle does not allow. |

## Strengths and weaknesses

- **Strength:** the full form is thorough. Mazur lists exhaustive coverage, reuse and fewer items falling through cracks as merits of the classical matrices.[^mazur-2012]
- **Strength:** it can be cut down. Mazur reports that Japanese companies rarely use the four-phase model and tailor QFD instead.[^mazur-2012] He also warns that tailoring takes deep understanding.[^mazur-2010]
- **Weakness:** size. Toyota's Lite Ace rust study, a reliability deployment, ran to 16 levels of matrices and took about two years.[^mazur-2012]
- **Weakness:** arithmetic on ranks. Mazur argues that multiplying ordinal scores such as 1-3-5 is invalid, and recommends ratio scales from the Analytic Hierarchy Process.[^mazur-2017][^mazur-2005]

Mazur was executive director of the QFD Institute and its workshop materials cover the forms he recommends, so read his comparisons with that in mind.[^mazur-2010][^mazur-2012]

## How it goes wrong

- **The matrix becomes the goal.** Mazur says classical matrices are exhausting and that teams risk giving up, with only a small part of the result actionable.[^mazur-2012] **Our reading:** the sign is weeks of scoring with no design decision.
- **The House of Quality is all there is.** Mazur says most practitioners attempt no more, though it holds only one of several necessary links.[^mazur-2012] In the Brazilian survey, 25% of users built only the quality matrix.[^carnevalli-2004] The authors concluded that this brings fewer benefits and worse ratings, but their comparison of benefits counts only four such firms.[^carnevalli-2004]
- **People stop.** A quarter of those who had used QFD in that survey had stopped.[^carnevalli-2004] Their reasons included unmet expectations (60%), implementation problems (40%) and a management decision (20%). The authors investigated this only briefly.[^carnevalli-2004]
- **Use goes unevaluated.** In the same survey, 45% of users did not evaluate the implementation.[^carnevalli-2004] Users called it a success in 30% of cases, partial in 35% and not a success in 15%.[^carnevalli-2004]
- **Benchmarking crowds out the customer.** In a study of 33 firms that had tried QFD, benchmarking other firms' development methods helped process improvement but hindered customer focus.[^ettlie-johnson] The sample was small, not random and self-reported, and the model explained only 5% of the variance in customer focus.[^ettlie-johnson]

The Brazilian survey had a response of about 21% from a non-random sample of Brazilian firms, with 20 firms using or starting to use QFD.[^carnevalli-2004] Its users named lack of experience, lack of team commitment and very large matrices as the main difficulties.[^carnevalli-2004]

## How to adopt it

Blitz QFD, the QFD Institute's lean form that Richard Zultner developed in the mid-1990s, uses tables and hierarchy diagrams in place of most matrices.[^mazur-2012] In outline:[^mazur-2012]

1. State the project's goals and choose the customer segments that matter most to them.
2. Visit those customers and map what they do.
3. Translate what they said and what you saw into needs, then have customers group them.
4. Rank the needs with the Analytic Hierarchy Process.
5. Carry only the top needs through to design and delivery, in a Maximum Value Table.
6. Add a matrix only where one is still needed.

Its costs are that the team starts fresh on the next run and may leave marginal items unchanged for now.[^mazur-2012]

**Our reading:** for a software team, start with one release and one kind of user. Write the top three needs, and for each a measurable target, the part of the system that carries it and the test that checks it. Keep the table short enough that someone reads it during the work.

## How it relates

Mazur has described putting the tools of Comprehensive QFD into the activities of the [Stage-Gate®](stage-gate.md) process.[^mazur-2010] His account of ISO 16355 starts the voice of the business with [hoshin kanri](hoshin-kanri.md).[^mazur-2017] Mizuno's quality assurance system diagram lays the steps of new product development out as a [PDCA cycle](pdca-pdsa-cycle.md).[^mazur-2010]

## What changes with AI

Mazur's 2017 table of ISO 16355 tools already names neural networks and artificial intelligence for satisfaction surveys and preference benchmarking.[^mazur-2017]

A preprint of December 2026 has language model agents use a house of quality to rank aircraft design choices; we read its abstract only.[^acdc-2026] Its authors report a median prediction error of 9.6% on jets and transport aircraft like its reference aircraft, and 43% on unmanned aircraft unlike them.[^acdc-2026] The abstract calls the first result competitive with a data-driven method, and gives that method 102% on the unmanned aircraft.[^acdc-2026]

Another preprint, on voice-of-the-customer work in general rather than QFD, found that language models fine-tuned on examples wrote customer needs at least as well as professional analysts.[^voc-2026] The foundation models without that training did substantially worse.[^voc-2026] The authors say the fine-tuned models cannot yet prioritize needs, and that checking machine-made affinity diagrams is still open.[^voc-2026]

**Our reading:** a model can draft needs, targets and links quickly, which removes some of the labor that made large matrices costly. It also makes it easy to fill a matrix that no one has argued over. Keep the customer visits, the ranking and the agreement between departments with people.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^mazur-2017]: Glenn H. Mazur (2017). [Transitioning from JIS Q 9025 to ISO 16355 (23rd International QFD Symposium)](https://static1.squarespace.com/static/5eb315d2b0e6914ba0419e47/t/5eb9f5795f22c75dffa4fbb8/1589245309034/mazur_2017_transitioning_from_jis_9025_to_iso_16355.pdf). Primary source, accessed 2026-12-27.

[^mazur-2014]: Glenn H. Mazur (2014). [Driving QFD with ISO 16355 (26th Symposium on QFD)](https://static1.squarespace.com/static/5eb315d2b0e6914ba0419e47/t/5eb9f3f4ecacd53d16e55199/1589244917806/mazur_2014_driving_qfd_with_iso_16355.pdf). Primary source, accessed 2026-12-27.

[^mazur-2012]: Glenn H. Mazur (2012). [Blitz QFD: The Lean Approach to Product Development (ASQ World Conference on Quality and Improvement)](https://static1.squarespace.com/static/5eb315d2b0e6914ba0419e47/t/5eb9f74aaee89f3e0efe3bd8/1589245791840/mazur_2012_blitz_qfd_as_lean_npd.pdf). Primary source, accessed 2026-12-27.

[^mazur-2010]: Glenn H. Mazur (2010). [Integrating QFD into Phase-Gate Product Design](https://static1.squarespace.com/static/5eb315d2b0e6914ba0419e47/t/5eb9f825c90dce0849b8f4df/1589245991492/mazur_2010_integrating_qfd_into_phase-gate_product_design.pdf). Primary source, accessed 2026-12-27.

[^mazur-2005]: Glenn H. Mazur (2005). [Modern QFD in North America: 2005 Update (11th International Symposium on QFD)](https://static1.squarespace.com/static/5eb315d2b0e6914ba0419e47/t/5eb9fc408d80961f40257959/1589247041112/modern_qfd_in_north_america_2005.pdf). Primary source, accessed 2026-12-27.

[^mazur-1994]: Glenn H. Mazur (1994). [QFD for Small Business: A Shortcut through the 'Maze of Matrices' (Sixth Symposium on QFD)](https://static1.squarespace.com/static/5eb315d2b0e6914ba0419e47/t/5eb9f1010189d12cbd9f3848/1589244163449/sme_qfd.pdf). Primary source, accessed 2026-12-27.

[^qfdi-what]: QFD Institute (n.d.). [What is QFD?](https://www.qfdi.org/what-is-qfd). Primary source, accessed 2026-12-27.

[^carnevalli-2004]: José Antonio Carnevalli, Andreza Celi Sassi, Paulo A. Cauchick Miguel (2004). [Aplicação do QFD no desenvolvimento de produtos: levantamento sobre seu uso e perspectivas para pesquisas futuras (Gestão & Produção 11(1), in Portuguese)](https://www.scielo.br/j/gp/a/TTzrsvxCJ8WsC9x88xL4HLJ/?format=html&lang=pt). Field study or report, accessed 2026-12-27.

[^griffin-hauser-1992]: Abbie Griffin, John R. Hauser (1992). [Patterns of Communication Among Marketing, Engineering and Manufacturing: A Comparison Between Two New Product Teams (Management Science 38(3), abstract)](https://econpapers.repec.org/RePEc:inm:ormnsc:v:38:y:1992:i:3:p:360-373). Field study or report, accessed 2026-12-27.

[^ettlie-johnson]: John E. Ettlie, Michael D. Johnson (n.d.). [Product Development Benchmarking Versus Customer Focus in Applications of Quality Function Deployment (Cornell eCommons)](https://ecommons.cornell.edu/server/api/core/bitstreams/2d4348ba-6e21-4c85-a842-3bdc38ec98d0/content). Field study or report, accessed 2026-12-27.

[^acdc-2026]: Jinsu Ra, Sunwoong Yang, Namwoo Kang (2026). [Aircraft Conceptual Design Chat (ACDC): An Agentic GraphRAG Framework Bridging Requirements and Design (arXiv preprint, abstract)](https://arxiv.org/abs/2612.40937). Field study or report, accessed 2026-12-27.

[^voc-2026]: Artem Timoshenko, Chengfeng Mao, John R. Hauser (2026). [Transforming the Voice of the Customer: Large Language Models for Identifying Customer Needs (arXiv preprint, version 2)](https://arxiv.org/abs/2503.01870). Field study or report, accessed 2026-12-27.
