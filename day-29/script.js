// Original fictional collection: three activity objects.
const activities = [
  { title: "How to fix your boat: ", topic: "Repairs", minutes: 90 },
  { title: "Hull Painting: ", topic: "Repairs", minutes: 45 },
  { title: "Boat Slips: ", topic: "Boat Storage", minutes: 60 }
];
const form = document.getElementById("search-form");
const queryInput = document.getElementById("query");
const resultsList = document.getElementById("results");
const statusEl = document.getElementById("status");

function findActivities(items, query) {
  const needle = query.trim().toLowerCase();
  const matches = [];
  if (needle === "") {
    for (const item of items) {
      matches.push(item);
    }
    return matches;
  }
  for (const item of items) {
    const title = item.title.toLowerCase();
    const topic = item.topic.toLowerCase();
    const minutes = String(item.minutes);
    if (title.includes(needle) || topic.includes(needle) || minutes.includes(needle)) {
      matches.push(item);
    }
  }
  return matches;
}

function renderActivities(items) {
  while (resultsList.firstChild) {
    resultsList.removeChild(resultsList.firstChild);
  }

  for (const item of items) {
    const li = document.createElement("li");

    const title = document.createElement("span");
    title.className = "title";
    title.textContent = item.title;

    const detail = document.createElement("span");
    detail.className = "detail";
    detail.textContent = item.topic + ", " + item.minutes + " minutes"
    li.appendChild(title);
    li.appendChild(detail);
    resultsList.appendChild(li);
  }

  if (items.length === 0) {
    statusEl.textContent = "No activities match that search. Try a shorter word, or clear the box to see all " + activities.length + ".";
  } else if (items.length === activities.length) {
    statusEl.textContent = "Showing all " + items.length + " activities.";
  } else {
    statusEl.textContent = "Showing " + items.length + " of " + activities.length + " activities.";
  }
}
// Handle form submission
function handleSubmit(event) {
  event.preventDefault();
  const query = queryInput.value;
  renderActivities(findActivities(activities, query));
}
// Add event listener to the form
form.addEventListener("submit", handleSubmit);

// 
renderActivities(activities);
