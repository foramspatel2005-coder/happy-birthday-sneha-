const music = document.getElementById("bgMusic");

function showPage(pageId) {
  document.querySelectorAll(".screen").forEach(page => {
    page.classList.remove("active");
  });
  document.getElementById(pageId).classList.add("active");
}

function createHearts(containerId) {
  const container = document.getElementById(containerId);
  container.innerHTML = "";

  for (let i = 0; i < 15; i++) {
    const heart = document.createElement("div");
    heart.classList.add("heart");
    heart.innerText = "💗";
    heart.style.left = Math.random() * 90 + "%";
    heart.style.animationDuration = (4 + Math.random() * 3) + "s";
    container.appendChild(heart);
  }
}

/* BUTTON EVENTS */

document.getElementById("enterBtn").addEventListener("click", function() {
  showPage("page2");

  // MUSIC FIX (must be triggered by click)
  music.volume = 0.5;
  music.play().catch(() => {});

  createHearts("hearts2");
});

document.getElementById("nextBtn").addEventListener("click", function() {
  showPage("page3");
  createHearts("hearts3");
});

document.getElementById("loveBtn").addEventListener("click", function() {
  showPage("page4");
  createHearts("hearts4");
});

document.getElementById("shinchanTap").addEventListener("click", function() {
  const reactions = [
    "meri rasmalai ka bday 🎂",
    "ILY forever 💗",
    "Today is your day 🎀",
    "May universe always keeps you happy🧿"
  ];
  document.getElementById("reaction").innerText =
    reactions[Math.floor(Math.random() * reactions.length)];
});