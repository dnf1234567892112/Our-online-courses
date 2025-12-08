import "./header.css";
import { getNavigation } from "../navigation/navigation.js";
import { getTitle } from "../title/getTitle.js";

export function getHeader() {
  const headerContainer = document.createElement("div");
  headerContainer.classList.add("container", "header__container");
  const nav = getNavigation();
  const titles = getTitle();

  const header = document.createElement("header");
  header.classList.add("header");
  headerContainer.append(titles, nav);
  header.append(headerContainer);
  return header;
}
