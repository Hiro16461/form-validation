const form = document.querySelector('form');
const email = document.getElementById('email');
const emailError = document.querySelector('#email + span.error');
const country = document.getElementById('country');
const countryError = document.querySelector('#country + span.error');
const postalCode = document.getElementById('postal_code');
const postalCodeError = document.querySelector('#postal_code + span.error');
const password = document.getElementById('password');
const passwordCodeError = document.querySelector('#password + span.error');
const confirmPassword = document.getElementById('confirm_password');
const confirmPasswordError = document.querySelector(
	'#confirm_password + span.error'
);

email.addEventListener('input', (event) => {
	if (
		email.validity.valid ||
		country.validity.valid ||
		postalCode.validity.valid ||
		password.validity.valid ||
		confirmPassword.validity.valid
	) {
		emailError.textContent = '';
		emailError.className = 'error';
		countryError.textContent = '';
		countryError.className = 'error';
		postalCodeError.textContent = '';
		postalCodeError.className = 'error';
		passwordCodeError.textContent = '';
		passwordCodeError.className = 'error';
		confirmPasswordError.textContent = '';
		confirmPasswordError.className = 'error';
	} else {
		showError();
	}
});

form.addEventListener('submit', (event) => {
	if (
		!email.validity.valid ||
		!country.validity.valid ||
		!postalCode.validity.valid ||
		!password.validity.valid ||
		!confirmPassword.validity.valid
	) {
		showError();
		event.preventDefault();
	}
});

function showError() {
	if (email.validity.valueMissing) {
		emailError.textContent = 'You need to enter an email address';
	} else if (email.validity.typeMismatch) {
		emailError.textContent = 'Entered value needs to be an email address';
	} else if (email.validity.tooShort) {
		emailError.textContent = `Email should be at least ${email.minLength} characters; you entered ${email.value.length}`;
	} else if (country.validity.valueMissing) {
		countryError.textContent = 'You need to enter your country';
	} else if (country.validity.typeMismatch) {
		countryError.textContent = 'Entered value needs to be your country name';
	} else if (country.validity.tooShort) {
		countryError.textContent = `Country should be at least ${country.minLength} characters: you entered ${country.value.length}`;
	} else if (postalCode.validity.valueMissing) {
		postalCodeError.textContent = 'You need to enter your postal code';
	} else if (postalCode.validity.typeMismatch) {
		postalCodeError.textContent = 'Entered value needs to be your postal code';
	} else if (postalCode.validity.tooShort) {
		postalCodeError.textContent = `Postal code should be at least ${postalCode.minLength} characters: you entered ${postalCode.value.length}`;
	} else if (password.validity.valueMissing) {
		passwordCodeError.textContent = 'You need to enter your password';
	} else if (password.validity.typeMismatch) {
		passwordCodeError.textContent =
			'Entered value needs to be your password';
	} else if (password.validity.tooShort) {
		passwordCodeError.textContent = `Password should be at least ${password.minLength} characters: you entered ${password.value.length}`;
	} else if (confirmPassword.validity.valueMissing) {
		confirmPasswordError.textContent = 'You need to enter your confirm password';
	} else if (confirmPassword.validity.typeMismatch) {
		confirmPasswordError.textContent =
			'Entered value needs to be your confirm password';
	} else if (confirmPassword.validity.tooShort) {
		confirmPasswordError.textContent = `Confirm password should be at least ${confirmPassword.minLength} characters: you entered ${confirmPassword.value.length}`;
	}
	emailError.className = 'error active';
	countryError.className = 'error active';
	postalCodeError.className = 'error active';
	passwordCodeError.className = 'error active';
	confirmPasswordError.className = 'error active';
}
