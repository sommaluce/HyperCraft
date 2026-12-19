function readCart() {
    try {
        const items = JSON.parse(localStorage.getItem('cart'));
        return Array.isArray(items)
            ? [...new Set(items.filter(item => catalog.has(item)))]
            : [];
    } catch {
        return [];
    }
}
