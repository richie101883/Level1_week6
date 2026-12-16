const activities = [
  { title: "How to fix your boat: ", topic: "Repairs", minutes: 90 },
  { title: "Hull Painting: ", topic: "Repairs", minutes: 45 },
  { title: "Boat Slips: ", topic: "Boat Storage", minutes: 60 }
];

const searchForm = document.querySelector("#search-form");
const searchInput = document.querySelector("#search-input");
const activityList = document.querySelector("#activity-list");
const resultStatus = document.querySelector("#result-status");

// Function to find values inside the array of objects
function findActivities(items, query) {
  // Whenever we ask the users for anything, we need to clean the data
 const normalizedQuery = query.trim().toLowerCase();
  const matches = [];
  
  for (const activity of items) {
    const title = item.title.toLowerCase();
    const topic = item.topic.toLowerCase();
    const minutes = String(item.minutes);
    if (activity.title.toLowerCase().includes(normalizedQuery)) {
      matches.push(activity);
    }
  }

  return matches;
}
function renderActivities(items) {
  activityList.replaceChildren();
  for(const activity of items) {
    const listItem = document.createElement("li");
    listItem.textContent = activity.title + " - " + activity.topic + ", " + activity.minutes + " minutes";
    resultsList.append(listItem);
  }
  // Update count
  resultStatus.textContent = items.length + " activities shown.";
}

// Handler for the search bar
function handleSearchSubmit(event) {
  event.preventDefault();

  // Get the value from the search input
  // Call a function to filter or find activities
  const matches = findActivities(activities, queryInput.value);

  // Render the result
  renderActivities(matches);
}

// Event listener to the form
form.addEventListener("submit", handleSearchSubmit);

// Render initial data; test empty and repeat cases; restore initial data.
renderActivities(activities);