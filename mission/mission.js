
const themeSelector = document.querySelector("#theme-selector");
const body = document.querySelector("body");
const logo = document.querySelector(".footer-logo");

function changeTheme() {
    if (themeSelector.value === "dark") {
        body.classList.add("dark");
        logo.style.filter = "brightness(0) invert(1)";
    } else {
        body.classList.remove("dark");
        logo.style.filter = "none";
    }
}

themeSelector.addEventListener("change", changeTheme);
