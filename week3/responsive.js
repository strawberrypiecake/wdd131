
const menuButton = document.querySelector(".menu-btn");
const navigation = document.querySelector(".navigation");

menuButton.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("open");

    menuButton.setAttribute("aria-expanded", isOpen);
    menuButton.setAttribute(
        "aria-label",
        isOpen ? "Close navigation" : "Open navigation"
    );
});

window.addEventListener("resize", () => {
    if (window.innerWidth >= 700) {
        navigation.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
    }
});
