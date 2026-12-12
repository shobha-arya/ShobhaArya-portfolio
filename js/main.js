// Portfolio site scripts

// Reusable project data — add or edit objects here to update the Projects grid.
const projects = [
  {
    title: "Hansen Catalogue Simplification",
    role: "Sky · Product SME",
    description:
      "Simplified the Hansen product catalogue for Showmax (44 African territories) and SkyShowtime (22 EU territories) by replacing per-territory product versions with a common base product and property aliases.",
    tags: ["Product Ownership", "Catalogue", "Requirements"],
  },
  {
    title: "International Streaming Launches",
    role: "Sky · Technical Delivery",
    description:
      "Played a key role in launching Peacock, SkyShowtime, Showmax and WOW propositions, including WOW in Germany and Austria, alongside NBCUniversal's product and marketing operations teams.",
    tags: ["Launch Delivery", "Roadmap", "Stakeholders"],
  },
  {
    title: "Payment Platform Integrations",
    role: "Sky · Payments & APIs",
    description:
      "Led event-driven (Kafka) integrations for revenue-critical payment providers including Spreedly, Adyen, PayPal, Klarna and Vertex tax, producing API contracts, audit event definitions and solution designs.",
    tags: ["Kafka", "APIs", "Payments"],
  },
  {
    title: "Strategic Partner Integrations",
    role: "Sky · Partner Delivery",
    description:
      "Delivered integrations with Apple, Amazon, Google, Roku and Boku, leading each from requirements and design through testing, user acceptance and release.",
    tags: ["Partners", "UAT", "Release Management"],
  },
];

/**
 * Reusable project card builder.
 * Accepts { title, role, description, image, tags, demoUrl, sourceUrl, link }.
 */
function createProjectCard({
  title,
  role,
  description,
  image,
  tags = [],
  demoUrl,
  sourceUrl,
  link,
}) {
  const card = document.createElement("article");
  card.className = "card";

  if (image) {
    const img = document.createElement("img");
    img.className = "card-image";
    img.src = image;
    img.alt = `${title} preview`;
    img.loading = "lazy";
    card.appendChild(img);
  }

  if (role) {
    const meta = document.createElement("span");
    meta.className = "card-meta";
    meta.textContent = role;
    card.appendChild(meta);
  }

  const heading = document.createElement("h3");
  heading.textContent = title;

  const text = document.createElement("p");
  text.textContent = description;

  card.append(heading, text);

  if (tags.length) {
    const tagList = document.createElement("ul");
    tagList.className = "tags";
    tags.forEach((tag) => {
      const item = document.createElement("li");
      item.textContent = tag;
      tagList.appendChild(item);
    });
    card.appendChild(tagList);
  }

  const links = [];
  if (demoUrl) links.push({ label: "Live Demo", href: demoUrl });
  if (sourceUrl) links.push({ label: "Source Code", href: sourceUrl });
  if (link && !demoUrl && !sourceUrl) links.push({ label: "View Details", href: link });

  if (links.length) {
    const linksWrap = document.createElement("div");
    linksWrap.className = "card-links";
    links.forEach(({ label, href }) => {
      const anchor = document.createElement("a");
      anchor.href = href;
      anchor.target = "_blank";
      anchor.rel = "noopener noreferrer";
      anchor.textContent = label;
      linksWrap.appendChild(anchor);
    });
    card.appendChild(linksWrap);
  }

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

function setCurrentYear() {
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
}

document.addEventListener("DOMContentLoaded", () => {
  initMobileNav();
  renderProjects();
  setCurrentYear();
});
