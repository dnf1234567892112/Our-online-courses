import { getHeader } from "../js/components/header/header.js";
import { mainSection } from "../js/components/mainSection/mainSection.js";
const app = document.getElementById("app");

const header = getHeader();
const main = mainSection();
app.append(header, main);
