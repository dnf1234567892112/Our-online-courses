import "./getTitle.css";
export function getTitle() {
  const div = document.createElement("div");
  div.classList.add("title__container");
  const h6 = document.createElement("h6");
  h6.classList.add("sub_title");
  const h1 = document.createElement("h1");
  h1.classList.add("header__title");
  h6.textContent = "Enjoy your studying!";
  h1.textContent = "Our online courses";
  div.append(h6, h1);
  return div;
}
