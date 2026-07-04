const intro = document.getElementById("intro");

// Open Envelope
function openInvitation() {
  if (intro.classList.contains("is-opening")) return;

  intro.classList.add("is-opening");

  window.setTimeout(() => {
    document.body.classList.add("opened");
  }, 1650);
  window.setTimeout(() => {
    document.body.classList.add("hero-ready");
  }, 2050);
  window.setTimeout(() => {
    intro.setAttribute("hidden", "");
  }, 2550);
}

if (intro) {
  intro.addEventListener("click", openInvitation);
  intro.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openInvitation();
    }
  });
}

// Canvas Gold Petals Animation
function initGoldPetals() {
  const container = document.getElementById("petalsContainer");
  if (!container) return;
  
  const canvas = document.createElement("canvas");
  canvas.style.position = "absolute";
  canvas.style.top = "0";
  canvas.style.left = "0";
  canvas.style.width = "100%";
  canvas.style.height = "100%";
  container.appendChild(canvas);
  
  const ctx = canvas.getContext("2d");
  let width = canvas.width = window.innerWidth;
  let height = canvas.height = window.innerHeight;
  
  window.addEventListener("resize", () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });
  
  const petals = [];
  const maxPetals = 45;
  
  class Petal {
    constructor() {
      this.reset();
      this.y = Math.random() * height; // Start at random y initially
    }
    
    reset() {
      this.x = Math.random() * width;
      this.y = -20;
      this.size = Math.random() * 8 + 6;
      this.speedY = Math.random() * 1.2 + 0.6;
      this.speedX = Math.random() * 1.5 - 0.75;
      this.sway = Math.random() * 2 * Math.PI;
      this.swaySpeed = Math.random() * 0.02 + 0.005;
      this.rotation = Math.random() * 360;
      this.rotationSpeed = Math.random() * 1.5 - 0.75;
      this.opacity = Math.random() * 0.4 + 0.45;
    }
    
    update() {
      this.y += this.speedY;
      this.x += this.speedX + Math.sin(this.sway) * 0.4;
      this.sway += this.swaySpeed;
      this.rotation += this.rotationSpeed;
      
      if (this.y > height + 20) {
        this.reset();
      }
    }
    
    draw() {
      ctx.save();
      ctx.translate(this.x, this.y);
      ctx.rotate(this.rotation * Math.PI / 180);
      ctx.globalAlpha = this.opacity;
      
      // Draw organic petal leaf shape
      ctx.beginPath();
      ctx.moveTo(0, -this.size / 2);
      ctx.bezierCurveTo(this.size / 2, -this.size / 2, this.size / 2, this.size / 2, 0, this.size / 2);
      ctx.bezierCurveTo(-this.size / 2, this.size / 2, -this.size / 2, -this.size / 2, 0, -this.size / 2);
      
      // Luxury gold gradients
      const grad = ctx.createLinearGradient(0, -this.size / 2, this.size / 2, this.size / 2);
      grad.addColorStop(0, "#ffe066");
      grad.addColorStop(0.5, "#d4af37");
      grad.addColorStop(1, "#aa7c11");
      
      ctx.fillStyle = grad;
      ctx.fill();
      ctx.restore();
    }
  }
  
  for (let i = 0; i < maxPetals; i++) {
    petals.push(new Petal());
  }
  
  function loop() {
    ctx.clearRect(0, 0, width, height);
    petals.forEach(petal => {
      petal.update();
      petal.draw();
    });
    requestAnimationFrame(loop);
  }
  
  loop();
}

// Countdown timer
function updateCountdown() {
  const countdown = document.querySelector(".countdown");
  if (!countdown) return;
  const targetDate = new Date(countdown.dataset.date).getTime();
  const diff = Math.max(targetDate - Date.now(), 0);

  const days = Math.floor(diff / 86_400_000);
  const hours = Math.floor((diff % 86_400_000) / 3_600_000);
  const minutes = Math.floor((diff % 3_600_000) / 60_000);
  const seconds = Math.floor((diff % 60_000) / 1000);

  document.getElementById("days").textContent = String(days).padStart(3, "0");
  document.getElementById("hours").textContent = String(hours).padStart(2, "0");
  document.getElementById("minutes").textContent = String(minutes).padStart(2, "0");
  document.getElementById("seconds").textContent = String(seconds).padStart(2, "0");
}

// Intersection Observer for scroll reveals
const observer = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    }
  },
  { threshold: 0.12 },
);

document.querySelectorAll(".reveal").forEach((element) => {
  observer.observe(element);
});

// Init on Load
document.addEventListener("DOMContentLoaded", () => {
  updateCountdown();
  window.setInterval(updateCountdown, 1000);
  initGoldPetals();
});
