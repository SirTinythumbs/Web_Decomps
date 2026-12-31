// Catalog markup uses paths relative to Decompilog's homepage.
document.querySelector('.projects').insertAdjacentHTML('beforeend', `
  <button class="project" data-dialog="bust-a-move" aria-haspopup="dialog">
    <span class="cover" aria-hidden="true">
      <span class="bubbles left">
        <i class="red"></i><i class="red"></i><i class="gold"></i><i class="green"></i><i class="green"></i>
        <i class="blue"></i><i class="gold"></i><i class="gold"></i><i class="blue"></i>
      </span>
      <span class="bubbles right">
        <i class="blue"></i><i class="blue"></i><i class="green"></i><i class="red"></i><i class="gold"></i>
        <i class="green"></i><i class="red"></i><i class="red"></i><i class="gold"></i>
      </span>
      <span class="character left"></span><span class="character right"></span>
      <img src="games/bust-a-move/assets/title-logo.png" width="192" height="96" alt="">
      <span class="edition">Web Edition</span>
    </span>
    <span class="summary">
      <span class="name">Bust-A-Move <span>Web Edition</span></span>
      <span class="metadata">
        <img src="assets/gamepad.svg" width="21" height="21" alt="">
        SNES <span>•</span> Puzzle <span>•</span> 1–2 players
      </span>
      <span class="details">View details
        <svg aria-hidden="true"><use href="assets/icons.svg#ArrowRight"/></svg>
      </span>
    </span>
  </button>
`)

document.body.insertAdjacentHTML('beforeend', `
  <dialog class="window" id="bust-a-move" aria-labelledby="bust-a-move-name" closedby="any">
    <header class="titlebar">
      <img src="assets/gamepad.svg" width="25" height="25" alt="">
      <strong>Project details</strong>
      <button class="caption close" aria-label="Close" title="Close">
        <svg aria-hidden="true"><use href="assets/icons.svg#Close"/></svg>
      </button>
    </header>
    <div class="pane game">
      <img class="screenshot" src="games/bust-a-move/assets/bam-play.png" width="256" height="224" alt="The bubble launcher and first round of Bust-A-Move">
      <div class="description">
        <h2 id="bust-a-move-name">Bust-A-Move <small>Web Edition</small></h2>
        <p>Bank shots off the walls to pop groups of three or more bubbles. Clear 100 rounds solo or challenge the computer or a friend in local VS Play.</p>
        <p>This JavaScript port brings the original SNES graphics and sound to your browser. Post your best solo score to the shared leaderboard.</p>
      </div>
      <div class="keys">
        <span><kbd>←</kbd> <kbd>→</kbd> Aim</span>
        <span><kbd>Space</kbd> Shoot</span>
        <span><kbd>Enter</kbd> Select</span>
        <span><kbd>Esc</kbd> Menu</span>
      </div>
      <a href="games/bust-a-move/index.html" class="launch" autofocus>
        <svg aria-hidden="true"><use href="assets/icons.svg#Play"/></svg>
        Launch Game
      </a>
    </div>
  </dialog>
`)
