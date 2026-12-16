// Day 26 TODO: select the form, input, and feedback element.
const welcomeForm = document.getElementById("welcome-form");
const nicknameInput = document.querySelector("#nickname-input");
const welcomeMessage = document.querySelector("#welcome-message");

function getWelcomeMessage(nickname) {
  return "Buddah spanks you for, " + nickname + ".";
}

// Prevent default submission; read and trim the current input value.
function handleWelcomeSubmit(event) {
  // Preventing the default form event
  event.preventDefault();

  // Read and trim the current input value
  const nickname = nicknameInput.value.trim();

  // give useful blank/whitespace feedback or a fictional greeting.
  if (nickname === "") {
    welcomeMessage.textContent = "Please place the meaning of life above.";
    return;
  }

  // use textContent for the visible result. No completed answer is supplied.
  welcomeMessage.textContent = getWelcomeMessage(nickname);
}

// register a submit listener on the form, not only a click listener.
welcomeForm.addEventListener("submit", handleWelcomeSubmit);
