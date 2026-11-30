# Fun Zone

Small, silly web toys. Plain HTML and JavaScript, no build step. Every page has an English / 中文 language switch (English by default).

| Toy | What it does |
| --- | --- |
| 🦋 [Butterfly Effect Chain Reactor](butterfly/) | Pick a tiny action (drop a coin, open a window, notice a shadow, or type your own) and watch a branching tree of increasingly improbable chain reactions grow over 5 steps. Click any card to read that timeline. |
| 🟠 [Circle Buddy](buddy/) | Name a cute little circle character, then type what it should do ("ride a boat", "go to the shop", "fly a kite", "build a snowman"…) and watch it act the scene out. Works with English or Chinese prompts, and there are a few secret actions with no button that you can only find by typing. |
| 🍰 [Dessert Maker](dessert/) | Build a layer cake, cupcake, ice cream, pudding, donut or parfait: pick flavors, fillings, frosting, sauces and sprinkles, drag 24 kinds of toppings around, press "Make it!" for a kitchen animation and a dessert name, then save a picture or keep it in My Bakery. |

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
```
