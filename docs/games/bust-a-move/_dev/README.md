## Bust-A-Move Web Edition

[Play the game](https://sirtinythumbs.github.io/Web_Decomps/games/bust-a-move/index.html) | [Preview and copy the embed](https://sirtinythumbs.github.io/Web_Decomps/games/bust-a-move/embed.html)

### Embed the game

Paste this into the HTML of your site. The frame loads the game and its shared 1P leaderboard. No ROM, API key, or server installation is needed on the host page.

~~~html
<iframe
  src="https://sirtinythumbs.github.io/Web_Decomps/games/bust-a-move/index.html"
  title="Bust-A-Move Web Edition"
  width="960" height="720"
  style="display:block;width:100%;max-width:960px;height:auto;aspect-ratio:4/3;min-height:480px;border:0"
  allow="fullscreen; gamepad" allowfullscreen>
</iframe>
~~~

Click inside the game for keyboard focus. Use the arrow keys to aim, Space to shoot, Enter to confirm and Esc to return to the menu. If your site restricts frames, allow https://sirtinythumbs.github.io in its frame-src policy. A sandboxed frame needs scripts and its own origin for the score service.

Existing iframes pointing to `/Web_Decomps/` still launch Bust-A-Move with their original query parameters and fragment. Use the direct game link above for new embeds and bookmarks.

### Scores

Open the leaderboard to see the shared top ten and your best rank. Submit a nickname at 1P Game Over to publish your name, score and round. Scores are ranked by points, round and earliest submission. The service verifies runs by replaying shots.

Your place uses a random browser ID. Browsers can separate storage by embedding site or clear it after a session. That can change which score is identified as yours. The public board stays shared.

Keep builds in the game folder alongside `bam-scores.js`. Run Supabase commands from this `_dev` folder. The function name and endpoint remain `tinycade-bam`. Keep service credentials in the function environment.
