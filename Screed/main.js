document.addEventListener("DOMContentLoaded", () => {
  gsap.registerPlugin(ScrollTrigger);

  // Base parallax + fade effect across sections
  gsap
    .timeline({
      scrollTrigger: {
        trigger: "#fullpage",
        start: "top top",
        end: "bottom bottom",
        scrub: true,
        // markers: true, // uncomment to debug
      },
    })
    // Section 1 → just initial position (optional)
    .fromTo(
      "#bg img",
      { top: "40%", left: "60%", opacity: 1, scale: 1 },
      { top: "40%", left: "60%", opacity: 1, scale: 1 },
    )
    // Section 2 → move right and fade slightly
    .to("#bg img", { yPercent: -4.5, left: "100%", opacity: 0.375, scale: 1.025 })
    // Section 3 → move up a little more, subtle parallax
    .to("#bg img", { yPercent: 0, left: "75%", opacity: 0.15, scale: 1.5 });
});
