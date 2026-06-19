function toggleMenu() {
  const links = document.querySelector(".nav-links");
  links.classList.toggle("open");
  document.body.classList.toggle("menu-open", links.classList.contains("open"));
}

function showApiResponse() {
  const select = document.getElementById("api-select");
  const output = document.getElementById("api-output");
  if (!select || !output) return;

  const responses = {
    profile: {
      name: "Ukesh Gurung",
      role: "Full Stack Development Student",
      status: "Learning by building"
    },
    courses: {
      module: "CET138",
      topics: ["HTML", "CSS", "Bootstrap", "JavaScript", "Full Stack"],
      progress: "Portfolio in progress"
    },
    contact: {
      success: true,
      message: "Contact message received",
      nextStep: "Store message in database and send confirmation"
    }
  };

  output.textContent = JSON.stringify(responses[select.value], null, 2);
}

function updateCssPreview() {
  const card = document.getElementById("css-live-card");
  const body = card?.querySelector(".preview-card-body");
  const header = card?.querySelector(".preview-card-header");
  const radius = document.getElementById("radius-range");
  const padding = document.getElementById("padding-range");
  const theme = document.getElementById("theme-select");
  if (!card || !body || !header || !radius || !padding || !theme) return;

  const themes = {
    calm: ["#0d6efd", "#0dcaf0"],
    fresh: ["#20a46b", "#0dcaf0"],
    warm: ["#f0a33a", "#e85d8f"]
  };
  const selected = themes[theme.value] || themes.calm;
  card.style.borderRadius = `${radius.value}px`;
  body.style.padding = `${padding.value}px`;
  header.style.background = `linear-gradient(135deg, ${selected[0]}, ${selected[1]})`;
}

function showTopicPreview(topic) {
  const output = document.getElementById("topic-preview");
  if (!output) return;

  const topics = {
    fullstack: "Full stack connects the browser, server, database and deployment process.",
    html: "HTML gives meaning to content using elements such as headings, forms and sections.",
    css: "CSS controls layout, colour, spacing, animation and responsive design.",
    bootstrap: "Bootstrap gives ready-made responsive components and utility classes.",
    javascript: "JavaScript adds logic, events, validation and live updates to a web page."
  };

  output.textContent = topics[topic] || "Choose a topic to preview what it does.";
}

function previewHtmlForm() {
  const name = document.getElementById("html-demo-name")?.value.trim() || "Student Name";
  const subject = document.getElementById("html-demo-subject")?.value || "General Enquiry";
  const output = document.getElementById("html-form-output");
  if (!output) return;
  output.textContent = `Preview: ${name} selected "${subject}". This is how JavaScript can read form values before submission.`;
}

function updateStackChoice(layer) {
  const output = document.getElementById("stack-choice-output");
  if (!output) return;

  const layers = {
    frontend: "Front-end task: Build the page layout, buttons, forms and responsive user interface.",
    backend: "Back-end task: Create routes, process requests and return secure responses.",
    database: "Database task: Store, search and update application records.",
    deploy: "Deployment task: Put the finished application online and monitor it."
  };

  output.textContent = layers[layer] || "Pick a full stack layer to see its responsibility.";
}

function showBootstrapInfo(message) {
  const output = document.getElementById("bootstrap-info");
  if (!output) return;
  output.textContent = message;
}

function updateBootstrapUtility() {
  const preview = document.getElementById("bs-utility-preview");
  const color = document.getElementById("bs-color")?.value || "primary";
  const size = document.getElementById("bs-size")?.value || "p-3";
  if (!preview) return;

  preview.className = `mt-3 ${size} rounded text-white bg-${color}`;
  preview.textContent = `Classes applied: .${size} .rounded .text-white .bg-${color}`;
}

function checkMiniQuiz(answer) {
  const output = document.getElementById("mini-quiz-output");
  if (!output) return;
  output.textContent = answer === "dom"
    ? "Correct. The DOM lets JavaScript find and update page elements."
    : "Not quite. The best answer here is DOM manipulation.";
}

document.addEventListener("DOMContentLoaded", () => {
  const navLinks = document.querySelectorAll(".nav-links a");
  const currentPage = window.location.pathname.split("/").pop() || "index.html";

  navLinks.forEach((link) => {
    if (link.getAttribute("href") === currentPage) {
      link.classList.add("active");
    }

    link.addEventListener("click", () => {
      document.querySelector(".nav-links")?.classList.remove("open");
      document.body.classList.remove("menu-open");
    });
  });

  const bars = document.querySelectorAll(".skill-bar-fill");
  const revealItems = document.querySelectorAll(".card, .col-card, .info-box, .demo-box, .profile-card, .bs-demo, .stack-layer, .browser-demo");

  revealItems.forEach((item) => item.classList.add("reveal"));

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");

        if (entry.target.classList.contains("skill-bar-fill")) {
          entry.target.style.width = entry.target.getAttribute("data-w") || entry.target.style.getPropertyValue("--w");
        }
      }
    });
  }, { threshold: 0.18 });

  bars.forEach((bar) => {
    bar.setAttribute("data-w", bar.style.getPropertyValue("--w"));
    bar.style.width = "0";
    observer.observe(bar);
  });

  revealItems.forEach((item) => observer.observe(item));

  const scrollTop = document.createElement("button");
  scrollTop.className = "scroll-top";
  scrollTop.type = "button";
  scrollTop.setAttribute("aria-label", "Back to top");
  scrollTop.textContent = "^";
  document.body.appendChild(scrollTop);

  scrollTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  window.addEventListener("scroll", () => {
    scrollTop.classList.toggle("show", window.scrollY > 450);
  });
});
