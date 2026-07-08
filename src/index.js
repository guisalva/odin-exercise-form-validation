import "./styles/styles.css";

const form = document.querySelector("form");
const emailInput = document.querySelector("#email");
const countryInput = document.querySelector("#country");
const postalCodeInput = document.querySelector("#postal-code");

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

emailInput.addEventListener("input", validateEmail);
countryInput.addEventListener("input", validateCountry);
postalCodeInput.addEventListener("input", validatePostalCode);

form.addEventListener("submit", (e) => {
  e.preventDefault();

  validateEmail();
  validateCountry();
  validatePostalCode();

  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }

  window.alert("High five! Your form was submitted.");
});
