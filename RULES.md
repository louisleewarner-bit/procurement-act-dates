# Procurement Act 2023: time rules for a date calculator

Read on the live web on 22 December 2026. Nothing below is from memory. Every item is marked VERIFIED (read today at the URL given) or UNVERIFIED.

Short quotes are kept under 15 words. "The Act" means the Procurement Act 2023. "The Regulations" means the Procurement Regulations 2024 (S.I. 2024/692).

## 0. Sources read and their status

| Source | URL | Status today |
|---|---|---|
| Act, whole text, latest revised | https://www.legislation.gov.uk/ukpga/2023/54/contents | Banner: "There are currently no known outstanding effects for the Procurement Act 2023." Text includes Part 5A (inserted by the Employment Rights Act 2025) and section 115A and Schedule 9A (inserted by the Regulations). |
| Act s.54 | https://www.legislation.gov.uk/ukpga/2023/54/section/54 | No outstanding effects. In force 24.2.2025. |
| Act s.50, s.51, s.53, s.123 | .../section/50, /51, /53, /123 | No outstanding effects. |
| Procurement Regulations 2024 | https://www.legislation.gov.uk/uksi/2024/692/contents | Banner: "There are outstanding changes not yet made by the legislation.gov.uk editorial team". So the revised text may be behind. The guidance mentions "the Procurement (Amendment) Regulations 2026", which I did not read. |
| Procurement (Wales) Regulations 2024 | https://www.legislation.gov.uk/wsi/2024/782/contents | No known outstanding effects. |
| Commencement No. 4 Regulations 2025 | https://www.legislation.gov.uk/uksi/2025/1316 | Read for ss.69 to 71. |
| Banking and Financial Dealings Act 1971 | https://www.legislation.gov.uk/ukpga/1971/80 | No known outstanding effects. |
| Guidance: Time Periods | https://www.gov.uk/government/publications/procurement-act-2023-guidance-documents-procure-phase/time-periods-html | Page says "Updated 15 December 2026". See section 8. |
| Guidance: Contract Award Notices and Standstill | https://www.gov.uk/government/publications/procurement-act-2023-guidance-documents-procure-phase/guidance-contract-award-notices-and-standstill-html | Read in full. |
| Other gov.uk guidance (assessment summaries, contract details notices, contract modifications, contract termination, contract performance notices, KPIs, payments compliance notices, contract payment information, pipeline notice, planned procurement notice, below-threshold, light touch, devolved contracting authorities, remedies, debarment, exclusions, electronic invoicing and payment, procurement termination notices, competitive tendering procedures, utilities, dynamic markets, direct award) | Under https://www.gov.uk/government/collections/procurement-act-2023-guidance-documents (each URL given where cited) | Read today, searched for every time period. |
| Bank holidays feed | https://www.gov.uk/bank-holidays.json | Read today. Covers 2021-01-01 to 2029-12-26. |

Important scope point: the Time Periods guidance page covers only section 54 (participation and tendering periods) and the planned procurement notice. It does not list the other notice deadlines. Those come from the Act and from the other guidance pages, cited one by one in section 5.

## 1. Definition of "working day"

VERIFIED. Act s.123(1). https://www.legislation.gov.uk/ukpga/2023/54/section/123

"Working day" means a day other than (a) a Saturday or Sunday, or (b) a day which is a bank holiday in any part of the United Kingdom under the Banking and Financial Dealings Act 1971.

Quote: "a bank holiday in any part of the United Kingdom"

So a bank holiday in ANY part of the UK is a non-working day for EVERY contracting authority, wherever it sits. An English council must skip 2 January, St Andrew's Day, St Patrick's Day, the Battle of the Boyne holiday and the Scottish first-Monday-in-August holiday.

Guidance agrees. VERIFIED. Standstill guidance para 45. Quote: "factor in all of the bank holidays in England, Wales, Scotland and Northern Ireland"

Calculator rule: non-working day = Saturday, Sunday, or any date in the union of the three divisions in bank-holidays.json. The union for 2025 to 2029 is 66 distinct dates.

Points to be aware of:

- VERIFIED from the 1971 Act, Schedule 1. Good Friday and Christmas Day are not listed for England and Wales or Northern Ireland (there they are common law holidays), but they ARE listed for Scotland. Because of "any part of the United Kingdom" they still count as non-working days for everyone. The union rule handles this.
- New Year's Day and the early May holiday in England, Wales and Northern Ireland, and special days such as Scotland's "World Cup bank holiday" on 15 June 2026, are appointed by proclamation under s.1(3) of the 1971 Act, so they are bank holidays "under" that Act. VERIFIED that s.1(3) gives that power. UNVERIFIED that each individual proclamation exists: I relied on the gov.uk feed for the dates.
- The standstill guidance footnote calls the statute the "Banking and Financial Dealings Act 1977". That is a typing error in the guidance. The Act says 1971.
- "Working day" is used in the Act only for: s.51 (standstill), s.62(6) (debarment standstill) and s.76 (modification standstill). Everything else is counted in plain days. VERIFIED by searching the whole Act text.

## 2. How periods are counted

There is NO general section in the Act on how periods of time are calculated. VERIFIED by searching the full Act text: the only rules are the words of each section plus the s.123 definition. There is no rule in the Act, the Regulations or the guidance that moves a deadline when a period counted in days ends on a non-working day.

### 2.1 Tendering period: counting starts the day AFTER

VERIFIED. Act s.54(5). https://www.legislation.gov.uk/ukpga/2023/54/section/54

Act: "tendering period" means the period beginning with the day following the day on which a contracting authority invites the submission of tenders as part of a competitive tendering procedure and ending with the day by which tenders must be submitted.

Quotes: "beginning with the day following the day on which a contracting authority invites" and "ending with the day by which tenders must be submitted"

Guidance (Time Periods para 19) words it as: "starts with the day after a contracting authority invites the submission of tenders". Same meaning.

Calculator rule: if the invitation (tender notice in an open procedure, or invitation to tender in a later stage) is on day D, day 1 is D+1 and the deadline day is the last day of the period. Earliest lawful deadline date = D + N calendar days, where N is the minimum from the table in section 3.

### 2.2 Participation period: counting starts the day AFTER

VERIFIED. Act s.54(5). Same URL.

Act: "participation period" means the period beginning with the day following the day on which a contracting authority invites the submission of requests to participate in a competitive flexible procedure and ending with the day by which those requests must be submitted.

Guidance (Time Periods para 15): "starts with the day after a contracting authority invites requests to participate"

Calculator rule: earliest lawful deadline date = D + N calendar days.

### 2.3 Standstill period: the day of publication IS day 1

VERIFIED. Act s.51(2). https://www.legislation.gov.uk/ukpga/2023/54/section/51

Quote: "eight working days beginning with the day on which a contract award notice"

Guidance (standstill para 44): "publication of the contract award notice is the first working day"

Calculator rule: working day 1 = the publication day (if it is a working day). Count 8 working days. The standstill ends at the end of working day 8.

### 2.4 Notice deadlines "before the end of the period of N days beginning with the day on which": the event day IS day 1

VERIFIED from the wording of ss.53, 69, 70, 71, 77, 80, 93 and from three official statements:

- Electronic invoicing guidance para 25: "day 1 is the day the contracting authority receives the invoice" and payment must be made before the end of day 30. https://www.gov.uk/government/publications/procurement-act-2023-guidance-documents-manage-phase/guidance-electronic-invoicing-and-payment-html
- Pipeline guidance para 12: 56 days from 1 April 2025 means by 26 May 2025.
- Contract payment information guidance para 16: 30 days beginning with 30 June 2026 means by 29 July 2026.

Calculator rule: last day to act = event date + (N minus 1) calendar days.

Wording difference to note: several guidance pages say "within 30 days of" the event. The Act says "beginning with the day on which". The Act governs. The dated examples in the guidance follow the Act (event day is day 1).

### 2.5 When a period in days ends on a non-working day

- Notice deadlines: no extension. VERIFIED. Contract details notices guidance para 22. Quote: "the period may end on a non-working day". https://www.gov.uk/government/publications/procurement-act-2023-guidance-documents-procure-phase/guidance-contract-details-notices-html . The pipeline example confirms it: 26 May 2025 was the Spring bank holiday and the guidance still gives 26 May as the deadline.
- Tendering and participation periods: UNCLEAR. Neither s.54 nor the Time Periods guidance says anything about a deadline that falls on a Saturday, Sunday or bank holiday. I found no rule that rolls it forward. On the wording of the Act a deadline on a non-working day meets the minimum. Suggested calculator behaviour: give the earliest lawful date and show a warning when it is a non-working day. That suggestion is mine, not an official rule.
- Periods in working days end on a working day by definition.

### 2.6 Other counting points that are not settled by the sources

- Time of day. The Act counts whole days. It does not say whether a noon deadline on day N satisfies "N days". The standstill guidance (para 44) suggests that if a notice goes out late in the afternoon the authority may wish to publish next morning or add a working day, to give "eight full working days". That is advice, not law.
- Contract award notice published on a non-working day. The Act says the period begins with the publication day, and the guidance assumes that day is working day 1. Neither says what happens if publication is on a Saturday, Sunday or bank holiday. Natural reading: working day 1 is the first working day on or after publication. UNVERIFIED as an official position.
- Qualifying planned procurement notice window (s.15(3)): "at least 40 days but not more than 12 months before the day". No official worked example. Natural reading: tender notice date minus planned procurement notice date must be 40 days or more, and the planned procurement notice must not be more than 12 months before the tender notice date. Exact boundary treatment is not illustrated anywhere I read.

## 3. Section 54: minimum participation and tendering periods

VERIFIED. https://www.legislation.gov.uk/ukpga/2023/54/section/54

All periods in section 54 are plain DAYS (calendar days), not working days.

### 3.1 Which circumstance wins

VERIFIED. s.54(3) and s.54(4). The period set "must equal or exceed the shortest minimum period specified" in any entry that applies to the circumstances. So when more than one row applies, the SHORTEST applicable minimum wins.

### 3.2 Participation period, s.54(3), exact wording of the table

| Circumstance | Minimum period |
|---|---|
| The contract being awarded is a light touch contract | No minimum period |
| The contracting authority considers there to be a state of urgency that means that a 25 day participation period is impractical | 10 days |
| Neither of the above circumstances apply | 25 days |

### 3.3 Tendering period, s.54(4), exact wording of the table, in the Act's order

| Entry | Circumstance | Minimum period |
|---|---|---|
| 1 | The contract being awarded is a light touch contract | No minimum period |
| 2 | The contract (a) being awarded is a utilities contract, or (b) is being awarded by a contracting authority that is not a central government authority, and is subject to a negotiated tendering period | No minimum period |
| 3 | The contract (a) being awarded is a utilities contract, or (b) is being awarded by a contracting authority that is not a central government authority, and tenders may be submitted only by preselected suppliers | 10 days |
| 4 | A qualifying planned procurement notice has been issued | 10 days |
| 5 | The contracting authority considers there to be a state of urgency that means any other applicable minimum tender period is impractical | 10 days |
| 6 | The contract being awarded is being awarded by reference to suppliers' membership of a dynamic market | 10 days |
| 7 | Tenders may be submitted electronically, and the tender notice and associated tender documents are all provided at the same time | 25 days |
| 8 | Tenders may be submitted electronically, but the tender notice and associated tender documents are not all provided at the same time | 30 days |
| 9 | Tenders may not be submitted electronically, but the tender notice and associated tender documents are all provided at the same time | 30 days |
| 10 | Tenders may not be submitted electronically, and the tender notice and associated tender documents are not all provided at the same time | 35 days |

Exactly one of entries 7 to 10 always applies, so it sets the default. Entries 1 to 6 can then shorten it.

### 3.4 Definitions in s.54(5) and s.15(3). VERIFIED

- "central government authority": meaning given in paragraph 5 of Schedule 1.
- "negotiated tendering period": a tendering period agreed between a contracting authority and pre-selected suppliers in circumstances where tenders may be submitted only by those pre-selected suppliers.
- "pre-selected supplier": a supplier that (a) has been assessed as satisfying conditions of participation before being invited to submit a tender as part of a competitive tendering procedure, or (b) in the case of a contract being awarded by reference to suppliers' membership of a dynamic market, is a member of that market.
- "qualifying planned procurement notice" (s.15(3)): a planned procurement notice published "at least 40 days but not more than 12 months before the day" on which the tender notice is published. https://www.legislation.gov.uk/ukpga/2023/54/section/15
- "State of urgency" is not defined in the Act (Time Periods guidance para 13).

### 3.5 Other s.54 rules. VERIFIED

- s.54(1): in setting any time limit the authority must have regard to nature and complexity, site visits, sub-contracting, modifications, and avoiding unnecessary delay. These are minimums, not targets.
- s.54(2): time limits "must be the same for each supplier".
- There are no maximum periods (Time Periods guidance para 5).
- Multiple tendering rounds: guidance para 21 says the minimum is "expected" to apply to each round, unless later tenders are simply updates, in which case a reasonable limit is set. That is guidance, not the Act.
- The tender notice must say whether the authority is relying on entry 2, 3, 4 or 5 (Regulations, reg. 18(2)(s) for the open procedure, with equivalents for other tender notices; the Wales Regulations say the same).

### 3.6 Act and guidance wording side by side

| Point | Act | Guidance (Time Periods para 20) |
|---|---|---|
| Entries 7 to 10 | "Tenders may be submitted electronically" | "tenders are submitted electronically" |
| Documents | "the tender notice and associated tender documents are all provided at the same time" | "all of the associated tender documents are provided at the same time as the tender notice" |
| Entry 6 | "awarded by reference to suppliers' membership of a dynamic market" | "awarded under a dynamic market" |
| Entry 3 | "tenders may be submitted only by preselected suppliers" | adds "(and they have not agreed to a shorter time period)" |
| Entry 2 and 3, who | "a contracting authority that is not a central government authority" | "non-central government authorities (such as local authorities, police forces)" |

No difference in the numbers.

## 4. Standstill on award

VERIFIED. Act s.51. https://www.legislation.gov.uk/ukpga/2023/54/section/51 . Guidance: https://www.gov.uk/government/publications/procurement-act-2023-guidance-documents-procure-phase/guidance-contract-award-notices-and-standstill-html

- Length: "mandatory standstill period" is eight WORKING days (s.51(2)).
- What starts it: publication of the contract award notice. The publication day is working day 1.
- Longer period: if the contract award notice provides for a longer standstill, that longer period applies (s.51(1)(b)). The last day of the standstill must be stated in the contract award notice (guidance para 43; Regulations reg. 27, "the end date of any standstill period").
- Earliest day to enter into the contract:
  - Act s.51(1): the authority "may not enter into a public contract before" the end of the standstill. On that wording the first permitted moment is the calendar day after working day 8.
  - Guidance para 45: "must not enter into the contract until working day nine".
  - These differ only when working day 8 is followed by a non-working day (for example working day 8 is a Friday: the Act's wording would allow Saturday, the guidance says the next working day). Safe calculator output: working day 9, with a note. The guidance tables label working day 9 "contract can be entered into".
- Before the contract award notice (competitive tendering under s.19): an assessment summary must go to each supplier that submitted an assessed tender (s.50(3), "Before publishing a contract award notice"). All summaries "must be provided to each supplier at the same time" (Regulations reg. 31(4)). No fixed gap between summaries and the notice: the guidance expects same day in most cases (assessment summaries guidance para 38).
- If proceedings are started and notified to the authority during the standstill, the contract cannot be entered into (s.101, automatic suspension).

### 4.1 Cases where the mandatory standstill does NOT apply, s.51(3), exact list

(a) awarded under section 41 by reference to paragraph 13 of Schedule 5 (direct award: extreme and unavoidable urgency);
(b) awarded under section 41 by reference to regulations under section 42 (direct award to protect life, etc);
(c) awarded under section 41 or 43 (direct award and switching to direct award) by a private utility;
(d) awarded in accordance with a framework;
(e) awarded by reference to a dynamic market;
(f) a light touch contract.

Also no standstill where no contract award notice is required at all (s.50(6)): a defence and security contract awarded under a defence and security framework, and a direct award of a user choice contract (Schedule 5 para 15). Below-threshold contracts are not public contracts, so s.50 and s.51 do not apply to them (guidance para 9 and Annex A).

Other direct awards (other Schedule 5 grounds, and switching to direct award under s.43 by an authority that is not a private utility) DO need the mandatory standstill (guidance Annex A).

### 4.2 Voluntary standstill, s.51(4) and (5). VERIFIED

For a contract within s.51(3), the authority may provide for a standstill in the contract award notice. If it does, it may not enter into the contract before that period ends, and the period "may not be less than a period of eight working days" beginning with the day the contract award notice is published.

### 4.3 Wording inconsistency in guidance

The direct award guidance (para 7(b)) says "a mandatory 8 day standstill". The Act and the standstill guidance say eight WORKING days. Use working days.

## 5. Every other time period found

All VERIFIED today against the Act text at https://www.legislation.gov.uk/ukpga/2023/54/section/N (replace N). "Incl." means the event day is day 1 (see 2.4), so last day = event date + (N minus 1).

| Event | Deadline or period | Days or working days | Section | Notes |
|---|---|---|---|---|
| Planned procurement notice, to count as "qualifying" | Published at least 40 days and not more than 12 months before the day the tender notice is published | Days, months | s.15(3) | Optional notice. Gives the 10 day tendering minimum. |
| Assessment summaries | Before the contract award notice is published. All at the same time | No number | s.50(3); reg. 31(4) | Guidance: provide "promptly" after the award decision. |
| Contract award notice | Before entering into a public contract | No number | s.50(1) | Starts the standstill. |
| Transparency notice (direct award) | Before awarding under s.41 or s.43 | No number | s.44(1) | Must come before the contract award notice. |
| Mandatory standstill | 8 working days beginning with the day the contract award notice is published | Working days | s.51(2) | See section 4. |
| Voluntary standstill on award | Not less than 8 working days, same start | Working days | s.51(5) | |
| Contract details notice, ordinary contract | Before the end of 30 days beginning with the day the contract is entered into | Days, incl. | s.53(1)(b) | Not private utilities. Not user choice direct awards. |
| Contract details notice, light touch contract | Before the end of 120 days beginning with the day the contract is entered into | Days, incl. | s.53(1)(a) | |
| Publish copy of contract over £5 million, ordinary | Before the end of 90 days beginning with the day the contract is entered into | Days, incl. | s.53(3)(b) | Not for devolved Welsh or transferred NI authorities (s.53(4)). |
| Publish copy of contract over £5 million, light touch | Before the end of 180 days beginning with the day the contract is entered into | Days, incl. | s.53(3)(a) | Same territorial carve-out. |
| KPIs (contract over £5 million) | Set at least three before entering into the contract; must be published | No number | s.52(1), (3) | Not frameworks, private utility contracts, concessions, light touch. |
| Procurement termination notice | "As soon as reasonably practicable after making the decision" | No number | s.55(2) | |
| Notify appropriate authority of exclusion | Before the end of 30 days beginning with the day the tender was disregarded or the supplier excluded, replaced or removed | Days, incl. | s.59(2) | |
| Notify of proceedings about an exclusion | Before the end of 30 days beginning with the day proceedings are commenced or determined | Days, incl. | s.59(5) | |
| Debarment standstill | 8 working days beginning with the day the Minister gives notice to the supplier | Working days | s.62(6) | For the Minister, not buyers. |
| Debarment appeal | Before the end of 30 days beginning with the day the supplier first knew or ought to have known | Days, incl. | s.65(2)(c) | |
| Payment of invoices (implied term) | Before the end of 30 days beginning with the day the invoice is received, or if later the day payment falls due | Days, incl. | s.68(2) | Same term implied into sub-contracts (s.73) and regulated below-threshold contracts (s.88). |
| Payments compliance notice | Before the end of 30 days beginning with the last day of a reporting period | Days, incl. | s.69(1) | Reporting periods end 31 March and 30 September. So last days are 29 April and 29 October. See unclear point U4. |
| Information about payments over £30,000 | Before the end of 30 days beginning with the last day of the quarter in which the payment was made | Days, incl. | s.70(2) | Quarters end 31 March, 30 June, 30 September, 31 December. Last days: 29 April, 29 July, 29 October, 29 January. In force 1 April 2026 except Welsh-regulated procurement. |
| Contract performance notice, KPI assessment | "At least once in every period of twelve months" during the contract, and on termination | Months | s.71(2) | In force 1 January 2026. |
| Contract performance notice, breach or poor performance | Before the end of 30 days beginning with the day s.71(5) first applies | Days, incl. | s.71(5) | Not light touch (s.71(6)). Not private utilities. |
| Contract change notice | Before modifying the contract | No number | s.75(1) | Exemptions in s.75(2) and (6). |
| Voluntary standstill on modification | Not less than 8 working days beginning with the day the contract change notice is published | Working days | s.76(2) | There is NO mandatory standstill for modifications. It applies only if the contract change notice provides for one. |
| Publish modification or modified contract (over £5 million) | Before the end of 90 days beginning with the day the qualifying modification is made | Days, incl. | s.77(1) | Not devolved Welsh authorities (s.77(3)). |
| Contract termination notice | Before the end of 30 days beginning with the day the public contract is terminated | Days, incl. | s.80(1) | "Terminated" includes expiry and discharge (s.80(3)). Not private utilities. |
| Below-threshold contract details notice | "As soon as reasonably practicable after entering into" the contract | No number | s.87(3) | Guidance (below-threshold para 41 to 42) says this "will usually mean" within 30 days for central government, 90 days otherwise, 120 days for light touch. Guidance only. |
| Below-threshold tender notice time limits | Must be reasonable and the same for each supplier | No number | s.87(6) | No minimum tendering period below threshold. |
| Pipeline notice | Before the end of 56 days beginning with the first day of the financial year (1 April) | Days, incl. | s.93(2) | Last day 26 May each year. Reporting period 18 months. |
| Dynamic market notices | "As soon as reasonably practicable" after establishing, modifying or ceasing | No number | s.39(3) to (5) | |
| Claims by suppliers | 30 days beginning with the day the supplier first knew or ought to have known | Days, incl. | s.106(2) | |
| Set-aside claims where no contract details notice, or of a modification | Earlier of that 30 days and 6 months beginning with the day the contract was entered into or modified | Days, months | s.106(1) | Court may extend, but not beyond 3 months from knowledge (s.106(4)). |

Guidance URLs for this table:
- Contract details notices: https://www.gov.uk/government/publications/procurement-act-2023-guidance-documents-procure-phase/guidance-contract-details-notices-html
- Assessment summaries: https://www.gov.uk/government/publications/procurement-act-2023-guidance-documents-procure-phase/guidance-assessment-summaries-html
- Contract modifications: https://www.gov.uk/government/publications/procurement-act-2023-guidance-documents-manage-phase/guidance-contract-modifications-html
- Contract termination: https://www.gov.uk/government/publications/procurement-act-2023-guidance-documents-manage-phase/guidance-contract-termination-html
- Contract performance notices: https://www.gov.uk/government/publications/procurement-act-2023-guidance-documents-manage-phase/guidance-contract-performance-notices-html
- Payments compliance notices: https://www.gov.uk/government/publications/procurement-act-2023-guidance-documents-manage-phase/guidance-payments-compliance-notices-html
- Contract payment information: https://www.gov.uk/government/publications/procurement-act-2023-guidance-documents-manage-phase/guidance-contract-payment-information-html
- Pipeline notice: https://www.gov.uk/government/publications/procurement-act-2023-guidance-documents-plan-phase/guidance-pipeline-notice-html
- Planned procurement notice: https://www.gov.uk/government/publications/procurement-act-2023-guidance-documents-define-phase/guidance-planned-procurement-notice-html
- Below-threshold: https://www.gov.uk/government/publications/procurement-act-2023-guidance-documents-define-phase/guidance-below-threshold-contracts-html
- Remedies: https://www.gov.uk/government/publications/procurement-act-2023-guidance-documents-procure-phase/guidance-remedies-html

Guidance wording slips to ignore: the contract details notices guidance para 22 says "The 30 or 90 (calendar) day period" where the Act's notice periods are 30 and 120 (90 is the contract-copy period). The light touch guidance says "within 120 days after the contracting authority has entered into the contract"; the Act says the period begins WITH the day of entry.

Sequence rule from guidance (contract termination para 27): if a contract ends before its contract details notice has been published, publish the contract details notice first, then the termination notice, both inside the 30 day termination window.

## 6. Territorial points that change a date

- Working day definition: no territorial variation. One UK-wide definition (s.123). VERIFIED.
- Section 54 minimum periods and the s.51 standstill: the same for England, Wales and Northern Ireland. I found no Welsh or Northern Ireland modification of s.51 or s.54 in the Act. VERIFIED by reading the sections. Welsh Government publishes its own guidance, which I did not read: UNVERIFIED whether it adds anything.
- Scotland. VERIFIED. s.2(5)(a) lists "a devolved Scottish authority" as an excluded authority, except for procurement within s.115A. Guidance (devolved contracting authorities para 24): "Devolved Scottish authorities are generally excluded from the application of the Act". https://www.gov.uk/government/publications/procurement-act-2023-guidance-documents-plan-phase/guidance-devolved-contracting-authorities-html . Scottish procurement legislation continues to apply to them. Reserved authorities operating in Scotland ARE under the Act.
- Scotland exception, s.115A and Schedule 9A. VERIFIED. If a devolved Scottish authority procures jointly with a non-Scottish authority or through a centralised procurement authority under a reserved, Welsh or NI arrangement, the Act applies without modification. If it calls off from such a framework or dynamic market on its own, only the Schedule 9A sections apply, with these date-relevant changes: s.51(3)(a) to (c) do not apply; s.53(3) to (5) do not apply (no duty to publish the contract copy); in s.54 the fourth entry (qualifying planned procurement notice, 10 days) does not apply. Sections 52, 69, 70, 71, 75 to 77, 87 and 93 are not in the Schedule 9A list, so those duties do not apply to such a call-off. Sections 50, 55, 59, 80, 101 (entry into a contract only), 106 and 123 are in the list. VERIFIED by reading the whole Schedule.
- Publication of contract copy over £5 million (90 or 180 days), s.53(3): does NOT apply to contracts awarded by a devolved Welsh authority or a transferred Northern Ireland authority (unless under a reserved procurement arrangement), nor to contracts awarded under a devolved Welsh or transferred NI procurement arrangement. s.53(4). VERIFIED. The 30 and 120 day contract details notice still applies.
- Publication of modifications (90 days), s.77: does not apply to contracts awarded by a devolved Welsh authority (unless under a reserved arrangement) or under a devolved Welsh procurement arrangement. s.77(3). VERIFIED.
- Contract change notices, s.75: do not apply to contracts awarded by a transferred Northern Ireland authority (unless under a reserved or devolved Welsh arrangement) or under a transferred NI arrangement. s.75(6)(d), (e). VERIFIED. So no s.76 voluntary standstill route there either, since that needs a contract change notice.
- Payments compliance notices, s.69: do not apply to a transferred Northern Ireland authority (s.69(6)(a)). For procurement regulated by the Welsh Ministers s.69 came into force on 1 April 2026; for others on 1 January 2026 (S.I. 2025/1316 reg. 2). VERIFIED.
- Information about payments, s.70: not for transferred Northern Ireland authorities (s.70(4)(d), (e)); commenced 1 April 2026 "other than in respect of a procurement regulated by the Welsh Ministers" (S.I. 2025/1316 reg. 2(2)(b)). VERIFIED. Whether and when it is commenced for Wales: UNVERIFIED.
- Pipeline notices, s.93: do not apply to private utilities or a transferred Northern Ireland authority (s.93(6)). VERIFIED.
- Below-threshold notifiable threshold, s.87(4): £12,000 for a central government authority that is not a devolved Welsh authority; £30,000 for a devolved Welsh central government authority and for everyone else. VERIFIED. This changes whether a notice is needed, not a date.
- Arrangement follows the establishing authority: an English authority calling off from a Welsh framework follows the Welsh rules (devolved guidance para 17). VERIFIED.

## 7. Worked examples with real dates in official sources

There is NO official worked example with real dates for a tendering period or a participation period. I searched the Time Periods guidance and 28 related guidance pages. The official dated examples that do exist:

### Example 1. Standstill over Christmas (standstill guidance para 47). VERIFIED

Contract award notice published Wed 19 Dec = WD1. Then Thu 20 Dec, Fri 21 Dec, Mon 24 Dec, Thu 27 Dec, Fri 28 Dec, Mon 31 Dec, Thu 03 Jan = WD8. Fri 04 Jan = WD9 "contract can be entered into".

Skipped: Christmas Day, Boxing Day, New Year's Day (all UK) and 2 January (Scotland only).

No year is given. 19 December is a Wednesday in 2018 and in 2029. Neither can be tested from the trimmed bank holiday file alone: the feed starts in 2021 and ends on 26 December 2029, so 1 and 2 January 2030 are missing. To test, add fixture holidays: 2018-12-25, 2018-12-26, 2019-01-01, 2019-01-02 (or the 2029 and 2030 equivalents). Those fixture dates follow from the guidance text, not from today's feed.

### Example 2. Standstill with no holidays (standstill guidance para 46). VERIFIED

WD1 Mon (publication), Tue, Wed, Thu, Fri, Mon, Tue, WD8 Wed, WD9 Thu "contract can be entered into". Weekdays only, no dates.

### Example 3. Pipeline notice (pipeline guidance para 12). VERIFIED

56 days beginning with 1 April 2025. Guidance: "within 56 days of April 1 2025, i.e. by 26th May 2025". Check: 1 April + 55 days = 26 May 2025. Note 26 May 2025 was a bank holiday and the date did not move.

### Example 4. Contract payment information (guidance para 16). VERIFIED

Quarter ending 30 June 2026, 30 days beginning with the last day of the quarter. Guidance: first publication "due by 29 July 2026". Check: 30 June + 29 days = 29 July 2026.

### Example 5. Claims time limit (remedies guidance paras 40 to 46). VERIFIED

Contract entered into 2 January, no contract details notice. Six month period beginning with 2 January ends 1 July. Supplier learns of the issue on 22 June: it has "only ten days (including the day it received the information)". Check: 22 June to 1 July inclusive is 10 days.

### Derived checks (computed by me from the Act's rules and today's feed, NOT official)

| Input | Expected |
|---|---|
| Contract award notice Mon 23 Nov 2026 | WD8 Thu 3 Dec 2026, WD9 Fri 4 Dec 2026 (30 Nov is St Andrew's Day, Scotland only) |
| Contract award notice Mon 6 Jul 2026 | WD8 Thu 16 Jul 2026, WD9 Fri 17 Jul 2026 (13 Jul is the Battle of the Boyne substitute day, Northern Ireland only) |
| Contract award notice Fri 18 Dec 2026 | WD8 Thu 31 Dec 2026, WD9 Tue 5 Jan 2027 (skips 25 and 28 Dec, 1 Jan, and 4 Jan which is Scotland's 2nd January substitute) |
| Tender notice 1 Dec 2026, 25 day minimum | Earliest deadline Sat 26 Dec 2026 (day 1 is 2 Dec). Falls on a non-working day: see 2.5 |
| Tender notice 11 Jan 2027, 25 day minimum | Earliest deadline Fri 5 Feb 2027 |
| Contract entered into 1 Dec 2026, ordinary contract | Contract details notice by 30 Dec 2026; contract copy (over £5 million) by 28 Feb 2027 |

## 8. What the 15 December 2026 update changed

VERIFIED from the gov.uk content API for the parent publication (https://www.gov.uk/api/content/government/publications/procurement-act-2023-guidance-documents-procure-phase).

The "Updated 15 December 2026" stamp on the Time Periods page is the stamp of the whole "Procure phase" publication. Every HTML page in that publication shows the same date. The change note for 15 December 2026 reads: "Added the document: National Security in Procurement: Policy Background and Threats" and "Updated the document: Guidance: Exclusions Annex 2: National Security Grounds".

Nothing in that note concerns time periods. The last change note naming the Time Periods document is 20 November 2025: "Added guidance links to the document: Guidance: Time Periods".

So: no period was changed by the 15 December 2026 update, as far as the published change history shows. Limit of this check: I could not compare the page text with an earlier copy, so I cannot rule out an unannounced edit. The numbers on the page match the Act as revised today.

Other pages carry their own publication's date: Plan phase 15 April 2026, Define phase 13 July 2026 (thresholds from 1 January 2026), Manage phase 20 July 2026.

## 9. Bank holiday data

The dates are embedded in index.html. Source https://www.gov.uk/bank-holidays.json read 22 December 2026.

- Same JSON shape as the feed: three keys (england-and-wales, scotland, northern-ireland), each with "division" and "events" (title, date, notes, bunting).
- Trimmed to events dated 2025-01-01 onwards. The feed itself starts at 2021-01-01.
- Last covered date: 2029-12-26 (Boxing Day) in all three divisions.
- Counts from 2025: England and Wales 40, Scotland 46, Northern Ireland 50. Union of distinct dates: 66.
- Any calculation that runs past 26 December 2029 is unreliable: 1 and 2 January 2030 are not in the feed.
- The feed can change. Special days are added by proclamation (the 2026 file already has Scotland's "World Cup bank holiday", 15 June 2026). An offline calculator needs a refresh routine and should show the data date.

## 10. Things that are unclear, stated exactly

- U1. Tendering or participation deadline on a non-working day. No rule found in the Act, Regulations or guidance. Not stated either way.
- U2. Earliest contract date: Act wording gives the calendar day after working day 8; guidance says working day 9. They differ when working day 8 is followed by a non-working day.
- U3. Contract award notice (or contract change notice) published on a non-working day: not addressed.
- U4. Payments compliance notices, first reporting period. The guidance (para 11) says the first reporting period "starts 1 October 2025 and ends 31 March 2026". The commencement regulations bring s.69 into force on 1 January 2026, and s.69(3)(a) says the first period begins with the day the section comes into force. Both end on 31 March 2026, so the first deadline (29 April 2026) is the same, but the start date differs between the two sources. I did not resolve this.
- U5. Time of day is not addressed by the Act. Guidance only advises giving full working days.
- U6. Exact boundary of the "at least 40 days but not more than 12 months" window in s.15(3): no official example.
- U7. The Procurement Regulations 2024 page has an "outstanding changes" banner, and the guidance cites the Procurement (Amendment) Regulations 2026, which I did not read. I found no time period in the Regulations other than reg. 31(4) (assessment summaries at the same time) and the payment-day counting in reg. 38, so the risk to dates is low, but it is not nil.
- U8. Welsh Government guidance and any Wales-only commencement of s.70 were not read.
