import "./navigation.css";
import { getSearchBar } from "../getSearchBar/getSearchBar.js";
import { getCardLi } from "../navList/getNavList";
export function getNavigation() {
  const search = getSearchBar();
  const cardList = getCardLi();
  const nav = document.createElement("nav");
  nav.classList.add("navigation");
  nav.append(cardList, search);
  return nav;
}
