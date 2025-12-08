import "./getNavLIst.css";
import { products } from "../../data/products.js";
import { getCard } from "../card/getCard.js";
import { mainSection } from "../mainSection/mainSection.js";
const main = mainSection();
const items = [
  "All",
  "Marketing",
  "Management",
  "HR & Recruiting",
  "Design",
  "Development",
];
export function getCardLi() {
  const ul = document.createElement("ul");

  ul.classList.add("product__list");
  items.forEach((item) => {
    const span = document.createElement("span");
    span.classList.add("counter");
    const li = document.createElement("li");
    li.classList.add("list__item");
    li.classList.remove("active");
    li.textContent = item;
    li.append(span);

    ul.append(li);
  });
  ul.addEventListener("click", (e) => {
    const div = document.querySelector(".main__container");
    if (e.target.tagName === "LI") {
      [...ul.children].forEach((element) => {
        element.children[0].textContent = "";
        element.classList.remove("active");
      });
      const liInnerText = e.target.innerText.toLowerCase().trim();
      const result = products.filter((element) => {
        const div = document.querySelector(".main__container");
        if (liInnerText === "all") {
          return true;
        } else {
          return element.job.toLowerCase().trim().includes(liInnerText);
        }
      });
      const card = getCard(result);

      div.textContent = "";
      div.append(card);

      e.target.classList.add("active");
      e.target.children[0].textContent = result.length;
    }
  });
  return ul;
}
