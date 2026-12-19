const shopping = Boolean(document.getElementById('benefits-dialog'));

for (const grid of document.querySelectorAll('[data-category]')) {
    for (const product of products.filter(item => item.category === grid.dataset.category)) {
        const card = document.createElement('article');
        const number = product.id.split('-').pop();
        card.className = 'card';
        card.id = 'product-' + number;
        card.dataset.product = product.id;
        card.innerHTML = `
            <div class="card-content"><h2>${product.name}</h2><p>USD ${dollars(product.cents)}</p></div>
            <div class="product-actions"></div>`;
        const actions = card.querySelector('.product-actions');
        if (shopping) {
            actions.innerHTML = `<button type="button" class="btn btn-dark" id="buy-item-${number}" data-action="add" aria-label="Add ${product.name} to cart">Buy</button>`;
            if (product.benefits.length) {
                actions.insertAdjacentHTML('beforeend', `<button type="button" class="btn" data-action="benefits" aria-haspopup="dialog" aria-label="View ${product.name} benefits">Benefits</button>`);
            }
        } else {
            actions.innerHTML = `<a class="btn btn-dark" href="Shop.html#product-${number}">View more</a>`;
        }
        grid.append(card);
    }
}
