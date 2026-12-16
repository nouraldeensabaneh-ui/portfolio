const lijst = document.querySelector("#projecten");
const sjabloon = document.querySelector("#project-sjabloon");
const melding = document.querySelector("#melding");

function toonMelding(tekst, isFout) {
    melding.textContent = tekst;
    melding.hidden = false;
    melding.classList.toggle("text-red-700", isFout);
    melding.classList.toggle("dark:text-red-400", isFout);
}

function maakKaartje(project) {
    const kaartje = sjabloon.content.cloneNode(true);

    kaartje.querySelector(".project-titel").textContent = project.titel;
    kaartje.querySelector(".project-samenvatting").textContent = project.samenvatting;

    const afbeelding = kaartje.querySelector(".project-afbeelding");
    afbeelding.src = project.afbeelding;
    afbeelding.alt = project.alt;

    kaartje.querySelector(".project-link").href = project.link;

    return kaartje;
}

async function laadProjecten() {
    // Toestand 1: laden
    toonMelding("Projecten laden…", false);

    try {
        const antwoord = await fetch("json/projecten.json");
        if (!antwoord.ok) {
            throw new Error("HTTP-status " + antwoord.status);
        }
        const projecten = await antwoord.json();

        // Toestand 2: leeg
        if (projecten.length === 0) {
            toonMelding("Er zijn nog geen projecten om te tonen.", false);
            return;
        }

        projecten.forEach((project) => {
            lijst.appendChild(maakKaartje(project));
        });
        melding.hidden = true;
    } catch (fout) {
        // Toestand 3: fout
        console.error(fout);
        toonMelding("De projecten konden niet geladen worden. Probeer het later opnieuw.", true);
    }
}

laadProjecten();
