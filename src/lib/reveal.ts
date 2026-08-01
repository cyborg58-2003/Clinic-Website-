export function initScrollReveal() {
  if (typeof window === "undefined") return;

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        // Reveal if intersecting or if already scrolled past (above viewport)
        if (entry.isIntersecting || entry.boundingClientRect.top <= 0) {
          const target = entry.target as HTMLElement;
          const delay = target.getAttribute("data-delay");

          if (delay) {
            target.style.transitionDelay = delay;
          }

          // Force reflow and add class
          requestAnimationFrame(() => {
            target.classList.add("is-revealed");
          });

          // Stop observing once revealed
          obs.unobserve(target);
        }
      });
    },
    {
      threshold: 0.02,
      rootMargin: "0px 0px 40px 0px",
    },
  );

  // Function to observe a node
  const observeNode = (node: Element) => {
    if (node.classList.contains("reveal-base") || node.classList.contains("reveal-image")) {
      observer.observe(node);
    }
    // Also check children
    const children = node.querySelectorAll(".reveal-base, .reveal-image");
    children.forEach((child) => observer.observe(child));
  };

  // Observe existing elements
  observeNode(document.body);

  // Use MutationObserver for elements dynamically added by React Router
  const mutationObserver = new MutationObserver((mutations) => {
    mutations.forEach((mutation) => {
      mutation.addedNodes.forEach((node) => {
        if (node.nodeType === Node.ELEMENT_NODE) {
          observeNode(node as Element);
        }
      });
    });
  });

  mutationObserver.observe(document.body, {
    childList: true,
    subtree: true,
  });
}
