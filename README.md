# PMB Delight Team module: interactive prototype

Built 2026-11-10. It is a navigable demo of the CRM Delight Team module for PMB (DRA Comms Platform, `drap.powersmy.biz`), styled to match PMB's look. Its purpose is to collect stakeholder feedback before the requirements go to the PMB team. It contains demo data only and connects to no live system.

## Live URL

**https://jprvn.github.io/Dra-UI-Testing/** is public on the internet, with search indexing discouraged. It is an internal prototype with fictional customer data.

Publishing: every push to `main` in `jprvn/Dra-UI-Testing` runs `.github/workflows/pages.yml`. The workflow builds `src/` into one HTML file and redeploys it to the same URL in about a minute. Edit the files in `src/`, never the generated HTML.

## Version 2 (2026-12-02): profiling, wishes, AI, launch intelligence

Compared with live PMB on 2 Dec 2026. Each menu item and page header shows ● Live in PMB, ◐ Live and extended here, or ◆ Proposed.

- **Customer profile** on Customer 360. Workhall and ERP data are reused (occupation, company, designation, residence, grade, lead source, historical bookings). Fields can be captured at any touchpoint and carry source badges: Workhall · ERP · Confirmed · AI suggested.
- **Customer wishes** (new role, Rekha). Today / Upcoming / Pending / Missed / Completed, with a wish panel (context, call / WhatsApp, notes, optional light-touch prompts, opportunity hand-off with follow-up to the Delight member). The Delight Head monitor shows completion, on-time rate, interactions, profile enrichment and opportunities.
- **AI insights.** Suggestions from MCube calls / CallQC, Gallabox and Outlook, including historical communications, each with source reference, date, quote and confidence, plus Confirm or Dismiss. Confirming updates the profile, starts a referral, or raises a request for a concern. This extends the live "Spotted by PMB".
- **Launch intelligence** (Delight Head, CSMO, Admin). Pick a fictional launch, generate a ranked list (project fit, repeat, referral, corporate, evidence, next action) that respects 📵 preferences and open service concerns, export it, or assign outreach.
- **Referral tracking** now uses PMB's live stages, program, relation, consent, last contact / next follow-up and gone-quiet.
- ERP audit totals (567 referral bookings = 14.6%, 435 multi-booking, 161 cross-project, 42 employers with 5+) appear only as aggregate context.

Rollback: v1 stays online at https://jprvn.github.io/Dra-UI-Testing/v1/ and is tagged `v1.0`. To restore it, check out `v1.0` and push.

Demo additions:
1. **View as → Rekha.** Open a "Today" wish, log it with notes, fill one optional prompt, and tick "Mentioned someone looking for a home". A referral and a follow-up for the owner are created.
2. **View as → Delight Head.** Open Customer wishes → Head monitor.
3. **Customer 360 → Revathi Chandrasekar.** Review the profile with source badges and confirm an AI suggestion.
4. **Launch intelligence → DRA Aurelia → Generate.** Read the evidence column. Customers with open service concerns show **hold**.

## Open it locally


Double-click `PMB_Delight_Module_Prototype.html`. It opens in Edge or Chrome as a single file with no install. Fonts load from Google Fonts when online, and the page falls back to system fonts offline.

Demo changes and feedback persist in that browser's localStorage. **Reset demo data** in the yellow bar restores the sample records and keeps feedback.

## Demo script (about 15 minutes)

1. **View as → Rekha (Delight Member).** Dashboard (Working layer): KPI cards open filtered records, plus My queue, Today's schedule and Engagement today. Click **Send wish**.
2. **Customer 360 → Arvind Prasad.** Two bookings (909 tab), spouse number, ownership panel (owner, cover, RM read-only), journey tracker and a timeline that shows which member handled each item.
3. **Deepa Natarajan.** Rekha is covering for Varadharaj on leave (temporary cover), and history is unchanged.
4. **Activities.** The week strip, **New activity** (assign to someone else = activity-specific assignment), **Update** of a Registration (checklist) and a Joint Inspection (snags), and **Reassign** (activity only / temporary cover / owner change, the last two going for approval).
5. **Requests.** DLR-203 shows an L2 escalation. The external-ref column shows that PMB links ERP and Workhall tickets rather than replacing them.
6. **Referrals.** Performance tab, then the register. In REF-301, **Request payout** is available after booking.
7. **View as → Delight Backend.** Backend desk (greetings queue, appointments to confirm, checklists, payout verification, data gaps).
8. **View as → Delight Head.** Team console (member-wise), **Team monitor** (leave cover for a whole member, ownership register, SLA breaches), and **Approvals** (approve APR-0110 cover, APR-0111 owner change).
9. **View as → CRM Head / CSMO.** Final approval of referral payouts and customer exceptions (APR-0108, APR-0109). Everything else is read-only.
10. **Requirement map / Stakeholder feedback / Dev handover.** Record decisions, export CSV or JSON, and turn on **Dev notes** to see what needs PMB backend work.

## Consolidating feedback

Each browser keeps its own feedback. After demos, export JSON from **Stakeholder feedback** on each machine, then use **Import JSON** on one machine to merge (duplicates are skipped).

## Source

`src/` holds the source: `styles.css`, `data.js` (demo data), `requirements.js` (requirement map), `core.js`, `pages1.js` and `pages2.js`. Rebuild with `python -I build.py`. `serve.py` is an optional local preview server on 127.0.0.1:8765.

## Basis

- PMB was inspected read-only on 2026-11-10 (Home, Customers / Customer 360, Tickets, Next actions, Admin → Users and role definitions). Staff names and the existing "Delight Team" role come from PMB. Customers, units, BOF numbers and phone numbers are fictional.
- Delight workflow comes from the discussion minutes (Jeya Praveen V to the Delight Head) and the meeting transcript.
- Roles follow the user's instruction: Delight Head, Delight Member, Delight Backend, CRM Head / CSMO, Admin. The UI has three layers: Working, Monitoring and Approvals.

## Open questions (shown as "Pending confirmation" in the app)

- What does the Delight Backend role do? The prototype proposes duties for the Delight Head to confirm.
- Where do DOB and anniversary come from: ERP booking form or Workhall?
- What is the referral payout eligibility rule and amount, and which sales system receives referrals?
- Should JI snags be recorded in PMB or in ERP/Workhall? (Skylantis uses a separate app.)
- Can Gallabox registration WhatsApp groups be captured, and what is the official Delight number transition?
- What is the final ticketing workflow between ERP/customer portal tickets and PMB Tickets?
