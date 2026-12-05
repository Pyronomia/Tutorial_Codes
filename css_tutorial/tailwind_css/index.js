// Variables
let callSignInput = document.querySelector("#callsign-input");
let emailInput = document.getElementById("email-input");
let passwordInput = document.getElementById("password-input");
let confirmPasswordInput = document.getElementById("confirm-password-input");
let callSignInfo = document.getElementById("callsign-info");
let emailInfo = document.getElementById("email-info");
let passwordInfo = document.getElementById("password-info");
let passwordStrengthInfo = document.getElementById("password-strength");
let confirmPasswordInfo = document.getElementById("confirm-password-info");
let callSignAlert = document.getElementById("callsign-alert");
let emailAlert = document.getElementById("email-alert");
let acceptTermsInfo = document.getElementById("accept-terms-info");

function validateCallSign() {
  if (callSignInput.value.length == 0) {
    callSignInfo.textContent = "3-20 characters: letters, numbers, _ or -";
    callSignAlert.classList.add("hidden");
    callSignInput.classList.remove("border-red-300");
    callSignInfo.classList.remove("text-red-300");
  } else if (callSignInput.value.length < 3) {
    callSignInfo.textContent = "Use at least 3 characters.";
    callSignInfo.classList.add("text-red-300");
    callSignInput.classList.add("border-red-300");
    callSignAlert.classList.remove("hidden");
  } else {
    callSignInfo.textContent = "3-20 characters: letters, numbers, _ or -";
    callSignInput.classList.remove("border-red-300");
    callSignInfo.classList.remove("text-red-300");
    callSignAlert.classList.add("hidden");
  }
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

console.log(checkPassword("lek90"));
// score 0 or 1, warning about a common password
