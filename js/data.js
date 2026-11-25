// Edit this single file to customize your entire portfolio website.
window.PORTFOLIO_DATA = {
  profile: {
    name: "Ajay Paul",
    logoText: "Ajay Paul",
    role: "Software Engineer & QA Automation Specialist",
    status: "Open to opportunities",
    tagline:
      "I build reliable software, automated testing frameworks, and clean web tools that help teams ship with confidence.",
    location: "Available Remote / Worldwide",
    email: "ajaypaul905@gmail.com",
    socials: [
      { label: "GitHub", url: "https://github.com/ajaypau123" },
      { label: "LinkedIn", url: "https://www.linkedin.com/in/ajay-paul-079a62316" },
      { label: "Resume", url: "#contact" }
    ],
    codePreview: {
      name: "Ajay Paul",
      focus: ["QA Automation", "API Testing", "Web Scraping", "Python & JS"],
      openToWork: true,
      hostingCost: "$0 / month (GitHub Pages)"
    }
  },

  about: {
    paragraphs: [
      "Hello! I'm Ajay Paul, a detail-oriented software engineer and QA automation specialist passionate about software quality, backend APIs, and developer tooling.",
      "I enjoy building automated test suites, data aggregators, and practical web applications—turning repetitive manual workflows into fast, dependable systems."
    ],
    stats: [
      { value: "10+", label: "Automation & Web Projects" },
      { value: "100%", label: "Focus on Reliability" },
      { value: "Python / JS", label: "Core Languages" },
      { value: "$0", label: "GitHub Pages Hosting" }
    ]
  },

  skills: [
    {
      category: "Languages",
      items: ["Python", "JavaScript", "HTML5", "CSS3", "SQL"]
    },
    {
      category: "Testing & QA",
      items: ["Postman", "API Testing", "RBAC Validation", "Test Case Design", "Regression Suites"]
    },
    {
      category: "Automation & Backend",
      items: ["Node.js", "GitHub Actions", "Web Scraping", "IMAP / Email Parsing", "REST APIs"]
    },
    {
      category: "Tools & Platforms",
      items: ["Git", "GitHub", "GitHub Pages", "VS Code", "Linux / Windows CLI"]
    }
  ],

  projects: [
    {
      title: "Remote Job Aggregator",
      category: "Automation",
      description:
        "Automated pipeline that scrapes, validates, and filters remote job listings with link health checks and scheduled GitHub Actions deployments.",
      tech: ["Python", "JavaScript", "GitHub Actions", "Link Validation"],
      repoUrl: "https://github.com/ajaypau123/remote-job-aggregator",
      liveUrl: ""
    },
    {
      title: "RBAC Postman Collection Generator",
      category: "QA & Testing",
      description:
        "Python utility that generates structured Postman test collections for Role-Based Access Control (RBAC) endpoints and permission matrices.",
      tech: ["Python", "Postman", "REST API", "RBAC"],
      repoUrl: "https://github.com/ajaypau123/rbac-postman-generator",
      liveUrl: ""
    },
    {
      title: "Automated Email & IMAP Listener",
      category: "Backend",
      description:
        "Node.js utility for connecting to IMAP mailboxes, parsing incoming notifications, and triggering downstream verification workflows.",
      tech: ["Node.js", "JavaScript", "IMAP", "Automation"],
      repoUrl: "https://github.com/ajaypau123/imap-listener",
      liveUrl: ""
    },
    {
      title: "Zero-Cost Developer Portfolio",
      category: "Web",
      description:
        "Responsive, theme-aware static portfolio site powered by a single JSON-like config file and hosted free on GitHub Pages.",
      tech: ["HTML5", "CSS3", "Vanilla JS", "GitHub Pages"],
      repoUrl: "https://github.com/ajaypau123/ajaypau123.github.io",
      liveUrl: "https://ajaypau123.github.io"
    }
  ],

  experience: [
    {
      period: "2024 — Present",
      role: "Software QA & Automation Engineer",
      organization: "Projects & Independent Consulting",
      description:
        "Designing comprehensive test suites, automating API & RBAC validations in Postman, and building CI-driven scraping and monitoring pipelines."
    },
    {
      period: "2022 — 2024",
      role: "Software Developer / Test Analyst",
      organization: "Your Previous Company",
      description:
        "Created functional, UI, edge-case, and security test plans while collaborating with engineering teams to improve release quality."
    }
  ]
};

