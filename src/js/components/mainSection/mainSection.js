import { getCard } from "../card/getCard";
import "./mainSection.css";
export function mainSection() {
  const card = getCard();
  const main = document.createElement("main");
  main.classList.add("main");
  main.append(card);

  return main;
}
