import salmonImg from "./images/salmon-nigiri.jpg";
import tunaImg from "./images/tuna-sashimi.jpg";
import dragonImg from "./images/dragon-roll.jpg";
import ramenImg from "./images/miso-ramen.jpg";

export default function loadMenu() {
    const content = document.querySelector("#content");

    const menu = document.createElement("div");
    menu.classList.add("page-card", "menu-page");

    const items = [
        ["Salmon Nigiri", "Fresh salmon over seasoned rice", salmonImg],
        ["Tuna Sashimi", "Thinly sliced tuna with wasabi", tunaImg],
        ["Dragon Roll", "Eel, cucumber, avocado, and sweet sauce", dragonImg],
        ["Miso Ramen", "Miso broth, noodles, egg, and scallions", ramenImg],
    ];

    items.forEach(([name, desc, imageSrc]) => {
        const menuItem = document.createElement("div");
        menuItem.classList.add("menu-item");

        const image = document.createElement("img");
        image.src = imageSrc;
        image.alt = name;
        image.classList.add("menu-item-image");

        const title = document.createElement("h3");
        title.textContent = name;

        const description = document.createElement("p");
        description.textContent = desc;

        menuItem.append(image, title, description);
        menu.appendChild(menuItem);
    });

    content.appendChild(menu);
}