document.addEventListener('DOMContentLoaded', function () {
    // Select the form
    const checkoutForm = document.getElementById('checkout-form');

    // Add event listener for form submission
    checkoutForm.addEventListener('submit', function(event) {
        // Prevent default form submission
        event.preventDefault();

        // Perform custom validation
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const address = document.getElementById('address').value.trim();
        const country = document.getElementById('country').value;
        const state = document.getElementById('state').value.trim();
        const city = document.querySelector('#country[name="country"]').value.trim(); // This looks incorrect, might need fixing
        const zip = document.getElementById('zipcode').value.trim();
        const cardName = document.getElementById('cname').value.trim();
        const cardNumber = document.getElementById('cnumber').value.trim();
        const expiryDate = document.getElementById('date').value.trim();
        const cvv = document.getElementById('verification').value.trim();

        // Check required fields
        if (
            !name || !email || !address || !country || !state || !city || !zip ||
            !cardName || !cardNumber || !expiryDate || !cvv
        ) {
            alert('Please fill in all required fields.');
            return;
        }

        // Custom validation for card number
        if (!/^\d{16}$/.test(cardNumber.replace(/\s/g, ''))) {
            alert('Please enter a valid 16-digit card number.');
            return;
        }

        // Custom validation for expiry date
        if (!/^\d{2}\s?\/\s?\d{2}$/.test(expiryDate)) {
            alert('Please enter a valid expiry date in the format MM / YY.');
            return;
        }

        // Custom validation for CVV
        if (!/^\d{3}$/.test(cvv)) {
            alert('Please enter a valid 3-digit CVV.');
            return;
        }

        // If all validations pass, redirect to summary page
        window.location.href = '../HTML/Summary.html';
    });
});
