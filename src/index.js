import "./styles/styles.css";

const form = document.querySelector("form");
const emailInput = document.querySelector("#email");
const countryInput = document.querySelector("#country");
const postalCodeInput = document.querySelector("#postal-code");
const passwordInput = document.querySelector("#password");
const passwordRequirementsList = document.querySelector(
  ".password-requirements",
);
const passwordRequirements = document.querySelectorAll(
  ".password-requirements li",
);
const confirmPasswordInput = document.querySelector("#confirm-password");

function validateEmail() {
  if (emailInput.validity.valueMissing) {
    emailInput.setCustomValidity("Email is required.");
  } else if (emailInput.validity.typeMismatch) {
    emailInput.setCustomValidity("Please enter a valid email address.");
  } else {
    emailInput.setCustomValidity("");
  }

  if (!emailInput.checkValidity()) {
    emailInput.reportValidity();
  }
}

function validateCountry() {
  if (countryInput.validity.valueMissing) {
    countryInput.setCustomValidity("Country is required.");
  } else if (countryInput.validity.tooShort) {
    countryInput.setCustomValidity(
      "Please this field must has more than 2 characters.",
    );
  } else {
    countryInput.setCustomValidity("");
  }

  if (!countryInput.checkValidity()) {
    countryInput.reportValidity();
  }
}

function validatePostalCode() {
  if (postalCodeInput.validity.valueMissing) {
    postalCodeInput.setCustomValidity("Postal code is required.");
  } else if (postalCodeInput.validity.patternMismatch) {
    postalCodeInput.setCustomValidity(
      "Please fill this field with the Brazilian pattern. Ex: 12345-678",
    );
  } else {
    postalCodeInput.setCustomValidity("");
  }

  if (!postalCodeInput.checkValidity()) {
    postalCodeInput.reportValidity();
  }
}

function validatePassword() {
  const password = passwordInput.value.trim();

  const isValid =
    password.length >= 8 &&
    /[A-Z]/.test(password) &&
    /[a-z]/.test(password) &&
    /\d/.test(password) &&
    /[^\w\s]/.test(password);

  if (isValid) {
    passwordInput.setCustomValidity("");
  } else {
    passwordInput.setCustomValidity("invalid");
  }
}

function updatePasswordRequirements() {
  passwordRequirementsList.classList.remove("hidden");

  const password = passwordInput.value.trim();

  const rules = {
    length: password.length >= 8,
    uppercase: /[A-Z]/.test(password),
    lowercase: /[a-z]/.test(password),
    number: /\d/.test(password),
    special: /[^\w\s]/.test(password),
  };

  passwordRequirements.forEach((item) => {
    const rule = item.dataset.rule;

    if (rules[rule]) {
      item.classList.add("valid");
      item.classList.remove("invalid");
    } else {
      item.classList.add("invalid");
      item.classList.remove("valid");
    }
  });
}

function validateconfirmPassword() {
  if (confirmPasswordInput.validity.valueMissing) {
    confirmPasswordInput.setCustomValidity("Confirm password is required.");
  } else if (passwordInput.value.trim() !== confirmPasswordInput.value.trim()) {
    confirmPasswordInput.setCustomValidity("The passwords do not match.");
  } else {
    confirmPasswordInput.setCustomValidity("");
  }

  if (!confirmPasswordInput.checkValidity()) {
    confirmPasswordInput.reportValidity();
  }
}

emailInput.addEventListener("input", validateEmail);
countryInput.addEventListener("input", validateCountry);
postalCodeInput.addEventListener("input", validatePostalCode);
passwordInput.addEventListener("input", () => {
  validatePassword();
  updatePasswordRequirements();
});
confirmPasswordInput.addEventListener("input", validateconfirmPassword);

form.addEventListener("submit", (e) => {
  e.preventDefault();

  validateEmail();
  validateCountry();
  validatePostalCode();
  validatePassword();
  updatePasswordRequirements();
  validateconfirmPassword();

  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }

  window.alert("High five! Your form was submitted.");
});
