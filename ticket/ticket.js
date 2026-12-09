
const form = document.querySelector("#event-form");
const typeSelect = document.querySelector("#type");
const identityField = document.querySelector("#identity-field");
const identityLabel = document.querySelector("#identity-label");
const identityInput = document.querySelector("#identity");
const identityHelp = document.querySelector("#identity-help");
const dateInput = document.querySelector("#event-date");
const errorsBox = document.querySelector("#errors");
const ticketBox = document.querySelector("#ticket");

const ACCESS_CODE = "EVENT131";

// Get today's date
function getToday() {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

// Set the earliest date to tomorrow
function getTomorrow() {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);

    const year = tomorrow.getFullYear();
    const month = String(tomorrow.getMonth() + 1).padStart(2, "0");
    const day = String(tomorrow.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

dateInput.min = getTomorrow();

// Show the correct field for Student or Guest
function updateIdentityField() {
    const type = typeSelect.value;

    identityInput.value = "";
    identityField.hidden = !type;
    identityInput.disabled = !type;
    identityInput.required = Boolean(type);

    if (type === "student") {
        identityLabel.textContent = "Student I#";
        identityInput.placeholder = "Enter your 9 digit Student I#";
        identityInput.maxLength = 9;
        identityInput.minLength = 9;
        identityInput.pattern = "[0-9]{9}";
        identityHelp.textContent = "Enter exactly 9 digits.";
    }

    if (type === "guest") {
        identityLabel.textContent = "Access Code";
        identityInput.placeholder = "Enter access code";
        identityInput.maxLength = 8;
        identityInput.minLength = 8;
        identityInput.pattern = "EVENT131";
        identityHelp.textContent = "Enter the code EVENT131.";
    }
}

typeSelect.addEventListener("change", function() {
    updateIdentityField();
    errorsBox.hidden = true;
    ticketBox.hidden = true;
});

// Display error messages
function showErrors(messages) {
    errorsBox.replaceChildren();

    const heading = document.createElement("strong");
    heading.textContent = "Please fix these errors:";

    const list = document.createElement("ul");

    messages.forEach(function(message) {
        const item = document.createElement("li");
        item.textContent = message;
        list.appendChild(item);
    });

    errorsBox.append(heading, list);
    errorsBox.hidden = false;
    ticketBox.hidden = true;
}

// Check the form when submitted
form.addEventListener("submit", function(event) {
    event.preventDefault();

    errorsBox.hidden = true;
    ticketBox.hidden = true;

    const errors = [];

    const firstName = form.elements.firstName.value.trim();
    const lastName = form.elements.lastName.value.trim();
    const email = form.elements.email.value.trim();
    const eventDate = dateInput.value;
    const type = typeSelect.value;
    const identity = identityInput.value.trim();

    // Check first name
    if (firstName.length < 2 || firstName.length > 30 ||
        !/^[A-Za-z][A-Za-z '\-]*$/.test(firstName)) {
        errors.push("Enter a valid first name.");
    }

    // Check last name
    if (lastName.length < 2 || lastName.length > 30 ||
        !/^[A-Za-z][A-Za-z '\-]*$/.test(lastName)) {
        errors.push("Enter a valid last name.");
    }

    // Check email
    if (!email || !form.elements.email.validity.valid) {
        errors.push("Enter a valid email address.");
    }

    // Check type
    if (!type) {
        errors.push("Select Student or Guest.");
    }

    // Check date
    if (!eventDate || eventDate < getTomorrow()) {
        errors.push("Choose a date later than today.");
    }

    // Check Student I# or Guest Access Code
    if (type === "student") {
        if (!/^[0-9]{9}$/.test(identity)) {
            errors.push("Student I# must contain exactly 9 digits.");
        }
    }

    if (type === "guest") {
        if (identity !== ACCESS_CODE) {
            errors.push("Access Code must be EVENT131.");
        }
    }

    // Show errors if something is wrong
    if (errors.length > 0) {
        showErrors(errors);
        return;
    }

    // Create the ticket
    document.querySelector("#ticket-name").textContent =
        `Name: ${firstName} ${lastName}`;

    document.querySelector("#ticket-type").textContent =
        `Type: ${type === "student" ? "Student" : "Guest"}`;

    document.querySelector("#ticket-date").textContent =
        `Event Date: ${eventDate}`;

    document.querySelector("#ticket-email").textContent =
        `Email: ${email}`;

    ticketBox.hidden = false;

    // Clear the form after creating the ticket
    form.reset();
    identityField.hidden = true;
    identityInput.disabled = true;
    identityInput.required = false;
});
