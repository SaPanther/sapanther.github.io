// theme.js: cycles Dark -> Light -> Solar and remembers the choice.
// The inline <script> at the top of <body> applies the saved theme before
// the page paints, so this file only wires up the button.
(() => {
  const themeMap = { dark: "light", light: "solar", solar: "dark" };
  const names = { dark: "Dark", light: "Light", solar: "Solar" };
  const body = document.body;
  const button = document.getElementById("themeButton");
  const label = document.getElementById("themeLabel");

  const read = () => {
    try { return localStorage.getItem("theme"); } catch (e) { return null; }
  };
  const save = (t) => {
    try { localStorage.setItem("theme", t); } catch (e) { /* private mode */ }
  };

  let current = themeMap[read()] ? read() : "dark";
  Object.keys(themeMap).forEach((t) => body.classList.remove(t));
  body.classList.add(current);

  const showLabel = () => {
    if (label) label.textContent = names[current];
    if (button) button.setAttribute("aria-label", `Theme: ${names[current]} (click to change)`);
  };
  showLabel();

  if (button) {
    button.addEventListener("click", () => {
      const next = themeMap[current];
      body.classList.replace(current, next);
      current = next;
      save(current);
      showLabel();
    });
  }
})();
