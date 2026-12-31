# Decompilog

[Browse Decompilog](https://sirtinythumbs.github.io/Web_Decomps/) to explore Tinythumbs game ports. Select a project to see its controls and launch it in your browser.

- [Bust-A-Move Web Edition](docs/games/bust-a-move/_dev/README.md) · [Play](https://sirtinythumbs.github.io/Web_Decomps/games/bust-a-move/index.html) · [Embed](https://sirtinythumbs.github.io/Web_Decomps/games/bust-a-move/embed.html)

## Adding a game

GitHub Pages serves `docs/` on main. Give each game a directory under `docs/games/` with its own index, assets, and browser dependencies. Keep project-specific tests and backend code in `_dev/`, excluded from the Pages build. Never store credentials in this repository.

Register each game’s catalog stylesheet and deferred project script in `docs/index.html` before `decompilog.js`. Each script adds a tile and matching dialog with unique IDs. The shared catalog handles layout, count, themes and window controls.

Add tests as `_dev/tests/*.checks.js` in each game directory. Run `node --test` with Node 22 or later. Preview the catalog by serving `docs/` on localhost. Local previews use the live leaderboard.

The original root iframe URL, `bust-a-move.html` and `embed.html` remain compatibility routes.

This repository uses the supplied Web Edition project. The game and its artwork belong to their respective rights holders.
