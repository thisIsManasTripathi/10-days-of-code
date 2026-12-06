document.addEventListener("DOMContentLoaded", function () {
  const items = document.querySelectorAll(".faq-item");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const supportsHover = window.matchMedia("(hover: hover)").matches;

  items.forEach((item) => {
    const button = item.querySelector(".faq-question");
    const answer = item.querySelector(".faq-answer");
    const liveText = item.querySelector(".q-text-live");
    const fullText = liveText ? liveText.textContent.trim() : "";
    let typingTimer = null;

    if (button && answer) {
      button.addEventListener("click", () => {
        const isOpen = item.classList.toggle("is-open");
        button.setAttribute("aria-expanded", String(isOpen));
        answer.setAttribute("aria-hidden", String(!isOpen));
      });
    }

    if (!liveText || !fullText || prefersReducedMotion || !supportsHover) {
      return;
    }

    const stopTyping = () => {
      if (typingTimer !== null) {
        clearTimeout(typingTimer);
        typingTimer = null;
      }
      liveText.classList.remove("is-typing");
      liveText.textContent = fullText;
    };

    item.addEventListener("mouseenter", () => {
      stopTyping();

      let index = 0;
      const charDelay = Math.max(30, Math.min(22, Math.floor(900 / fullText.length)));
      liveText.textContent = "";
      liveText.classList.add("is-typing");

      const typeNext = () => {
        index += 1;
        liveText.textContent = fullText.slice(0, index);
        if (index < fullText.length) {
          typingTimer = setTimeout(typeNext, charDelay);
        } else {
          typingTimer = null;
          liveText.classList.remove("is-typing");
        }
      };

      typingTimer = setTimeout(typeNext, charDelay);
    });

    item.addEventListener("mouseleave", stopTyping);
  });
});
