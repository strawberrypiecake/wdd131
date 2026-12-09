
const bookList = document.querySelector(".book-list");

function createBookArticle(book) {
  const article = document.createElement("article");
  article.classList.add("book");

  // Book details
  const details = document.createElement("aside");
  details.classList.add("book-details");
  details.setAttribute("aria-label", `Details for ${book.title}`);

  const dateParagraph = document.createElement("p");
  const date = document.createElement("time");
  date.textContent = book.date;
  dateParagraph.append(date);
  details.append(dateParagraph);

  const ages = document.createElement("p");
  ages.textContent = book.ages;
  details.append(ages);

  const genre = document.createElement("p");
  genre.textContent = book.genre;
  details.append(genre);

  const rating = document.createElement("p");
  rating.classList.add("rating");
  rating.textContent = "★".repeat(book.stars) +
    "☆".repeat(5 - book.stars);
  rating.setAttribute(
    "aria-label",
    `${book.stars} out of 5 stars`
  );
  details.append(rating);

  // Main book content
  const content = document.createElement("div");
  content.classList.add("book-content");

  const heading = document.createElement("h2");
  heading.textContent = book.title;

  const image = document.createElement("img");
  image.classList.add("book-cover");
  image.src = book.imgSrc;
  image.alt = book.imgAlt;
  image.loading = "lazy";

  const description = document.createElement("p");
  description.classList.add("book-description");
  description.textContent = book.description;

  content.append(heading, image, description);
  article.append(details, content);

  return article;
}

// Generate all articles from the articles array.
if (bookList && Array.isArray(articles)) {
  articles.forEach((book) => {
    bookList.append(createBookArticle(book));
  });
}
