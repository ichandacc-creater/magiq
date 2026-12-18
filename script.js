const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");
const intro = document.querySelector("#site-intro");
const introVideo = document.querySelector("#intro-video");
const introSkip = document.querySelector("#intro-skip");
document.body.classList.add("intro-active");

function finishIntro() {
  if (intro.classList.contains("is-hidden")) return;
  intro.classList.add("is-hidden");
  document.body.classList.remove("intro-active");
  window.clearTimeout(introFallback);
  window.setTimeout(() => introVideo.pause(), 850);
}

const introFallback = window.setTimeout(finishIntro, 5200);

if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  introVideo.pause();
  finishIntro();
} else {
  introVideo.addEventListener("ended", finishIntro, { once: true });
  introVideo.addEventListener("error", finishIntro, { once: true });
  introVideo.play().catch(finishIntro);
}

introSkip.addEventListener("click", finishIntro);

menuButton.addEventListener("click", () => {
  const open = menuButton.classList.toggle("open");
  nav.classList.toggle("open", open);
  menuButton.setAttribute("aria-expanded", String(open));
});

nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuButton.classList.remove("open");
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

const folderButtons = [...document.querySelectorAll(".folder-card")];
const workCards = [...document.querySelectorAll(".work-card")];
const emptyMessage = document.querySelector(".gallery-empty");

folderButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    let visibleCount = 0;

    folderButtons.forEach((folder) => {
      const active = folder === button;
      folder.classList.toggle("is-active", active);
      folder.setAttribute("aria-pressed", String(active));
    });

    workCards.forEach((card) => {
      const visible = filter === "all" || card.dataset.category === filter;
      card.hidden = !visible;
      if (visible) visibleCount += 1;
    });

    emptyMessage.hidden = visibleCount > 0;
    document.querySelector("#projects").scrollIntoView({ behavior: "smooth" });
  });
});

const sections = [...document.querySelectorAll("main section[id]")];
const navLinks = [...document.querySelectorAll(".main-nav a")];

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navLinks.forEach((link) => {
          link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
        });
      }
    });
  },
  { rootMargin: "-40% 0px -55%", threshold: 0 }
);

sections.forEach((section) => sectionObserver.observe(section));
document.querySelector("#year").textContent = new Date().getFullYear();
