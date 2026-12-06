const menuButton = document.querySelector(".menu-toggle");
const menu = document.querySelector(".main-nav");

menuButton?.addEventListener("click", () => {
  const isOpen = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!isOpen));
  menu?.classList.toggle("is-open", !isOpen);
  document.body.classList.toggle("menu-open", !isOpen);
});
menu?.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  menu.classList.remove("is-open");
  menuButton?.setAttribute("aria-expanded", "false");
  document.body.classList.remove("menu-open");
}));

// Keep the supplied SONIA logo when the project is merged into its original repository.
// If the file is missing in a standalone preview, gracefully show a text wordmark.
document.querySelectorAll(".brand-logo").forEach(logo => {
  const showFallback = () => {
    logo.hidden = true;
    const fallback = logo.parentElement?.querySelector(".brand-fallback");
    if (fallback) fallback.style.display = "inline";
  };
  logo.addEventListener("error", showFallback);
  if (logo.complete && logo.naturalWidth === 0) showFallback();
});

// Scroll progress and soft reveal animation.
const progressBar = document.querySelector(".scroll-progress span");
const updateProgress = () => {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const amount = max > 0 ? (window.scrollY / max) * 100 : 0;
  if (progressBar) progressBar.style.width = `${amount}%`;
};
window.addEventListener("scroll", updateProgress, { passive: true });
updateProgress();

const revealItems = document.querySelectorAll(".reveal, .style-card");
if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach(item => revealObserver.observe(item));
} else {
  revealItems.forEach(item => item.classList.add("is-visible"));
}

// The gallery contains only the six genuine sample-work photos supplied for three styles.
const portfolioSlots = document.querySelectorAll(".portfolio-slot");
portfolioSlots.forEach(slot => {
  const image = slot.querySelector("img");
  image?.addEventListener("error", () => {
    // Hide a broken entry rather than showing an empty or misleading placeholder.
    slot.hidden = true;
  });
});

// Portfolio category filters.
document.querySelectorAll(".filter-button").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelector(".filter-button.is-active")?.classList.remove("is-active");
    button.classList.add("is-active");
    const filter = button.dataset.filter;
    portfolioSlots.forEach(slot => {
      const hidden = filter !== "all" && slot.dataset.category !== filter;
      slot.classList.toggle("is-filtered", hidden);
    });
  });
});

// Accessible lightbox for real sample-work images only.
const lightbox = document.querySelector(".lightbox");
const lightboxImage = lightbox?.querySelector(".lightbox-content img");
const lightboxCaption = lightbox?.querySelector(".lightbox-content p");
const closeLightbox = () => {
  if (!lightbox) return;
  lightbox.hidden = true;
  document.body.style.overflow = "";
  if (lightboxImage) lightboxImage.src = "";
};
portfolioSlots.forEach(slot => {
  slot.addEventListener("click", () => {
    if (slot.hidden || !lightbox || !lightboxImage) return;
    const source = slot.querySelector("img")?.getAttribute("src");
    if (!source) return;
    lightboxImage.src = source;
    lightboxImage.alt = slot.querySelector("img")?.alt || "نمونه‌کار سونیا";
    if (lightboxCaption) lightboxCaption.textContent = slot.querySelector(".slot-caption span")?.textContent || "";
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    lightbox.querySelector(".lightbox-close")?.focus();
  });
});
lightbox?.querySelector(".lightbox-close")?.addEventListener("click", closeLightbox);
lightbox?.querySelector(".lightbox-backdrop")?.addEventListener("click", closeLightbox);
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && lightbox && !lightbox.hidden) closeLightbox();
});
