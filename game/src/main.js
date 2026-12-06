// Bootstrap for The Last Light of Gull Rock.
//
// Builds the game, opens with the intro lines, and wires the keyboard:
// number keys 1-9 activate the hotspots of the current scene in order,
// Enter advances dialogue, I focuses the inventory, S toggles sound,
// H repeats the current objective, Escape closes dialogue.

import { SCENES } from './scenes.js';
import { DIALOGUE } from './dialogue.js';
import { Game } from './engine.js';

// A fresh visit (no hash) opens with the intro lines. Capture this before
// the Game constructor, which writes the hash state on first render.
const fresh = !location.hash;

const game = new Game();

// Show the opening lines on a fresh visit; a shared hash state opens
// straight into that saved moment instead.
if (fresh) {
  game.say(DIALOGUE.intro);
}

window.addEventListener('keydown', (event) => {
  if (event.key === 'Enter' && game.dialogueOpen) {
    event.preventDefault();
    game.advanceDialogue();
    return;
  }
  if (event.key === 'Escape' && game.dialogueOpen) {
    game.closeDialogue();
    return;
  }
  if (event.key.toLowerCase() === 'i') {
    const first = document.querySelector('.inventory-item');
    if (first) first.focus();
    return;
  }
  if (event.key.toLowerCase() === 's') {
    game.toggleSound();
    return;
  }
  if (event.key.toLowerCase() === 'h') {
    game.showToast(game.objectiveHint());
    return;
  }
  const digit = Number.parseInt(event.key, 10);
  if (digit >= 1 && digit <= 9) {
    const spots = SCENES[game.sceneId].hotspots;
    const spot = spots[digit - 1];
    if (spot) {
      const btn = document.querySelector(`[data-spot="${spot.id}"]`);
      if (btn) {
        btn.classList.add('keyboard-focus');
        window.setTimeout(() => btn.classList.remove('keyboard-focus'), 900);
        btn.click();
      }
    }
  }
});

// Expose the game for play-testing in the browser console.
window.__gullRock = game;
