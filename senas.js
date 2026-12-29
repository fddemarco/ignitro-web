// A card pressed is a seña made: the face, and what the caption under it says, are in the button.
const buttons = [...document.querySelectorAll("[data-sena]")];
const face = document.querySelector("#face");
const caption = document.querySelector("#caption");
const picture = (button) => face.src.replace(/[^/]+$/, `${button.dataset.sena}.webp`);

for (const button of buttons) {
  button.addEventListener("click", () => {
    for (const other of buttons) other.setAttribute("aria-pressed", other === button);
    face.src = picture(button);
    const name = document.createElement("b");
    name.textContent = button.textContent.trim();
    caption.replaceChildren(name, button.dataset.how);
  });
}

// The other faces, before they are asked for, so that they change at once.
addEventListener("load", () => {
  for (const button of buttons) new Image().src = picture(button);
});
