const dialog = document.getElementById('benefits-dialog');
const notice = document.getElementById('success-add');
const cartLabel = document.querySelector('.btn-cart span');
let noticeTimer;

function refreshCartCount() {
    cartLabel.textContent = 'Cart (' + readCart().length + ')';
}

function notifyShop(message) {
    notice.querySelector('h3').textContent = message;
    notice.classList.add('active');
    clearTimeout(noticeTimer);
    noticeTimer = setTimeout(() => notice.classList.remove('active'), 4000);
}

for (const grid of document.querySelectorAll('[data-category]')) {
    grid.addEventListener('click', event => {
        const button = event.target.closest('button[data-action]');
        if (!button) return;
        const product = catalog.get(button.closest('[data-product]').dataset.product);
        if (button.dataset.action === 'benefits') {
            dialog.querySelector('h2').textContent = product.name + ' benefits';
            dialog.querySelector('ul').replaceChildren(...product.benefits.map(benefit => {
                const item = document.createElement('li');
                item.textContent = benefit;
                return item;
            }));
            dialog.showModal();
            return;
        }
        const cart = readCart();
        if (cart.includes(product.id)) {
            notifyShop('Already in your cart.');
            return;
        }
        try {
            localStorage.setItem('cart', JSON.stringify([...cart, product.id]));
            refreshCartCount();
            notifyShop('Added to cart!');
        } catch {
            notifyShop('Allow browser storage to save your cart.');
        }
    });
}
refreshCartCount();
window.addEventListener('pageshow', refreshCartCount);
window.addEventListener('storage', refreshCartCount);
