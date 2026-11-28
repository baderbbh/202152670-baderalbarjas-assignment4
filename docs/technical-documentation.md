# Technical Documentation — Assignment 3

## Overview

This portfolio builds on Assignments 1 and 2 using HTML, CSS, and
JavaScript. Assignment 3 adds GitHub API integration, combined repository
filtering and sorting, stronger contact validation, and error recovery.

## File Organization

| File | Responsibility |
|------|----------------|
| `index.html` | Semantic sections, project cards, form, and repository controls |
| `css/styles.css` | Responsive layouts, themes, focus indicators, and transitions |
| `js/script.js` | Event handlers, validation, state, API requests, and rendering |
| `assets/images/favicon.svg` | BA browser-tab icon |

## GitHub API Integration

The application requests:

https://api.github.com/users/baderbbh/repos?per_page=100&sort=updated&direction=desc

The request loads up to 100 public repositories. Pagination beyond that
first page is not implemented.

### Request Flow

1. Disable the filter and sort controls.
2. Display the loading message and clear previous cards.
3. Mark the results container as busy using `aria-busy`.
4. Start a fetch request with a ten-second abort timer.
5. Check the HTTP response status and confirm the JSON is an array.
6. Exclude entries without string name and URL fields.
7. Store the repositories, populate languages, and apply the controls.
8. Enable the controls after successful rendering.
9. Clear the timer and busy state when the operation finishes.

Failed requests display an error message and a retry button.
Timeouts display a separate message. Controls remain disabled after
failure and are enabled after a successful retry.

### Rendering

`renderRepositories()` creates cards using DOM methods and
`textContent`. Each card contains a linked name, description, and language.

Missing descriptions and languages receive fallback text. Links open in
a new tab with `rel="noopener noreferrer"`.

Cards are assembled in a document fragment and inserted using
`replaceChildren()`, preventing duplicate results.

## Filtering and Sorting

`populateLanguageFilter()` uses a `Set` to collect unique language names.
Repositories without a language are grouped under “Not specified.”

`applyRepositoryControls()` filters the stored repositories and then sorts
the resulting array. The original fetched array remains unchanged.

Available sorting rules are:

- Recently updated: `updated_at`, newest first.
- Name: alphabetical order using `localeCompare()`.
- Most stars: `stargazers_count`, highest first.

Equal star counts or update timestamps use alphabetical order as a
tie-breaker. The status message reports the visible and loaded counts.

Filtering and sorting reuse data in memory without additional requests.

## State Management

- Theme preference is stored in `localStorage` and restored on page load.
- Theme button text and its accessible label reflect the available action.
- Repository data is stored in the `githubRepositories` array.
- Language and sorting selections control the displayed results.
- Selections are retained during retry when still available.
- Filter and sort selections are not saved across page reloads.
- Project details update their visibility, button text, and `aria-expanded`.

## Contact Validation

HTML `required` attributes and `type="email"` provide browser validation.

JavaScript checks trimmed values to reject whitespace-only input.
`setCustomValidity()` supplies field-specific messages, and
`reportValidity()` displays validation feedback.

Editing a field clears its custom error and the previous confirmation.
Valid input displays a demo confirmation without clearing the fields.

The form does not send or store messages. Visitors can use the email link.

## Accessibility and Responsive Design

The page uses semantic sections, associated form labels, and accessible
names for the repository section and controls.

Status messages use a polite live region. Controls have visible keyboard
focus indicators. Reduced-motion preferences disable relevant transitions.

Flexbox, CSS Grid, and media queries adapt the layout to smaller screens.
Repository controls wrap, and long repository names can break safely.

## Performance

The site uses system fonts, deferred JavaScript, document fragments,
and in-memory filtering and sorting without external frameworks.

A missing favicon caused a browser console error in the initial
Lighthouse audit. Adding the SVG favicon resolved that scored issue.

### Recorded Local Lighthouse Results

Mobile navigation audits on November 21, 2026:

| Category | Before favicon | After favicon |
|----------|----------------|---------------|
| Performance | 100 | 100 |
| Accessibility | 100 | 100 |
| Best Practices | 96 | 100 |

The final run recorded:

- First Contentful Paint: 0.9 seconds.
- Largest Contentful Paint: 0.9 seconds.
- Total Blocking Time: 0 milliseconds.
- Cumulative Layout Shift: 0.

These are local measurements and may vary between runs.

## Manual Testing

Manual checks were completed in Google Chrome and Microsoft Edge.

| Area | Checks | Result |
|------|--------|--------|
| API loading | Cards, counts, links, and fallback content | Passed |
| Filtering | Language selection and restoring all languages | Passed |
| Sorting | Name, update date, stars, and combined filtering | Passed |
| Error recovery | Blocked API request, disabled controls, retry, no duplicates | Passed |
| Contact form | Empty input, email format, spaces-only input, correction, and feedback | Passed |
| Theme | Switching themes and restoring preference after refresh | Passed |
| Project details | Independent expand/collapse behavior | Passed |
| Layout | Desktop and narrow mobile layouts in both themes | Passed |
| Keyboard | Navigation and visible control focus | Passed |

The ten-second timeout is implemented. A separate forced-timeout test
has not been recorded.

## Limitations

- GitHub data requires an internet connection and is subject to API limits.
- Only the first 100 public repositories are loaded.
- The contact form is a validation demonstration.
- Lighthouse accessibility scores do not guarantee complete accessibility.