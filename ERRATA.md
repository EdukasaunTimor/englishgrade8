# Errata — Grade 8 English Student Book PDF

Running log of typos, omissions, and corrections spotted in `source/EL8 Student Manual - Book rev. 16 Nov 2026.pdf` while building the interactive PWA, to fix in the next print/PDF edition.

| # | Book Page (PDF Page) | Section / Lesson | Issue in PDF | Suggested Fix | Status in PWA |
|---|---|---|---|---|---|
| 1 | p. 176 (PDF p. 184) | P3 L27 — `3.27.1 Practice` | Option `A. Singazpore` has an extra `z`. | Change to `A. Singapore`. | Pending (lesson not yet converted) |
| 2 | p. 185 (PDF p. 193) | Resources — *English Sounds* (Alphabet table) | Cell `L · l` reads `red pepper, F`. | Change to `red pepper, L`. | Fixed |
| 3 | p. 217 (PDF p. 225) | Resources — *Word List: English → Tetun* | Missing `listen : rona` between `link : ligasaun` and `literal : literál`. | Insert `listen : rona`. | Fixed |
| 4 | p. 233 (PDF p. 241) | Resources — *Word List: Tetun → English* | `rona` is listed only as `rona : hear`. | Consider updating to `rona : hear, listen` to pair with `listen : rona`. | Fixed |
| 5 | p. 28 (PDF p. 36) | P1 L14 — `1.14.1 Speaking` | English says `Look at the ID card on page 210.` while Tetun says `iha pájina 208.` | Change Tetun line to `pájina 210` (Julio's ID card is on p. 210). | Fixed (interactive ID cards built in) |
| 6 | p. 29 (PDF p. 37) | P1 L14 — `1.14.2 Dialogue` | Missing period at end of `She’s from Covalima`. | Add period: `She’s from Covalima.` | Fixed |
| 7 | p. 199 (PDF p. 207) | Resources — *Answer Key* (`1.9.3`) | Answer #1 says `A` ("He is hungry."), whereas in `1.9.2` Mario is sad because his English grade is bad (`B`). | Change `1.9.3` #1 answer key to `B`. | Fixed |
| 8 | p. 188 (PDF p. 196) | Resources — *Audio Transcripts* (`1.9.2`) | Labeled `1.9.2 Dialogue`, while both the lesson (p. 18, PDF p. 26) and Answer Key (p. 199, PDF p. 207) label it `1.9.2 Listening`. | Change heading to `1.9.2 Listening`. | Fixed in audio catalog |
| 9 | p. 200 (PDF p. 208) | Resources — *Answer Key* (`1.21.4`) | Labeled `1.21.4 Dialogue`, while both the lesson (p. 43, PDF p. 51) and Audio Transcripts (p. 190, PDF p. 198) label it `1.21.4 Practice`. | Change heading to `1.21.4 Practice`. | Fixed in audio catalog |
| 10 | p. 193 (PDF p. 201) | Resources — *Audio Transcripts* (`2.14.3`) | Labeled `2.14.3 Dialogue`, while both the lesson (p. 91, PDF p. 99) and Answer Key (p. 204, PDF p. 212) label it `2.14.3 Vocabulary`. | Change heading to `2.14.3 Vocabulary`. | Fixed in audio catalog |
| 11 | p. 196 (PDF p. 204) | Resources — *Audio Transcripts* (`3.6.1`) | Labeled `3.6.1 Vocabulary`, while the lesson (p. 136, PDF p. 144) labels it `3.6.1 English sounds`. | Change heading to `3.6.1 English sounds`. | Fixed in audio catalog |
| 12 | p. 197 (PDF p. 205) | Resources — *Audio Transcripts* (`3.20.2`) | Labeled `3.20.2 Listening`, while both the lesson (p. 164, PDF p. 172) and Answer Key (p. 209, PDF p. 217) label it `3.20.2 Practice`. | Change heading to `3.20.2 Practice` (or align all three). | Pending (keep consistent with lesson) |
| 13 | p. 190 (PDF p. 198) | Resources — *Audio Transcripts* (`1.21.2` / `1.21.3`) | `1.21.3 Use a map` replays `1.21.2 Dialogue` ("Listen again"), so Audio Transcripts jumps directly from `1.21.2` to `1.21.4 Practice`. | Optional: add a short cross-reference note under `1.21.2`. | Fixed (`1.21.3` replays `1.21.2` audio) |
| 14 | p. 197 (PDF p. 205) | Resources — *Audio Transcripts* (`3.16.1`) | Labeled `3.16.1 Listening`, while the lesson (p. 156, PDF p. 164) labels it `3.16.1 Listen and Do`. | Align heading between lesson and Audio Transcripts (`3.16.1 Listen and Do` / `Listening`). | Pending |

---

## Additional Issues

Items outside the Student Book text itself — missing audio recordings and audio catalog / filename numbering mismatches discovered while cross-checking all 89 Audio Transcripts against `audio/*.mp3` and the master **Edukasaun Timor - Audio Catalog** sheet.

### Missing Audio Recordings (4 transcripts with no MP3 file yet)
| Book Page | Transcript | Notes |
|---|---|---|
| p. 191 | `2.1.3 English sounds` | No corresponding `K8-02-01-03` MP3 exists in `audio/` or the Audio Catalog. |
| p. 191 | `2.2.1 Language focus` | No corresponding `K8-02-02-01` MP3 exists in `audio/` or the Audio Catalog. |
| p. 196 | `3.4.1 Listening` | No corresponding `K8-03-04-01` MP3 exists in `audio/` or the Audio Catalog. |
| p. 197 | `3.16.1 Listening` | No corresponding `K8-03-16-01` MP3 exists in `audio/` or the Audio Catalog. |

### Renumbered Audio Files (Resolved in PWA; Catalog / Spoken Intros Still Use Older Codes)
All 7 tracks below were verified by listening to the actual MP3 recordings and are linked to the correct Student Book activities/transcripts in the PWA, but their filenames, Google Sheet catalog IDs, and spoken track-number intros still reflect earlier book numbering:

| Current Book Code | Audio File in `audio/` | Spoken Intro / Catalog Code | Status in PWA |
|---|---|---|---|
| `1.21.4 Practice` | `K8-01-21-03_Practice.mp3` | Announces `1.21.3 Practice` ("Start at the market…") | Linked to `1.21.4` |
| `A2.3 Dialogue` | `K8-01-21-04_Dialogue.mp3` | Announces `1.21.4 English for surveys` | Linked to `A2.3` |
| `1.27.4 Listening` | `K8-01-27-03b_Listening.mp3` | Catalog lists as `1.27.3 — Listening` | Linked to `1.27.4` |
| `2.4.1 Dialogue` | `K8-02-03-02_Dialogue.mp3` | Announces `2.3.2 Dialogue` ("Hi, Ana…") | Linked to `2.4.1` |
| `3.7.3 Practice` | `K8-03-07-01_Practice.mp3` | Announces `3.7.1 Practice` ("My math test was a piece of cake…") | Linked to `3.7.3` |
| `3.16.3 Listening` | `K8-03-16-02_Listening.mp3` | Announces `3.16.2 Listening` ("Are you from Dili?…") | Linked to `3.16.3` |
| `3.28.1 Reading` | `K8-03-27-03_Reading.mp3` | Announces `3.27.3 Reading: The Math Marathon` | Linked to `3.28.1` |
