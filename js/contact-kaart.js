// AP Hogeschool, campus Ellermanstraat, Ellermanstraat 33, 2060 Antwerpen
// Coördinaten zijn bij benadering: controleer ze op openstreetmap.org
// (rechtsklik op de juiste plek, "Toon adres" of "Show address") en pas ze zo nodig aan.
const breedtegraad = 51.2312;
const lengtegraad = 4.4172;

const kaart = L.map("kaart").setView([breedtegraad, lengtegraad], 16);

L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>-bijdragers'
}).addTo(kaart);

L.marker([breedtegraad, lengtegraad])
    .addTo(kaart)
    .bindPopup("AP Hogeschool, campus Ellermanstraat<br>Ellermanstraat 33, 2060 Antwerpen")
    .openPopup();
