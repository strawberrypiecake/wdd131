
// Sorting practice
const simpleList = [
  "oranges", "grapes", "lemons", "apples", "Bananas",
  "watermelons", "coconuts", "broccoli", "mango"
];

function compareFn(a, b) {
  if (a < b) {
    return -1;
  } else if (a > b) {
    return 1;
  }
  return 0;
}

console.log(simpleList.sort(compareFn));

const products = [
  { productName: "Wireless Mouse", price: 29.99 },
  { productName: "Bluetooth Keyboard", price: 49.99 },
  { productName: "Laptop Stand", price: 39.99 }
];

console.log(products.sort((a, b) => a.price - b.price));


// Filtering practice
const animals = [
  { name: "Lion", traits: ["brave", "strong", "fierce", "wild"] },
  { name: "Elephant", traits: ["large", "gentle", "smart", "wild"] },
  { name: "Fox", traits: ["sly", "quick", "clever", "wild"] },
  { name: "Dog", traits: ["loyal", "friendly", "playful", "cuddly"] },
  { name: "Cat", traits: ["quiet", "independent", "curious", "cuddly"] }
];

const wildAnimals = animals.filter(animal =>
  animal.traits.includes("wild")
);

console.log(wildAnimals);


// Hike data
const hikes = [
  {
    name: "Bechler Falls",
    stub: "bechler_falls",
    imgSrc: "https://wdd131.netlify.app/examples/hikes/images/bechler-falls.jpg",
    imgAlt: "Image of Bechler Falls",
    distance: "3 miles",
    tags: ["Caves", "Yellowstone", "Waterfall"],
    difficulty: 1,
    description: "Beautiful short hike in Yellowstone along the Bechler river to Bechler Falls"
  },
  {
    name: "Teton Canyon",
    stub: "teton_canyon",
    imgSrc: "https://wdd131.netlify.app/examples/hikes/images/teton-canyon.jpg",
    imgAlt: "Image of Teton Canyon",
    distance: "3 miles",
    tags: ["Canyon", "Tetons"],
    difficulty: 1,
    description: "Beautiful short (or long) hike through Teton Canyon."
  },
  {
    name: "Denanda Falls",
    stub: "denanda_falls",
    imgSrc: "https://wdd131.netlify.app/examples/hikes/images/denanda-falls.jpg",
    imgAlt: "Image of Denanda Falls",
    distance: "7 miles",
    tags: ["Caves", "Yellowstone", "Waterfall"],
    difficulty: 3,
    description: "Beautiful hike through Bechler meadows to Denanda Falls"
  },
  {
    name: "Coffee Pot Rapids",
    stub: "coffee_pot",
    imgSrc: "https://wdd131.netlify.app/examples/hikes/images/coffee-pot.jpg",
    imgAlt: "Image of Coffee Pot Rapids",
    distance: "2.2 miles",
    tags: ["Rafting"],
    difficulty: 1,
    description: "Beautiful hike along the Henry's Fork of the Snake River to a set of rapids."
  },
  {
    name: "Menan Butte",
    stub: "menan_butte",
    imgSrc: "https://wdd131.netlify.app/examples/hikes/images/menan-butte.jpg",
    imgAlt: "Image of Menan Butte",
    distance: "3.4 miles",
    tags: ["Volcanic", "View"],
    difficulty: 2,
    description: "A steep climb to one of the largest volcanic tuff cones in the world. 3.4 miles is the full loop around the crater, can be shortened."
  }
];

const hikeContainer = document.querySelector("#hike-container");
const input = document.querySelector("#search");
const button = document.querySelector("#search-button");


// Make the hike tags into buttons
function tagTemplate(tags) {
  return tags.map(tag => `<button>${tag}</button>`).join(" ");
}


// Show the difficulty using boots
function difficultyTemplate(rating) {
  let html = `<span role="img" aria-label="Difficulty: ${rating} out of 5">`;

  for (let i = 1; i <= 5; i++) {
    if (i <= rating) {
      html += "🥾";
    } else {
      html += "▫️";
    }
  }

  html += "</span>";
  return html;
}


// Create the hike card
function hikesTemplate(hike) {
  return `
    <div class="hike-card">
      <img src="${hike.imgSrc}" alt="${hike.imgAlt}">
      <h2>${hike.name}</h2>
      <p>${hike.distance}</p>
      <div class="hike-tags">
        ${tagTemplate(hike.tags)}
      </div>
      <p>${hike.description}</p>
      <p>Difficulty: ${difficultyTemplate(hike.difficulty)}</p>
    </div>
  `;
}


// Display a hike
function renderHike(hike) {
  hikeContainer.innerHTML += hikesTemplate(hike);
}


// Search and filter hikes
function search() {
  const hikeQuery = input.value.toLowerCase();

  let filteredHikes = hikes.filter(function(hike) {
    return (
      hike.name.toLowerCase().includes(hikeQuery) ||
      hike.description.toLowerCase().includes(hikeQuery) ||
      hike.tags.find(tag => tag.toLowerCase().includes(hikeQuery))
    );
  });

  // Sort hikes by distance
  function compareHikes(a, b) {
    return parseFloat(a.distance) - parseFloat(b.distance);
  }

  let sortedHikes = filteredHikes.sort(compareHikes);

  hikeContainer.innerHTML = "";

  if (sortedHikes.length === 0) {
    hikeContainer.innerHTML = "<p>No hikes found.</p>";
  } else {
    sortedHikes.forEach(function(hike) {
      renderHike(hike);
    });
  }
}


// Search button and Enter key
button.addEventListener("click", search);

input.addEventListener("keydown", function(event) {
  if (event.key === "Enter") {
    search();
  }
});


// Show a random hike when the page loads
let randomNum = Math.floor(Math.random() * hikes.length);
renderHike(hikes[randomNum]);
