const yearElement = document.getElementById("year");
const highlightButton = document.getElementById("highlightButton");
const featuredBook = document.querySelector(".book-card.is-featured");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}

if (highlightButton && featuredBook) {
    highlightButton.addEventListener("click", () => {
        featuredBook.classList.toggle("is-highlighted");
        featuredBook.scrollIntoView({ behavior: "smooth", block: "center" });
    });
}