
const recipes = [
  {
    name: "Apple Crisp",
    image: "https://wddbyui.github.io/wdd131/images/recipe1/apple-crisp.jpg",
    description: "A simple and delicious fall dessert that is great served warm with vanilla ice cream.",
    tags: ["dessert"],
    rating: 4
  },
  {
    name: "Black Beans and Rice",
    image: "https://wddbyui.github.io/wdd131/images/recipe2/black-beans-and-rice.jpg",
    description: "Black beans and tomatoes served over rice. Top with cheese and tortilla chips.",
    tags: ["Southwest", "entree"],
    rating: 3
  },
  {
    name: "Chicken Curry",
    image: "https://wddbyui.github.io/wdd131/images/recipe2/chicken-curry.webp",
    description: "A quick and easy chicken curry recipe made with easy to find ingredients.",
    tags: ["chicken", "entree", "Indian"],
    rating: 5
  },
  {
    name: "Chocolate Chip Cookies",
    image: "https://wddbyui.github.io/wdd131/images/recipe2/chocolate-chip-cookies.jpg",
    description: "Delicious soft chocolate chip cookies with coconut.",
    tags: ["dessert"],
    rating: 5
  },
  {
    name: "Escalope de Poulet a la Creme",
    image: "https://wddbyui.github.io/wdd131/images/recipe2/escalopes-de-poulet-a-la-creme.webp",
    description: "A creamy chicken dish with mushrooms, mustard, lemon, rice, and green beans.",
    tags: ["chicken", "entree"],
    rating: 4.5
  },
  {
    name: "German Gooseberry Cake",
    image: "https://wddbyui.github.io/wdd131/images/recipe2/german-gooseberry-cake.jpg",
    description: "A cake with gooseberries, vanilla cream, and a sweet crumble topping.",
    tags: ["dessert", "German"],
    rating: 5
  },
  {
    name: "Oven Roasted Potatoes",
    image: "https://wddbyui.github.io/wdd131/images/recipe2/roasted-potatoes.webp",
    description: "Easy and delicious oven roasted potatoes that go great with almost anything.",
    tags: ["potatoes", "side"],
    rating: 4
  },
  {
    name: "Sweet Potato Waffles",
    image: "https://wddbyui.github.io/wdd131/images/recipe2/sweet-potato-waffle-md.jpg",
    description: "Savory waffles made with sweet potato and a hint of ginger.",
    tags: ["waffles", "sweet potato", "side"],
    rating: 4
  }
];

const recipeContainer = document.querySelector("#recipeContainer");
const searchForm = document.querySelector("#searchForm");
const searchInput = document.querySelector("#searchInput");

// Creates the tag labels
function tagsTemplate(tags) {
  return tags.map(tag => `<span class="tag">${tag}</span>`).join("");
}

// Creates the star rating
function ratingTemplate(rating) {
  let html = "";

  for (let i = 1; i <= 5; i++) {
    if (i <= rating) {
      html += '<span aria-hidden="true">★</span>';
    } else {
      html += '<span class="empty" aria-hidden="true">☆</span>';
    }
  }

  return `<span class="rating" role="img" aria-label="Rating: ${rating} out of 5 stars">${html}</span>`;
}

// Creates one recipe card
function recipeTemplate(recipe) {
  return `
    <article class="recipe">
      <div class="recipe-image">
        <img src="${recipe.image}" alt="${recipe.name}">
      </div>

      <div class="recipe-content">
        <div class="tags">
          ${tagsTemplate(recipe.tags)}
        </div>

        <h2>${recipe.name}</h2>

        ${ratingTemplate(recipe.rating)}

        <p class="recipe-description">${recipe.description}</p>
      </div>
    </article>
  `;
}

// Displays recipes on the page
function renderRecipes(recipeList) {
  recipeContainer.innerHTML = recipeList.map(recipeTemplate).join("");
}

// Shows a random recipe when the page opens
function init() {
  const randomIndex = Math.floor(Math.random() * recipes.length);
  renderRecipes([recipes[randomIndex]]);
}

// Searches recipe names, descriptions, and tags
function searchRecipes() {
  const searchTerm = searchInput.value.toLowerCase().trim();

  if (searchTerm === "") {
    init();
    return;
  }

  const filteredRecipes = recipes.filter(recipe => {
    const recipeInfo = `
      ${recipe.name}
      ${recipe.description}
      ${recipe.tags.join(" ")}
    `.toLowerCase();

    return recipeInfo.includes(searchTerm);
  });

  filteredRecipes.sort((a, b) => a.name.localeCompare(b.name));

  renderRecipes(filteredRecipes);
}

searchForm.addEventListener("submit", function(event) {
  event.preventDefault();
  searchRecipes();
});

// Start the page with a random recipe
init();
