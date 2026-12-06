// ---------- 1. Phone menu: show or hide the links ----------
var menuButton = document.getElementById("menuButton");
var mainNav = document.getElementById("mainNav");

menuButton.addEventListener("click", function () {
  var isOpen = mainNav.classList.toggle("open");   // add or remove the "open" class
  menuButton.setAttribute("aria-expanded", isOpen); // tells screen readers if it is open
});

// Close the menu after a link is tapped (phones)
mainNav.addEventListener("click", function (event) {
  if (event.target.tagName === "A") {
    mainNav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  }
});

// ---------- 2. Footer year ----------
document.getElementById("year").textContent = new Date().getFullYear();

// ---------- 3. Contact form: check the details before sending ----------
var form = document.getElementById("contactForm");
var nameInput = document.getElementById("name");
var emailInput = document.getElementById("email");
var messageInput = document.getElementById("message");
var formStatus = document.getElementById("formStatus");

// My professional email, where the message is sent
var MY_EMAIL = "rehanafaisalofficial@gmail.com";

// Show or clear an error under one field
function setError(input, errorId, text) {
  var field = input.parentElement;
  document.getElementById(errorId).textContent = text;
  if (text) {
    field.classList.add("invalid");
  } else {
    field.classList.remove("invalid");
  }
}

// Each check returns true when the field is fine
function checkName() {
  var value = nameInput.value.trim();
  if (value.length < 2) {
    setError(nameInput, "nameError", "Please enter your name (at least 2 letters).");
    return false;
  }
  setError(nameInput, "nameError", "");
  return true;
}

function checkEmail() {
  var value = emailInput.value.trim();
  // A simple pattern: something@something.something, no spaces
  var pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!pattern.test(value)) {
    setError(emailInput, "emailError", "Please enter a valid email, like name@example.com.");
    return false;
  }
  setError(emailInput, "emailError", "");
  return true;
}

function checkMessage() {
  var value = messageInput.value.trim();
  if (value.length < 10) {
    setError(messageInput, "messageError", "Please write at least 10 characters about your project.");
    return false;
  }
  setError(messageInput, "messageError", "");
  return true;
}

// When the form is submitted: check everything first
form.addEventListener("submit", function (event) {
  event.preventDefault();   // stop the page from reloading
  formStatus.textContent = "";

  // Run all three checks so every error shows at once
  var nameOk = checkName();
  var emailOk = checkEmail();
  var messageOk = checkMessage();

  if (!(nameOk && emailOk && messageOk)) {
    formStatus.textContent = "";
    return;                 // stop here, something is wrong
  }

  // All good: open the visitor's email app with the message ready to send
  var subject = "Website enquiry from " + nameInput.value.trim();
  var body = messageInput.value.trim() +
             "\n\nFrom: " + nameInput.value.trim() +
             "\nEmail: " + emailInput.value.trim();

  window.location.href = "mailto:" + MY_EMAIL +
    "?subject=" + encodeURIComponent(subject) +
    "&body=" + encodeURIComponent(body);

  formStatus.textContent = "Thank you! Your email app should open with the message ready to send.";
  form.reset();
});

// Re-check a field as soon as the visitor leaves it
nameInput.addEventListener("blur", checkName);
emailInput.addEventListener("blur", checkEmail);
messageInput.addEventListener("blur", checkMessage);
