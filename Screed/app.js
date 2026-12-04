document.addEventListener("DOMContentLoaded", () => {
  gsap.registerPlugin(ScrollTrigger);

  gsap.to("#bg img", {
    maxWidth: "1200px",
    top: "30%",
    left: "80%",
    opacity: 0.25,
    scrollTrigger: {
      trigger: "#section2",
      start: "top center", 
      end: "bottom center", 
      scrub: true, 
    },
  });
});
