
const menuButton = document.querySelector(".menu-button");
const navigation = document.querySelector("nav");

const desktopQuery = window.matchMedia("(min-width: 900px)");

function setMenuOpen(isOpen) {
    navigation.classList.toggle("open", isOpen);

    menuButton.setAttribute("aria-expanded", isOpen);
    menuButton.setAttribute(
        "aria-label",
        isOpen ? "Close navigation" : "Open navigation"
    );
}

// Mobile menu
menuButton.addEventListener("click", () => {
    const isOpen =
        menuButton.getAttribute("aria-expanded") === "true";

    setMenuOpen(!isOpen);
});

// Handle window resizing
function handleResize() {
    if (desktopQuery.matches) {
        setMenuOpen(false);
    }
}

window.addEventListener("resize", handleResize);
desktopQuery.addEventListener("change", handleResize);

// Image viewer template
function viewerTemplate(imageURL, imageAlt) {
    return `
        <img src="${imageURL}" alt="${imageAlt}">
    `;
}

// Modal elements
const viewer = document.querySelector(".viewer");
const viewerContent = document.querySelector(".viewer-content");
const closeButton = document.querySelector(".viewer-close");

const galleryImages = document.querySelectorAll(".gallery img");

// Open image viewer
function openViewer(image) {
    const imageURL = image.src;
    const imageAlt = image.alt;

    viewerContent.innerHTML = viewerTemplate(imageURL, imageAlt);

    viewer.showModal();
}

// Gallery click events
galleryImages.forEach((image) => {
    image.addEventListener("click", () => {
        openViewer(image);
    });
});

// Close with X button
closeButton.addEventListener("click", () => {
    viewer.close();
});

// Close when clicking outside the image
viewer.addEventListener("click", (event) => {
    if (event.target === viewer) {
        viewer.close();
    }
});

// Close with Escape key
document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && viewer.open) {
        viewer.close();
    }
});
