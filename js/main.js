// Portfolio site scripts

// Key programmes and delivery work from Shobha's CV.
// Add a `link` (e.g. a case study or public URL) to show a "View" button on a card.
const projects = [
  {
    title: "Hansen Catalogue Simplification",
    description:
      "Simplified the Hansen product catalogue for Showmax (44 African territories) and SkyShowtime (22 EU territories) by replacing per-territory product versions with a common base product and property aliases.",
    tags: ["Product Ownership", "Catalogue", "Requirements"],
  },
  {
    title: "International Streaming Launches",
    description:
      "Played a key role in launching Peacock, SkyShowtime, Showmax and WOW propositions, including WOW in Germany and Austria, alongside NBCUniversal's product and marketing operations teams.",
    tags: ["Launch Delivery", "Roadmap", "Stakeholders"],
  },
  {
    title: "Payment Platform Integrations",
    description:
      "Led event-driven (Kafka) integrations for revenue-critical payment providers including Spreedly, Adyen, PayPal, Klarna and Vertex tax, producing API contracts, audit event definitions and solution designs.",
    tags: ["Kafka", "APIs", "Payments"],
  },
  {
    title: "Strategic Partner Integrations",
    description:
      "Delivered integrations with Apple, Amazon, Google, Roku and Boku, leading each from requirements and design through testing, user acceptance and release.",
    tags: ["Partners", "UAT", "Release Management"],
  },
];

function renderProjects() {
  const grid = document.getElementById("projects-grid");
  if (!grid) return;

  grid.innerHTML = "";
  projects.forEach(({ title, description, tags = [], link }) => {
    const card = document.createElement("article");
    card.className = "card";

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

    if (link) {
      const links = document.createElement("div");
      links.className = "card-links";

      const anchor = document.createElement("a");
      anchor.href = link;
      anchor.target = "_blank";
      anchor.rel = "noopener noreferrer";
      anchor.textContent = "View details";

      links.appendChild(anchor);
      card.appendChild(links);
    }

    grid.appendChild(card);
  });
}

function setCurrentYear() {
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
}

document.addEventListener("DOMContentLoaded", () => {
  renderProjects();
  setCurrentYear();
});
