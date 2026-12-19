document.addEventListener('DOMContentLoaded', function () {
    if (!readCart().length) {
        location.replace('Cart.html');
        return;
    }
    const checkoutForm = document.getElementById('checkout-form');

    document.getElementById('demo-fill').addEventListener('click', () => {
        const sample = {
            name: 'Alex Player', email: 'alex@example.test', address: '1 Demo Street',
            country: 'Malaysia', state: 'Selangor', city: 'Subang Jaya', zipcode: '47500',
            cname: 'Alex Player', cnumber: '4242 4242 4242 4242',
            date: '12/' + String(new Date().getFullYear() + 1).slice(-2), verification: '123'
        };
        for (const [id, value] of Object.entries(sample)) {
            document.getElementById(id).value = value;
        }
    });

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
        const city = document.getElementById('city').value.trim();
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

        const [month, year] = expiryDate.split('/').map(Number);
        const now = new Date();
        if (month < 1 || month > 12 || new Date(2000 + year, month, 1) <= now) {
            alert('Enter a valid, unexpired month and year.');
            return;
        }

        // Custom validation for CVV
        if (!/^\d{3}$/.test(cvv)) {
            alert('Please enter a valid 3-digit CVV.');
            return;
        }

        // If all validations pass, redirect to summary page
        const items = readCart();
        if (!items.length) {
            location.replace('Cart.html');
            return;
        }
        sessionStorage.setItem('hypercraft.receipt', JSON.stringify(items));
        Hub.set('orders', [{at:Date.now(),items}, ...Hub.get('orders',[])].slice(0,20));
        localStorage.removeItem('cart');
        window.location.href = '../HTML/Summary.html';
    });
});
