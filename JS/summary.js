document.addEventListener('DOMContentLoaded', function() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const cartItemsContainer = document.getElementById('cart-items');
    const totalSummary = document.getElementById('total-summary');
    let total = 1.99; // Starting with transaction fee

    const productDetails = {
        'cart-item-1': { name: 'Bronze VIP', price: 0.99, image: '../Images/bronze.jpg' },
        'cart-item-2': { name: 'Silver VIP', price: 5.99, image: '../Images/silver.png' },
        'cart-item-3': { name: 'Gold VIP', price: 9.99, image: '../Images/gold.jpg' },
        'cart-item-4': { name: 'Cosmetics', price: 2.99, image: '../Images/cosmetic.jpg' },
        'cart-item-5': { name: 'Steve Plushie', price: 149.99, image: '../Images/steve.png' },
        'cart-item-6': { name: 'Creeper Figure', price: 69.95, image: '../Images/creeper.png' },
        'cart-item-7': { name: 'Enderman Hoodie', price: 34.95, image: '../Images/enderman.png' },
        'cart-item-8': { name: 'Holiday Sweater', price: 64.95, image: '../Images/shirt.png' }
    };

    cart.forEach((item, index) => {
        const product = productDetails[item];
        if (product) {
            total += product.price;

            const itemElement = document.createElement('div');
            itemElement.innerHTML = `
                <div class="cart-summary">
                    <figure>
                        <p>Item ${index + 1}:</p>
                        <img src="${product.image}" width="70" alt="${product.name} Image" />
                        <figcaption><strong>${product.name} x1</strong></figcaption>
                    </figure>
                    $${product.price.toFixed(2)}
                </div>
            `;

            cartItemsContainer.appendChild(itemElement);
        }
    });

    // Update total
    totalSummary.querySelector('p').textContent = `Total: $${total.toFixed(2)}`;

    // Clear cart after checkout
    localStorage.removeItem('cart');
});
