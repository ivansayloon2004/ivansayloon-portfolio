const portfolioData = {
  person: {
    name: "Your Name",
    initials: "YN",
    role: "Product Designer & Front-End Developer",
    summary:
      "I create polished digital experiences that balance visual clarity, user empathy, and real business outcomes. This starter site is structured like a modern online resume so you can quickly replace the placeholder content with your own story.",
    about:
      "Use this section to explain the value you bring in plain language: what kind of problems you solve, what industries or products you know best, and how you work with teams. Keep it concise, specific, and outcome-focused.",
    location: "Singapore / Remote",
    email: "yourname@email.com",
    phone: "+65 9000 0000",
    website: "https://yourportfolio.com",
    availability: "Available for full-time roles, freelance projects, and contract work",
    strengths: [
      "Turn complex ideas into clear, accessible interfaces and product narratives.",
      "Bridge design, content, and engineering so launches feel cohesive from strategy to execution.",
      "Translate resume bullet points into stronger storytelling with visible outcomes and metrics."
    ],
    quickFacts: [
      "Open to remote collaboration",
      "Portfolio-ready single page layout",
      "Built to be easy to customize"
    ],
    stats: [
      { value: "6+", label: "Years of experience you can highlight here" },
      { value: "18", label: "Projects launched or led across teams" },
      { value: "4", label: "Core areas of expertise showcased clearly" }
    ],
    socialLinks: [
      { label: "LinkedIn", value: "linkedin.com/in/yourname", href: "https://linkedin.com/in/yourname" },
      { label: "GitHub", value: "github.com/yourname", href: "https://github.com/yourname" },
      { label: "Portfolio", value: "yourportfolio.com", href: "https://yourportfolio.com" }
    ]
  },
  experience: [
    {
      period: "2023 - Present",
      company: "Current Company",
      role: "Senior Product Designer",
      location: "Remote",
      summary:
        "Describe your scope, team, and the kind of product or service you owned. Focus on decisions made, problems solved, and measurable outcomes.",
      bullets: [
        "Led redesign work that improved conversion, usability, or adoption for a key user journey.",
        "Partnered with engineers and stakeholders to move from concept to shipped release on schedule.",
        "Created repeatable systems or processes that helped the team work faster and more consistently."
      ],
      tags: ["Product Strategy", "UI Systems", "Cross-Functional Leadership"]
    },
    {
      period: "2020 - 2023",
      company: "Previous Company",
      role: "Front-End Developer",
      location: "Hybrid",
      summary:
        "Use this entry for implementation-heavy work, especially if you want to show technical depth alongside design or product thinking.",
      bullets: [
        "Built responsive interfaces with strong accessibility and performance fundamentals.",
        "Refined component patterns and reusable front-end standards for a growing product team.",
        "Collaborated closely with designers to keep visual quality high without slowing delivery."
      ],
      tags: ["HTML/CSS", "JavaScript", "Accessibility"]
    }
  ],
  projects: [
    {
      name: "Signature Project",
      metric: "+34% engagement",
      description:
        "Show a project with a clear before-and-after story. Explain the challenge, your role, and the result in one short paragraph.",
      stack: ["Research", "Wireframing", "Prototyping", "Design QA"]
    },
    {
      name: "Portfolio Redesign",
      metric: "3-week turnaround",
      description:
        "Good for freelance, personal, or internal work that demonstrates initiative and execution quality.",
      stack: ["Branding", "Responsive UI", "Content Strategy"]
    },
    {
      name: "Design System Sprint",
      metric: "40+ components",
      description:
        "Useful for showing systems thinking, governance, documentation, and collaboration with engineering teams.",
      stack: ["Tokens", "Component Library", "Documentation"]
    }
  ],
  skills: [
    {
      title: "Design",
      items: ["Product Design", "Visual Design", "Design Systems", "UX Writing", "Prototyping"]
    },
    {
      title: "Development",
      items: ["HTML", "CSS", "JavaScript", "Responsive Layouts", "Accessibility"]
    },
    {
      title: "Workflow",
      items: ["Stakeholder Management", "Project Planning", "Presentation", "User Research", "QA"]
    }
  ],
  education: [
    {
      school: "Your University",
      qualification: "Bachelor of Arts in Design",
      period: "2015 - 2019",
      note: "Add honors, notable coursework, or leadership if it strengthens your story."
    }
  ],
  certificates: [
    "Google UX Design Certificate",
    "Front-End Development Bootcamp",
    "Public speaking, mentoring, or industry community contributions"
  ],
  contact: {
    copy:
      "Replace this with a short call-to-action for recruiters, clients, or collaborators. Mention the type of roles or projects you want and the fastest way to reach you."
  }
};

const qs = (selector) => document.querySelector(selector);

function setText(selector, value) {
  const element = qs(selector);
  if (element) {
    element.textContent = value;
  }
}

function renderList(selector, items, template) {
  const container = qs(selector);
  if (!container) return;
  container.innerHTML = items.map(template).join("");
}

function initPortfolio() {
  const { person, experience, projects, skills, education, certificates, contact } = portfolioData;

  document.title = `${person.name} | Resume Portfolio`;
  const description = document.querySelector('meta[name="description"]');
  if (description) {
    description.setAttribute("content", person.summary);
  }

  setText("#brand-name", person.name);
  setText("#brand-role", person.role);
  setText(".brand-mark", person.initials);
  setText("#hero-title", person.name);
  setText("#hero-role", person.role);
  setText("#hero-summary", person.summary);
  setText("#about-summary", person.about);
  setText("#availability-text", person.availability);
  setText("#footer-name", person.name);
  setText("#footer-tagline", person.role);
  setText("#contact-copy", contact.copy);
  setText("#footer-year", `Updated ${new Date().getFullYear()}`);

  renderList(
    "#hero-meta",
    [
      `Location: ${person.location}`,
      `Email: ${person.email}`,
      `Phone: ${person.phone}`,
      ...person.quickFacts
    ],
    (item) => `<li>${item}</li>`
  );

  renderList(
    "#hero-stats",
    person.stats,
    (stat) => `
      <div class="stat-card">
        <span class="stat-value">${stat.value}</span>
        <span class="stat-label">${stat.label}</span>
      </div>
    `
  );

  renderList(
    "#strength-list",
    person.strengths,
    (strength) => `<li>${strength}</li>`
  );

  renderList(
    "#experience-list",
    experience,
    (item) => `
      <article class="timeline-item reveal">
        <div class="timeline-meta">
          <span class="timeline-period">${item.period}</span>
          <strong>${item.company}</strong>
          <span class="timeline-company">${item.role}</span>
        </div>
        <div class="timeline-copy">
          <div class="timeline-role-row">
            <h3>${item.role}</h3>
            <span class="timeline-location">${item.location}</span>
          </div>
          <p>${item.summary}</p>
          <ul class="bullet-list">
            ${item.bullets.map((bullet) => `<li>${bullet}</li>`).join("")}
          </ul>
          <div class="tag-list">
            ${item.tags.map((tag) => `<span class="tag">${tag}</span>`).join("")}
          </div>
        </div>
      </article>
    `
  );

  renderList(
    "#project-list",
    projects,
    (project) => `
      <article class="project-card reveal">
        <div>
          <span class="project-metric">${project.metric}</span>
        </div>
        <div>
          <h3>${project.name}</h3>
          <p>${project.description}</p>
        </div>
        <div class="chip-wrap">
          ${project.stack.map((item) => `<span class="chip">${item}</span>`).join("")}
        </div>
      </article>
    `
  );

  renderList(
    "#skills-list",
    skills,
    (group) => `
      <article class="skill-card reveal">
        <h3>${group.title}</h3>
        <div class="chip-wrap">
          ${group.items.map((item) => `<span class="chip">${item}</span>`).join("")}
        </div>
      </article>
    `
  );

  renderList(
    "#education-list",
    education,
    (entry) => `
      <article class="education-entry">
        <strong>${entry.qualification}</strong>
        <p>${entry.school}</p>
        <p>${entry.period}</p>
        <p>${entry.note}</p>
      </article>
    `
  );

  renderList(
    "#certificate-list",
    certificates,
    (certificate) => `<li>${certificate}</li>`
  );

  renderList(
    "#contact-links",
    [
      `<a class="button button-primary" href="mailto:${person.email}">Email Me</a>`,
      `<a class="button button-secondary" href="${person.website}" target="_blank" rel="noreferrer">Visit Website</a>`
    ],
    (item) => item
  );

  renderList(
    "#social-links",
    person.socialLinks,
    (link) => `
      <li>
        <a href="${link.href}" target="_blank" rel="noreferrer">${link.label}</a>
        <span>${link.value}</span>
      </li>
    `
  );

  const copyButton = qs("#copy-email");
  if (copyButton) {
    copyButton.addEventListener("click", async () => {
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(person.email);
          copyButton.textContent = "Email Copied";
        } else {
          window.location.href = `mailto:${person.email}`;
          copyButton.textContent = "Opening Email";
        }
        window.setTimeout(() => {
          copyButton.textContent = "Copy Email";
        }, 1800);
      } catch (error) {
        copyButton.textContent = "Copy Failed";
        window.setTimeout(() => {
          copyButton.textContent = "Copy Email";
        }, 1800);
      }
    });
  }

  const revealElements = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );

    revealElements.forEach((element) => {
      observer.observe(element);
    });
  } else {
    revealElements.forEach((element) => {
      element.classList.add("is-visible");
    });
  }
}

initPortfolio();
