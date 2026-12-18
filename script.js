const projects = [
  { name: "Japan Travel Explorer", category: "Travel", description: "A modern travel website for discovering destinations, experiences, and trip plans across Japan.", tags: ["HTML", "CSS", "JavaScript"], preview: "projects/japan-travel/index.html", image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=900&q=85" },
  { name: "Himalayan Trails", category: "Travel", description: "A responsive travel and trekking website featuring routes, itineraries, and booking information.", tags: ["HTML", "CSS", "JavaScript"], preview: "projects/himalayan-trails/index.html", image: "https://images.unsplash.com/photo-1486911278844-a81c5267e227?auto=format&fit=crop&w=900&q=85" },
  { name: "Tokyo Food Guide", category: "Travel", description: "A curated travel website for finding popular restaurants and local food experiences in Tokyo.", tags: ["JavaScript", "Responsive"], preview: "projects/tokyo-food/index.html", image: "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=900&q=85" },
  { name: "Flavour & Fork", category: "Restaurant", description: "An elegant restaurant website with a digital menu, chef specials, reservations, and contact details.", tags: ["HTML", "CSS", "JavaScript"], preview: "projects/flavour-fork/index.html", image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=85" },
  { name: "Portfolio Website", category: "Web", description: "A responsive personal portfolio designed and built from scratch.", tags: ["HTML", "CSS"], preview: "index.html", image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=900&q=85" }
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
      if (project.image) {
        const previewImage = document.createElement("img");
        previewImage.className = "preview-photo";
        previewImage.src = project.image;
        previewImage.alt = `${project.name} preview`;
        previewImage.loading = "lazy";
        previewUi.appendChild(previewImage);
      }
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
        playButton.addEventListener("click", () => openGame(project));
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
let activeGame = "runner";
let snakeTimer = 0;
let reflexStartTime = 0;

function startGame() {
  if (gameAnimation) cancelAnimationFrame(gameAnimation);
  if (activeGame === "memory") {
    startMemory();
    return;
  }
  if (activeGame === "duel") {
    startDuel();
    return;
  }
  if (activeGame === "highlow") {
    startHighLow();
    return;
  }
  if (activeGame === "blackjack") {
    startBlackjack();
    return;
  }
  if (activeGame === "snake") {
    startSnake();
    return;
  }
  if (activeGame === "reflex") {
    startReflex();
    return;
  }
  if (activeGame === "pixel") {
    startPixel();
    return;
  }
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

function startSnake() {
  snakeTimer = 0;
  gameState = {
    running: true,
    score: 0,
    direction: { x: 1, y: 0 },
    nextDirection: { x: 1, y: 0 },
    snake: [{ x: 8, y: 9 }, { x: 7, y: 9 }, { x: 6, y: 9 }],
    food: { x: 12, y: 9 }
  };
  gameAnimation = requestAnimationFrame(updateSnake);
}

function updateSnake(time) {
  const canvas = gameCanvas;
  const ctx = gameContext;
  const state = gameState;
  if (!state) return;
  const cell = 36;
  const speed = Math.max(55, 150 - state.score * 5);

  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "#10172b";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.strokeStyle = "rgba(120,224,255,.09)";
  for (let x = 0; x < canvas.width; x += cell) {
    ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, canvas.height); ctx.stroke();
  }
  for (let y = 0; y < canvas.height; y += cell) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(canvas.width, y); ctx.stroke();
  }

  ctx.fillStyle = "#ffb44a";
  ctx.shadowBlur = 18;
  ctx.shadowColor = "#ffb44a";
  ctx.beginPath();
  ctx.arc(state.food.x * cell + cell / 2, state.food.y * cell + cell / 2, 10, 0, Math.PI * 2);
  ctx.fill();
  ctx.shadowBlur = 0;

  if (time - snakeTimer > speed) {
    snakeTimer = time;
    state.direction = state.nextDirection;
    const head = state.snake[0];
    const next = { x: head.x + state.direction.x, y: head.y + state.direction.y };
    const hitWall = next.x < 0 || next.y < 0 || next.x >= canvas.width / cell || next.y >= canvas.height / cell;
    const hitSelf = state.snake.some((part) => part.x === next.x && part.y === next.y);

    if (hitWall || hitSelf) {
      state.running = false;
    } else {
      state.snake.unshift(next);
      if (next.x === state.food.x && next.y === state.food.y) {
        state.score += 1;
        let newFood;
        do {
          newFood = {
            x: Math.floor(Math.random() * (canvas.width / cell)),
            y: Math.floor(Math.random() * (canvas.height / cell))
          };
        } while (state.snake.some((part) => part.x === newFood.x && part.y === newFood.y));
        state.food = newFood;
      } else {
        state.snake.pop();
      }
    }
  }

  state.snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#67ebc2" : "#44b9a1";
    ctx.shadowBlur = index === 0 ? 16 : 6;
    ctx.shadowColor = "#67ebc2";
    ctx.beginPath();
    ctx.roundRect(part.x * cell + 4, part.y * cell + 4, cell - 8, cell - 8, 8);
    ctx.fill();
  });
  ctx.shadowBlur = 0;

  ctx.fillStyle = "#fff";
  ctx.font = "800 18px DM Sans, sans-serif";
  ctx.fillText(`Score: ${state.score}`, 20, 32);

  if (!state.running) {
    ctx.fillStyle = "rgba(10,16,32,.82)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#fff";
    ctx.textAlign = "center";
    ctx.font = "800 36px Manrope, sans-serif";
    ctx.fillText("Snake complete!", canvas.width / 2, 160);
    ctx.font = "600 18px DM Sans, sans-serif";
    ctx.fillText(`Score: ${state.score} — press Restart`, canvas.width / 2, 198);
    ctx.textAlign = "start";
    return;
  }
  gameAnimation = requestAnimationFrame(updateSnake);
}

function setSnakeDirection(direction) {
  if (activeGame !== "snake" || !gameState) return;
  const current = gameState.direction;
  if (direction.x === -current.x && direction.y === -current.y) return;
  gameState.nextDirection = direction;
}

function startReflex() {
  gameState = {
    running: true,
    round: 0,
    hits: 0,
    score: 0,
    target: { x: 300, y: 150, radius: 36 }
  };
  placeReflexTarget();
  drawReflex();
  gameAnimation = requestAnimationFrame(updateReflex);
}

function placeReflexTarget() {
  if (!gameState) return;
  gameState.target = {
    x: 70 + Math.random() * 580,
    y: 70 + Math.random() * 220,
    radius: 28 + Math.random() * 16
  };
  reflexStartTime = performance.now();
}

function drawReflex() {
  const ctx = gameContext;
  const state = gameState;
  if (!state) return;
  ctx.clearRect(0, 0, gameCanvas.width, gameCanvas.height);
  const gradient = ctx.createRadialGradient(360, 180, 20, 360, 180, 360);
  gradient.addColorStop(0, "#24345d");
  gradient.addColorStop(1, "#10142a");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, gameCanvas.width, gameCanvas.height);

  ctx.fillStyle = "#fff";
  ctx.font = "800 18px DM Sans, sans-serif";
  ctx.fillText(`Hits: ${state.hits} / 10`, 22, 36);
  ctx.fillText(`Score: ${state.score}`, 22, 62);

  if (state.running) {
    ctx.fillStyle = "#7de6c2";
    ctx.shadowBlur = 24;
    ctx.shadowColor = "#7de6c2";
    ctx.beginPath();
    ctx.arc(state.target.x, state.target.y, state.target.radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#102139";
    ctx.beginPath();
    ctx.arc(state.target.x, state.target.y, state.target.radius * .45, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.shadowBlur = 0;
}

function updateReflex() {
  drawReflex();
  if (gameState && gameState.running) gameAnimation = requestAnimationFrame(updateReflex);
}

function hitReflex(event) {
  if (!gameState || !gameState.running) return;
  const rect = gameCanvas.getBoundingClientRect();
  const x = (event.clientX - rect.left) * (gameCanvas.width / rect.width);
  const y = (event.clientY - rect.top) * (gameCanvas.height / rect.height);
  const target = gameState.target;
  const distance = Math.hypot(x - target.x, y - target.y);
  if (distance <= target.radius) {
    const reaction = performance.now() - reflexStartTime;
    gameState.hits += 1;
    gameState.score += Math.max(100, Math.round(1000 - reaction));
    if (gameState.hits >= 10) {
      gameState.running = false;
      const ctx = gameContext;
      ctx.fillStyle = "rgba(10,16,32,.86)";
      ctx.fillRect(0, 0, gameCanvas.width, gameCanvas.height);
      ctx.fillStyle = "#fff";
      ctx.textAlign = "center";
      ctx.font = "800 36px Manrope, sans-serif";
      ctx.fillText("Reflex complete!", gameCanvas.width / 2, 160);
      ctx.font = "600 18px DM Sans, sans-serif";
      ctx.fillText(`Score: ${gameState.score}`, gameCanvas.width / 2, 198);
      ctx.textAlign = "start";
    } else {
      placeReflexTarget();
      drawReflex();
    }
  } else {
    gameState.score = Math.max(0, gameState.score - 50);
    drawReflex();
  }
}

function startPixel() {
  gameState = {
    running: true,
    score: 0,
    player: { x: 1, y: 4 },
    crystals: [
      { x: 4, y: 2 }, { x: 7, y: 6 }, { x: 10, y: 1 },
      { x: 13, y: 5 }, { x: 16, y: 2 }, { x: 15, y: 7 }
    ],
    startedAt: performance.now(),
    duration: 45000
  };
  drawPixel();
  gameAnimation = requestAnimationFrame(updatePixel);
}

function drawPixel() {
  const ctx = gameContext;
  const state = gameState;
  if (!state) return;
  const cell = 40;
  ctx.clearRect(0, 0, gameCanvas.width, gameCanvas.height);
  ctx.imageSmoothingEnabled = false;

  ctx.fillStyle = "#18245a";
  ctx.fillRect(0, 0, gameCanvas.width, gameCanvas.height);
  ctx.fillStyle = "#ffb56b";
  ctx.fillRect(0, 0, gameCanvas.width, 42);
  ctx.fillStyle = "#f58f74";
  ctx.fillRect(0, 42, gameCanvas.width, 16);

  ctx.fillStyle = "#9b77d9";
  ctx.beginPath();
  ctx.moveTo(0, 180);
  ctx.lineTo(120, 92);
  ctx.lineTo(235, 180);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#775cae";
  ctx.beginPath();
  ctx.moveTo(150, 180);
  ctx.lineTo(300, 76);
  ctx.lineTo(430, 180);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = "#263d78";
  ctx.fillRect(0, 180, gameCanvas.width, 180);
  ctx.fillStyle = "#365a86";
  ctx.fillRect(0, 194, gameCanvas.width, 166);

  for (let y = 0; y < 9; y += 1) {
    for (let x = 0; x < 18; x += 1) {
      ctx.fillStyle = (x + y) % 2 ? "#315f72" : "#386b78";
      ctx.fillRect(x * cell, 198 + y * cell - 198, cell, cell);
    }
  }

  ctx.fillStyle = "#4e926a";
  ctx.fillRect(0, 198, gameCanvas.width, 18);
  ctx.fillStyle = "#78b95e";
  ctx.fillRect(0, 198, gameCanvas.width, 7);

  ctx.fillStyle = "#5a315d";
  ctx.fillRect(105, 160, 18, 38);
  ctx.fillRect(225, 150, 18, 48);
  ctx.fillRect(520, 158, 18, 40);
  ctx.fillStyle = "#7e4c75";
  ctx.fillRect(96, 145, 36, 18);
  ctx.fillRect(216, 135, 36, 18);
  ctx.fillRect(511, 143, 36, 18);

  state.crystals.forEach((crystal) => {
    const x = crystal.x * cell;
    const y = crystal.y * cell;
    ctx.fillStyle = "#ff92df";
    ctx.fillRect(x + 12, y + 5, 16, 30);
    ctx.fillRect(x + 7, y + 12, 26, 16);
    ctx.fillStyle = "#fff2ff";
    ctx.fillRect(x + 16, y + 9, 5, 10);
    ctx.fillRect(x + 10, y + 15, 5, 5);
  });
  ctx.shadowBlur = 0;

  const px = state.player.x * cell;
  const py = state.player.y * cell;
  ctx.fillStyle = "#5a2e6f";
  ctx.fillRect(px + 9, py + 4, 22, 7);
  ctx.fillStyle = "#74ebc4";
  ctx.fillRect(px + 7, py + 11, 26, 18);
  ctx.fillRect(px + 11, py + 29, 7, 7);
  ctx.fillRect(px + 22, py + 29, 7, 7);
  ctx.fillStyle = "#f4b490";
  ctx.fillRect(px + 12, py + 14, 16, 10);
  ctx.fillStyle = "#18243b";
  ctx.fillRect(px + 14, py + 16, 4, 4);
  ctx.fillRect(px + 22, py + 16, 4, 4);

  const remaining = Math.max(0, Math.ceil((state.duration - (performance.now() - state.startedAt)) / 1000));
  ctx.fillStyle = "#fff";
  ctx.font = "800 18px DM Sans, sans-serif";
  ctx.fillText(`Crystals: ${state.score} / 6`, 18, 24);
  ctx.textAlign = "right";
  ctx.fillText(`Time: ${remaining}s`, gameCanvas.width - 18, 24);
  ctx.textAlign = "start";
}

function updatePixel() {
  if (!gameState) return;
  drawPixel();
  const elapsed = performance.now() - gameState.startedAt;
  if (elapsed >= gameState.duration || gameState.score >= 6) {
    gameState.running = false;
    const ctx = gameContext;
    ctx.fillStyle = "rgba(10,16,32,.82)";
    ctx.fillRect(0, 0, gameCanvas.width, gameCanvas.height);
    ctx.fillStyle = "#fff";
    ctx.textAlign = "center";
    ctx.font = "800 36px Manrope, sans-serif";
    ctx.fillText(gameState.score >= 6 ? "Quest complete!" : "Time is up!", gameCanvas.width / 2, 160);
    ctx.font = "600 18px DM Sans, sans-serif";
    ctx.fillText(`Crystals: ${gameState.score} / 6 — press Restart`, gameCanvas.width / 2, 198);
    ctx.textAlign = "start";
    return;
  }
  gameAnimation = requestAnimationFrame(updatePixel);
}

function movePixel(direction) {
  if (activeGame !== "pixel" || !gameState || !gameState.running) return;
  const player = gameState.player;
  player.x = Math.max(0, Math.min(17, player.x + direction.x));
  player.y = Math.max(0, Math.min(8, player.y + direction.y));
  const foundIndex = gameState.crystals.findIndex((crystal) => crystal.x === player.x && crystal.y === player.y);
  if (foundIndex >= 0) {
    gameState.crystals.splice(foundIndex, 1);
    gameState.score += 1;
  }
  drawPixel();
}

const cardRanks = ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"];
const cardSuits = ["♠", "♥", "♦", "♣"];

function randomCard() {
  return {
    rank: 1 + Math.floor(Math.random() * 13),
    suit: cardSuits[Math.floor(Math.random() * cardSuits.length)]
  };
}

function cardLabel(card) {
  return cardRanks[card.rank - 1];
}

function drawCard(ctx, x, y, width, height, card, faceUp = true) {
  ctx.fillStyle = "#fdfbf7";
  ctx.strokeStyle = "#d7d1c5";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(x, y, width, height, 10);
  ctx.fill();
  ctx.stroke();

  if (!faceUp) {
    ctx.fillStyle = "#b94654";
    ctx.beginPath();
    ctx.roundRect(x + 7, y + 7, width - 14, height - 14, 7);
    ctx.fill();
    ctx.fillStyle = "#f2d39c";
    ctx.font = "800 22px Georgia, serif";
    ctx.textAlign = "center";
    ctx.fillText("♛", x + width / 2, y + height / 2 + 8);
    ctx.textAlign = "start";
    return;
  }

  const red = card.suit === "♥" || card.suit === "♦";
  ctx.fillStyle = red ? "#b9343f" : "#20283a";
  ctx.textAlign = "left";
  ctx.font = "800 18px Georgia, serif";
  ctx.fillText(cardLabel(card), x + 10, y + 24);
  ctx.font = "800 34px Georgia, serif";
  ctx.textAlign = "center";
  ctx.fillText(card.suit, x + width / 2, y + height / 2 + 12);
  ctx.textAlign = "start";
}

function drawTableBackground(title) {
  const ctx = gameContext;
  ctx.clearRect(0, 0, gameCanvas.width, gameCanvas.height);
  ctx.fillStyle = "#17352c";
  ctx.fillRect(0, 0, gameCanvas.width, gameCanvas.height);
  ctx.fillStyle = "#1f4a3b";
  ctx.fillRect(14, 14, gameCanvas.width - 28, gameCanvas.height - 28);
  ctx.strokeStyle = "rgba(242,211,156,.32)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(14, 14, gameCanvas.width - 28, gameCanvas.height - 28, 28);
  ctx.stroke();
  ctx.fillStyle = "#f2d39c";
  ctx.textAlign = "center";
  ctx.font = "800 16px DM Sans, sans-serif";
  ctx.fillText(title.toUpperCase(), gameCanvas.width / 2, 42);
  ctx.textAlign = "start";
}

function startMemory() {
  const ranks = [1, 2, 3, 4, 5, 6];
  const cards = [...ranks, ...ranks].sort(() => Math.random() - 0.5).map((rank, index) => ({
    rank,
    suit: cardSuits[index % 4],
    faceUp: false,
    matched: false
  }));
  gameState = { running: true, cards, openCards: [], moves: 0, score: 0 };
  drawMemory();
  gameAnimation = null;
}

function drawMemory() {
  drawTableBackground("Royal Memory");
  const state = gameState;
  if (!state) return;
  const cardWidth = 92;
  const cardHeight = 122;
  const gap = 16;
  const startX = (gameCanvas.width - (cardWidth * 4 + gap * 3)) / 2;
  const startY = 65;
  state.cards.forEach((card, index) => {
    const column = index % 4;
    const row = Math.floor(index / 4);
    card.x = startX + column * (cardWidth + gap);
    card.y = startY + row * (cardHeight + 10);
    if (card.matched) {
      gameContext.globalAlpha = 0.18;
    }
    drawCard(gameContext, card.x, card.y, cardWidth, cardHeight, card, card.faceUp || card.matched);
    gameContext.globalAlpha = 1;
  });
  gameContext.fillStyle = "#f2d39c";
  gameContext.font = "800 16px DM Sans, sans-serif";
  gameContext.fillText(`Moves: ${state.moves}`, 30, 338);
}

function hitMemory(event) {
  if (!gameState || !gameState.running) return;
  const rect = gameCanvas.getBoundingClientRect();
  const x = (event.clientX - rect.left) * (gameCanvas.width / rect.width);
  const y = (event.clientY - rect.top) * (gameCanvas.height / rect.height);
  const card = gameState.cards.find((item) => !item.matched && !item.faceUp &&
    x >= item.x && x <= item.x + 92 && y >= item.y && y <= item.y + 122);
  if (!card || gameState.openCards.length >= 2) return;

  card.faceUp = true;
  gameState.openCards.push(card);
  if (gameState.openCards.length === 2) {
    gameState.moves += 1;
    const [first, second] = gameState.openCards;
    if (first.rank === second.rank) {
      first.matched = true;
      second.matched = true;
      gameState.score += 1;
      gameState.openCards = [];
      if (gameState.score === 6) {
        gameState.running = false;
        drawMemory();
        const ctx = gameContext;
        ctx.fillStyle = "rgba(18,48,39,.82)";
        ctx.fillRect(0, 0, gameCanvas.width, gameCanvas.height);
        ctx.fillStyle = "#fff";
        ctx.textAlign = "center";
        ctx.font = "800 36px Manrope, sans-serif";
        ctx.fillText("Pairs complete!", gameCanvas.width / 2, 170);
        ctx.font = "600 18px DM Sans, sans-serif";
        ctx.fillText(`Moves: ${gameState.moves}`, gameCanvas.width / 2, 205);
        ctx.textAlign = "start";
      }
    } else {
      window.setTimeout(() => {
        first.faceUp = false;
        second.faceUp = false;
        gameState.openCards = [];
        drawMemory();
      }, 650);
    }
  }
  drawMemory();
}

function startDuel() {
  gameState = { running: true, wins: 0, rounds: 0, player: null, dealer: null };
  drawDuel();
}

function drawDuel(message = "Choose a card to begin") {
  drawTableBackground("Card Duel");
  const ctx = gameContext;
  ctx.fillStyle = "#f2d39c";
  ctx.font = "700 14px DM Sans, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(message, gameCanvas.width / 2, 58);
  ctx.textAlign = "start";
  if (gameState.player) drawCard(ctx, 230, 95, 120, 170, gameState.player);
  if (gameState.dealer) drawCard(ctx, 370, 95, 120, 170, gameState.dealer);
  ctx.fillStyle = "#f2d39c";
  ctx.font = "800 16px DM Sans, sans-serif";
  ctx.fillText("You", 260, 285);
  ctx.fillText("Dealer", 398, 285);
  ctx.fillText(`Rounds: ${gameState.rounds}  Wins: ${gameState.wins}`, 30, 338);
}

function playDuel() {
  if (!gameState || !gameState.running) startDuel();
  gameState.player = randomCard();
  gameState.dealer = randomCard();
  gameState.rounds += 1;
  let message;
  if (gameState.player.rank === gameState.dealer.rank) {
    message = "A draw";
  } else if (gameState.player.rank > gameState.dealer.rank) {
    gameState.wins += 1;
    message = "You win this round";
  } else {
    message = "Dealer wins this round";
  }
  drawDuel(message);
}

function startHighLow() {
  gameState = { running: true, current: randomCard(), streak: 0, best: 0 };
  drawHighLow();
}

function drawHighLow(message = "Predict the next card") {
  drawTableBackground("High & Low");
  const ctx = gameContext;
  drawCard(ctx, 300, 86, 120, 170, gameState.current);
  ctx.fillStyle = "#f2d39c";
  ctx.textAlign = "center";
  ctx.font = "800 15px DM Sans, sans-serif";
  ctx.fillText(message, gameCanvas.width / 2, 278);
  ctx.fillText(`Streak: ${gameState.streak}   Best: ${gameState.best}`, gameCanvas.width / 2, 307);
  ctx.textAlign = "start";
}

function playHighLow(choice) {
  if (!gameState || !gameState.running) startHighLow();
  const next = randomCard();
  const correct = choice === "high" ? next.rank >= gameState.current.rank : next.rank <= gameState.current.rank;
  if (correct) {
    gameState.streak += 1;
    gameState.best = Math.max(gameState.best, gameState.streak);
  } else {
    gameState.streak = 0;
  }
  gameState.current = next;
  drawHighLow(correct ? "Correct!" : "Not this time");
}

function startBlackjack() {
  gameState = {
    running: true,
    player: [randomCard(), randomCard()],
    dealer: [randomCard(), randomCard()],
    stood: false,
    result: ""
  };
  drawBlackjack();
}

function blackjackValue(cards) {
  let value = cards.reduce((total, card) => total + Math.min(card.rank, 10), 0);
  const aces = cards.filter((card) => card.rank === 1).length;
  while (value + 10 <= 21 && aces > 0) {
    value += 10;
  }
  return value;
}

function drawBlackjack() {
  drawTableBackground("Blackjack Lounge");
  const ctx = gameContext;
  gameState.dealer.forEach((card, index) => drawCard(ctx, 290 + index * 88, 64, 76, 108, card, index === 0));
  ctx.fillStyle = "#f2d39c";
  ctx.textAlign = "center";
  ctx.font = "800 14px DM Sans, sans-serif";
  ctx.fillText(`Dealer: ${gameState.stood ? blackjackValue(gameState.dealer) : "?"}`, gameCanvas.width / 2, 188);

  gameState.player.forEach((card, index) => drawCard(ctx, 290 + index * 88, 206, 76, 108, card, true));
  ctx.fillText(`Your hand: ${blackjackValue(gameState.player)}`, gameCanvas.width / 2, 329);
  if (gameState.result) {
    ctx.font = "800 18px DM Sans, sans-serif";
    ctx.fillText(gameState.result, gameCanvas.width / 2, 47);
  }
  ctx.textAlign = "start";
}

function blackjackHit() {
  if (!gameState || !gameState.running) startBlackjack();
  if (gameState.stood) return;
  gameState.player.push(randomCard());
  if (blackjackValue(gameState.player) >= 21) blackjackStand();
  else drawBlackjack();
}

function blackjackStand() {
  if (!gameState) return;
  gameState.stood = true;
  while (blackjackValue(gameState.dealer) < 17) gameState.dealer.push(randomCard());
  const playerValue = blackjackValue(gameState.player);
  const dealerValue = blackjackValue(gameState.dealer);
  if (playerValue > 21) gameState.result = "Bust — Dealer wins";
  else if (dealerValue > 21 || playerValue > dealerValue) gameState.result = "You win";
  else if (playerValue === dealerValue) gameState.result = "Push";
  else gameState.result = "Dealer wins";
  gameState.running = false;
  drawBlackjack();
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

function openGame(project) {
  activeGame = project.game || "runner";
  const gameTitle = document.getElementById("game-title");
  const gameInstruction = document.querySelector(".game-controls p");
  const actionButton = document.querySelector(".game-jump");
  const restartButton = document.querySelector(".game-restart");
  restartButton.textContent = "Restart";
  gameTitle.textContent = project.name;
  if (activeGame === "memory") {
    gameInstruction.innerHTML = "<strong>Goal:</strong> Find all matching pairs";
    actionButton.textContent = "Restart";
  } else if (activeGame === "duel") {
    gameInstruction.innerHTML = "<strong>Goal:</strong> Draw a stronger card";
    actionButton.textContent = "Draw";
  } else if (activeGame === "highlow") {
    gameInstruction.innerHTML = "<strong>Goal:</strong> Build the best streak";
    actionButton.textContent = "Higher";
    restartButton.textContent = "Lower";
  } else if (activeGame === "blackjack") {
    gameInstruction.innerHTML = "<strong>Goal:</strong> Reach 21 without busting";
    actionButton.textContent = "Hit";
    restartButton.textContent = "Stand";
  } else if (activeGame === "snake") {
    gameInstruction.innerHTML = "<strong>Move:</strong> Arrow keys / WASD";
    actionButton.textContent = "Start";
  } else if (activeGame === "reflex") {
    gameInstruction.innerHTML = "<strong>Goal:</strong> Hit 10 glowing targets";
    actionButton.textContent = "Start";
  } else if (activeGame === "pixel") {
    gameInstruction.innerHTML = "<strong>Move:</strong> Arrow keys / WASD";
    actionButton.textContent = "Start";
  } else {
    gameInstruction.innerHTML = "<strong>Jump:</strong> Space / Arrow Up / Tap";
    actionButton.textContent = "Jump";
  }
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
document.querySelector(".game-jump").addEventListener("click", () => {
  if (activeGame === "runner") jumpGame();
  else if (activeGame === "duel") playDuel();
  else if (activeGame === "highlow") playHighLow("high");
  else if (activeGame === "blackjack") blackjackHit();
  else startGame();
});
document.querySelector(".game-restart").addEventListener("click", () => {
  if (activeGame === "highlow") playHighLow("low");
  else if (activeGame === "blackjack") blackjackStand();
  else startGame();
});
gameCanvas.addEventListener("pointerdown", (event) => {
  if (activeGame === "runner") jumpGame();
  else if (activeGame === "reflex") hitReflex(event);
  else if (activeGame === "memory") hitMemory(event);
});
window.addEventListener("keydown", (event) => {
  if (!gameModal.open) return;
  if (activeGame === "runner" && (event.code === "Space" || event.code === "ArrowUp")) {
    event.preventDefault();
    jumpGame();
  }
  if (activeGame === "snake") {
    const directions = {
      ArrowUp: { x: 0, y: -1 }, KeyW: { x: 0, y: -1 },
      ArrowDown: { x: 0, y: 1 }, KeyS: { x: 0, y: 1 },
      ArrowLeft: { x: -1, y: 0 }, KeyA: { x: -1, y: 0 },
      ArrowRight: { x: 1, y: 0 }, KeyD: { x: 1, y: 0 }
    };
    if (directions[event.code]) {
      event.preventDefault();
      setSnakeDirection(directions[event.code]);
    }
  }
  if (activeGame === "pixel") {
    const directions = {
      ArrowUp: { x: 0, y: -1 }, KeyW: { x: 0, y: -1 },
      ArrowDown: { x: 0, y: 1 }, KeyS: { x: 0, y: 1 },
      ArrowLeft: { x: -1, y: 0 }, KeyA: { x: -1, y: 0 },
      ArrowRight: { x: 1, y: 0 }, KeyD: { x: 1, y: 0 }
    };
    if (directions[event.code]) {
      event.preventDefault();
      movePixel(directions[event.code]);
    }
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
