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
- Adding my project logos and renaming Cluclip to Splice.
- Explaining testing, Git commands, and GitHub Pages deployment.
- Reviewing Lighthouse results.
- Helping write and organize documentation.

This assignment builds on my previous portfolio assignments, which
already included AI-assisted work. Earlier AI reports and evidence
belong to those separate submissions. This report records the
assistance received for Assignment 4.

I have used no other AI conversations or tools for Assignment 4 so far.

## Project Logos

I drew the Madar and Splice logos myself using Adobe before this
assignment. They were not generated using AI.

ChatGPT helped with the HTML and CSS used to display them in the
portfolio. It did not create or edit the logo images.

## Benefits and Challenges

AI helped me divide the work into small steps, review the existing
files, and plan tests for each change.

It identified that the uploaded JavaScript was missing the spaces-only
validation described in the previous documentation. It also helped
handle browser storage errors without stopping other interactions.

Some suggestions needed corrections. For example, I removed
`aria-pressed` because the theme button already changes its action
label. The README also needed Markdown formatting corrections.

I reviewed the suggestions and checked their behavior rather than
assuming that every suggestion was ready to use.

## Learning Outcomes

I practiced checking that documentation matches the actual code.

I learned how to combine repository search with language filtering
and sorting without making extra API requests.

I also practiced handling storage failures, improving keyboard
navigation, checking responsive layouts, reviewing Lighthouse results,
and deploying a static website using GitHub Pages.

## Responsible Use and Modifications

I reviewed the code suggestions and shared my revised versions in
this conversation.

My changes included:

- Field-specific contact validation messages.
- Clearing previous form feedback when submission starts.
- Theme-button existence checks and an initial theme variable.
- Search autocomplete settings and clearer accessible group labels.
- Comments explaining searching, filtering, sorting, and loading.
- Explicit search-field styling and reduced-motion handling.
- Skip-link typography and a reduced-motion-aware transition.
- Expanded and reorganized README content.

I applied the project-logo markup, renamed Cluclip to Splice, and
corrected the affected dark-theme CSS after review.

I reviewed and retained the technical documentation without changes.

I also reviewed the Lighthouse image-size recommendation and chose
to keep the existing logo files. The report recorded 100 in all four
categories, and further image optimization remains future work.

## Usage Log

All entries below relate to November 28, 2026.

| ID | Tool (model) | Date | Purpose | Files affected | What you changed and how you verified it |
|----|--------------|------|---------|----------------|------------------------------------------|
| C01 | ChatGPT (GPT-6.1 Sol Medium) | 2026-11-28 | Planning, prior-context retrieval, code review, suggestions, testing guidance, deployment guidance, and documentation | HTML, CSS, JavaScript, README, and documentation | Reviewed suggestions, shared revisions, and reported testing. The conversation also records corrections, decisions, and suggestions retained unchanged. |
| A01 | ChatGPT (GPT-6.1 Sol Medium) | 2026-11-28 | Restore spaces-only contact validation | `js/script.js` | Added field-specific messages, clearer comments, and clearing of previous feedback when submission starts. Reported passing checks for invalid input, corrections, valid feedback, retained values, and clearing feedback. |
| A02 | ChatGPT (GPT-6.1 Sol Medium) | 2026-11-28 | Handle unavailable theme storage | `js/script.js` | Added theme-button existence checks, an initial theme variable, and explanatory comments. Added then removed `aria-pressed` following review. Reported passing theme, persistence, and existing-interaction checks. |
| A03 | ChatGPT (GPT-6.1 Sol Medium) | 2026-11-28 | Simulate blocked browser storage | Temporary DevTools test only | Used the test snippet to make storage access throw a SecurityError before script execution. Reported that theme switching and other interactions continued working. The snippet is not application code. |
| A04 | ChatGPT (GPT-6.1 Sol Medium) | 2026-11-28 | Repository search HTML | `index.html` | Added `autocomplete="off"`, updated the control-group label and comment to include search, and adjusted formatting. Verified through subsequent search and layout checks. |
| A05 | ChatGPT (GPT-6.1 Sol Medium) | 2026-11-28 | Connect search with filtering and sorting | `js/script.js` | Added explanatory comments and integrated the search control into loading and initialization. Reported passing name and description search, capitalization and surrounding-space checks, combined controls, no-match feedback, and clearing search. |
| A06 | ChatGPT (GPT-6.1 Sol Medium) | 2026-11-28 | Search-field styling | `css/styles.css` | Added explicit sizing, padding, font, colors, border, transition, and reduced-motion handling. Reported passing checks for both themes, narrow layouts, keyboard focus, and search behavior. |
| A07 | ChatGPT (GPT-6.1 Sol Medium) | 2026-11-28 | Skip link and reduced-motion scrolling | `index.html`, `css/styles.css` | Added a comment, font styling, removal of the underline, and a transform transition disabled for reduced motion. Reported passing keyboard focus, activation, tab order, theme, and mobile checks. |
| A08 | ChatGPT (GPT-6.1 Sol Medium) | 2026-11-28 | Display existing logos and rename Cluclip to Splice | `index.html`, `css/styles.css` | Applied logo markup and styling, updated the project name and details identifiers, and corrected the dark-theme CSS after review. Reported passing logo, proportion, theme, mobile, details-button, and BA-gradient checks. |
| A09 | ChatGPT (GPT-6.1 Sol Medium) | 2026-11-28 | README draft and review | `README.md` | Expanded the introduction, features, setup guide, usage instructions, API explanation, testing tables, and future improvements. Requested a corrected Markdown version after review. The original draft and later revisions are preserved in the evidence. |
| A10 | ChatGPT (GPT-6.1 Sol Medium) | 2026-11-28 | Technical documentation | `docs/technical-documentation.md` | Reviewed and retained unchanged. The document describes the implementation, reported tests, Lighthouse measurements, deployment, and limitations. |
| A11 | ChatGPT (GPT-6.1 Sol Medium) | 2026-11-28 | AI usage report | `docs/ai-usage-report.md` | Draft provided for review. Final review, changes, and presentation-related updates must be recorded before submission. |

## Verification Summary

I reported passing manual checks in Google Chrome and Microsoft Edge
for theme switching, project details, repository controls, contact
validation, keyboard navigation, and responsive layouts.

Additional Chrome checks covered:

- Browser storage failures.
- Failed GitHub requests.
- Disabled controls during failure.
- Successful retry without duplicate cards.

The live website was checked for page loading, project logos, theme
switching, and GitHub repository loading:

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

These are local measurements, not deployed-site audit results.

A separate forced-timeout test has not been recorded.

## Presentation Assistance

Presentation preparation has not started at the time of this draft.
Any AI assistance with slides, a script, narration, or video editing
must be added before the final declaration and submission.

## Evidence Files

The final evidence ZIP will be named:

`202152670-baderalbarjas-assignment4-ai-evidence.zip`

It must contain the complete, unedited conversation and original
AI-generated artifacts.

### Conversation

- `conversations/C01-assignment4-chat.pdf`

Export the complete conversation after all work is finished.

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

These files preserve the original suggestions before my edits.
Later corrections and revisions are also recorded in C01.

The evidence folders, conversation export, and ZIP are kept outside
the GitHub repository.

## Declaration

Complete the final review and evidence check before signing this
declaration.

> I declare that this report and the attached evidence document all of my AI use in this assignment, with complete and unedited conversations, and that I understand and can explain all the code I submitted. I understand that undeclared AI use or a false declaration will be treated as plagiarism according to KFUPM regulations.

Name: Bader Barjas Albarjas  
Student ID: 202152670  
Date: 2026-11-28