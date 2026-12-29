# GAMP 5

`gamp-5` · framework · The whole effort · also called GAMP, Good Automated Manufacturing Practice, GAMP 5 Second Edition

ISPE's guide to validating computerized systems in regulated life sciences, with the effort set by risk and by the kind of software.

* This page as Markdown: https://process-bible.koeda.me/processes/gamp-5.md
* Origin: ISPE, 2008
* Starter kit: nothing to start: The guide is sold by ISPE and this page has not read it, so a kit built from other people's accounts could mislead a regulated team.
* With AI (changed): Two leads of the 2022 second edition report a new appendix on applying a controlled system life cycle to AI and machine learning.[^wyn-2023]

## Words used here

| Word | What it means here |
|---|---|
| GxP | The "good practice" rules of regulated pharmaceutical work, such as good manufacturing practice.[^pics-2007] |
| Validation | For a computerized system, records showing that it was specified for what its users need, and that it meets every requirement each time.[^who-2019] **Our reading:** it is wider than testing the code. |
| Qualification | Checks of a system against what was specified: design, installation, operation and performance.[^mhlw-2010] |
| Category | The class of a piece of software, such as non-configured, configured or custom, which affects how much is documented and tested.[^schaefer-2018][^mhlw-table] |

## What it solves

- **Deciding how much testing is enough.** In the second edition, the regulated company should set the type and level of assurance from its own need to show the system fits its use. That is matched to the risk its policies accept.[^wyn-2023]
- **Splitting the work with a supplier.** Higgins and Johner write that the GAMP 5 model sets out how quality assurance duties divide between the developer and the organization that installs, configures and uses the software.[^higgins-2023]
- **Having a method a regulator recognizes.** For a system already in development or use when it took effect, Japan's 2010 guideline asks for its qualification to be confirmed unless the earlier guideline, or another appropriate method, was followed.[^mhlw-2010] The ministry names the GAMP guide and the PIC/S guidance as examples of another method, and accepts others a company can explain as appropriate.[^mhlw-qa-2010]
- **Fitting systems of different sizes.** PIC/S wrote in 2007, about the guide of that time, that GAMP guidance is considered scalable from small and simple systems to large and complex ones.[^pics-2007]

## What it does not solve

- **The legal duty.** A 2018 paper notes that GAMP 5 is a guideline and not a regulation, so no one has to follow this method.[^schaefer-2018] EU GMP Annex 11 asks for validation justified by risk assessment and does not name GAMP.[^annex11-2011]
- **Systems that span categories.** PIC/S warned in 2007 that the predefined categories may be hard to apply to complex integrated systems, where several levels are combined. For critical systems it asks for a risk-based approach that considers the whole application.[^pics-2007]
- **Fast reconfiguration.** A 2022 paper argues that manual validation under the GAMP 5 V model does not suit equipment whose configuration changes repeatedly. The authors propose model-based testing and generated code, shown as a proof of concept.[^mccarthy-2022]
- **Our reading:** it does not tell you what risk your company accepts. Wyn and Watson leave that to the company's own policies, procedures and plans.[^wyn-2023]

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| Computerized systems that regulators inspect | fits | Japan's ministry names the GAMP guide as one example of an appropriate method for developing, verifying and operating systems already in development or use when its 2010 guideline took effect.[^mhlw-qa-2010] |
| Software delivered in iterations | fits | Two leads of the second edition say it fully supports iterative and incremental methods.[^wyn-2023] |
| Equipment software that is reconfigured often | strains | A 2022 paper calls the GAMP 5 V model rigid for this, citing repeated manual validation.[^mccarthy-2022] |
| A system that controls no manufacturing equipment | strains | Two authors from the firm VCA-Plus say GAMP 5 can seem "a bit complicated and overwhelming" there, given its history in equipment qualification and process validation.[^schaefer-2018] |
| Work outside regulated GxP | strains | **Our reading:** the documents exist to show regulators and quality units that a system fits its use. |

## Strengths and weaknesses

- **Strength:** documents outside ISPE point to it. PIC/S calls the GAMP guide a widely used industry standard where it discusses software quality and testing,[^pics-2007] and WHO's 2019 validation guidance lists GAMP 5 and several GAMP good practice guides as further reading.[^who-2019] The PIC/S remark predates GAMP 5, and neither document measures the guide's effect.
- Wyn and Watson write that the second edition encourages exploratory and other unscripted testing. Modern approaches may rely on records in automated tools instead of formal specification and test documents.[^wyn-2023]
- **Weakness:** the terms. The VCA-Plus authors argue that installation, operational and performance qualification, as a 1995 FDA glossary defines them, mostly do not apply to computerized systems. Part of the installation definition does. They would call user-site checks simply testing.[^schaefer-2018]
- **Weakness:** the V shape in design work. A 2025 paper on pharmaceutical equipment design says that in complex, multi-domain projects the V-model wants detail before implementation and does not model interfaces between parallel development paths.[^wolfle-2025]
- The same paper, citing an earlier overview, says late requirement changes made the model increasingly impractical and led to debates between suppliers and regulated companies that insisted on it.[^wolfle-2025] The second edition states that its approach is not inherently linear.[^wyn-2023]

## How to adopt it

**Our reading:** a small start has five steps. Read the guide itself before you write a procedure that cites it.

1. List your computerized systems and mark which affect patients, product quality or data.
2. For each one, write what you need it to do, in your own words.
3. Assess the risk of the whole system, then sort its parts by category and decide the effort for each.
4. Decide what the supplier's evidence covers, and test the rest against your requirements.
5. Keep the system under change control and review it periodically.

Step 3 draws on PIC/S advice for systems that span categories, and step 5 on WHO's call for periodic review.[^pics-2007][^who-2019]

## How it goes wrong

- **Ticking boxes.** Wyn and Watson still see ineffective practice, and name inertia, lack of experience and training, compliance-driven tick-box habits and a misguided fear that regulators are inflexible among the reasons.[^wyn-2023]
- **Critical thinking is hard to explain.** The same authors name explaining and illustrating it in practice as a challenge.[^wyn-2023]
- **Linear steps bolted onto Agile.** The second edition's Agile appendix does not advocate changing Agile for GxP, for example by adding duplicate and unnecessary linear V-model activities.[^wyn-2023]
- **Our reading:** the category is treated as the risk assessment. A team writes "category 4" and copies the document set, without asking which functions can harm patients, product quality or data. The sign is two systems with different risks and identical test plans.
- **Our reading:** the supplier's specification stands in for yours. A 2018 paper advises against using a vendor's requirements specification as your own, since it will not say enough about how you will use the system. Vendor documents can still give you a start.[^schaefer-2018]

## Problems it addresses

* `compliance-evidence`: **Our reading:** It ties specification and verification to a system life cycle, which gives a regulated company records it can show an inspector.
* `one-size-process`: **Our reading:** The second edition asks the regulated company to set the type and level of assurance activities by need and acceptable risk, so systems need not all get the same testing.[^wyn-2023]

## Problems it is named as not solving

* `slow-pipeline`: A 2022 engineering paper argues that equipment reconfigured again and again would be taken offline repeatedly for manual validation under the GAMP 5 V model. (a study or report)[^mccarthy-2022]

## The rows the chooser weighs

* Fits `audit=traceability-required`: **Our reading:** Japan's health ministry names the GAMP guide as one example of an appropriate method for developing, verifying and operating systems that were already in development or use when its 2010 guideline took effect.[^mhlw-qa-2010]
* Fits `requirements=evolving`: Two leads of the second edition write that it fully supports iterative and incremental (Agile) methods. (the proposer's own material)[^wyn-2023]
* Strains `release-cadence=continuous`: A 2022 paper on reconfigurable manufacturing equipment calls the GAMP 5 V model too rigid, because each change would bring manual validation again. (a study or report)[^mccarthy-2022]
* Strains `audit=none`: **Our reading:** The guide is written for regulated GxP systems, so outside that setting its documents may have no reader.[^wyn-2023]

## Relations

* this used-with [V-model (Vee model)](v-model.md): PIC/S guidance of 2007, describing GAMP 4, says the GAMP guide adopts a V framework and does not mandate it.
* this used-with [Iterative and incremental development](iterative-and-incremental-development.md): Two leads of the 2022 second edition write that its approach is not inherently linear and fully supports iterative and incremental methods.

## Comparisons, combinations and tools

The catalog has none that names it.

## Sources

[^wyn-2023]: Sion Wyn, Heather Watson (2023). [How Does The GAMP 5 Second Edition Update Look One Year Later?](https://www.pharmaceuticalonline.com/doc/how-does-the-gamp-second-edition-update-look-one-year-later-0001). Primary source, accessed 2026-12-27.

[^pics-2007]: PIC/S (2007). [Good Practices for Computerised Systems in Regulated “GXP” Environments (PI 011-3)](https://picscheme.org/docview/3444). Commentary, accessed 2026-12-27.

[^mhlw-2010]: Ministry of Health, Labour and Welfare, Japan (2010). [医薬品・医薬部外品製造販売業者等におけるコンピュータ化システム適正管理ガイドラインについて (guideline on computerized systems, in Japanese)](https://www.mhlw.go.jp/web/t_doc?dataId=00tb6573&dataType=1&pageNo=1). Commentary, accessed 2026-12-27.

[^mhlw-table]: Ministry of Health, Labour and Welfare, Japan (2010). [同ガイドライン 別紙2 カテゴリ分類表と対応例 (Attachment 2, category table and example responses, in Japanese)](https://www.mhlw.go.jp/web/t_doc?dataId=00tb6573&dataType=1&pageNo=2). Commentary, accessed 2026-12-27.

[^mhlw-qa-2010]: Ministry of Health, Labour and Welfare, Japan (2010). [医薬品・医薬部外品製造販売業者等におけるコンピュータ化システム適正管理ガイドラインに関する質疑応答集（Ｑ＆Ａ）について (questions and answers, in Japanese)](https://www.mhlw.go.jp/web/t_doc?dataId=00tb6574&dataType=1&pageNo=1). Commentary, accessed 2026-12-27.

[^who-2019]: World Health Organization (2019). [Good manufacturing practices: guidelines on validation](https://www.who.int/docs/default-source/medicines/norms-and-standards/guidelines/production/trs1019-annex3-gmp-validation.pdf). Commentary, accessed 2026-12-27.

[^annex11-2011]: European Commission (2011). [EudraLex Volume 4, Annex 11: Computerised Systems (revision 1)](https://health.ec.europa.eu/document/download/8d305550-dd22-4dad-8463-2ddb4a1345f1_en). Commentary, accessed 2026-12-27.

[^schaefer-2018]: Peter Schaefer, Debra Fontana (2018). [Validating R – Part of the Uphill Battle in the Pharmaceutical Industry](https://pharmasug.org/proceedings/2018/SI/PharmaSUG-2018-SI13.pdf). Field study or report, accessed 2026-12-27.

[^higgins-2023]: David C. Higgins, Christian Johner (2023). [Validation of artificial intelligence containing products across the regulated healthcare industries](https://arxiv.org/abs/2302.07103). Commentary, accessed 2026-12-27.

[^mccarthy-2022]: Damian McCarthy, Dermot McMorrow, Noel P. O’Dowd, Conor T. McCarthy, Eoin P. Hinchy (2022). [A Model-Based Approach to Automated Validation and Generation of PLC Code for Manufacturing Equipment in Regulated Environments](https://www.mdpi.com/2076-3417/12/15/7506). Field study or report, accessed 2026-12-27.

[^wolfle-2025]: Roland Wölfle, Irina Saur-Amaral, Leonor Teixeira (2025). [Case-Based Axiomatic Design Assistant (CADA): Combining Axiomatic Design and Case-Based Reasoning to Create a Design Knowledge Graph for Pharmaceutical Engineering](https://www.mdpi.com/2076-3417/15/3/1467). Field study or report, accessed 2026-12-27.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
