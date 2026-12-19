# HyperCraft

[![Cart regression tests](https://github.com/sommaluce/HyperCraft/actions/workflows/cart.yml/badge.svg?branch=main)](https://github.com/sommaluce/HyperCraft/actions/workflows/cart.yml)

A browser-based game server storefront built with HTML, CSS and JavaScript. Browse the shop, review product benefits and carry a basket between pages using local storage.

## Run locally

From the repository root, start a local server with Python 3.

~~~sh
python3 -m http.server 8765 --bind 127.0.0.1
~~~

Open [the home page](http://127.0.0.1:8765/HTML/Index.html) or [jump to the shop](http://127.0.0.1:8765/HTML/Shop.html). Stop the server with Ctrl+C. There is no package installation or build step.

This is a front-end demonstration. Use fictitious details when exploring the account and checkout screens.

## What the cart tests cover

The [automated check](.github/workflows/cart.yml) reads the shop and cart HTML to find the controls, then runs the JavaScript handlers in Node.js. It clicks each of the eight products twice, reloads the cart logic after each removal and verifies that the last removal reveals the empty state.

The check uses an in-memory substitute for browser storage. To test real persistence, add a product, close the tab and reopen the cart in the same browser profile at the same address. Check the browser flow below for layout and interaction issues too.

## Check the shopping flow

Use one browser window and the same host and port throughout. A fresh browser profile gives you an empty basket without clearing other site data.

| Action | Expected result |
| --- | --- |
| Open a product’s benefits and close the panel | The overlay disappears and the shop is usable again. |
| Add a product and open the cart | The selected product appears once. |
| Reload the cart | The selection persists. |
| Try to add the same product twice | The basket contains a single entry for that product. |
| Add a different product and remove the first one | The second product remains visible. |
| Remove the last item and refresh | The empty-cart message appears. |

## Where to look in the code

- [Shop.js](JS/Shop.js) handles benefit panels and adds product identifiers to the cart.
- [Cart.js](JS/Cart.js) matches saved product identifiers to [cart rows](HTML/Cart.html) and handles removal.
- [Checkout.js](JS/Checkout.js) and [summary.js](JS/summary.js) handle the later stages of the flow.

If the cart looks empty after switching between localhost and 127.0.0.1, return to the original address. Each origin has its own local storage.
