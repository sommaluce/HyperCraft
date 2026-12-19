const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

// Load the same classic scripts as the static HTML pages in a clean browser-like context.
function store(savedCart) {
    const context = vm.createContext({ localStorage: { getItem: () => savedCart } });
    for (const name of ['Catalog', 'CartStorage']) {
        const file = path.join(__dirname, '..', 'JS', name + '.js');
        vm.runInContext(fs.readFileSync(file, 'utf8'), context);
    }
    return JSON.parse(vm.runInContext('JSON.stringify({ids: readCart(), ...cartTotals(readCart())})', context));
}

test('existing carts retain their order and ignore repeated or retired IDs', () => {
    const result = store('["cart-item-3","retired","cart-item-1","cart-item-3"]');
    assert.deepEqual(result, { ids: ['cart-item-3', 'cart-item-1'], subtotal: 1098, fee: 199, total: 1297 });
});

test('missing or damaged cart data yields an empty cart with no fee', () => {
    for (const value of [null, 'null', '{}', 'invalid', '[]']) {
        assert.deepEqual(store(value), { ids: [], subtotal: 0, fee: 0, total: 0 });
    }
});

test('the full catalog is charged one transaction fee', () => {
    const ids = Array.from({ length: 8 }, (_, i) => 'cart-item-' + (i + 1));
    assert.deepEqual(store(JSON.stringify(ids)), { ids, subtotal: 33980, fee: 199, total: 34179 });
});
