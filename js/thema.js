const themaKnop = document.querySelector("#thema-knop");

function zetThema(thema) {
    const donker = thema === "donker";
    document.documentElement.classList.toggle("dark", donker);
    themaKnop.setAttribute("aria-pressed", String(donker));
}

// Eerst kijken of de bezoeker al eerder een keuze maakte,
// anders de instelling van het besturingssysteem volgen
let gekozenThema = localStorage.getItem("thema");
if (gekozenThema === null) {
    if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
        gekozenThema = "donker";
    } else {
        gekozenThema = "licht";
    }
}
zetThema(gekozenThema);

themaKnop.addEventListener("click", () => {
    let nieuwThema = "donker";
    if (document.documentElement.classList.contains("dark")) {
        nieuwThema = "licht";
    }
    zetThema(nieuwThema);
    localStorage.setItem("thema", nieuwThema);
});
