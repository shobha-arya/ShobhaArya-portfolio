// Portfolio site scripts

// Reusable project data — add or edit objects here to update the Projects grid.
const projects = [
  {
    title: "Hansen Catalogue Simplification",
    logos: [
      { label: "sky", className: "logo-sky" },
      { label: "Hansen", className: "logo-hansen" },
      { label: "Showmax", className: "logo-showmax" },
    ],
    description:
      "Simplified the Hansen product catalogue for Showmax (44 African territories) and SkyShowtime (22 EU territories).",
    highlights: [
      "Hansen Product Catalogue, APIs & Property Aliases",
      "Replaced per-territory product versions with a common base product, simplifying onboarding and maintenance",
    ],
    url: "#contact",
  },
  {
    title: "International Streaming Launches",
    logos: [
      { label: "Peacock", className: "logo-peacock", image: "assets/images/nbcu-logo.png" },
      { label: "SkyShowtime", className: "logo-sky" },
      { label: "WOW", className: "logo-wow" },
    ],
    description:
      "Key product and delivery lead for launching Peacock, SkyShowtime, Showmax and WOW across international markets.",
    highlights: [
      "Product Ownership, Agile Delivery & Cross-Team Release Coordination",
      "Launched Peacock, SkyShowtime, Showmax and WOW (Germany & Austria) with NBCUniversal",
    ],
    url: "#contact",
  },
  {
    title: "Payment Platform Integrations",
    logos: [
      { label: "Adyen", className: "logo-adyen" },
      { label: "PayPal", className: "logo-paypal" },
      { label: "Klarna", className: "logo-klarna" },
      { label: "Spreedly", className: "logo-spreedly" },
    ],
    description:
      "Led event-driven integrations for revenue-critical international payment and tax providers.",
    highlights: [
      "Kafka, REST APIs, Spreedly, Adyen, PayPal, Klarna & Vertex",
      "Delivered API contracts, Kafka audit event definitions and solution designs across 30+ payment initiatives",
    ],
    url: "#contact",
  },
  {
    title: "Strategic Partner Integrations",
    logos: [
      { label: "Apple", className: "logo-apple" },
      { label: "Amazon", className: "logo-amazon" },
      { label: "Google", className: "logo-google" },
      { label: "Roku", className: "logo-roku" },
    ],
    description:
      "Delivered end-to-end partner integrations from requirements and design through UAT and release.",
    highlights: [
      "Apple, Amazon, Google, Roku & Boku Partner APIs",
      "Introduced a BAU partner SKU setup process for clearer requirements and more consistent estimates",
    ],
    url: "#contact",
  },
];

/**
 * Reusable project card builder matching:
 * <article class="project-card">
 *   <div class="project-logos">...</div>
 *   <h3>Project Name</h3>
 *   <p>Short project description.</p>
 *   <ul>
 *     <li>Technology used</li>
 *     <li>Result or achievement</li>
 *   </ul>
 *   <a href="PROJECT_URL">View project</a>
 * </article>
 */
function createProjectCard({ title, logos = [], description, highlights = [], url = "#" }) {
  const card = document.createElement("article");
  card.className = "project-card";

  if (logos.length) {
    const logosWrap = document.createElement("div");
    logosWrap.className = "project-logos";
    logos.forEach(({ label, className, image }) => {
      const badge = document.createElement("span");
      badge.className = `brand-pill ${className || ""}`.trim();
      if (image) {
        badge.classList.add("brand-pill-img");
        const img = document.createElement("img");
        img.src = image;
        img.alt = `${label} logo`;
        img.loading = "lazy";
        badge.appendChild(img);
      } else {
        badge.textContent = label;
      }
      logosWrap.appendChild(badge);
    });
    card.appendChild(logosWrap);
  }

  const heading = document.createElement("h3");
  heading.textContent = title;

  const text = document.createElement("p");
  text.textContent = description;

  const list = document.createElement("ul");
  highlights.forEach((itemText) => {
    const li = document.createElement("li");
    li.textContent = itemText;
    list.appendChild(li);
  });

  const link = document.createElement("a");
  link.href = url;
  link.textContent = "View project";
  if (url.startsWith("http")) {
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  }

  card.append(heading, text, list, link);
  return card;
}

function renderProjects(items = projects, containerId = "projects-grid") {
  const grid = document.getElementById(containerId);
  if (!grid) return;

  grid.innerHTML = "";
  items.forEach((project) => {
    grid.appendChild(createProjectCard(project));
  });
}

function initMobileNav() {
  const toggle = document.querySelector(".nav-toggle");
  const navLinks = document.getElementById("nav-links");
  if (!toggle || !navLinks) return;

  const closeMenu = () => {
    navLinks.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
  };

  toggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });
}

function initActiveNav() {
  const navLinks = Array.from(document.querySelectorAll('#nav-links a[href^="#"]'));
  if (!navLinks.length) return;

  const setActive = (id) => {
    navLinks.forEach((link) => {
      const isMatch = link.getAttribute("href") === `#${id}`;
      link.classList.toggle("active", isMatch);
      if (isMatch) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  };

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      const id = link.getAttribute("href").slice(1);
      setActive(id);
    });
  });

  const sections = navLinks
    .map((link) => document.getElementById(link.getAttribute("href").slice(1)))
    .filter(Boolean);

  if (!sections.length || !("IntersectionObserver" in window)) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActive(entry.target.id);
        }
      });
    },
    { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
  );

  sections.forEach((section) => observer.observe(section));
}

function setCurrentYear() {
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
}

document.addEventListener("DOMContentLoaded", () => {
  initMobileNav();
  initActiveNav();
  renderProjects();
  setCurrentYear();
});
