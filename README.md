# Procurement Act dates

A free, single-page calculator for dates under the Procurement Act 2023.

![The standstill calculator counting working days over Christmas 2026, skipping weekends and bank holidays](screenshot.png)

It works out:

- the earliest lawful deadline for tenders or requests to participate (section 54)
- the end of standstill, day by day, and the first day a contract can be entered into (section 51)
- twelve notice deadlines, such as the contract details notice and the contract termination notice

Every UK bank holiday is counted. The Act treats a bank holiday in any part of the United Kingdom as a non-working day for every authority, so a holiday in Scotland or Northern Ireland moves an English standstill too.

## Use it

Open it here: https://louisleewarner-bit.github.io/procurement-act-dates/

To use it offline, download `index.html` and open it in a browser. Nothing you enter leaves your device: there is no server, no account and no tracking.

## What it does not do

- It is a working aid, not legal advice. Check the Act before you rely on a date.
- It does not cover devolved Scottish authorities, below-threshold contracts or time limits for legal claims.
- Its bank holiday dates run to 26 December 2029 and need refreshing as new holidays are announced.
- Three points that the Act and the guidance leave open are flagged where they arise: a tender deadline that lands on a non-working day, a contract award notice published on a non-working day, and whether a contract can be entered into the day after standstill ends or on the next working day.

## Where the rules come from

`RULES.md` records each rule with its section of the Act, a short quote and a link, as read on legislation.gov.uk and gov.uk on 22 December 2026.

## Checking it

`node tests.js` runs 29 date checks, including three worked examples from the official guidance.

## How it was made

Written with an AI assistant (Claude) from the Act and the government guidance, then tested against the official examples. Corrections are welcome: please open an issue.

## Licence

The code is free to use, change and share under the MIT licence: see [LICENSE](LICENSE). The bank holiday dates contain public sector information licensed under the Open Government Licence v3.0.
