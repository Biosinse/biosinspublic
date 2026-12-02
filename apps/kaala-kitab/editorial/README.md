# English vocabulary review

Source positions are one-based within a subsection. The immutable source bank is the JSON extracted from the application at main commit `a16e922dfc50810b188b2f241bce0b5b7549b91c`. Its SHA-256 is checked at build time. Saved attempts retain the questions and choices they were started with.

Read `progress.json` for the next pending batch. Each TSV contains authored questions keyed to source position. The A1 format is one-word substitution. Extend the compiler and question renderer for each new format before using it. Distinguish reconstructed practice from authenticated past papers. For printed sets preserve original order, answer keys and provenance. Resolve ambiguous readings against the source or record an explained quarantine before counting them as complete.

For each batch, read every source row, write its clue or context, check each of the three distractors against that sense, and supply a concise explanation. Review option form and length. `source-flags.json` records leads for inspection. A clean structural pass does not establish semantic correctness. Legacy eligibility holds count separately from final editorial quarantine. In the manifest, corrected entries count reviewed source positions with edited question text, and verified distractors count individual choices. Workstream statuses require independent evidence before closing.

Run `node scripts/english-audit.mjs`, `npm run build` and `npm test`. Inspect rendered questions in a real browser. Commit the batch and its updated manifest together, then write that content commit's actual SHA in the batch record and commit the checkpoint. Use a fast-forward update of the development branch. A subsequent run should first fill any missing SHA for a validated batch from its file history. Keep the PR in draft while acceptance work remains.

Question-format references include the SSC CGL Tier I response sheet for 19 April 2022, shift 1, and the Stenographer Grade C and D response sheet for 10 December 2024, shift 3. These inform instruction types. The TSV questions are newly authored.

- https://sscportal.in/sites/default/files/ssc-cgl-tier-1-paper-2021-held-on-19-april-2022-shift-1-english-medium.pdf
- https://www.sscadda.com/wp-content/uploads/multisite/sites/2/2024/12/17122851/eng-SSC-stneo-2024-T-1-English-Shift-3-10th-Dec.pdf
