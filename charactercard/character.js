const character = {
  name: "Swamp Beast Diplomat",
  class: "Diplomat",
  level: 1,
  health: 100,
  image: "snortleblat.webp",

  attacked() {
    this.health -= 20;
    if (this.health <= 0) {
      this.health = 0;
      updateDisplay();
      alert(`${this.name} has died! 💀`);
      document.getElementById("attack-btn").disabled = true;
    } else {
      updateDisplay();
    }
  },

  levelUp() {
    this.level += 1;
    updateDisplay();
  }
};

function updateDisplay() {
  document.getElementById("character-image").src = character.image;
  document.getElementById("character-image").alt = character.name;
  document.getElementById("character-name").textContent = character.name;
  document.getElementById("character-class").textContent = character.class;
  document.getElementById("character-level").textContent = character.level;
  document.getElementById("character-health").textContent = character.health;
}

document.getElementById("attack-btn").addEventListener("click", () => {
  character.attacked();
});

document.getElementById("levelup-btn").addEventListener("click", () => {
  character.levelUp();
});

// Initial render
updateDisplay();