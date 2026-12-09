// Variables
let callSignInput = document.querySelector("#callsign-input");
let emailInput = document.getElementById("email-input");
let passwordInput = document.getElementById("password-input");
let confirmPasswordInput = document.getElementById("confirm-password-input");
let callSignInfo = document.getElementById("callsign-info");
let emailInfo = document.getElementById("email-info");
let passwordInfo = document.getElementById("password-info");
let passwordStrengthInfo = document.getElementById("password-strength");
let passwordMeter = document.getElementById("password-meter");
let confirmPasswordInfo = document.getElementById("confirm-password-info");
let callSignAlert = document.getElementById("callsign-alert");
let emailAlert = document.getElementById("email-alert");
let passwordAlert = document.getElementById("password-alert");
let confirmPasswordAlert = document.getElementById("confirm-password-alert");
let acceptTermsAlert = document.getElementById("accept-terms-alert");
let acceptTermsInfo = document.getElementById("accept-terms-info");
let eyeIcon1 = document.getElementById("eye-icon-1");
let eyeIcon2 = document.getElementById("eye-icon-2");
let usernameDisplay = document.getElementById("username-display");
let statusList = document.getElementById("status-list");
let operatorIdDisplay = document.getElementById("operator-id-display");
let operatorId = document.getElementById("operator-id");
let operatorIdObjects = ["pending", "pending", "pending", "pending", "pending"];
let checkbox = document.getElementById("checkbox");
let initializeAccountButton = document.getElementById(
  "initialize-account-button",
);

function operatorIdStatus() {
  let operatorIdStatus = 0;
  for (let i = 0; i < operatorIdObjects.length; i++) {
    if (operatorIdObjects[i] === "ok") {
      operatorIdStatus++;
    }
  }

  if (operatorIdStatus === 5) {
    operatorIdDisplay.classList.add("text-green-color");
  } else {
    operatorIdDisplay.classList.remove("text-green-color");
  }
  return operatorIdStatus;
}

function validateCallSign() {
  if (callSignInput.value.length == 0) {
    callSignInfo.textContent = "3-20 characters: letters, numbers, _ or -";
    callSignAlert.classList.add("hidden");
    callSignInput.classList.remove("border-red-300");
    callSignInfo.classList.remove("text-red-300");
    usernameDisplay.textContent = "UNASSIGNED";
  } else if (callSignInput.value.length < 3) {
    callSignInfo.textContent = "Use at least 3 characters.";
    callSignInfo.classList.add("text-red-300");
    callSignInput.classList.add("border-red-300");
    callSignAlert.classList.remove("hidden");
    usernameDisplay.textContent = "UNASSIGNED";
  } else if (callSignInput.value.length > 20) {
    callSignInfo.textContent = "Use no more than 20 characters.";
    callSignInfo.classList.add("text-red-300");
    callSignInput.classList.add("border-red-300");
    callSignAlert.classList.remove("hidden");
    usernameDisplay.textContent = "UNASSIGNED";
  } else {
    callSignInfo.textContent = "3-20 characters: letters, numbers, _ or -";
    callSignInput.classList.remove("border-red-300");
    callSignInfo.classList.remove("text-red-300");
    callSignAlert.classList.add("hidden");
    usernameDisplay.textContent = callSignInput.value;
  }

  if (callSignInput.value.length >= 3 && callSignInput.value.length <= 20) {
    operatorIdObjects[0] = "ok";
    statusList.children[0].children[2].textContent = "OK";
    statusList.children[0].children[2].classList.remove("text-red-300");
  } else if (callSignInput.value.length > 0 && callSignInput.value.length < 3) {
    operatorIdObjects[0] = "pending";
    statusList.children[0].children[2].textContent = "TOO SHORT";
    statusList.children[0].children[2].classList.add("text-red-300");
  } else if (callSignInput.value.length > 20) {
    operatorIdObjects[0] = "pending";
    statusList.children[0].children[2].textContent = "TOO LONG";
    statusList.children[0].children[2].classList.add("text-red-300");
  } else {
    operatorIdObjects[0] = "pending";
    statusList.children[0].children[2].textContent = "PENDING";
    statusList.children[0].children[2].classList.remove("text-red-300");
  }

  operatorId.textContent = operatorIdStatus();
}

function validateEmail() {
  if (emailInput.value.length == 0) {
    console.log("Email input is empty");
    emailInfo.classList.add("hidden");
    emailAlert.classList.add("hidden");
    emailInput.classList.remove("border-red-300");
  } else if (!emailInput.checkValidity()) {
    emailInfo.classList.remove("hidden");
    emailAlert.classList.remove("hidden");
    emailInput.classList.add("border-red-300");
  } else {
    emailInfo.classList.add("hidden");
    emailAlert.classList.add("hidden");
    emailInput.classList.remove("border-red-300");
  }

  if (emailInput.checkValidity()) {
    operatorIdObjects[1] = "ok";
    statusList.children[1].children[2].textContent = "OK";
    statusList.children[1].children[2].classList.remove("text-red-300");
  } else if (emailInput.value.length > 0 && !emailInput.checkValidity()) {
    operatorIdObjects[1] = "pending";
    statusList.children[1].children[2].textContent = "MALFORMED";
    statusList.children[1].children[2].classList.add("text-red-300");
  } else {
    operatorIdObjects[1] = "pending";
    statusList.children[1].children[2].textContent = "PENDING";
    statusList.children[1].children[2].classList.remove("text-red-300");
  }
  operatorId.textContent = operatorIdStatus();
}

callSignInput.addEventListener("input", validateCallSign);
emailInput.addEventListener("input", validateEmail);

function checkPassword(password) {
  if (!password) {
    return { score: 0, label: "Empty", feedback: ["Enter a password."] };
  }

  const result = zxcvbn(password);
  const labels = ["Very weak", "Weak", "Fair", "Strong", "Very strong"];

  return {
    score: result.score, // 0 to 4
    label: labels[result.score],
    crackTime: result.crack_times_display.offline_slow_hashing_1e4_per_second,
    feedback: [
      ...(result.feedback.warning ? [result.feedback.warning] : []),
      ...result.feedback.suggestions,
    ],
  };
}

function removePasswordStrengthClasses() {
  for (let i = 0; i < passwordMeter.children.length; i++) {
    passwordMeter.children[i].classList.remove(
      "bg-red-300",
      "bg-yellow-300",
      "bg-green-color",
    );
  }

  passwordStrengthInfo.classList.remove(
    "text-red-300",
    "text-yellow-300",
    "text-green-color",
  );
}

// Password input event listener
passwordInput.addEventListener("input", () => {
  validateConfirmPassword(); // Validate confirm password on password input change
  const result = checkPassword(passwordInput.value);

  // Length check
  if (passwordInput.value.length === 0) {
    removePasswordStrengthClasses();
    passwordInfo.textContent = "At least 8 characters";
    passwordAlert.classList.add("hidden");
    passwordInfo.classList.remove("text-red-300");
    passwordInput.classList.remove("border-red-300");
    passwordStrengthInfo.textContent = "";
  } else if (passwordInput.value.length < 8) {
    passwordInfo.textContent = "Use at least 8 characters";
    passwordInput.classList.add("border-red-300");
    passwordAlert.classList.remove("hidden");
    passwordInfo.classList.add("text-red-300");
    passwordStrengthInfo.textContent = "WEAK";
    passwordStrengthInfo.classList.add("text-red-300");
  } else if (passwordInput.value.length >= 8) {
    passwordInfo.textContent = "At least 8 characters";
    passwordInput.classList.remove("border-red-300");
    passwordAlert.classList.add("hidden");
    passwordInfo.classList.remove("text-red-300");
    passwordStrengthInfo.textContent = result.label;
    passwordStrengthInfo.classList.remove("text-red-300");
  }

  if (result.score === 0 || result.score === 1) {
    if (passwordInput.value.length !== 0) {
      removePasswordStrengthClasses();
      passwordStrengthInfo.classList.add("text-red-300");
      passwordStrengthInfo.textContent = "WEAK";
      passwordMeter.children[0].classList.add("bg-red-300");
    }
  } else if (result.score === 2) {
    removePasswordStrengthClasses();
    passwordStrengthInfo.classList.add("text-yellow-300");
    passwordStrengthInfo.textContent = "FAIR";
    passwordMeter.children[0].classList.add("bg-yellow-300");
    passwordMeter.children[1].classList.add("bg-yellow-300");
  } else if (result.score === 3) {
    removePasswordStrengthClasses();
    passwordStrengthInfo.classList.add("text-green-color");
    passwordStrengthInfo.textContent = "GOOD";
    passwordMeter.children[0].classList.add("bg-green-color");
    passwordMeter.children[1].classList.add("bg-green-color");
    passwordMeter.children[2].classList.add("bg-green-color");
  } else if (result.score === 4) {
    removePasswordStrengthClasses();
    passwordStrengthInfo.classList.add("text-green-color");
    passwordStrengthInfo.textContent = "STRONG";
    passwordMeter.children[0].classList.add("bg-green-color");
    passwordMeter.children[1].classList.add("bg-green-color");
    passwordMeter.children[2].classList.add("bg-green-color");
    passwordMeter.children[3].classList.add("bg-green-color");
  }

  if (passwordInput.value.length >= 8) {
    operatorIdObjects[2] = "ok";
    operatorId.textContent = operatorIdStatus();
    statusList.children[2].children[2].textContent = "OK";
    statusList.children[2].children[2].classList.remove("text-red-300");
  } else if (passwordInput.value.length > 0 && passwordInput.value.length < 8) {
    operatorIdObjects[2] = "pending";
    operatorId.textContent = operatorIdStatus();
    statusList.children[2].children[2].textContent = "TOO SHORT";
    statusList.children[2].children[2].classList.add("text-red-300");
  } else {
    operatorIdObjects[2] = "pending";
    operatorId.textContent = operatorIdStatus();
    statusList.children[2].children[2].textContent = "PENDING";
    statusList.children[2].children[2].classList.remove("text-red-300");
  }
});

eyeIcon1.addEventListener("click", () => {
  if (passwordInput.type === "password") {
    passwordInput.type = "text";
    eyeIcon1.src = "./assets/images/icon-eye.svg"; // Change the icon back to "eye"
  } else {
    passwordInput.type = "password";
    eyeIcon1.src = "./assets/images/icon-eye-off.svg"; // Change the icon to "eye-off"
  }
});

eyeIcon2.addEventListener("click", () => {
  if (confirmPasswordInput.type === "password") {
    confirmPasswordInput.type = "text";
    eyeIcon2.src = "./assets/images/icon-eye.svg"; // Change the icon back to "eye"
  } else {
    confirmPasswordInput.type = "password";
    eyeIcon2.src = "./assets/images/icon-eye-off.svg"; // Change the icon to "eye-off"
  }
});

function validateConfirmPassword() {
  if (confirmPasswordInput.value.length === 0) {
    confirmPasswordInfo.classList.add("hidden");
    confirmPasswordInput.classList.remove("border-red-300");
    confirmPasswordAlert.classList.add("hidden");
  } else if (confirmPasswordInput.value === passwordInput.value) {
    confirmPasswordInfo.classList.add("hidden");
    confirmPasswordInput.classList.remove("border-red-300");
    confirmPasswordAlert.classList.add("hidden");
  } else {
    confirmPasswordInfo.classList.remove("hidden");
    confirmPasswordInput.classList.add("border-red-300");
    confirmPasswordAlert.classList.remove("hidden");
  }

  if (
    confirmPasswordInput.value !== passwordInput.value &&
    confirmPasswordInput.value.length > 0
  ) {
    operatorIdObjects[3] = "pending";
    statusList.children[3].children[2].textContent = "MISMATCH";
    statusList.children[3].children[2].classList.add("text-red-300");
  } else if (
    confirmPasswordInput.value === passwordInput.value &&
    confirmPasswordInput.value.length > 0
  ) {
    operatorIdObjects[3] = "ok";
    statusList.children[3].children[2].textContent = "OK";
    statusList.children[3].children[2].classList.remove("text-red-300");
  } else {
    operatorIdObjects[3] = "pending";
    statusList.children[3].children[2].textContent = "PENDING";
    statusList.children[3].children[2].classList.remove("text-red-300");
  }
  operatorId.textContent = operatorIdStatus();
}

confirmPasswordInput.addEventListener("input", validateConfirmPassword);

function validateCheckbox() {
  if (checkbox.checked) {
    operatorIdObjects[4] = "ok";
    statusList.children[4].children[2].textContent = "OK";
    acceptTermsInfo.classList.add("hidden");
    acceptTermsAlert.classList.add("hidden");
  } else {
    operatorIdObjects[4] = "pending";
    statusList.children[4].children[2].textContent = "REQUIRED";
  }
  operatorId.textContent = operatorIdStatus();
}

checkbox.addEventListener("change", validateCheckbox);

function initializeAccount() {
  if (operatorIdStatus() === 5) {
    alert("Account initialized successfully!");
    location.reload(); // Reload the page to reset the form
  } else {
    alert("Ensure all fields are filled correctly");
    if (operatorIdObjects[4] !== "ok") {
      acceptTermsAlert.classList.remove("hidden");
      acceptTermsInfo.classList.remove("hidden");
      acceptTermsInfo.classList.add("text-red-300");
    }
  }
}

initializeAccountButton.addEventListener("click", initializeAccount);
