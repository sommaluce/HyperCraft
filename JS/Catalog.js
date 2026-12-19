const products = [
    {
        "id": "cart-item-1",
        "name": "Bronze VIP",
        "cents": 99,
        "category": "server",
        "benefits": [
            "Early access to new minigames that will be launched in the future.",
            "10% discount on items in the server store.",
            "Access to exclusive kits.",
            "Prioritization in the entry queues for popular minigames.",
            "An exclusive Bronze emblem in the chat."
        ]
    },
    {
        "id": "cart-item-2",
        "name": "Silver VIP",
        "cents": 599,
        "category": "server",
        "benefits": [
            "All VIP Bronze advantages.",
            "20% discount on items in the server store.",
            "Access to exclusive kits.",
            "Access to an exclusive minigame only for Silver members.",
            "An exclusive Silver emblem in the chat."
        ]
    },
    {
        "id": "cart-item-3",
        "name": "Gold VIP",
        "cents": 999,
        "category": "server",
        "benefits": [
            "All VIP Silver advantages.",
            "50% discount on items in the server store.",
            "Daily rewards for logging in to the server.",
            "Access to an exclusive voice channel for Gold members.",
            "An exclusive Gold emblem in the chat."
        ]
    },
    {
        "id": "cart-item-4",
        "name": "Cosmetics",
        "cents": 299,
        "category": "server",
        "benefits": [
            "Custom special effects for your abilities and attacks.",
            "Custom appearance for your character.",
            "Custom emotes for your character.",
            "Custom sound effects.",
            "Special particles that follow your character."
        ]
    },
    {
        "id": "cart-item-5",
        "photo": "../art/steve.png",
        "name": "Steve Plushie",
        "cents": 14999,
        "category": "merch",
        "benefits": []
    },
    {
        "id": "cart-item-6",
        "photo": "../art/creeper.png",
        "name": "Creeper Figure",
        "cents": 6995,
        "category": "merch",
        "benefits": []
    },
    {
        "id": "cart-item-7",
        "photo": "../art/enderman.png",
        "name": "Enderman Hoodie",
        "cents": 3495,
        "category": "merch",
        "benefits": []
    },
    {
        "id": "cart-item-8",
        "photo": "../art/shirt.png",
        "name": "Holiday Sweater",
        "cents": 6495,
        "category": "merch",
        "benefits": []
    }
];

const catalog = new Map(products.map(product => [product.id, product]));
const feeCents = 199;
const dollars = cents => '$' + (cents / 100).toFixed(2);

function cartTotals(ids) {
    const subtotal = ids.reduce((sum, id) => sum + catalog.get(id).cents, 0);
    const fee = ids.length ? feeCents : 0;
    return { subtotal, fee, total: subtotal + fee };
}

function photoSource(product) {
    let custom;
    try { custom = localStorage.getItem('hc.photo.' + product.id); } catch {}
    return /^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/]+=*$/.test(custom) ? custom : product.photo;
}
function productThumb(product) {
    return product.photo ? '<img class="product-thumb" alt="" src="' + photoSource(product) + '">' : '';
}
