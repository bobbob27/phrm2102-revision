# PHRM2102 Pharmacology Revision

A browser-local revision checklist for PHRM2102 and PHRM3101 with therapeutic class, medication and physical process views. Visit the site or serve a local copy on localhost for offline study. Checkboxes and the last medication are stored per course, browser and website address. Use **Progress options** within a course to export or restore its backup.

In **By medication**, use **Compare** to review the selected medicine alongside a medicine from the same class, another medicine or its class overview. The comparison draws on the same revision notes as the individual cards.

Use **Physical processes** to look up a term, follow its steps and see where a medicine class acts. The library starts with processes relevant to the current course, and search covers both courses. Links in answers and class lists open the process in the current course and let you return to your place. **Copy process link** shares the course, process and medicine-class context.

## Practice case studies

Open **Practice case studies** from the homepage or a course. Choose the course, topic and difficulty. The picker shows all available question formats by default. You can filter for selection, short answer or mixed papers. Multiple-choice questions show fixed options. Medicine lookup questions offer name search and a therapeutic-class filter. Compare written responses with the model answers and self-mark using the guide.

For a local trial, use Node 24 and pnpm. Run `pnpm install --frozen-lockfile`, then `pnpm preview` and open the printed address. Local revision-card examples demonstrate the formats while clinical case drafts go through verification. Run `pnpm test` and `pnpm test:browser` to verify the project. For browser tests, install Chromium with `pnpm exec playwright install chromium` or set `STUDY_BROWSER_CHANNEL` to an installed Chrome or Edge channel.

See the [case generation and release workflow](docs/case-studies.md).

## Edit and publish

Start with the [reference and release protocol](docs/reference-release-protocol.md). Classify each change before editing and fill in the pull request release record.

- Edit the therapeutic areas, class names and medicines in `topics.js`. Reuse the same names wherever an item appears to keep a single mastery record.
- Edit the PHRM3101 topic list and course notes in `phrm3101-data.js`. Courses can reuse the shared notes by using the same medicine and class names. Course notes take precedence over shared notes, and the course catalog limits search, Compare and progress to the selected course.
- Edit class reference notes, medicine-specific additions and source links in `study-notes.js`. The order of the nine class answer fields is documented at the top of the file. The class label supplies the tenth answer.
- Edit the named interaction risks, optional notes and Product Information links in `interaction-notes.js`. Each row pairs an interacting medicine or product with its consequence. Keep priority risks visible as soon as the main answer opens.
- Edit priority adverse effects and precautions in `safety-notes.js`. Edit monitoring and counselling in `practice-notes.js`. Use medicine-specific entries for route, formulation or substantial risk differences. Reserve the inner dropdown for supporting detail.
- Edit the shared process definitions, steps, linked terms and sources in `process-notes.js`. Use class names from either course for medicine contexts. Give a context an `answer` heading and a `note` to link from a specific study answer. Keep process IDs stable for shared links.
- Run the tests before publishing. GitHub Actions validates changes, builds the allowlisted static files with `pnpm build`, and publishes from `main` after validation passes. The staged revision and case study pages use the same static files on GitHub Pages and localhost.
- Keep the storage key, medicine and class IDs, and the order of the ten study headings stable. Existing saved progress uses these identifiers.

The checklist is an independent study aid. Include your own explanations and links to public sources. Get permission before publishing course materials, assessment questions, logos or other third-party material. Confirm the exam scope with official course materials and check medicine information against the Australian Product Information.

## Custom domain

1. Pick a name that makes the site's independence clear. Check similar names with [IP Australia](https://www.ipaustralia.gov.au/trade-marks/search-existing-trade-marks).
2. Secure the GitHub and domain registrar accounts with two-factor authentication. Give existing users time to export their progress while the old address still serves the checklist. Browser storage is tied to the website address.
3. [Verify the domain in the GitHub account](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/verifying-your-custom-domain-for-github-pages), then add it in the repository's Pages settings before pointing DNS at GitHub Pages. Keep the verification TXT record and use specific DNS records for the chosen hostnames. [GitHub Pages DNS setup](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site)
4. Enforce HTTPS once the certificate is ready. Check the old link, the new link and a process link. Test restoring an export at the new address before announcing it.

The HTML content security policy blocks page-initiated network connections, embedded frames and plugins, and restricts scripts and styles to the site's origin. GitHub Pages does not let this site set response headers for protections such as anti-framing. Use `https://pharmafterclass.com/` as the canonical address. Verify HTTPS separately for any alternate hostname before sharing it.
