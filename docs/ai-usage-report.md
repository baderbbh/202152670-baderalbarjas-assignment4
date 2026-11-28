# AI Usage Report — Assignment 4

## Student Information

- Name: Bader Barjas Albarjas
- Student ID: 202152670
- Course: SWE 363
- Assignment: 4 — Personal Web Application
- Date: November 28, 2026

## Tools Used and Use Cases

I used ChatGPT with GPT-6.1 Sol Medium.

I used it for:

- Understanding the requirements and planning the work.
- Retrieving available context from earlier assignment conversations.
- Reviewing the portfolio code and documentation.
- Suggesting fixes for form validation and theme storage handling.
- Adding repository search and related styling.
- Adding a keyboard skip link and reduced-motion support.
- Displaying my project logos and renaming Cluclip to Splice.
- Explaining testing, Git commands, and GitHub Pages deployment.
- Reviewing Lighthouse results.
- Helping write and organize documentation.
- Planning the presentation, drafting slide text, and generating slides.

This assignment builds on my previous portfolio assignments, which already included AI-assisted work. Earlier AI reports and evidence belong to those separate submissions. This report records the assistance received for Assignment 4.

I used only this ChatGPT conversation for AI assistance in Assignment 4.

## Project Logos

I drew the Madar and Splice logos myself using Adobe before this assignment. They were not generated using AI.

ChatGPT helped with the HTML and CSS used to display them in the portfolio and placed them in the generated slides. It did not create or edit the logo artwork.

I noticed that I had swapped the project logo filenames and corrected them so each project displays its own logo.

## Benefits and Challenges

AI helped me divide the work into small steps, review the existing files, and plan tests for each change.

It identified that the uploaded JavaScript was missing the spaces-only validation described in the previous documentation. It also helped handle browser storage errors without stopping other interactions.

Some suggestions needed corrections. For example, I removed `aria-pressed` because the theme button already changes its action label. The README also needed Markdown formatting corrections.

I reviewed the suggestions and checked their behavior rather than assuming that every suggestion was ready to use.

## Learning Outcomes

I practiced checking that documentation matches the actual code.

I learned how to combine repository search with language filtering and sorting without making extra API requests.

I also practiced handling storage failures, improving keyboard navigation, checking responsive layouts, reviewing Lighthouse results, and deploying a static website using GitHub Pages.

Preparing the presentation helped me organize how to explain the website, its implementation, and its limitations.

## Responsible Use and Modifications

I reviewed the code suggestions and shared my revised versions in this conversation.

My changes included:

- Field-specific contact validation messages.
- Clearing previous form feedback when submission starts.
- Theme-button existence checks and an initial theme variable.
- Search autocomplete settings and clearer accessible group labels.
- Comments explaining searching, filtering, sorting, and loading.
- Explicit search-field styling and reduced-motion handling.
- Skip-link typography and a reduced-motion-aware transition.
- Expanded and reorganized README content.

I applied the project-logo markup, renamed Cluclip to Splice, and corrected the affected dark-theme CSS after review.

I also corrected the swapped project logo filenames.

I reviewed and retained the technical documentation and generated presentation slides without changes.

I reviewed the Lighthouse image-size recommendation and chose to keep the existing logo files. The report recorded 100 in all four categories, and further image optimization remains future work.

AI-assisted drafts retained unchanged are identified in the usage log. Later corrections and report revisions are preserved in the complete conversation.

## Usage Log

All entries below relate to November 28, 2026.

| ID | Tool (model) | Date | Purpose | Files affected | What you changed and how you verified it |
|----|--------------|------|---------|----------------|------------------------------------------|
| C01 | ChatGPT (GPT-6.1 Sol Medium) | 2026-11-28 | Planning, prior-context retrieval, code review, suggestions, testing guidance, deployment guidance, documentation, and presentation assistance | HTML, CSS, JavaScript, README, documentation, and presentation slides | Reviewed suggestions, shared revisions, and reported testing. The conversation also records corrections, decisions, and suggestions retained unchanged. |
| A01 | ChatGPT (GPT-6.1 Sol Medium) | 2026-11-28 | Restore spaces-only contact validation | `js/script.js` | Added field-specific messages, clearer comments, and clearing of previous feedback when submission starts. Reported passing checks for invalid input, corrections, valid feedback, retained values, and clearing feedback. |
| A02 | ChatGPT (GPT-6.1 Sol Medium) | 2026-11-28 | Handle unavailable theme storage | `js/script.js` | Added theme-button existence checks, an initial theme variable, and explanatory comments. Added then removed `aria-pressed` following review. Reported passing theme, persistence, and existing-interaction checks. |
| A03 | ChatGPT (GPT-6.1 Sol Medium) | 2026-11-28 | Simulate blocked browser storage | Temporary DevTools test only | Used the test snippet to make storage access throw a SecurityError before script execution. Reported that theme switching and other interactions continued working. The snippet is not application code. |
| A04 | ChatGPT (GPT-6.1 Sol Medium) | 2026-11-28 | Repository search HTML | `index.html` | Added `autocomplete="off"`, updated the control-group label and comment to include search, and adjusted formatting. Verified through subsequent search and layout checks. |
| A05 | ChatGPT (GPT-6.1 Sol Medium) | 2026-11-28 | Connect search with filtering and sorting | `js/script.js` | Added explanatory comments and integrated the search control into loading and initialization. Reported passing name and description search, capitalization and surrounding-space checks, combined controls, no-match feedback, and clearing search. |
| A06 | ChatGPT (GPT-6.1 Sol Medium) | 2026-11-28 | Search-field styling | `css/styles.css` | Added explicit sizing, padding, font, colors, border, transition, and reduced-motion handling. Reported passing checks for both themes, narrow layouts, keyboard focus, and search behavior. |
| A07 | ChatGPT (GPT-6.1 Sol Medium) | 2026-11-28 | Skip link and reduced-motion scrolling | `index.html`, `css/styles.css` | Added a comment, font styling, removal of the underline, and a transform transition disabled for reduced motion. Reported passing keyboard focus, activation, tab order, theme, and mobile checks. |
| A08 | ChatGPT (GPT-6.1 Sol Medium) | 2026-11-28 | Display existing logos and rename Cluclip to Splice | `index.html`, `css/styles.css`, project logo files | Applied logo markup and styling, updated the project name and details identifiers, and corrected the dark-theme CSS after review. Reported passing logo, proportion, theme, mobile, details-button, and BA-gradient checks. Later noticed and corrected swapped logo filenames. |
| A09 | ChatGPT (GPT-6.1 Sol Medium) | 2026-11-28 | README draft and review | `README.md` | Expanded the introduction, features, setup guide, usage instructions, API explanation, testing tables, and future improvements. Requested and used a corrected Markdown version after review. The original draft and later revisions are preserved in the evidence. |
| A10 | ChatGPT (GPT-6.1 Sol Medium) | 2026-11-28 | Technical documentation | `docs/technical-documentation.md` | Reviewed and retained unchanged. The document describes the implementation, reported tests, Lighthouse measurements, deployment, and limitations. |
| A11 | ChatGPT (GPT-6.1 Sol Medium) | 2026-11-28 | AI usage report draft and revisions | `docs/ai-usage-report.md` | Reviewed and saved the initial draft, then requested a complete updated version covering presentation assistance and the logo correction. The original draft is preserved as A11, and later revisions are recorded in C01. |
| A12 | ChatGPT (GPT-6.1 Sol Medium) | 2026-11-28 | Presentation outline and slide text | Presentation content | Reviewed the suggested six-slide structure before requesting a generated deck. The original text is preserved as A12. |
| A13 | ChatGPT (GPT-6.1 Sol Medium) | 2026-11-28 | Generate presentation slides | `presentation/slides.pdf` | Reviewed and retained the generated slides unchanged. Recorded a 6:58 presentation video and uploaded it to GitHub. The original generated deck is preserved as A13. |

## Verification Summary

I reported passing manual checks in Google Chrome and Microsoft Edge for:

- Theme switching and preference persistence.
- Project logos and expandable details.
- GitHub repository loading, search, filtering, and sorting.
- Contact form validation.
- Keyboard navigation and the skip link.
- Responsive layouts and both themes.

Additional Chrome checks covered:

- Browser storage failures.
- Failed GitHub requests.
- Disabled repository controls during failure.
- Successful retry without duplicate cards.

The live website was checked for page loading, project logos, theme switching, and GitHub repository loading:

https://baderbbh.github.io/202152670-baderalbarjas-assignment4/

### Lighthouse

A local mobile navigation audit on November 28, 2026 recorded:

| Category | Score |
|----------|------:|
| Performance | 100 |
| Accessibility | 100 |
| Best Practices | 100 |
| SEO | 100 |

| Metric | Result |
|--------|-------:|
| First Contentful Paint | 0.8 seconds |
| Largest Contentful Paint | 1.0 seconds |
| Total Blocking Time | 0 ms |
| Cumulative Layout Shift | 0 |

These are local measurements, not deployed-site audit results. Scores may vary depending on the browser, device, network, and testing conditions.

A separate forced-timeout test has not been recorded.

## Presentation Assistance

ChatGPT helped plan the presentation, draft slide text, and create a six-slide presentation using my existing project logos. It also suggested timing and a live-demo sequence.

I reviewed the generated slides and retained them unchanged. The slide text and generated deck are recorded as A12 and A13.

I recorded and uploaded a 6-minute, 58-second presentation video to GitHub.

## Evidence Files

The evidence ZIP is named:

`202152670-baderalbarjas-assignment4-ai-evidence.zip`

It must contain the complete, unedited conversation and original AI-generated artifacts listed below. These must be checked before submission.

### Conversation

- `conversations/C01-assignment4-chat.pdf`

Export the complete conversation after all work is finished, including the final report revisions and evidence checks.

### Original AI Artifacts

- `artifacts/A01-contact-validation.js.txt`
- `artifacts/A02-theme-storage.js.txt`
- `artifacts/A03-blocked-storage-test.js.txt`
- `artifacts/A04-repository-search.html.txt`
- `artifacts/A05-repository-search.js.txt`
- `artifacts/A06-repository-search.css.txt`
- `artifacts/A07-skip-link.html-css.txt`
- `artifacts/A08-project-logos.html-css.txt`
- `artifacts/A09-README.md.txt`
- `artifacts/A10-technical-documentation.md.txt`
- `artifacts/A11-ai-usage-report.md.txt`
- `artifacts/A12-presentation-slides.txt`
- `artifacts/A13-presentation-slides.pptx`

These files preserve the original AI suggestions before my edits. Some suggestions were reviewed and retained unchanged, as recorded in the usage log.

A05 includes all original JavaScript snippets and replacement instructions. A07 and A08 include the related HTML and CSS suggestions.

Later corrections and revisions are also recorded in C01.

The evidence folders, conversation export, and ZIP are kept outside the GitHub repository.

## Declaration

Complete the final review and evidence check before signing this declaration.

> I declare that this report and the attached evidence document all of my AI use in this assignment, with complete and unedited conversations, and that I understand and can explain all the code I submitted. I understand that undeclared AI use or a false declaration will be treated as plagiarism according to KFUPM regulations.

Name: Bader Barjas Albarjas  
Student ID: 202152670  
Date: 28-11-2026