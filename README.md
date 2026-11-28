# Personal Portfolio — Assignment 4

My personal portfolio website for SWE 363 Assignment 4 at KFUPM.

This is the final version of my portfolio, building on Assignments 1, 2, and 3. It introduces me, showcases my projects Madar and Splice, and displays my public GitHub repositories.

Assignment 4 focuses on improving the website's design, accessibility, reliability, and overall user experience. It also adds repository search, project logos, and public deployment.

## Live Website

[Visit My Portfolio](https://baderbbh.github.io/202152670-baderalbarjas-assignment4/)

## Features

- Responsive design for desktop, tablet, and mobile screens.
- Light and dark themes with saved preferences using `localStorage` when available.
- Theme switching that still works when browser storage is blocked.
- Madar and Splice project cards with logos and expandable details.
- Public GitHub repositories loaded using the GitHub REST API.
- Live repository search by name or description.
- Filtering by programming language.
- Sorting by recently updated, name, or stars.
- Search, filtering, and sorting that work together.
- Loading messages, error handling, a 10-second timeout, and a retry button.
- Contact form validation for required fields, email format, and spaces-only inputs.
- Keyboard skip link and visible focus indicators.
- Reduced-motion support for animations and scrolling.
- Custom BA favicon.

Splice was previously named Cluclip.

## Technologies

- HTML5
- CSS3
- JavaScript
- GitHub REST API
- GitHub Pages

The website uses plain HTML, CSS, and JavaScript without frameworks, build tools, or package dependencies.

## Getting Started

### Run Locally

1. Clone the repository:

   ```bash
   git clone https://github.com/baderbbh/202152670-baderalbarjas-assignment4.git
   ```

2. Open the project folder in Visual Studio Code.
3. Install the **Live Server** extension by Ritwick Dey.
4. Open `index.html`.
5. Right-click inside the editor and select **Open with Live Server**.

The website will open in your browser.

No additional packages or setup steps are required. An internet connection is needed to fetch GitHub repositories.

## How to Use

- **Navigation:** Use the navigation links to move between About, Projects, and Contact.
- **Skip Link:** Press Tab when the page first loads to reveal "Skip to main content," then press Enter to skip the navigation.
- **Theme:** Use the theme button to switch between light and dark modes. Your preference is saved when browser storage is available.
- **Projects:** Click the details buttons to expand or collapse information about Madar and Splice.
- **Repository Search:** Search for repositories by name or description. Search ignores capitalization and spaces at the beginning or end.
- **Filtering:** Select a programming language to display matching repositories.
- **Sorting:** Sort repositories by recent updates, name, or number of stars.
- **Reset Results:** Clear the search field and select "All languages" to show all loaded repositories.
- **Retry:** If the GitHub API request fails, click "Retry loading" to try again.
- **Contact:** Use the form to test input validation or the email link to contact me.

The contact form is a demonstration. It checks user input but does not send or store messages.

## Project Structure

| File or Folder | Description |
|---|---|
| `index.html` | Website content, sections, and controls |
| `css/styles.css` | Layout, themes, responsive design, and accessibility styling |
| `js/script.js` | Theme switching, form validation, GitHub API, search, filtering, and sorting |
| `assets/images/` | Project logos and favicon |
| `docs/technical-documentation.md` | Implementation details, testing, and limitations |
| `docs/ai-usage-report.md` | AI assistance, modifications, verification, and declaration |
| `.gitignore` | Files excluded from Git tracking |

## GitHub API Integration

The website fetches public repositories from the GitHub REST API:

https://api.github.com/users/baderbbh/repos?per_page=100&sort=updated&direction=desc

The application:

- Loads up to 100 public repositories.
- Displays repository names, descriptions, programming languages, and links.
- Stores fetched data in memory for searching, filtering, and sorting.
- Updates the displayed repositories without making additional API requests.
- Shows fallback text when descriptions or languages are missing.
- Displays helpful messages when requests fail or take too long.
- Provides a retry button to attempt loading again.

Only public repositories returned by the API are displayed.

## Testing and Performance

The website was manually tested in Google Chrome and Microsoft Edge.

The tests covered:

- Theme switching and saving preferences.
- Project logos and expandable details.
- GitHub repository loading, searching, filtering, and sorting.
- Contact form validation, including spaces-only inputs.
- Keyboard navigation and the skip link.
- Responsive layouts and both themes.

### Additional Testing

In Chrome, I also tested how the website behaves when browser storage is blocked.

The theme button continued working, and the other website features were not affected. The preference could not be saved while storage was blocked, which is expected.

I also tested failed GitHub API requests in Chrome and confirmed that an error message appeared, the repository controls stayed disabled, and retrying could load the repositories without creating duplicate cards.

The deployed website was checked for page loading, project logos, theme switching, and GitHub repository loading.

### Lighthouse Results

A local Lighthouse mobile navigation audit on November 28, 2026 produced the following results:

| Category | Score |
|---|---:|
| Performance | 100 |
| Accessibility | 100 |
| Best Practices | 100 |
| SEO | 100 |

Additional measurements:

| Metric | Result |
|---|---:|
| First Contentful Paint | 0.8 seconds |
| Largest Contentful Paint | 1.0 seconds |
| Total Blocking Time | 0 ms |
| Cumulative Layout Shift | 0 |

These results are from a local test. Scores may change depending on the browser, device, network, and testing conditions.

Automated accessibility checks were supported by manual keyboard and layout testing.

### Performance Improvements

- Used system fonts to avoid additional font downloads.
- Loaded JavaScript using `defer`.
- Used document fragments to create repository cards efficiently.
- Reused fetched data instead of making new API requests for searching, filtering, and sorting.
- Avoided unnecessary libraries and dependencies.

## Limitations and Future Improvements

The current website has a few limitations:

- GitHub repository loading requires an internet connection.
- GitHub API requests are subject to rate limits.
- Only the first 100 public repositories are loaded.
- The contact form validates input but does not send messages.
- Theme preferences cannot be saved when browser storage is blocked.
- A separate forced-timeout test has not been recorded.

Possible future improvements include optimizing project logo files further, adding pagination for GitHub repositories, and connecting the contact form to a message service.

## Documentation

More information is available in:

- [Technical Documentation](docs/technical-documentation.md) — Implementation details, testing, performance, and limitations.
- [AI Usage Report](docs/ai-usage-report.md) — AI tools used, modifications, verification, and declaration.

## AI Assistance

ChatGPT was used for planning, code suggestions, code review, testing guidance, and documentation improvements.

I reviewed the suggestions, modified the implementation where needed, and tested the changes. The AI usage report explains how AI was used, what I changed, and how I verified the results.

Complete conversations and original AI-generated artifacts are submitted separately in the required AI evidence ZIP.

## Author

**Bader Barjas Albarjas**

Student ID: 202152670  
Software Engineering Student — KFUPM  
Email: s202152670@kfupm.edu.sa  
GitHub: [baderbbh](https://github.com/baderbbh)