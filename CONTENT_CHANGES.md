# Content Update Plan — Poster vs. Current Site

Source of truth: `event x 1.pdf` (SRM TRP Engineering College, Dept. of AI & DS — **IMAGINE X** poster)

## Final decisions (confirmed with user)

1. **Rename**: `INNOVATE X` → **`IMAGINE X`** everywhere (navbar, footer, loading screen, page title/meta, hero heading).
2. **College branding**: Skip — no SRM logo, NAAC badge, or department credit line on the site.
3. **Duration**: Single-day Ideathon — drop the "24 Hours" framing.
4. **Venue**: `SRM TRP Engineering College` (no specific hall) — can be refined later.
5. **Registration badge**: Keep "Open Now" wording.
6. **Prizes / real numbers** (overrides the poster's "Top 2 Teams" — this is the authoritative figure):
   - Top **3** teams win: 1st ₹2,000 · 2nd ₹1,500 · 3rd ₹1,000 · Prize pool ₹4,000+
   - Initial registration is **free**; only **shortlisted** teams pay **₹100/team**
   - Teams must submit their own project idea/abstract, used to shortlist
   - "Statistics" section repurposed to show these real prize/fee numbers (Prize Pool, Winning Teams, 1st Prize, Shortlist Fee) instead of the old fabricated participant/idea counts. Nav label changes from "Statistics" to "Prizes".
   - Full 1st/2nd/3rd breakdown + registration process notes added as text in the Registration section.
7. **Download PPT Template button**: Add now in the Registration section (submission-adjacent), wired to a placeholder for now — file/link to be supplied later.
8. **Hero visual**: Keep the current abstract Spline animation — no change to visuals, text only.
9. **Features cards (About section)**: Replace the two invented cards with the poster's three real bullets — Discover cutting-edge innovations / Network with industry leaders / Experience live demos and workshops.
10. **Coordinators**: Replace all 4 fictitious entries with the 3 real ones from the poster (Vignesh N, Srijan Santhosh, Sujitha M), role "Student Coordinator" for all three.
11. **Domains**: No change — poster doesn't list tracks either, keep "To Be Updated Soon".

---

## 1. Event identity

| Field | Current site | Poster says | Action |
|---|---|---|---|
| Event name | `INNOVATE X` (navbar, footer, loading screen, metadata, everywhere) | **IMAGINE X** | ⚠️ Full rename needed across every file — see Q1 |
| Tagline | "Imagine Your Future" | "Imagine Your Future" | ✅ No change |
| Event type | not stated ("innovation sprint") | **Ideathon** | Update copy to say "Ideathon" instead of generic "innovation sprint" |
| Hook line | — | "Unleash the Future" | Not currently used anywhere — could add as a badge/eyebrow |
| Headline | — | "Innovate. Connect. Inspire." | Not currently used — could replace/augment hero subtext |
| College | Not mentioned anywhere on site | SRM TRP Engineering College (Autonomous), Approved by AICTE New Delhi, Affiliated to Anna University Chennai, SRM Nagar, Near Samayapuram, Trichy – 621105 | ⚠️ Not on site at all today — see Q2 |
| Organizing dept | Not mentioned | Department of Artificial Intelligence and Data Science | ⚠️ Not on site at all today — see Q2 |

## 2. Event details

| Field | Current site (`lib/site-data.ts`) | Poster says | Action |
|---|---|---|---|
| Date | `December 12, 2026` | **12th August 2026** | ❌ Mismatch — update to Aug 12, 2026 |
| Time | `09:00 AM IST` | Not printed on poster | Keep 09:00 AM IST unless you have the real start time |
| Venue | `Main Auditorium, Innovation Campus` | SRM TRP Engineering College (no specific hall named) | Update to real venue — see Q3 |
| Duration | `24 Hours` | Not stated (poster calls it an "Ideathon", not a 24h hackathon) | ⚠️ Confirm actual duration — see Q4 |
| Team size | `2–4 Members` | **2–4 Members** | ✅ No change |
| Registration status | `Open Now` | "Early Bird Tickets Available" | Update wording / add early-bird mention — see Q5 |

## 3. Statistics section

Current site shows: 500+ Participants, 3 Top Awards, 1 Ideation Sprint, 50+ Ideas Submitted.

The poster doesn't provide any of these numbers, and "3 Top Awards" conflicts with the poster's "**Prizes for Top 2 Teams**". These stats look like placeholder/demo data.
→ See Q6 — need real numbers, or should this section be removed/replaced with what the poster actually promises (Top 2 team prizes, e-certificates for all participants)?

## 4. About / Features cards

Current site has two generic feature cards: "Interdisciplinary Teams" and "Mentorship from Domain Experts" (not sourced from the poster).

Poster instead lists three concrete draws:
- Discover cutting-edge innovations
- Network with industry leaders
- Experience live demos and workshops

Proposed: replace the two current cards with these three poster bullets (matches source material instead of invented copy).

## 5. Prizes (new section?)

Poster has a dedicated prizes strip: **Prizes for Top 2 Teams** + **E-Certificate for all participants**. The current site has no prizes section at all.
→ See Q7.

## 6. Coordinators

| Current site (fictitious) | Poster (real) |
|---|---|
| Aarav Mehta — Student Coordinator — +91 98765 43210 | Vignesh N — 79049 48904 |
| Isha Sharma — Student Coordinator — +91 98765 11223 | Srijan Santhosh — 8754186474 |
| Rohan Nair — Student Coordinator — +91 99887 66554 | Sujitha M — 90926 83141 |
| Ananya Rao — Student Coordinator — +91 91234 55678 | *(only 3 listed on poster)* |

Action: replace all 4 with the real 3 names/numbers from the poster. Role label defaults to "Student Coordinator" for all three unless you specify otherwise.

## 7. Domains section

Site currently shows a placeholder "To Be Updated Soon" card. Poster does not list domains/tracks either.
→ No change needed unless you now have the actual domain list to add.

## 8. Branding / logos

Poster includes the SRM TRP Engineering College crest and a NAAC "A+" accreditation badge, plus a robot/astronaut hero illustration. The site currently uses an abstract Spline 3D scene instead of the poster's robot image, and has no college logo/accreditation badge anywhere.
→ See Q8.

---

## Open questions before I make any changes

1. **Rename**: Do you want the site's event name changed everywhere from "INNOVATE X" to "IMAGINE X" (navbar, footer, loading screen, page title, meta description, hero heading)?
2. **College/department branding**: Should the site display the college name, "Department of AI & Data Science presents", AICTE/Anna University/NAAC accreditation line, and full address (currently absent)? If yes, where — a top bar above the navbar, or in the footer?
3. **Venue**: Is there a specific hall/lab/auditorium at SRM TRP Engineering College I should list, or should venue just read "SRM TRP Engineering College, SRM Nagar, Near Samayapuram, Trichy – 621105"?
4. **Duration**: Is this a single-day Ideathon or does it still run 24 hours? What should the "Event Duration" field say?
5. **Registration status**: Keep "Open Now", or should the badge say something like "Early Bird Open" and should I add a distinct early-bird pricing/deadline detail if you have one?
6. **Statistics numbers**: Are 500+ participants / 50+ ideas submitted / etc. real figures I should keep, or are they placeholders I should replace/remove? What should replace "3 Top Awards" given the poster says top 2 teams win?
7. **Prizes section**: Do you want a new "Prizes" section added (Top 2 teams win, e-certificate for all participants), and do you have actual prize details (cash amount, sponsors, etc.) beyond what's on the poster?
8. **Hero visual**: Keep the current abstract Spline animation, or should I swap in something closer to the poster's robot/astronaut visual? Also — do you want the SRM college logo + NAAC badge displayed on the site?
9. **Coordinator roles**: Any different titles for Vignesh N / Srijan Santhosh / Sujitha M, or is "Student Coordinator" fine for all three?
