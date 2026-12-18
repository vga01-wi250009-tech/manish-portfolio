const menuButton = document.querySelector(".menu-button");
const navLinks = document.querySelector(".navlinks");

if (menuButton && navLinks) {
  menuButton.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(open));
  });
  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
    });
  });
}

const modal = document.getElementById("booking-modal");
const modalTitle = document.getElementById("booking-title");
const form = document.getElementById("booking-form");
const successMessage = document.getElementById("success-message");
const successText = document.getElementById("success-text");

function openBooking(title) {
  if (!modal) return;
  modalTitle.textContent = title;
  form.reset();
  form.hidden = false;
  successMessage.classList.remove("visible");
  const dateField = form.querySelector('input[type="date"]');
  if (dateField) {
    const today = new Date();
    const offset = today.getTimezoneOffset();
    dateField.min = new Date(today.getTime() - offset * 60000).toISOString().slice(0, 10);
  }
  modal.showModal();
  document.body.classList.add("modal-open");
}

document.querySelectorAll("[data-book]").forEach((button) => {
  button.addEventListener("click", () => openBooking(button.dataset.book));
});

if (modal) {
  modal.querySelector(".modal-close").addEventListener("click", () => modal.close());
  modal.addEventListener("close", () => document.body.classList.remove("modal-open"));
  modal.addEventListener("click", (event) => {
    if (event.target === modal) modal.close();
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = new FormData(form).get("name") || "Guest";
    form.hidden = true;
    successText.textContent = `Thanks, ${name}. We have received your request and will send the details shortly.`;
    successMessage.classList.add("visible");
  });
}

document.querySelectorAll(".save-button").forEach((button) => {
  button.addEventListener("click", () => {
    const saved = button.classList.toggle("saved");
    button.setAttribute("aria-label", saved ? "Remove from saved" : "Save place");
    button.textContent = saved ? "♥" : "♡";
    showToast(saved ? "Saved to favourites" : "Removed from favourites");
  });
});

function showToast(message) {
  let toast = document.querySelector(".toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.className = "toast";
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add("visible");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove("visible"), 2200);
}
