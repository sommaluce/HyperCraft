# HyperCraft Atlas

A browser-based storefront and interactive map built with vanilla JavaScript and Canvas. Explore six voxel islands, rotate digital rewards, inspect merchandise images and try a simulated checkout.

## Run the current build

Open the root [index.html](index.html) in a browser after downloading the repository. The standalone build includes its artwork and scripts. For consistent browser storage and local account testing, start a server from the repository root.

```sh
python3 -m http.server 8347 --bind 127.0.0.1
```

Visit [the homepage](http://127.0.0.1:8347/index.html). Use the same address throughout a session.

## Try it

- **Home** — Switch between three landscapes and experiment with weather, lighting and sound.
- **World map** — Choose an island and drag or press the arrow keys to rotate it. Discover all six for the Cartographer badge.
- **Store** — Compare VIP benefits, rotate digital items and enlarge merchandise images. Save a favourite or add an item to the cart.
- **Checkout** — Use the sample details button. Check the receipt and open Player to view the demo inventory.

No money changes hands. Use fictional data only. Progress, wishlist and order history are local to the browser and shared by demo profiles. There is no live multiplayer service.

## Edit and test

[HyperCraft-Merch.zip](HyperCraft-Merch.zip) contains the current modular source, artwork, build script and tests. The existing top-level HTML, JS, CSS and Images folders and cart workflow belong to the earlier storefront.

From the repository root, extract the source into a fresh folder. Node.js runs the tests and Python 3 produces the standalone build.

```sh
unzip HyperCraft-Merch.zip
cd HyperCraft-Merch
node --test tests/*.cjs
python3 bundle.py
cp HyperCraft-Merch.html ../index.html
```

The seven checks cover cart recovery, pricing, simulated checkout, merchandise image selection and 3D projection bounds. Browser layout requires separate verification. The merchandise images come from the original project. The hoodie and boxed figure may be product mockups.
