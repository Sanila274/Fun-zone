# Fun Zone

Small, silly web toys. Plain HTML and JavaScript, no build step. Every page has an English / 中文 language switch (English by default).

| Toy | What it does |
| --- | --- |
| 🦋 [Butterfly Effect Chain Reactor](butterfly/) | Pick a tiny action (drop a coin, open a window, notice a shadow, or type your own) and watch a branching tree of increasingly improbable chain reactions grow over 5 steps. Click any card to read that timeline. |
| 🐇 [Tiny Ecosystem](ecosystem/) | Grass regrows, rabbits graze and breed, foxes hunt. Live population and grass charts, speed controls, and a gentle mode that keeps the show going. |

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
ecosystem/          Tiny Ecosystem (sim.js is the simulation, index.html draws it)
```
