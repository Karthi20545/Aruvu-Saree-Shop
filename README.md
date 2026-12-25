# ARUVI

[Visit the ARUVI storefront](https://karthi20545.github.io/Aruvu-Saree-Shop/)

Open `index.html` in Chrome or Edge. Keep the `vendor` and `assets` folders beside it. No package installation, server or internet access is required.

## Explore

- Start at the doorway. The first two scrolls move the camera down the empty aisle. The next three show the powder blue saree, a close-up of gold zari on magenta silk and the turquoise saree. The sixth gesture takes you to Moods.
- Swipe up on a phone, use the mouse wheel, or press Arrow Down or Page Down. Reverse the gesture to step back. Returning to Home after leaving the section restarts the tour. The header and Shop sarees link let you skip the tour.
- Wheel transitions between adjacent sections last 1.42 seconds. Touch movement follows the initial drag, then settles into the chosen section. Horizontal trackpad gestures over a carousel change its selection.
- The stage effects respect the operating system's reduced-motion setting. Reload after changing it. Native scrolling stays available for short viewports and shopping panels.
- Skip the introductory logo and silk curtain with Skip or Escape. Movement in the hero responds to your input and stops at rest. Use Shop sarees to browse products, view prices and add items to your bag. Explore contains Moods, The Muse, The Rack and Reels.
- Drag the hero, the model line-up, the curved silk gallery, the product cards, the rail or the reels. The left and right arrow keys also work.
- In Reels, scroll down or swipe up to bring each of the five looks to the centre. Reverse to go back, or continue past the last look to Bridal. Tap any reel to open its story.
- Hover over an arch to open its curtains. On a touch screen, tap to reveal the outfit and tap again to view it.
- Hover over a piece in Try the Look to see the styling. Click it to add it individually or add the full look.
- Choose a hanger and use On model to compare it with the source photograph. Select a blouse size to add the saree to the bag.
- In Bridal, scroll or swipe for one 1.5-second slide at a time. Scroll back to reverse the order. After the final selection, scroll down to The Loom.
- The Loom runs while in view. Tap the loom or sweep the pointer across it to speed up a pass. With reduced motion enabled, tap the loom to step forward one pass at a time.
- Choose a border, body and pallu to see the three colours on the fabric. Add all three sarees to the bag at 10% off. The colour preview illustrates the selections. The bundle contains three separate products.

## Files

- `index.html` contains the ten sections and Bootstrap panels.
- `style.css` contains the layouts, breakpoints and transitions.
- `store.js` contains the sample catalogue, selection controls and browser-local shopping state.
- `boutique.js` controls the showroom camera, scene transitions and captions. The selection and fitting use still photographs with camera motion and dissolves.
- `motion.js` coordinates scroll position, section entrances, swipe gestures and wheel navigation.
- `silk.js` renders the curved gallery and footer fabric with the Canvas 2D API.
- `loom.js` animates the heddles, reed, weft and shuttle, and advances the selected silk over the front roller. It uses the proportions of `assets/loom.webp` as its reference. The movement is a browser simulation.
- Run `node build-offline.cjs` to regenerate the single-file `ARUVI-offline.html` after editing the website. The source files work directly without this build step.
- `assets/` includes local fonts, SVG branding and generated WebP images. See [image prompts](ASSETS.md).
- `vendor/` includes Bootstrap 5.3.3 and license files.

## Preview limitations

This frontend is a visual recreation of the store shown on the monitor in the supplied recording. The photography, model styling, lettering and fabric motion are approximations. Reels are animated still photographs. Hanger views are generated interpretations of the existing model photos. Hidden folds, borders and patterns may vary. The catalogue names, prices and categories are sample data.

The bag and wishlist use browser local storage when available. Checkout is a simulation and completing it clears the preview bag. Store policies, payment processing, order storage, email subscriptions, shipping and inventory are not connected. Replace sample content and connect those services before using this site for real sales.
