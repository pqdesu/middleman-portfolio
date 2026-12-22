// Hide [data-reveal] blocks that start below this point on the screen, then show each one once as it scrolls past
const REVEAL_AT = 0.85;

// The huge top margin also shows blocks that a jump down the page skipped over
const revealer = new IntersectionObserver((entries) => {
  entries.filter((entry) => entry.isIntersecting).forEach(({ target }) => {
    target.classList.remove("is-waiting");
    revealer.unobserve(target);
  });
}, { rootMargin: `99999px 0px -${(1 - REVEAL_AT) * 100}% 0px` });

document.querySelectorAll("[data-reveal]").forEach((block) => {
  if (block.getBoundingClientRect().top < window.innerHeight * REVEAL_AT) return;
  block.classList.add("is-waiting");
  revealer.observe(block);
});
