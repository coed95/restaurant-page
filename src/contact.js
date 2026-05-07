import mapImg from "./images/map.jpg";

export default function loadContact() {
    const content = document.querySelector("#content");

    const contact = document.createElement("div");
    contact.classList.add("page-card", "contact-page");

    const phone = document.createElement("p");
    phone.textContent = "Phone: +39 123 456 789";

    const address = document.createElement("p");
    address.textContent = "Showa Street, Kamurocho";

    const map = document.createElement("img");
    map.src = mapImg;
    map.alt = "Restaurant location map";
    map.classList.add("map-image");

    contact.append(phone, address, map);
    content.appendChild(contact);
}