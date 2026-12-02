# PHRM2102 Pharmacology Revision

A browser-local revision checklist with therapeutic class, medication and physical process views. Open `index.html` to study offline with a local copy of the files, or visit the repository's GitHub Pages site. Checkboxes and the last medication are stored per browser. Use **Progress options** to export or restore a backup.

In **By medication**, use **Compare** to review the selected medicine alongside a medicine from the same class, another medicine or its class overview. The comparison draws on the same revision notes as the individual cards.

Use **Physical processes** to look up a term, follow its steps and see where a medicine class acts. Links in mechanism answers and class lists open the relevant context and let you return to your place. **Copy process link** shares the open process card and its medicine-class context.

## Edit and publish

- Edit the therapeutic areas, class names and medicines in `topics.js`. Reuse the same names wherever an item appears to keep a single mastery record.
- Edit class reference notes, medicine-specific additions and source links in `study-notes.js`. The order of the nine class answer fields is documented at the top of the file. The class label supplies the tenth answer.
- Edit the named interaction risks, optional notes and Product Information links in `interaction-notes.js`. Each row pairs an interacting medicine or product with its consequence. Keep priority risks visible as soon as the main answer opens.
- Edit priority adverse effects and precautions in `safety-notes.js`. Edit monitoring and counselling in `practice-notes.js`. Use medicine-specific entries for route, formulation or substantial risk differences. Reserve the inner dropdown for supporting detail.
- Edit process definitions, steps, linked terms and sources in `process-notes.js`. Use class names from `topics.js` for medicine contexts and keep process IDs stable for shared links.
- GitHub Pages serves the root of `main`. Push content changes to that branch to update the site. The app uses the same plain files online and offline.
- Keep the site URL, storage key, medicine and class IDs, and order of the ten study headings stable across content updates. Existing saved progress uses these identifiers.

The sample exam and the original shared checklist informed the topic list. Some examples are supplementary, and shared class notes are identified in the medication view. Confirm the exam scope with UQ course materials and check clinical details against the Australian Product Information. The site contains original revision notes.
