const form          = document.getElementById("main-form");
const nameInput     = document.getElementById("name-input");
const emailInput    = document.getElementById("email-input");
const passwordInput = document.getElementById("password-input");

const nameError     = document.getElementById("name-error");
const emailError    = document.getElementById("email-error");
const passwordError = document.getElementById("password-error");
const successMsg    = document.getElementById("success-msg");

const resetButton   = document.getElementById("btn-reset");

function clearMessages() {
  nameError.textContent     = "";
  emailError.textContent    = "";
  passwordError.textContent = "";
  successMsg.textContent    = "";

  nameInput.classList.remove("input-error", "input-ok");
  emailInput.classList.remove("input-error", "input-ok");
  passwordInput.classList.remove("input-error", "input-ok");
}

form.addEventListener("submit", function (event) {
  event.preventDefault();

  clearMessages();

  const nameValue     = nameInput.value;
  const emailValue    = emailInput.value;
  const passwordValue = passwordInput.value;

  let hasError = false;

  if (nameValue.trim() === "") {
    nameError.textContent = "Name is required";
    nameInput.classList.add("input-error");
    alert("Name is required");
    hasError = true;
  } else {
    nameInput.classList.add("input-ok");
  }

  if (!emailValue.includes("@")) {
    emailError.textContent = "Invalid Email";
    emailInput.classList.add("input-error");
    alert("Invalid Email");
    hasError = true;
  } else {
    emailInput.classList.add("input-ok");
  }

  if (passwordValue.length < 6) {
    passwordError.textContent = "Password must be at least 6 characters";
    passwordInput.classList.add("input-error");
    alert("Password must be at least 6 characters");
    hasError = true;
  } else {
    passwordInput.classList.add("input-ok");
  }

  if (!hasError) {
    successMsg.textContent = "Form Submitted Successfully";
    alert("Form Submitted Successfully");
  }
});

nameInput.addEventListener("input", function () {
  if (nameInput.value.trim() !== "") {
    nameError.textContent = "";
    nameInput.classList.remove("input-error");
    nameInput.classList.add("input-ok");
  }
});

emailInput.addEventListener("input", function () {
  if (emailInput.value.includes("@")) {
    emailError.textContent = "";
    emailInput.classList.remove("input-error");
    emailInput.classList.add("input-ok");
  }
});

passwordInput.addEventListener("input", function () {
  if (passwordInput.value.length >= 6) {
    passwordError.textContent = "";
    passwordInput.classList.remove("input-error");
    passwordInput.classList.add("input-ok");
  }
});

resetButton.addEventListener("click", function () {
  form.reset();
  clearMessages();
});