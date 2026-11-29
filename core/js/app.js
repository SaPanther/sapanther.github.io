// app.js: live-site version (GSAP title and scroll animations only).
// Needs GSAP and ScrollTrigger loaded first, e.g. from a CDN <script> tag.

document.addEventListener("DOMContentLoaded", () => {
  // GSAP
  try {
    gsap.registerPlugin(ScrollTrigger);
    const cover = document.querySelector(".cover-image");
    const nav = document.querySelector(".site-nav");
    const titleWrap = document.querySelector("#title");
    const title = titleWrap.querySelector("h1");

    // Scroll position where the header reaches the top and sticks.
    const stickPoint = () =>
      cover.offsetHeight + parseFloat(getComputedStyle(nav).marginTop);

    // Where the big title starts, measured fresh at every resize so it
    // always fits the screen: as wide as 88% of the cover (never more
    // than 4x), centred across it, a little above the middle.
    const big = () => {
      const w = title.offsetWidth;
      const h = title.offsetHeight;
      const coverBox = cover.getBoundingClientRect();
      const wrapBox = titleWrap.getBoundingClientRect();
      const scale = Math.min(
        4,
        (coverBox.width * 0.88) / w,
        (cover.offsetHeight * 0.3) / h,
      );
      // title centre, untransformed, with the page scrolled to the top
      const cx = wrapBox.left + title.offsetLeft + w / 2;
      const cy = stickPoint() + titleWrap.offsetTop + title.offsetTop + h / 2;
      return {
        scale,
        x: coverBox.left + coverBox.width / 2 - cx,
        y: cover.offsetHeight * 0.42 - cy,
      };
    };
    let state = big();

    gsap.fromTo(
      title,
      {
        scale: () => state.scale,
        x: () => state.x,
        y: () => state.y,
      },
      {
        scale: 1,
        x: 0,
        y: 0,
        ease: "power2.out",
        scrollTrigger: {
          trigger: cover,
          start: 0,
          end: () => stickPoint(),
          scrub: 2,
          invalidateOnRefresh: true,
          onRefreshInit: () => {
            state = big();
          },
        },
      },
    );

    // System fonts can swap in late; re-measure once they're ready.
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => ScrollTrigger.refresh());
    }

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
