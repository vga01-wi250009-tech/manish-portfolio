const projects = [
  { name: "Neon Runner", category: "Games", description: "A small 2D platform game built in JavaScript for a game jam.", tags: ["JavaScript", "Canvas"] },
  { name: "Japan Travel Explorer", category: "Travel", description: "A modern travel website for discovering destinations, experiences, and trip plans across Japan.", tags: ["HTML", "CSS", "JavaScript"], preview: "projects/japan-travel/index.html" },
  { name: "Himalayan Trails", category: "Travel", description: "A responsive travel and trekking website featuring routes, itineraries, and booking information.", tags: ["HTML", "CSS", "JavaScript"], preview: "projects/himalayan-trails/index.html" },
  { name: "Tokyo Food Guide", category: "Travel", description: "A curated travel website for finding popular restaurants and local food experiences in Tokyo.", tags: ["JavaScript", "Responsive"], preview: "projects/tokyo-food/index.html" },
  { name: "Flavour & Fork", category: "Restaurant", description: "An elegant restaurant website with a digital menu, chef specials, reservations, and contact details.", tags: ["HTML", "CSS", "JavaScript"], preview: "projects/flavour-fork/index.html" },
  { name: "Portfolio Website", category: "Web", description: "A responsive personal portfolio designed and built from scratch.", tags: ["HTML", "CSS"], preview: "index.html" }
];

const categories = ["All", ...new Set(projects.map((project) => project.category))];
let activeCategory = "All";

const introText = document.querySelector(".typewriter");
if (introText && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const completeText = introText.textContent;
  introText.textContent = "";
  let characterIndex = 0;
  const typingTimer = window.setInterval(() => {
    characterIndex += 1;
    introText.textContent = completeText.slice(0, characterIndex);
    if (characterIndex >= completeText.length) window.clearInterval(typingTimer);
  }, 72);
}

function renderProjects() {
  const filterList = document.getElementById("filters");
  const projectList = document.getElementById("project-list");

  filterList.replaceChildren();
  categories.forEach((category) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "filter-btn";
    button.textContent = category;
    button.setAttribute("aria-pressed", String(category === activeCategory));
    button.addEventListener("click", () => {
      activeCategory = category;
      renderProjects();
    });
    filterList.appendChild(button);
  });

  projectList.replaceChildren();
  projects
    .filter((project) => activeCategory === "All" || project.category === activeCategory)
    .forEach((project) => {
      const card = document.createElement("article");
      card.className = "project-card";

      const preview = document.createElement("div");
      preview.className = "project-preview";
      preview.dataset.category = project.category;
      const previewUi = document.createElement("div");
      previewUi.className = "preview-ui";
      preview.appendChild(previewUi);

      const content = document.createElement("div");
      content.className = "project-content";
      content.innerHTML = `
        <div class="project-meta"><span>${project.category}</span><span>2026</span></div>
        <h3></h3>
        <p></p>
        <div class="project-tags"></div>
      `;
      content.querySelector("h3").textContent = project.name;
      content.querySelector("p").textContent = project.description;

      const tags = content.querySelector(".project-tags");
      project.tags.forEach((tag) => {
        const item = document.createElement("span");
        item.textContent = tag;
        tags.appendChild(item);
      });

      if (project.category === "Games") {
        const playButton = document.createElement("button");
        playButton.type = "button";
        playButton.className = "play-project";
        playButton.textContent = "Play game";
        playButton.addEventListener("click", openGame);
        content.appendChild(playButton);
      }

      if (project.preview) {
        const viewButton = document.createElement("button");
        viewButton.type = "button";
        viewButton.className = "play-project";
        viewButton.textContent = "View website";
        viewButton.addEventListener("click", () => openPreview(project));
        content.appendChild(viewButton);
      }

      card.append(preview, content);
      projectList.appendChild(card);
    });
}

const menuButton = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuButton.addEventListener("click", () => {
  const isOpen = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!isOpen));
  navLinks.classList.toggle("open", !isOpen);
  document.body.classList.toggle("menu-open", !isOpen);
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuButton.setAttribute("aria-expanded", "false");
    navLinks.classList.remove("open");
    document.body.classList.remove("menu-open");
  });
});

document.getElementById("year").textContent = new Date().getFullYear();
renderProjects();

const progressBar = document.querySelector(".scroll-progress");
const updateScrollProgress = () => {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
  progressBar.style.width = `${progress}%`;
};
window.addEventListener("scroll", updateScrollProgress, { passive: true });
updateScrollProgress();

const revealTargets = document.querySelectorAll(
  ".section-heading, .about-grid, .skill-card, .project-card, .timeline article, .contact-card"
);
revealTargets.forEach((element) => element.classList.add("reveal"));

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealTargets.forEach((element) => revealObserver.observe(element));
} else {
  revealTargets.forEach((element) => element.classList.add("visible"));
}

const sections = document.querySelectorAll("main section[id]");
const navigationLinks = document.querySelectorAll(".nav-links a[href^='#']");
const navObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    navigationLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
    });
  });
}, { rootMargin: "-35% 0px -55%", threshold: 0 });
sections.forEach((section) => navObserver.observe(section));

const gameModal = document.getElementById("game-modal");
const gameCanvas = document.getElementById("game-canvas");
const gameContext = gameCanvas.getContext("2d");
let gameAnimation = null;
let gameState = null;

function startGame() {
  if (gameAnimation) cancelAnimationFrame(gameAnimation);
  gameState = {
    running: true,
    score: 0,
    speed: 5,
    player: { x: 70, y: 280, width: 34, height: 34, velocityY: 0, grounded: true },
    obstacles: [{ x: 520, width: 28, height: 70 }]
  };
  gameAnimation = requestAnimationFrame(updateGame);
}

function jumpGame() {
  if (!gameState) return;
  if (!gameState.running) {
    startGame();
    return;
  }
  if (gameState.player.grounded) {
    gameState.player.velocityY = -13;
    gameState.player.grounded = false;
  }
}

function updateGame() {
  const canvas = gameCanvas;
  const ctx = gameContext;
  const state = gameState;
  if (!state) return;

  ctx.clearRect(0, 0, canvas.width, canvas.height);
  const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
  gradient.addColorStop(0, "#17182d");
  gradient.addColorStop(1, "#0d0e20");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.strokeStyle = "rgba(169,156,255,.12)";
  ctx.lineWidth = 1;
  for (let x = 0; x < canvas.width; x += 36) {
    ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, canvas.height); ctx.stroke();
  }
  for (let y = 0; y < canvas.height; y += 36) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(canvas.width, y); ctx.stroke();
  }

  const player = state.player;
  player.velocityY += 0.72;
  player.y += player.velocityY;
  if (player.y >= 280) {
    player.y = 280;
    player.velocityY = 0;
    player.grounded = true;
  }

  ctx.fillStyle = "#6757e8";
  ctx.shadowBlur = 18;
  ctx.shadowColor = "#6757e8";
  ctx.fillRect(player.x, player.y, player.width, player.height);
  ctx.shadowBlur = 0;

  state.obstacles.forEach((obstacle) => {
    obstacle.x -= state.speed;
    ctx.fillStyle = "#ff6f91";
    ctx.shadowBlur = 14;
    ctx.shadowColor = "#ff6f91";
    ctx.fillRect(obstacle.x, 314 - obstacle.height, obstacle.width, obstacle.height);
    ctx.shadowBlur = 0;
  });

  ctx.fillStyle = "#85dda9";
  ctx.fillRect(0, 314, canvas.width, 46);

  if (state.obstacles[0] && state.obstacles[0].x < -state.obstacles[0].width) {
    state.obstacles.shift();
    state.score += 1;
    state.speed = Math.min(9, 5 + state.score * 0.25);
    const height = 45 + Math.floor(Math.random() * 55);
    state.obstacles.push({ x: 720 + Math.random() * 180, width: 28, height });
  }

  const obstacle = state.obstacles[0];
  if (obstacle &&
      player.x < obstacle.x + obstacle.width &&
      player.x + player.width > obstacle.x &&
      player.y + player.height > 314 - obstacle.height) {
    state.running = false;
  }

  ctx.fillStyle = "#fff";
  ctx.font = "800 18px DM Sans, sans-serif";
  ctx.fillText(`Score: ${state.score}`, 22, 36);

  if (!state.running) {
    ctx.fillStyle = "rgba(12,13,29,.78)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#fff";
    ctx.textAlign = "center";
    ctx.font = "800 38px Manrope, sans-serif";
    ctx.fillText("Run complete!", canvas.width / 2, 150);
    ctx.font = "600 18px DM Sans, sans-serif";
    ctx.fillText(`Score: ${state.score} — press Restart to try again`, canvas.width / 2, 190);
    ctx.textAlign = "start";
    return;
  }
  gameAnimation = requestAnimationFrame(updateGame);
}

function openGame() {
  if (!gameModal.open) gameModal.showModal();
  document.body.classList.add("menu-open");
  startGame();
}

document.querySelector(".game-close").addEventListener("click", () => {
  gameModal.close();
  document.body.classList.remove("menu-open");
  if (gameAnimation) cancelAnimationFrame(gameAnimation);
});

gameModal.addEventListener("close", () => document.body.classList.remove("menu-open"));
gameModal.addEventListener("click", (event) => {
  if (event.target === gameModal) gameModal.close();
});
document.querySelector(".game-jump").addEventListener("click", jumpGame);
document.querySelector(".game-restart").addEventListener("click", startGame);
gameCanvas.addEventListener("pointerdown", jumpGame);
window.addEventListener("keydown", (event) => {
  if (gameModal.open && (event.code === "Space" || event.code === "ArrowUp")) {
    event.preventDefault();
    jumpGame();
  }
});

const previewModal = document.getElementById("preview-modal");
const previewFrame = document.getElementById("preview-frame");
const previewTitle = document.getElementById("preview-title");

function openPreview(project) {
  previewTitle.textContent = project.name;
  previewFrame.src = project.preview;
  previewFrame.title = `${project.name} website preview`;
  if (!previewModal.open) previewModal.showModal();
  document.body.classList.add("menu-open");
}

document.querySelector(".preview-close").addEventListener("click", () => previewModal.close());
previewModal.addEventListener("close", () => {
  previewFrame.removeAttribute("src");
  document.body.classList.remove("menu-open");
});
previewModal.addEventListener("click", (event) => {
  if (event.target === previewModal) previewModal.close();
});
