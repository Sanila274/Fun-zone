# Fun Zone

Small, silly web toys. Plain HTML and JavaScript, no build step. Every page has an English / 中文 language switch (English by default).

| Toy | What it does |
| --- | --- |
| 🦋 [Butterfly Effect Chain Reactor](butterfly/) | Type any tiny thing you do (or pick one). The chain reaction grows out of your words: it spots themes like money, water, animals or sound, carries your object forward, and climbs from your home to the street, the city, the world and space. You pick what happens at every step, with the odd wild card. |
| 🟠 [Circle Buddy](buddy/) | Name a cute little circle character, then type what it should do ("ride a boat", "go to the shop", "fly a kite", "build a snowman"…) and watch it act the scene out. Works with English or Chinese prompts, and there are a few secret actions with no button that you can only find by typing. |
| 🍰 [Dessert Maker](dessert/) | Build a layer cake (every sponge flavour looks different: chocolate chips, matcha, red velvet crumb, berry bits…, then frost it and cut a slice to see the layers), cupcake, ice cream, pudding, donut or parfait: pick flavors, fillings, frosting, sauces and sprinkles, drag 24 kinds of toppings around, press "Make it!" for a kitchen animation and a dessert name, then save a picture or keep it in My Bakery. |
| 🗺️ [Side Quest](quest/) | A top-down adventure. Make a hero (boy, girl, or one of 9 animals), name them and pick a hat and colour, then play 20 levels across Meadow Village (1–7), Lantern Town (8–14) and Starlight Castle (15–20). Each level has a main quest that needs tokens, and you earn them by helping people, animals, trees and magical folk with side quests: find lost things, deliver parcels and answer riddles. Later levels are bigger, with locked gates whose keys come from side quests. Progress saves in the browser. |

## Run it locally

Open `index.html` in a browser, or serve the folder:

```sh
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Put it online with GitHub Pages

In the repo on GitHub: **Settings → Pages → Build and deployment → Deploy from a branch**, pick `main` and `/ (root)`, then save. The site appears at `https://<your-username>.github.io/Fun-zone/` after a minute or two.

## Layout

```
index.html          landing page
shared/             language switch + shared styles
butterfly/          Butterfly Effect Chain Reactor (events.js holds all the chain reactions)
buddy/              Circle Buddy (scenes.js holds every scene and its keywords, app.js runs the stage)
dessert/            Dessert Maker (data.js is the pantry, render.js draws desserts, app.js is the maker)
quest/              Side Quest (data.js: heroes, characters, quests and riddles; gen.js builds each level from a seed;
                    art.js draws tiles and characters; game.js runs the screens, movement, talking and saving)
```
