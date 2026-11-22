/* contact.js: sends your existing contact form through Formspree
   (GitHub Pages can't run PHP). Works with the form exactly as it is:
   any <form class="ajax">, every field that has a name="…", and the
   #status element for the result. No jQuery needed.                  */
const FORM_ENDPOINT = "https://formspree.io/f/myewbzyk";

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("form.ajax").forEach((form) => {
    form.addEventListener("submit", async (ev) => {
      ev.preventDefault();
      const status = document.getElementById("status");
      const btn = form.querySelector("[type=submit], button:not([type])");
      const show = (html) => {
        if (!status) return;
        status.style.transition = "none";
        status.style.opacity = "1";
        status.innerHTML = html;
      };

      const data = new FormData(form);           // every field with a name
      data.append("_subject", "Contact Form Message");
      if (btn) btn.disabled = true;
      show("<br>Sending…");

      try {
        const r = await fetch(FORM_ENDPOINT, {
          method: "POST",
          body: data,
          headers: { Accept: "application/json" },
        });
        if (r.ok) {
          form.reset();
          show("<br>Success");
          // same as the old fadeOut(7000)
          requestAnimationFrame(() => {
            status.style.transition = "opacity 7s";
            status.style.opacity = "0";
          });
        } else {
          const j = await r.json().catch(() => ({}));
          show("<br>" + ((j.errors && j.errors.map((x) => x.message).join(", ")) ||
               "The message couldn't be sent. Please try again later."));
        }
      } catch (err) {
        show("<br>The message couldn't be sent. Please check your connection and try again.");
      }
      if (btn) btn.disabled = false;
    });
  });
});
