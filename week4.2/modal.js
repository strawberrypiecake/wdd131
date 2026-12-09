const gallery = document.querySelector(".gallery");
const modal = document.querySelector(".viewer");
const modalImage = modal.querySelector("img");
const closeButton = modal.querySelector(".close-viewer");

function openModal(event) {
    const clickedImage = event.target.closest("img");

    if (!clickedImage) {
        return;
    }

    // Change the small image filename to the large image filename.
    const largeImageURL = clickedImage.src.replace("-sm", "-lg");

    modalImage.src = largeImageURL;
    modalImage.alt = clickedImage.alt;

    modal.showModal();
}

gallery.addEventListener("click", openModal);

// Close when the X button is clicked.
closeButton.addEventListener("click", () => {
    modal.close();
});

// Close when the user clicks outside the image.
modal.addEventListener("click", (event) => {
    if (event.target === modal) {
        modal.close();
    }
});