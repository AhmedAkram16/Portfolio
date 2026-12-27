// Dark / Light Mode
const html = document.documentElement;
const themeToggle = document.getElementById("theme-toggle");
const themeIcon = document.getElementById("theme-icon");

const savedTheme = localStorage.getItem("theme") || "dark";
applyTheme(savedTheme);

themeToggle.addEventListener("click", () => {
  const nextTheme = html.getAttribute("data-theme") === "dark" ? "light" : "dark";
  applyTheme(nextTheme);
  localStorage.setItem("theme", nextTheme);
});

function applyTheme(theme) {
  html.setAttribute("data-theme", theme);
  themeIcon.className = theme === "dark" ? "bx bx-sun" : "bx bx-moon";
}

// Render Projects from projects.js
const grid = document.getElementById("projects-grid");
const count = document.getElementById("project-count");

count.textContent = `${projects.length} ${projects.length === 1 ? "Project" : "Projects"}`;

projects.forEach((project) => {
  const previewContent = project.image
    ? `<img src="${project.image}" alt="${project.title} preview" />`
    : `<div class="preview-placeholder"><i class="bx bx-window-alt"></i><span>${project.title}</span></div>`;

  const tagsHtml = project.tags
    .map((tag) => `<span class="tag">${tag}</span>`)
    .join("");

  const card = document.createElement("article");
  card.className = "project-card";
  card.innerHTML = `
    <div class="project-preview">${previewContent}</div>
    <div class="project-body">
      <h4 class="project-title">${project.title}</h4>
      <p class="project-desc">${project.description}</p>
      <div class="project-tags">${tagsHtml}</div>
      <div class="project-links">
        <a href="${project.liveUrl}" target="_blank" class="btn btn-primary">
          <i class="bx bx-link-external"></i> Live Demo
        </a>
        <a href="${project.repoUrl}" target="_blank" class="btn btn-outline">
          <i class="bx bxl-github"></i> Code
        </a>
      </div>
    </div>
  `;
  grid.appendChild(card);
});

// Auto Year in Footer
document.getElementById("year").textContent = new Date().getFullYear();
