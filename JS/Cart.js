const cartList = document.querySelector('.carts');
const orderTotals = document.getElementById('order-totals');

function renderCart() {
    const cart = readCart();
    cartList.replaceChildren();
    for (const id of cart) {
        const product = catalog.get(id);
        const row = document.createElement('article');
        row.id = id;
        row.className = 'cart-item flex active';
        row.innerHTML = `
            <div class="cart-item-content">
                <h2>${productThumb(product)}${product.name}</h2>
                <p>USD ${dollars(product.cents)}</p>
                <button class="btn btn-alert" type="button" data-remove="${id}" id="${id.replace('cart-', 'remove-')}" aria-label="Remove ${product.name}">Remove</button>
            </div>`;
        cartList.append(row);
    }
    const totals = cartTotals(cart);
    orderTotals.innerHTML = `<dl><dt>Subtotal</dt><dd>${dollars(totals.subtotal)}</dd>
        <dt>Transaction fee</dt><dd>${dollars(totals.fee)}</dd>
        <dt>Total (USD)</dt><dd>${dollars(totals.total)}</dd></dl>`;
    orderTotals.hidden = !cart.length;
    document.getElementById('cart-none').style.display = cart.length ? 'none' : '';
    document.getElementById('checkout-link').style.display = cart.length ? '' : 'none';
}

cartList.addEventListener('click', event => {
    const button = event.target.closest('[data-remove]');
    if (!button) return;
    const cart = readCart();
    const index = cart.indexOf(button.dataset.remove);
    localStorage.setItem('cart', JSON.stringify(cart.filter(id => id !== button.dataset.remove)));
    renderCart();
    const remaining = cartList.querySelectorAll('button');
    const next = remaining[Math.min(index, remaining.length - 1)] || document.querySelector('#cart-none a');
    next.focus();
});
renderCart();
window.addEventListener('pageshow', renderCart);
window.addEventListener('storage', event => {
    if (event.key === 'cart' || event.key === null) renderCart();
});
