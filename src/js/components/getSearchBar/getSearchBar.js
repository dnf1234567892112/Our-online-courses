import "./getSearchBar.css";
import { products } from "../../data/products.js";
import { getCard } from "../../components/card/getCard.js";
const searchImg = new URL("../../../img/Vector (Stroke).png", import.meta.url)
  .href;
export function getSearchBar() {
  const div = document.createElement("div");

  const searchIcon = document.createElement("img");
  searchIcon.src = searchImg;
  searchIcon.classList.add("search_icon");

  const searchBar = document.createElement("input");
  // searchBar.append(searchIcon);
  searchBar.classList.add("searchBar");
  searchBar.type = "search";
  searchBar.id = "searchBar";
  searchBar.placeholder = "Search course...";
  searchBar.autocomplete = "off";
  searchBar.addEventListener("input", (e) => {
    const div = document.querySelector(".main__container");
    const value = e.target.value.toLowerCase().trim();
    let result = products.filter((e) =>
      e.title.toLowerCase().trim().includes(value)
    );

    div.textContent = "";
    div.append(getCard(result));
  });
  div.append(searchBar, searchIcon);
  return div;
}
