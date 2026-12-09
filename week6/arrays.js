
// Activity 1: Map - Create a list of steps

const steps = ["one", "two", "three"];

function listTemplate(step) {
  return `<li>${step}</li>`;
}

const stepsHtml = steps.map(listTemplate);

document.querySelector("#myList").innerHTML = stepsHtml.join("");


// Activity 2: Map - Convert letter grades to GPA points

const grades = ["A", "B", "A"];

function convertGradeToPoints(grade) {
  let points = 0;

  if (grade === "A") {
    points = 4;
  } else if (grade === "B") {
    points = 3;
  } else if (grade === "C") {
    points = 2;
  } else if (grade === "D") {
    points = 1;
  }

  return points;
}

const gpaPoints = grades.map(convertGradeToPoints);

document.querySelector("#gpaPoints").textContent =
  `Grades: ${grades.join(", ")} | GPA Points: ${gpaPoints.join(", ")}`;


// Activity 3: Reduce - Calculate GPA

const pointsTotal = gpaPoints.reduce((total, item) => {
  return total + item;
}, 0);

const gpa = pointsTotal / gpaPoints.length;

document.querySelector("#gpaResult").textContent =
  `Total Points: ${pointsTotal} | GPA: ${gpa.toFixed(2)}`;


// Activity 4: Filter - Find words smaller than 6 characters

const words = ["watermelon", "peach", "apple", "tomato", "grape"];

const shortWords = words.filter((word) => {
  return word.length < 6;
});

document.querySelector("#shortWords").textContent =
  `Short words: ${shortWords.join(", ")}`;


// Activity 5: indexOf - Find the lucky number

const myArray = [12, 34, 21, 54];

const luckyNumber = 21;

const luckyIndex = myArray.indexOf(luckyNumber);

document.querySelector("#luckyNumber").textContent =
  `Lucky number: ${luckyNumber} | Index: ${luckyIndex}`;
