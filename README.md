# HyperCraft Atlas

[![Atlas checks](https://github.com/sommaluce/HyperCraft/actions/workflows/cart.yml/badge.svg?branch=main)](https://github.com/sommaluce/HyperCraft/actions/workflows/cart.yml)

Explore six floating islands and browse a game server storefront built with vanilla JavaScript and Canvas. The 3D viewer projects voxel models directly in the browser.

![Sunfall Keep at sunset, one of three selectable landscapes](art/0.webp)

## Run locally

From the repository root, start a static server with Python 3.

~~~sh
python3 -m http.server 8347 --bind 127.0.0.1
~~~

Open [Home](http://127.0.0.1:8347/), [World map](http://127.0.0.1:8347/HTML/Map.html) or [Store](http://127.0.0.1:8347/HTML/Shop.html). On macOS you can also run `./Start-HyperCraft.command`. Keep the same browser and address to retain local progress.

## Explore the demo

| Page | Try it | Source |
| --- | --- | --- |
| Home | Switch landscapes, turn on rain and listen to the ambient soundtrack. | [Worlds](JS/Worlds.js) · [Weather and audio](JS/Sky.js) |
| World map | Select an island, then drag or use the arrow keys to rotate it. Discover all six to earn the Cartographer badge. | [Atlas](JS/Atlas.js) · [Voxel renderer](JS/Voxel.js) |
| Store | Compare ranks, rotate digital rewards, enlarge merchandise images and save favourites. | [Catalog](JS/Catalog.js) · [Store interactions](JS/Studio.js) |
| Cart and checkout | Add two products, refresh, remove one and use the sample details to complete a simulated order. | [Cart](JS/Cart.js) · [Checkout](JS/Checkout.js) |
| Player | Review exploration XP, badges, the wishlist and sample orders. | [Profile](HTML/Profile.html) |

This is a browser-only demo. Use fictional details and a unique test password. No payments are processed and no multiplayer server is connected. Demo profiles on the same browser origin share progress, wishlist and order history.

## Edit and test

Edit [pages](HTML/), [styles](CSS/base.css), [scripts](JS/) and [artwork](art/) directly. The root entry point opens [the homepage](HTML/Index.html). No build step is required to run the site.

~~~sh
node --test tests/*.cjs
python3 bundle.py
~~~

[GitHub Actions](.github/workflows/cart.yml) checks JavaScript syntax, runs the [test suite](tests/) and builds the optional standalone HTML file. Tests cover cart recovery, totals, simulated checkout, product images and model bounds across 24 rotation angles. Check layout and touch interactions in a browser separately.

The three landscape illustrations were generated for this project. Merchandise images come from the original HyperCraft demo. The hoodie and boxed figure may be mockups. A replacement selected in the store stays in that browser. Change the corresponding PNG in the art folder to update the default for everyone.
