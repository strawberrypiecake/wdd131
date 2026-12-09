
const form = document.querySelector("#fsyForm");
const travelRange = document.querySelector("#travelRange");
const notesContainer = document.querySelector("#notesContainer");
const notes = document.querySelector("#notes");
const output = document.querySelector("#output");
const campusBoxes = document.querySelectorAll('input[name="campus"]');
const availableDate = document.querySelector("#availableDate");

// Set the earliest available date to today
const today = new Date();
const year = today.getFullYear();
const month = String(today.getMonth() + 1).padStart(2, "0");
const day = String(today.getDate()).padStart(2, "0");
availableDate.min = `${year}-${month}-${day}`;

function updateNotesField() {
  if (travelRange.value === "many") {
    notesContainer.hidden = false;
    notes.required = true;
  } else {
    notesContainer.hidden = true;
    notes.required = false;
    notes.value = "";
  }
}

travelRange.addEventListener("change", updateNotesField);
updateNotesField();

function isPastDate(value) {
  return value < availableDate.min;
}

function getSelectedCampuses() {
  return Array.from(campusBoxes)
    .filter(box => box.checked)
    .map(box => box.value);
}

form.addEventListener("submit", function(event) {
  event.preventDefault();
  output.textContent = "";

  const firstName = form.firstName.value.trim();
  const lastName = form.lastName.value.trim();
  const email = form.email.value.trim();
  const type = travelRange.value;
  const date = availableDate.value;
  const selectedCampuses = getSelectedCampuses();
  const note = notes.value.trim();

  if (selectedCampuses.length === 0) {
    output.textContent = "Please select at least one campus.";
    return;
  }

  if (type === "many" && selectedCampuses.length < 2) {
    output.textContent = "Please select at least two campuses.";
    return;
  }

  if (type === "many" && note === "") {
    output.textContent = "Please enter your travel notes.";
    return;
  }

  if (isPastDate(date)) {
    output.textContent = "Please choose a date that is today or later.";
    return;
  }

  output.innerHTML = `
    <h2>Preference Submitted</h2>
    <p>${firstName} ${lastName}</p>
    <p>Email: ${email}</p>
    <p>Availability: ${date}</p>
    <p>Campuses: ${selectedCampuses.join(", ")}</p>
    <p>Preference Level: ${type}</p>
    ${type === "many" ? `<p>Travel Notes: ${note}</p>` : ""}
  `;

  form.reset();
  updateNotesField();
});
