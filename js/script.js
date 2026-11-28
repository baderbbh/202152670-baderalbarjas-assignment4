
/* ---------- Theme toggle ---------- */

const themeToggle = document.getElementById("theme-toggle");

function updateThemeButton(isDarkMode) {
  if (!themeToggle) {
    return;
  }

  themeToggle.textContent = isDarkMode ? "Light mode" : "Dark mode";

  themeToggle.setAttribute(
    "aria-label",
    isDarkMode ? "Switch to light mode" : "Switch to dark mode"
  );
}

// Read the saved theme if browser storage is available.
let savedTheme = null;

try {
  savedTheme = localStorage.getItem("theme");
} catch (error) {
  console.warn("Theme preference could not be read.", error);
}

const initialDarkMode = savedTheme === "dark";

document.body.classList.toggle("dark-theme", initialDarkMode);
updateThemeButton(initialDarkMode);

// Allow theme switching even if saving the preference fails.
if (themeToggle) {
  themeToggle.addEventListener("click", function () {
    const isDarkMode = document.body.classList.toggle("dark-theme");

    updateThemeButton(isDarkMode);

    try {
      localStorage.setItem("theme", isDarkMode ? "dark" : "light");
    } catch (error) {
      console.warn("Theme preference could not be saved.", error);
    }
  });
}


/* ---------- Contact form ---------- */

const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

const contactFields = [
  {
    element: document.getElementById("name"),
    message: "Please enter your name, not just spaces."
  },
  {
    element: document.getElementById("email"),
    message: "Please enter your email address."
  },
  {
    element: document.getElementById("message"),
    message: "Please enter a message, not just spaces."
  }
];

// Clear errors when the visitor edits a field.
contactFields.forEach(function (field) {
  field.element.addEventListener("input", function () {
    field.element.setCustomValidity("");
    formStatus.textContent = "";
  });
});

contactForm.addEventListener("submit", function (event) {
  event.preventDefault();
  formStatus.textContent = "";

  // Check for empty or spaces-only values.
  contactFields.forEach(function (field) {
    const isBlank = field.element.value.trim() === "";

    field.element.setCustomValidity(
      isBlank ? field.message : ""
    );
  });

  if (!contactForm.reportValidity()) {
    return;
  }

  formStatus.textContent =
    "Your details passed validation. This demo does not send messages. " +
    "Please use the email link above to contact me.";
});


/* ---------- Project details ---------- */

document.querySelectorAll(".project-details-btn[aria-controls]").forEach(function (button) {
  const details = document.getElementById(
    button.getAttribute("aria-controls")
  );

  const projectName = button.dataset.project;

  if (!details) {
    return;
  }

  button.addEventListener("click", function () {
    const showDetails = details.hidden;

    details.hidden = !showDetails;
    button.setAttribute("aria-expanded", String(showDetails));
    button.textContent = `${showDetails ? "Hide" : "Show"} ${projectName} details`;
  });
});


/* ---------- GitHub repositories ---------- */

const githubStatus = document.getElementById("github-status");
const githubRetry = document.getElementById("github-retry");
const githubContainer = document.getElementById("github-repositories");
const githubLanguage = document.getElementById("github-language");
const githubSort = document.getElementById("github-sort");
const githubSearch = document.getElementById("github-search");

// Store repositories for searching, filtering, and sorting.
let githubRepositories = [];

function renderRepositories(repositories) {
  const fragment = document.createDocumentFragment();

  repositories.forEach(function (repository) {
    const card = document.createElement("article");
    card.className = "project-card";

    const content = document.createElement("div");
    content.className = "project-content";

    const heading = document.createElement("h3");
    const link = document.createElement("a");

    link.href = repository.html_url;
    link.textContent = repository.name;
    link.target = "_blank";
    link.rel = "noopener noreferrer";

    heading.append(link);

    const description = document.createElement("p");
    description.textContent =
      repository.description || "No description provided.";

    const language = document.createElement("p");
    language.textContent =
      "Language: " + (repository.language || "Not specified");

    content.append(heading, description, language);
    card.append(content);
    fragment.append(card);
  });

  githubContainer.replaceChildren(fragment);
}


/* ---------- Language filtering ---------- */

function populateLanguageFilter() {
  const previousLanguage = githubLanguage.value;

  const languages = [
    ...new Set(
      githubRepositories.map(function (repository) {
        return repository.language || "Not specified";
      })
    )
  ].sort(function (a, b) {
    return a.localeCompare(b);
  });

  githubLanguage.replaceChildren(new Option("All languages", ""));

  languages.forEach(function (language) {
    githubLanguage.add(new Option(language, language));
  });

  if (languages.includes(previousLanguage)) {
    githubLanguage.value = previousLanguage;
  }
}


/* ---------- Repository search, filtering, and sorting ---------- */

function applyRepositoryControls() {
  const selectedLanguage = githubLanguage.value;
  const searchTerm = githubSearch.value.trim().toLowerCase();

  // Search names and descriptions and apply the language filter.
  const visibleRepositories = githubRepositories.filter(function (repository) {
    const language = repository.language || "Not specified";

    const searchableText =
      `${repository.name} ${repository.description || ""}`.toLowerCase();

    const matchesLanguage =
      selectedLanguage === "" || language === selectedLanguage;

    const matchesSearch = searchableText.includes(searchTerm);

    return matchesLanguage && matchesSearch;
  });

  visibleRepositories.sort(function (a, b) {
    if (githubSort.value === "name") {
      return a.name.localeCompare(b.name);
    }

    if (githubSort.value === "stars") {
      const starDifference =
        (b.stargazers_count || 0) - (a.stargazers_count || 0);

      return starDifference || a.name.localeCompare(b.name);
    }

    // Default: most recently updated.
    const dateDifference =
      (Date.parse(b.updated_at) || 0) -
      (Date.parse(a.updated_at) || 0);

    return dateDifference || a.name.localeCompare(b.name);
  });

  renderRepositories(visibleRepositories);

  if (githubRepositories.length === 0) {
    githubStatus.textContent = "No public repositories found.";
  } else if (visibleRepositories.length === 0) {
    githubStatus.textContent =
      "No repositories match your search and language filter.";
  } else {
    githubStatus.textContent =
      `Showing ${visibleRepositories.length} of ${githubRepositories.length} loaded repositories.`;
  }
}


/* ---------- GitHub API integration ---------- */

async function loadGithubRepositories() {
  githubRetry.hidden = true;
  githubRetry.disabled = true;
  githubLanguage.disabled = true;
  githubSort.disabled = true;
  githubSearch.disabled = true;

  githubStatus.textContent = "Loading GitHub repositories...";
  githubContainer.setAttribute("aria-busy", "true");

  githubContainer.replaceChildren();

  const controller = new AbortController();

  const timeoutId = setTimeout(function () {
    controller.abort();
  }, 10000);

  try {
    const response = await fetch(
      "https://api.github.com/users/baderbbh/repos?per_page=100&sort=updated&direction=desc",
      {
        headers: {
          Accept: "application/vnd.github+json"
        },
        signal: controller.signal
      }
    );

    if (!response.ok) {
      throw new Error("GitHub request failed: " + response.status);
    }

    const data = await response.json();

    if (!Array.isArray(data)) {
      throw new Error("Unexpected GitHub response.");
    }

    githubRepositories = data.filter(function (repository) {
      return (
        repository &&
        typeof repository.name === "string" &&
        typeof repository.html_url === "string"
      );
    });

    populateLanguageFilter();
    applyRepositoryControls();

    // Enable all controls after loading.
    githubLanguage.disabled = false;
    githubSort.disabled = false;
    githubSearch.disabled = false;

  } catch (error) {
    githubStatus.textContent =
      error.name === "AbortError"
        ? "GitHub is taking too long to respond. Please try again."
        : "Unable to load GitHub repositories. Please try again.";

    githubRetry.hidden = false;
    console.error("Could not load GitHub repositories:", error);

  } finally {
    clearTimeout(timeoutId);
    githubRetry.disabled = false;
    githubContainer.setAttribute("aria-busy", "false");
  }
}


/* ---------- Initialize GitHub section ---------- */

if (
  githubStatus &&
  githubRetry &&
  githubContainer &&
  githubLanguage &&
  githubSort &&
  githubSearch
) {
  githubRetry.addEventListener("click", loadGithubRepositories);
  githubLanguage.addEventListener("change", applyRepositoryControls);
  githubSort.addEventListener("change", applyRepositoryControls);
  githubSearch.addEventListener("input", applyRepositoryControls);

  loadGithubRepositories();
}
