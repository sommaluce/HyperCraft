document.addEventListener('DOMContentLoaded', function() {
    const cart = JSON.parse(sessionStorage.getItem('hypercraft.receipt')) || [];
    if (!cart.length) {
        location.replace('Cart.html');
        return;
    }
    const cartItemsContainer = document.getElementById('cart-items');
    const totalSummary = document.getElementById('total-summary');
    const totals = cartTotals(cart.filter(id => catalog.has(id)));
    document.getElementById("receipt-fee").textContent = dollars(totals.fee);

    cart.forEach((item, index) => {
        const product = catalog.get(item);
        if (product) {


            const itemElement = document.createElement('div');
            itemElement.innerHTML = `
                <div class="cart-summary">
                    <figure>
                        <p>Item ${index + 1}:</p>
                        ${productThumb(product)}<figcaption><strong>${product.name} x1</strong></figcaption>
                    </figure>
                    ${dollars(product.cents)}
                </div>
            `;

            cartItemsContainer.appendChild(itemElement);
        }
    });

    // Update total
    totalSummary.querySelector('p').textContent = `Total: ${dollars(totals.total)}`;


});
