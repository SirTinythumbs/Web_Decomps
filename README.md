# Bust-A-Move Web Edition

[Play the game](https://sirtinythumbs.github.io/Web_Decomps/) | [Preview and copy the embed](https://sirtinythumbs.github.io/Web_Decomps/embed.html)

## Embed the game

Paste this into the HTML of your site. The frame loads the game and its shared 1P leaderboard. No ROM, API key, or server installation is needed on the host page.

~~~html
<iframe
  src="https://sirtinythumbs.github.io/Web_Decomps/"
  title="Bust-A-Move Web Edition"
  width="960" height="720"
  style="display:block;width:100%;max-width:960px;height:auto;aspect-ratio:4/3;min-height:480px;border:0"
  allow="fullscreen; gamepad" allowfullscreen>
</iframe>
~~~

Click inside the game for keyboard focus. Use the arrow keys to aim, Space to shoot, Enter to confirm and Esc to return to the menu. If your site restricts frames, allow https://sirtinythumbs.github.io in its frame-src policy. A sandboxed frame needs scripts and its own origin for the score service.

## Scores

Open the leaderboard to see the shared top ten and your best rank. Submit a nickname at 1P Game Over to publish your name, score and round. Scores are ranked by points, round and earliest submission. The service verifies runs by replaying shots.

Your place uses a random browser ID. Browsers can separate storage by embedding site or clear it after a session. That can change which score is identified as yours. The public board stays shared.

## Project layout

- `docs/` contains the game, artwork, embed example and browser client. GitHub Pages serves this directory on main.
- `supabase/` holds the schema, score endpoint and replay verifier for the existing TinyCade service. Keep service credentials in the function environment. The client uses a public publishable key. The endpoint accepts the Pages origin and local development origins.
- `tests/` checks the game's inline script hash, replay validation and endpoint rejection paths. Run `node --test` with Node 22 or later. To preview, serve docs on localhost using a static HTTP server. Local previews use the live leaderboard.

This repository uses the supplied Web Edition project. The game and its artwork belong to their respective rights holders.
