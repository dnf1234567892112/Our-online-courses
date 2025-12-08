import "./getCard.css";
import { randomColor } from "../rondomColorFunction/rondomColor.js";
import { products } from "../../data/products.js";
export function getCard(productsArr = products) {
  const mainContainer = document.createElement("div");
  mainContainer.classList.add("container", "main__container");
  productsArr.forEach((element) => {
    const cardBox = document.createElement("div");
    cardBox.classList.add("card__box");
    const cardImg = document.createElement("img");
    cardImg.classList.add("card__img");

    const cardJob = document.createElement("span");
    cardJob.style.backgroundColor = randomColor();
    cardJob.classList.add("card__job");

    const cardTitle = document.createElement("h3");
    cardTitle.classList.add("card__title");

    const div = document.createElement("div");
    div.classList.add("card__section");

    const cardPrice = document.createElement("h2");
    cardPrice.classList.add("card__price");

    const cardPriceTitle = document.createElement("span");
    cardPriceTitle.classList.add("card-price__title");

    cardImg.src = element.img;
    cardJob.textContent = element.job;
    cardTitle.textContent = element.title;
    cardPrice.textContent = element.price[0];
    cardPriceTitle.textContent = element.price[1];
    div.append(cardPrice, cardPriceTitle);
    cardBox.append(cardImg, cardTitle, cardJob, cardTitle, div);
    mainContainer.append(cardBox);
  });

  return mainContainer;
}
