
const character = {
    name: "Swamp Beast Diplomat",
    class: "Diplomat",
    level: 1,
    health: 100,
    image: "https://andejuli.github.io/wdd131/character_card/snortleblat.webp",

    attacked() {
        this.health -= 20;

        if (this.health <= 0) {
            this.health = 0;
            document.querySelector("#attack-btn").disabled = true;
            alert(`${this.name} has died!`);
        }

        updateDisplay();
    },

    levelUp() {
        this.level += 1;
        updateDisplay();
    }
};

// Update the character card
function updateDisplay() {
    document.querySelector("#character-image").src = character.image;
    document.querySelector("#character-image").alt = character.name;
    document.querySelector("#character-name").textContent = character.name;
    document.querySelector("#character-class").textContent = character.class;
    document.querySelector("#character-level").textContent = character.level;
    document.querySelector("#character-health").textContent = character.health;
}

// Attack button
document.querySelector("#attack-btn").addEventListener("click", function() {
    character.attacked();
});

// Level up button
document.querySelector("#levelup-btn").addEventListener("click", function() {
    character.levelUp();
});

// Show the character when the page loads
updateDisplay();
