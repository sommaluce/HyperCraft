# HyperCraft Atlas

Run Start-HyperCraft.command on macOS with Python 3, or serve this folder with the command below. Open http://127.0.0.1:8347/ in a browser. The standalone HTML is a separate offline build. Use one browser and origin for consistent progress.

    python3 -m http.server 8347 --bind 127.0.0.1

## Tour

1. Home switches between three landscapes. Try rain, snow, ambient sound, local time and the reduced effects option. Local time tints the sky from 7 PM until 7 AM. Sound begins only after a click.
2. Open World map. Select an island and drag its model or press the left and right arrow keys. Each new discovery earns 50 local XP. Visit all six for the Cartographer badge.
3. Open Store. Compare ranks, rotate a sample model, save an item and add it to the cart. Cart opens a side panel in the store.
4. Use the sample details button at demo checkout. Never enter real payment data or a reused password. The receipt and Player page reflect the order.
5. Press Command or Control + K for page search, or use the toolbar shortcut.

## Scope

A browser-only prototype. Game modes are previews. The address is illustrative. There is no active multiplayer service, payment processor, server account or real redemption. Progress, wishlist and the last 20 order lists are shared by demo profiles in this browser. Local storage may be temporary when opening a file directly. Account features need Web Crypto. Clearing site data resets the demo.

The three generated landscape illustrations are stored as WebP. JS/Voxel.js builds and projects original meshes onto Canvas. The store uses stylised sample models. No external rendering dependencies are required.

## Checks

Run with Node.js from the project folder.

    node --test tests/*.cjs

The tests cover cart recovery and totals, a simulated checkout and projection bounds at 24 angles. They do not cover browser layout.

## Merchandise edition
The four PNGs in art come from the earlier HyperCraft Demo Images folder. The boxed figure and hoodie are provisional catalog images that may be renders. Confirm photography and permissions before public use. Store → Merchandise → Enlarge allows a local replacement. Custom photos stay in browser storage. To change a shipped default, replace the corresponding PNG in art and rerun python3 bundle.py.
