// main.js: all FitTrack JavaScript. One page (index.html) with three views:
// Home, Workout, and Profile. The link hash (#home, #workout, #profile)
// decides which view is showing.

/* ---------- Data: localStorage ---------- */

const WORKOUTS_KEY = "fittrack.workouts";
const PROFILE_KEY = "fittrack.profile";

const DEFAULT_PROFILE = {
  name: "Athlete",
  goal: "Build strength",
  units: "lbs",
  notifications: true,
  joined: null
};

function read(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (error) {
    return fallback;
  }
}

function write(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (error) {
    return false;
  }
}

// Returns an array of saved workout objects (empty array if none).
function getWorkouts() {
  const saved = read(WORKOUTS_KEY, []);
  return Array.isArray(saved) ? saved : [];
}

function saveWorkout(workout) {
  const workouts = getWorkouts();
  workouts.push(workout);
  return write(WORKOUTS_KEY, workouts);
}

// Returns the profile object. The first visit creates it and
// records the "member since" date.
function getProfile() {
  const saved = read(PROFILE_KEY, null);

  if (saved) {
    return { ...DEFAULT_PROFILE, ...saved };
  }

  const fresh = { ...DEFAULT_PROFILE, joined: new Date().toISOString() };
  write(PROFILE_KEY, fresh);
  return fresh;
}

function saveProfile(profile) {
  return write(PROFILE_KEY, profile);
}

function clearAll() {
  try {
    localStorage.removeItem(WORKOUTS_KEY);
    localStorage.removeItem(PROFILE_KEY);
  } catch (error) {
    // nothing to clear if storage is unavailable
  }
}

/* ---------- Stats helpers ---------- */

const DAY_LABELS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

// 00:00 or 00:00:00 style clock text from a number of seconds.
function formatClock(totalSeconds) {
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  const pad = (n) => String(n).padStart(2, "0");

  if (hours > 0) {
    return `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
  }
  return `${pad(minutes)}:${pad(seconds)}`;
}

// Monday = 0 ... Sunday = 6
function dayIndex(date) {
  return (date.getDay() + 6) % 7;
}

function startOfWeek(now) {
  const start = new Date(now);
  start.setHours(0, 0, 0, 0);
  start.setDate(start.getDate() - dayIndex(start));
  return start;
}

// range is "week", "month", or "all"
function filterByRange(workouts, range, now = new Date()) {
  if (range === "all") {
    return workouts;
  }

  const start =
    range === "week"
      ? startOfWeek(now)
      : new Date(now.getFullYear(), now.getMonth(), 1);

  return workouts.filter((workout) => new Date(workout.date) >= start);
}

// Adds up count, seconds, and calories with reduce.
function summarize(workouts) {
  return workouts.reduce(
    (totals, workout) => ({
      count: totals.count + 1,
      seconds: totals.seconds + workout.seconds,
      calories: totals.calories + workout.calories
    }),
    { count: 0, seconds: 0, calories: 0 }
  );
}

// Array of 7 numbers: minutes exercised Monday through Sunday.
function minutesByDay(workouts, now = new Date()) {
  const seconds = [0, 0, 0, 0, 0, 0, 0];

  filterByRange(workouts, "week", now).forEach((workout) => {
    seconds[dayIndex(new Date(workout.date))] += workout.seconds;
  });

  return seconds.map((s) => (s > 0 ? Math.max(1, Math.round(s / 60)) : 0));
}

// Exercises the user can pick, with a rough calorie estimate per rep.
const EXERCISES = [
  { name: "Squats", calPerRep: 0.5 },
  { name: "Push-ups", calPerRep: 0.4 },
  { name: "Lunges", calPerRep: 0.4 },
  { name: "Deadlifts", calPerRep: 0.7 },
  { name: "Bench Press", calPerRep: 0.5 },
  { name: "Shoulder Press", calPerRep: 0.4 },
  { name: "Pull-ups", calPerRep: 0.6 }
];

/* ---------- Shared helpers ---------- */

const $ = (selector) => document.querySelector(selector);

function showMessage(element, text, isError = false) {
  element.textContent = text;
  element.classList.toggle("error", isError);
}

function updateAvatars(name) {
  const letter = name.charAt(0).toUpperCase();
  $("#avatar").textContent = letter;
  $("#avatar-large").textContent = letter;
}

/* ---------- Home view ---------- */
/*
  Pseudocode: Viewing Progress
  1. User opens the Home view.
  2. Retrieve saved workout information.
  3. Count the completed workouts.
  4. Calculate the total workout time.
  5. Display the progress chart and statistics.
*/

function getGreeting(hour) {
  if (hour < 12) {
    return "Good morning";
  } else if (hour < 18) {
    return "Good afternoon";
  }
  return "Good evening";
}

function formatShortDate(isoDate) {
  return new Date(isoDate).toLocaleDateString(undefined, { month: "short", day: "numeric" });
}

function renderStats(workouts, range) {
  const totals = summarize(filterByRange(workouts, range));
  $("#stat-workouts").textContent = totals.count;
  $("#stat-time").textContent = `${Math.round(totals.seconds / 60)} min`;
  $("#stat-calories").textContent = `${totals.calories} cal`;
}

function renderChart(workouts) {
  const minutes = minutesByDay(workouts);
  const tallest = Math.max(...minutes, 1);
  const chart = $("#chart");
  const days = $("#chart-days");

  chart.replaceChildren();
  days.replaceChildren();

  minutes.forEach((value, index) => {
    const column = document.createElement("div");
    column.className = "bar-col";

    const bar = document.createElement("div");
    bar.className = "bar";
    bar.style.height = `${(value / tallest) * 100}%`;
    column.append(bar);
    chart.append(column);

    const label = document.createElement("span");
    label.textContent = DAY_LABELS[index];
    days.append(label);
  });

  const summary = minutes.map((value, index) => `${DAY_LABELS[index]} ${value}`).join(", ");
  chart.setAttribute("aria-label", `Minutes exercised each day this week: ${summary}`);
}

function renderRecent(workouts) {
  const list = $("#recent-list");
  list.replaceChildren();

  if (workouts.length === 0) {
    const empty = document.createElement("li");
    empty.className = "empty";
    empty.textContent = "No workouts yet. Tap Start Workout to log your first one.";
    list.append(empty);
    return;
  }

  const newestFirst = [...workouts].sort((a, b) => new Date(b.date) - new Date(a.date));

  newestFirst.slice(0, 3).forEach((workout) => {
    const item = document.createElement("li");
    item.className = "recent-item";

    const info = document.createElement("div");
    const name = document.createElement("span");
    name.className = "recent-name";
    name.textContent = workout.name;
    const meta = document.createElement("span");
    meta.className = "recent-meta";
    meta.textContent = `${formatShortDate(workout.date)} • ${Math.max(1, Math.round(workout.seconds / 60))} min • ${workout.calories} cal`;
    info.append(name, meta);

    item.append(info);
    list.append(item);
  });
}

// Runs every time the Home view is shown, so the numbers are fresh.
function showHome() {
  const profile = getProfile();
  const workouts = getWorkouts();

  $("#greeting").textContent = getGreeting(new Date().getHours());
  $("#user-name").textContent = profile.name;

  document.querySelectorAll(".tab").forEach((tab) => {
    tab.setAttribute("aria-pressed", String(tab.dataset.range === "week"));
  });

  renderStats(workouts, "week");
  renderChart(workouts);
  renderRecent(workouts);
}

// Runs once: tab buttons switch the stats range.
function initHome() {
  const tabs = document.querySelectorAll(".tab");

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      tabs.forEach((other) => other.setAttribute("aria-pressed", String(other === tab)));
      renderStats(getWorkouts(), tab.dataset.range);
    });
  });
}

/* ---------- Workout view ---------- */
/*
  Pseudocode: Starting a Workout
  1. User clicks the Start Workout button.
  2. Show the Workout view.
  3. Set the workout timer to zero.
  4. Start counting the workout time.
  5. Display the current exercise.

  Pseudocode: Tracking Exercises
  1. User selects an exercise.
  2. User enters the number of sets and repetitions.
  3. Display the exercise information.
  4. User completes a set (Complete Set button).
  5. Update the number of completed sets.
  6. Display the updated workout progress.

  Pseudocode: Finishing a Workout
  1. User clicks the End Workout button.
  2. Stop the workout timer.
  3. Calculate the total workout time.
  4. Save the workout information in localStorage.
  5. Go back to the Home view, where statistics update and the
     workout shows up in Recent Workouts.
*/

// The workout in progress, or null when there isn't one.
let workout = null;
let timerId = null;

function makeWorkoutName(exercises) {
  if (exercises.length === 1) {
    return exercises[0].name;
  }
  return `${exercises[0].name} + ${exercises.length - 1} more`;
}

function updateSummary() {
  const totalSets = workout.exercises.reduce((sum, ex) => sum + ex.sets, 0);
  const doneSets = workout.exercises.reduce((sum, ex) => sum + ex.done, 0);
  $("#sets-total").textContent = totalSets;
  $("#sets-done").textContent = doneSets;
  $("#progress").value = totalSets === 0 ? 0 : Math.round((doneSets / totalSets) * 100);
}

function renderExercises() {
  const list = $("#exercise-list");
  list.replaceChildren();

  if (workout.exercises.length === 0) {
    const empty = document.createElement("li");
    empty.className = "empty";
    empty.textContent = "No exercises yet. Add one above to get started.";
    list.append(empty);
    updateSummary();
    return;
  }

  workout.exercises.forEach((exercise, index) => {
    const item = document.createElement("li");
    item.className = "exercise";

    const title = document.createElement("div");
    const name = document.createElement("span");
    name.className = "exercise-name";
    name.textContent = exercise.name;
    const detail = document.createElement("span");
    detail.textContent = ` • ${exercise.sets} sets • ${exercise.reps} reps`;
    title.append(name, detail);

    const progressText = document.createElement("div");
    progressText.textContent = `Sets done: ${exercise.done} / ${exercise.sets}`;

    const actions = document.createElement("div");
    actions.className = "exercise-actions";

    const completeBtn = document.createElement("button");
    completeBtn.type = "button";
    completeBtn.className = "btn";
    completeBtn.dataset.action = "complete";
    completeBtn.dataset.index = String(index);
    completeBtn.textContent = exercise.done >= exercise.sets ? "All sets done" : "Complete Set";
    completeBtn.disabled = exercise.done >= exercise.sets;

    const removeBtn = document.createElement("button");
    removeBtn.type = "button";
    removeBtn.className = "btn btn-outline";
    removeBtn.dataset.action = "remove";
    removeBtn.dataset.index = String(index);
    removeBtn.textContent = "Remove";

    actions.append(completeBtn, removeBtn);
    item.append(title, progressText, actions);
    list.append(item);
  });

  updateSummary();
}

// Timer ticks every second unless paused.
function tick() {
  if (workout && workout.running) {
    workout.seconds += 1;
    $("#timer").textContent = formatClock(workout.seconds);
  }
}

function startWorkout() {
  workout = { seconds: 0, running: true, exercises: [] };
  timerId = setInterval(tick, 1000);

  $("#timer").textContent = formatClock(0);
  $("#pause-btn").textContent = "Pause";
  showMessage($("#form-message"), "");
  showMessage($("#end-message"), "");
  renderExercises();
}

// Runs every time the Workout view is shown. A workout already in
// progress is kept if the user leaves the view and comes back.
function showWorkout() {
  if (workout === null) {
    startWorkout();
  }
}

function endWorkout() {
  const endMessage = $("#end-message");
  const doneSets = workout.exercises.reduce((sum, ex) => sum + ex.done, 0);

  if (doneSets === 0) {
    showMessage(endMessage, "Complete at least one set before ending your workout.", true);
    return;
  }

  const calories = Math.round(
    workout.exercises.reduce((sum, ex) => sum + ex.done * ex.reps * ex.calPerRep, 0)
  );

  const finished = workout.exercises.filter((ex) => ex.done > 0);

  const record = {
    id: Date.now(),
    name: makeWorkoutName(finished),
    date: new Date().toISOString(),
    seconds: workout.seconds,
    sets: doneSets,
    calories
  };

  if (!saveWorkout(record)) {
    showMessage(endMessage, "Could not save your workout in this browser.", true);
    return;
  }

  clearInterval(timerId);
  workout = null;
  window.location.hash = "#home";
}

// Runs once: fills the drop-down and wires up every Workout control.
function initWorkout() {
  const select = $("#exercise-select");
  const setsInput = $("#sets-input");
  const repsInput = $("#reps-input");
  const formMessage = $("#form-message");

  // Fill the exercise drop-down from the EXERCISES array.
  EXERCISES.forEach((exercise, index) => {
    const option = document.createElement("option");
    option.value = String(index);
    option.textContent = exercise.name;
    select.append(option);
  });

  $("#pause-btn").addEventListener("click", () => {
    workout.running = !workout.running;
    $("#pause-btn").textContent = workout.running ? "Pause" : "Resume";
  });

  // Reps stepper (keeps the number between 1 and 100).
  function changeReps(amount) {
    const current = Number(repsInput.value) || 1;
    repsInput.value = Math.min(100, Math.max(1, current + amount));
  }
  $("#reps-minus").addEventListener("click", () => changeReps(-1));
  $("#reps-plus").addEventListener("click", () => changeReps(1));

  // Add an exercise (with validation).
  $("#exercise-form").addEventListener("submit", (event) => {
    event.preventDefault();

    const sets = Number(setsInput.value);
    const reps = Number(repsInput.value);

    if (!Number.isInteger(sets) || sets < 1 || sets > 10) {
      showMessage(formMessage, "Sets must be a whole number from 1 to 10.", true);
      return;
    }
    if (!Number.isInteger(reps) || reps < 1 || reps > 100) {
      showMessage(formMessage, "Reps must be a whole number from 1 to 100.", true);
      return;
    }

    const chosen = EXERCISES[Number(select.value)];
    workout.exercises.push({ name: chosen.name, calPerRep: chosen.calPerRep, sets, reps, done: 0 });
    showMessage(formMessage, `${chosen.name} added.`);
    renderExercises();
  });

  // One click listener on the list handles every button inside it.
  $("#exercise-list").addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button) {
      return;
    }

    const index = Number(button.dataset.index);

    if (button.dataset.action === "complete") {
      const exercise = workout.exercises[index];
      if (exercise.done < exercise.sets) {
        exercise.done += 1;
      }
    } else if (button.dataset.action === "remove") {
      workout.exercises.splice(index, 1);
    }

    showMessage($("#end-message"), "");
    renderExercises();
  });

  $("#end-btn").addEventListener("click", endWorkout);
}

/* ---------- Profile view ---------- */

// Runs every time the Profile view is shown.
function showProfile() {
  const profile = getProfile();

  $("#name-input").value = profile.name;
  $("#goal-select").value = profile.goal;
  $("#units-select").value = profile.units;
  $("#notify-check").checked = profile.notifications;

  $("#profile-name").textContent = profile.name;
  $("#member-since").textContent = new Date(profile.joined).toLocaleDateString(undefined, {
    month: "short",
    year: "numeric"
  });
  showMessage($("#profile-message"), "");
}

// Runs once: wires up the settings form and reset button.
function initProfile() {
  const message = $("#profile-message");

  $("#profile-form").addEventListener("submit", (event) => {
    event.preventDefault();

    const name = $("#name-input").value.trim();
    if (name === "") {
      showMessage(message, "Please enter a name.", true);
      return;
    }

    const updated = {
      ...getProfile(),
      name,
      goal: $("#goal-select").value,
      units: $("#units-select").value,
      notifications: $("#notify-check").checked
    };

    if (saveProfile(updated)) {
      $("#profile-name").textContent = name;
      updateAvatars(name);
      showMessage(message, "Profile saved.");
    } else {
      showMessage(message, "Could not save your profile in this browser.", true);
    }
  });

  $("#reset-btn").addEventListener("click", () => {
    if (window.confirm("Delete all workouts and reset your profile?")) {
      clearAll();
      window.location.hash = "#home";
      window.location.reload();
    }
  });
}

/* ---------- Views (the "pages") ---------- */
/* The link hash (#home, #workout, #profile) picks which view shows. */

const VIEWS = ["home", "workout", "profile"];
const TITLES = {
  home: "FitTrack | Home",
  workout: "FitTrack | Workout",
  profile: "FitTrack | Profile"
};

function showView(moveFocus) {
  const requested = window.location.hash.slice(1);
  const name = VIEWS.includes(requested) ? requested : "home";

  VIEWS.forEach((view) => {
    $(`#${view}`).hidden = view !== name;
  });

  document.querySelectorAll(".app-nav a").forEach((link) => {
    if (link.getAttribute("href") === `#${name}`) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });

  document.title = TITLES[name];
  updateAvatars(getProfile().name);

  if (name === "home") {
    showHome();
  } else if (name === "workout") {
    showWorkout();
  } else {
    showProfile();
  }

  window.scrollTo(0, 0);
  if (moveFocus) {
    $(`#${name} h1`).focus();
  }
}

/* ---------- Start ---------- */

initHome();
initWorkout();
initProfile();

window.addEventListener("hashchange", () => showView(true));
showView(false);