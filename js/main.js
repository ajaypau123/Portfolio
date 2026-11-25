(function () {
  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  // Theme management
  const root = document.documentElement;
  const themeToggle = document.getElementById("theme-toggle");
  const savedTheme = localStorage.getItem("portfolio-theme");
  if (savedTheme === "light" || savedTheme === "dark") {
    root.setAttribute("data-theme", savedTheme);
  }

  themeToggle?.addEventListener("click", () => {
    const current = root.getAttribute("data-theme") === "light" ? "light" : "dark";
    const next = current === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    localStorage.setItem("portfolio-theme", next);
  });

  // Mobile menu toggle
  const menuToggle = document.getElementById("menu-toggle");
  const navLinks = document.getElementById("nav-links");
  menuToggle?.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle?.setAttribute("aria-expanded", "false");
    });
  });

  // Populate profile
  const { profile, about, skills, projects, experience } = data;
  document.title = `${profile.name} — Portfolio`;

  const navLogo = document.getElementById("nav-logo");
  if (navLogo) navLogo.innerHTML = `${escapeHtml(profile.logoText)}<span class="accent">.</span>`;

  setText("hero-status-text", profile.status);
  setText("hero-name", profile.name);
  setText("hero-role", profile.role);
  setText("hero-tagline", profile.tagline);
  setText("hero-code-preview", JSON.stringify(profile.codePreview, null, 2));

  // Hero socials & contact links
  const heroSocials = document.getElementById("hero-socials");
  const contactLinks = document.getElementById("contact-links");
  profile.socials.forEach((social) => {
    const isExternal = social.url.startsWith("http");
    const attrs = isExternal ? 'target="_blank" rel="noopener noreferrer"' : "";
    const pill = `<a class="social-pill" href="${escapeAttr(social.url)}" ${attrs}>${escapeHtml(social.label)} &nearr;</a>`;
    if (heroSocials) heroSocials.insertAdjacentHTML("beforeend", pill);
    if (contactLinks) contactLinks.insertAdjacentHTML("beforeend", pill);
  });

  // About section
  const aboutParagraphs = document.getElementById("about-paragraphs");
  if (aboutParagraphs) {
    aboutParagraphs.innerHTML = about.paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join("");
  }

  const aboutStats = document.getElementById("about-stats");
  if (aboutStats) {
    aboutStats.innerHTML = about.stats
      .map(
        (stat) => `
      <div class="stat-card reveal">
        <span class="stat-value">${escapeHtml(stat.value)}</span>
        <span class="stat-label">${escapeHtml(stat.label)}</span>
      </div>`
      )
      .join("");
  }

  // Skills section
  const skillsGrid = document.getElementById("skills-grid");
  if (skillsGrid) {
    skillsGrid.innerHTML = skills
      .map(
        (group) => `
      <div class="skill-card reveal">
        <h3>${escapeHtml(group.category)}</h3>
        <div class="skill-tags">
          ${group.items.map((item) => `<span class="tag">${escapeHtml(item)}</span>`).join("")}
        </div>
      </div>`
      )
      .join("");
  }

  // Projects + category filters
  const categories = ["All", ...new Set(projects.map((p) => p.category))];
  const filtersEl = document.getElementById("project-filters");
  const projectsGrid = document.getElementById("projects-grid");

  function renderProjects(activeCategory) {
    if (!projectsGrid) return;
    const filtered =
      activeCategory === "All"
        ? projects
        : projects.filter((p) => p.category === activeCategory);

    projectsGrid.innerHTML = filtered
      .map((project) => {
        const repoLink = project.repoUrl
          ? `<a class="project-link" href="${escapeAttr(project.repoUrl)}" target="_blank" rel="noopener noreferrer">GitHub Repo &rarr;</a>`
          : "";
        const liveLink = project.liveUrl
          ? `<a class="project-link" href="${escapeAttr(project.liveUrl)}" target="_blank" rel="noopener noreferrer">Live Demo &nearr;</a>`
          : "";

        return `
        <article class="project-card">
          <div>
            <span class="project-category">${escapeHtml(project.category)}</span>
            <h3 class="project-title">${escapeHtml(project.title)}</h3>
            <p class="project-desc">${escapeHtml(project.description)}</p>
          </div>
          <div>
            <div class="project-tech">
              ${project.tech.map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join("")}
            </div>
            <div class="project-links">
              ${repoLink}
              ${liveLink}
            </div>
          </div>
        </article>`;
      })
      .join("");
  }

  if (filtersEl) {
    filtersEl.innerHTML = categories
      .map(
        (cat, idx) =>
          `<button class="filter-btn ${idx === 0 ? "active" : ""}" data-category="${escapeAttr(cat)}" role="tab" aria-selected="${idx === 0}">${escapeHtml(cat)}</button>`
      )
      .join("");

    filtersEl.addEventListener("click", (e) => {
      const btn = e.target.closest(".filter-btn");
      if (!btn) return;
      filtersEl.querySelectorAll(".filter-btn").forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      renderProjects(btn.dataset.category);
    });
  }

  renderProjects("All");

  // Experience timeline
  const timeline = document.getElementById("experience-timeline");
  if (timeline) {
    timeline.innerHTML = experience
      .map(
        (item) => `
      <div class="timeline-item reveal">
        <span class="timeline-period">${escapeHtml(item.period)}</span>
        <h3 class="timeline-role">${escapeHtml(item.role)}</h3>
        <div class="timeline-org">${escapeHtml(item.organization)}</div>
        <p class="timeline-desc">${escapeHtml(item.description)}</p>
      </div>`
      )
      .join("");
  }

  // Contact email & copy button
  const emailEl = document.getElementById("contact-email");
  const mailtoBtn = document.getElementById("contact-mailto-btn");
  const copyBtn = document.getElementById("copy-email-btn");

  if (emailEl) {
    emailEl.textContent = profile.email;
    emailEl.href = `mailto:${profile.email}`;
  }
  if (mailtoBtn) {
    mailtoBtn.href = `mailto:${profile.email}`;
  }

  copyBtn?.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      copyBtn.textContent = "Copied!";
      setTimeout(() => {
        copyBtn.textContent = "Copy";
      }, 1800);
    } catch {
      copyBtn.textContent = "Copy failed";
    }
  });

  // Footer year
  setText("footer-year", String(new Date().getFullYear()));

  // Scroll reveal
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

  function setText(id, value) {
    const el = document.getElementById(id);
    if (el) el.textContent = value;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function escapeAttr(str) {
    return escapeHtml(str);
  }
})();

