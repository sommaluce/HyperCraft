document.addEventListener('DOMContentLoaded', function() {
    const signupForm = document.getElementById('signup-form');

    signupForm.addEventListener('submit', async function(event) {
        event.preventDefault(); // Prevent default form submission

        // Get all input fields and select elements
        const inputs = signupForm.querySelectorAll('input, select');
        let isFormValid = true;
        let errorMessage = '';

        // Check each input field
        inputs.forEach(input => {
            // Skip submit button
            if (input.type === 'submit') return;

            // Trim whitespace and check if field is empty
            if (!input.value.trim()) {
                isFormValid = false;

                // Provide specific error messages based on input
                switch(input.name || input.id) {
                    case 'first':
                        errorMessage += 'Please enter your first name.\n';
                        break;
                    case 'last':
                        errorMessage += 'Please enter your last name.\n';
                        break;
                    case 'nick':
                        errorMessage += 'Please create a Minecraft username.\n';
                        break;
                    case 'email':
                        errorMessage += 'Please enter your email address.\n';
                        break;
                    case 'dateofbirth':
                        errorMessage += 'Please select your date of birth.\n';
                        break;
                    case 'gender':
                        errorMessage += 'Please select your gender.\n';
                        break;
                    case 'nationality':
                        errorMessage += 'Please select your nationality.\n';
                        break;
                    case 'confirm':
                        errorMessage += 'Please enter a password.\n';
                        break;
                    case 'password':
                        errorMessage += 'Please confirm your password.\n';
                        break;
                }
            }
        });

        // Additional specific validations
        const firstNameInput = signupForm.querySelector('input[placeholder="First Name"]');
        const lastNameInput = signupForm.querySelector('input[placeholder="Last Name"]');
        const emailInput = signupForm.querySelector('input[type="email"]');
        const passwordInput = document.getElementById('confirm');
        const confirmPasswordInput = document.getElementById('password');

        // Name validation (only letters)
        if (firstNameInput.value.trim() && !/^[A-Za-z]+$/.test(firstNameInput.value.trim())) {
            isFormValid = false;
            errorMessage += 'First name should contain only letters.\n';
        }

        if (lastNameInput.value.trim() && !/^[A-Za-z]+$/.test(lastNameInput.value.trim())) {
            isFormValid = false;
            errorMessage += 'Last name should contain only letters.\n';
        }

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (emailInput.value.trim() && !emailRegex.test(emailInput.value.trim())) {
            isFormValid = false;
            errorMessage += 'Please enter a valid email address.\n';
        }

        // Password matching validation
        if (passwordInput.value !== confirmPasswordInput.value) {
            isFormValid = false;
            errorMessage += 'Passwords do not match.\n';
        }

        // Password strength validation
        if (passwordInput.value.trim().length < 8) {
            isFormValid = false;
            errorMessage += 'Password must be at least 8 characters long.\n';
        }

        // Check form validity
        if (isFormValid) {
            // If all validations pass, redirect to login page
            const key = accountKey(document.getElementById('nick').value);
            try {
                if (localStorage.getItem(key)) {
                    alert('That username is already registered in this browser.');
                    return;
                }
                const salt = Array.from(crypto.getRandomValues(new Uint8Array(16)));
                const verifier = await passwordVerifier(passwordInput.value, salt);
                localStorage.setItem(key, JSON.stringify({
                    email: emailInput.value.trim().toLowerCase(), salt, verifier
                }));
                window.location.href = 'Login.html';
            } catch {
                alert('Open HyperCraft on localhost or HTTPS and allow browser storage.');
            }
        } else {
            // Show error message
            alert(errorMessage);
        }
    });
});
