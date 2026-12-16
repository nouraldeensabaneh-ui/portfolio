const menuItem = document.querySelector("#portfolio-menu-item");
const knop = document.querySelector("#submenu-knop");
const submenu = document.querySelector("#submenu-projecten");

function openSubmenu() {
    submenu.hidden = false;
    knop.setAttribute("aria-expanded", "true");
}

function sluitSubmenu() {
    submenu.hidden = true;
    knop.setAttribute("aria-expanded", "false");
}

knop.addEventListener("click", () => {
    if (submenu.hidden) {
        openSubmenu();
    } else {
        sluitSubmenu();
    }
});


document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !submenu.hidden) {
        sluitSubmenu();
        knop.focus();
    }
});


menuItem.addEventListener("focusout", (event) => {
    if (!menuItem.contains(event.relatedTarget)) {
        sluitSubmenu();
    }
});
