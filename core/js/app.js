// app.js: live-site version (GSAP title and scroll animations only).
// Needs GSAP and ScrollTrigger loaded first, e.g. from a CDN <script> tag.

document.addEventListener("DOMContentLoaded", () => {
  // GSAP
  try {
    gsap.registerPlugin(ScrollTrigger);
    const nav = document.querySelector(".site-nav");
    const navHeight = nav.offsetHeight;
    const title = document.querySelector("#title h1");

    gsap.fromTo(
      title,
      {
        scale: 4,
        y: -navHeight * 4.854,
      },
      {
        scale: 1.125,
        y: 0,
        duration: 1,
        scrollTrigger: {
          trigger: "#title",
          end: "bottom top",
          invalidateOnRefresh: true,
          scrub: 2,
          ease: "power2.out",
        },
      },
    );

    document.querySelectorAll(".scroll_wrap").forEach((wrap) => {
      const triggers = wrap.querySelectorAll(".scroll_trigger");
      const items = wrap.querySelectorAll(".scroll_item");

      triggers.forEach((trigger, index) => {
        const background = trigger.querySelector(".scroll_background");
        const item = items[index];

        if (index === 0) {
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: trigger,
              start: "top 0.01%",
              end: "bottom top",
              scrub: true,
              // markers: true,
            },
            defaults: { ease: "none" },
          });

          tl.fromTo(
            item,
            { clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)" },
            { clipPath: "polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)" },
          );
        } else if (index === items.length - 1) {
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: trigger,
              start: "top bottom",
              end: "bottom bottom",
              scrub: true,
              // markers: true,
            },
            defaults: { ease: "none" },
          });

          tl.fromTo(
            item,
            { clipPath: "polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)" },
            { clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)" },
          );
        } else {
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: trigger,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
            defaults: { ease: "none" },
          });

          tl.fromTo(
            item,
            { clipPath: "polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)" },
            { clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)" },
          );

          tl.to(item, {
            clipPath: "polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)",
          });
        }

        const tl2 = gsap.timeline({
          scrollTrigger: {
            trigger: trigger,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
          defaults: { ease: "none" },
        });

        tl2.to(background, { yPercent: 50 });
      });

    });
  } catch (e) {
    console.warn("GSAP failed:", e);
  }
});
