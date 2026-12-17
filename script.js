console.log("test");
const welcomeForm = document.getElementById("nickname-form");
const nicknameInput = document.querySelector("#nickname-input");
const welcomeMessage = document.querySelector("#nickname-message");

function nicknameMessage(nickname) {
  return `${nickname}, welcome to the Capstone project!`;
}

function handleWelcomeSubmit(event) {
  // by default all forms they perform an action
  event.preventDefault();

  console.log("hope nickname shows correctly");
  const nickname = nicknameInput.value.trim();

  if (nickname === "") {
    welcomeMessage.textContent = "Enter a nickname to sign up.";
    return;
  }

  welcomeMessage.textContent = nicknameMessage(nickname);
}

welcomeForm.addEventListener("submit", handleWelcomeSubmit);

console.log("Activity.title");
const searchForm = document.querySelector("#search-form");
const searchInput = document.querySelector("#search-input");
const activityList = document.querySelector("#activity-list");
const resultStatus = document.querySelector("#result-status");
const activities = [
  { title: "Lipstick", topic: "Red Lipstick", minutes: 1 },
  { title: "Blush", topic: "cheeks cosmetics", minutes: 3 },
  { title: "Highligther palette", topic: "Eyeshadow", minutes: 2 },
  { title: "Clear Eyebrow gel", topic: "Eyes", minutes: 3 },
];

function findActivities(items, query) {
  const normalizedQuery = query.trim().toLowerCase();
  const matches = [];

  for (const activity of items) {
    if (activity.title.toLowerCase().includes(normalizedQuery)) {
      matches.push(activity);
    }
  }

  return matches;
}

function renderActivities(items) {
  activityList.replaceChildren();

  for (const activity of items) {
    const listItem = document.createElement("li");
    listItem.textContent = activity.title + " — " + activity.topic + ", " + activity.minutes + " minutes";
    activityList.append(listItem);
  }

  resultStatus.textContent = "Activities found: " + items.length;
}

function handleSearchSubmit(event) {
  event.preventDefault();
  const matches = findActivities(activities, searchInput.value);
  renderActivities(matches);
}

searchForm.addEventListener("submit", handleSearchSubmit);
renderActivities(activities);

const mainCta = document.getElementById("main-cta");
console.log(mainCta);

mainCta.addEventListener("click", greetMessage);
function greetMessage() {
  alert("Buy an eye shadow");
}