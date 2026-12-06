// The game engine: state, scene rendering, walking, hotspot verbs,
// the puzzle chain, and the shareable hash state.
//
// The puzzle is a short story chain, not a combination grid:
//   talk to Anselm -> key under the loose stone -> unlock the door ->
//   read the logbook -> flint in the drawer, oil in the shed ->
//   oil the lamp, then strike flint -> dawn, and the ship comes home.
// Anselm's lines change with every milestone, because he remembers.

import { SCENES, WREN_SVG, ANSELM_SVG } from './scenes.js';
import { DIALOGUE, anselmGreeting } from './dialogue.js';
import { Inventory } from './inventory.js';
import { SoundBank } from './audio.js';

const $ = (id) => document.getElementById(id);

export class Game {
  constructor() {
    this.sceneId = 'cliff';
    this.flags = {
      metAnselm: false,
      hasKey: false,
      doorUnlocked: false,
      hasOil: false,
      hasFlint: false,
      readLogbook: false,
      lampOiled: false,
      lampLit: false,
      won: false,
    };
    this.wrenPos = { ...SCENES.cliff.wrenStart };
    this.dialogueQueue = [];
    this.dialogueOpen = false;
    this.busy = false;
    this.moves = 0;
    this.startedAt = Date.now();

    this.sounds = new SoundBank();
    this.inventory = new Inventory($('inventory-items'), (selected) => {
      if (selected) this.toast(`Holding the ${this.itemName(selected)} — click where to use it.`);
    });

    $('dialogue').addEventListener('click', () => this.advanceDialogue());
    $('restart-button').addEventListener('click', () => this.reset());
    $('play-again-button').addEventListener('click', () => this.reset());
    $('sound-toggle').addEventListener('click', () => this.toggleSound());

    this.loadFromHash();
    this.renderScene(true);
    this.updateInventoryHint();
  }

  itemName(id) {
    return { key: 'brass key', oil: 'oil can', flint: 'flint', note: 'logbook page' }[id] || id;
  }

  // ---- hash state: the whole game fits in the URL, so any state can be
  // shared or re-opened, and screenshots are real renders of real states.
  saveToHash() {
    const set = Object.entries(this.flags).filter(([, v]) => v).map(([k]) => k).join(',');
    const parts = [this.sceneId, this.inventory.items.join('+') || '-', set || '-'];
    history.replaceState(null, '', `#${parts.join('|')}`);
  }

  loadFromHash() {
    const raw = location.hash.slice(1);
    if (!raw) return;
    const [scene, inv, flags] = raw.split('|');
    if (scene && SCENES[scene]) {
      this.sceneId = scene;
      this.wrenPos = { ...SCENES[scene].wrenStart };
    }
    if (inv && inv !== '-') {
      for (const id of inv.split('+')) {
        if (['key', 'oil', 'flint', 'note'].includes(id)) this.inventory.add(id);
      }
    }
    if (flags && flags !== '-') {
      for (const name of flags.split(',')) {
        if (name in this.flags) this.flags[name] = true;
      }
    }
    this.flags.hasKey = this.inventory.has('key');
    this.flags.hasOil = this.inventory.has('oil');
    this.flags.hasFlint = this.inventory.has('flint');
    this.flags.readLogbook = this.inventory.has('note');
  }

  // ---- scene rendering ----
  renderScene(first = false) {
    const scene = SCENES[this.sceneId];
    $('scene-title').textContent = scene.title;
    const art = $('scene-art');
    art.innerHTML = scene.art;
    if (this.sceneId === 'lamp') this.paintLampState();

    const layer = $('hotspot-layer');
    layer.innerHTML = '';
    scene.hotspots.forEach((spot, index) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'hotspot' + (this.hotspotUsed(spot) ? ' used' : '');
      btn.style.left = `${spot.x}%`;
      btn.style.top = `${spot.y}%`;
      btn.style.width = `${spot.w}%`;
      btn.style.height = `${spot.h}%`;
      btn.dataset.spot = spot.id;
      btn.setAttribute('aria-label', `${spot.label} (hotspot ${index + 1})`);
      btn.innerHTML = `<span class="ring"></span><span class="dot"></span><span class="tag">${spot.label}</span>`;
      btn.addEventListener('click', () => this.onHotspot(spot));
      layer.appendChild(btn);
    });

    const wren = $('wren');
    wren.innerHTML = WREN_SVG;
    wren.style.left = `${this.wrenPos.x}%`;
    wren.style.top = `${this.wrenPos.y}%`;
    if (this.sceneId === 'cliff') this.placeAnselm();
    // The toast always says what the lamp needs next, so it can never
    // contradict the visible state after a scene change or an item use.
    this.showToast(this.objectiveHint());
    this.saveToHash();
  }

  placeAnselm() {
    const old = $('anselm-figure');
    if (old) old.remove();
    const scene = SCENES.cliff;
    const fig = document.createElement('div');
    fig.id = 'anselm-figure';
    fig.style.cssText = `position:absolute;left:${scene.anselm.x}%;top:${scene.anselm.y}%;width:64px;height:106px;transform:translate(-50%,-100%);z-index:2;pointer-events:none;filter:drop-shadow(0 4px 6px rgba(0,0,0,.45));`;
    fig.innerHTML = ANSELM_SVG;
    $('stage').appendChild(fig);
  }

  hotspotUsed(spot) {
    const f = this.flags;
    if (spot.id === 'loose-stone') return f.hasKey;
    if (spot.id === 'shed') return f.hasOil;
    if (spot.id === 'drawer') return f.hasFlint;
    if (spot.id === 'logbook') return f.readLogbook;
    return false;
  }

  // ---- walking: Wren crosses the scene, then the action runs ----
  walkTo(spot, done) {
    const wren = $('wren');
    this.wrenPos = { ...spot.walkTo };
    wren.style.left = `${spot.walkTo.x}%`;
    wren.style.top = `${spot.walkTo.y}%`;
    wren.classList.add('walking');
    this.moves += 1;
    window.setTimeout(() => {
      wren.classList.remove('walking');
      done();
    }, 950);
  }

  onHotspot(spot) {
    if (this.busy || this.dialogueOpen) return;
    this.sounds.click();
    this.busy = true;
    this.walkTo(spot, () => {
      this.busy = false;
      this.useHotspot(spot);
    });
  }

  // ---- the puzzle chain ----
  useHotspot(spot) {
    const f = this.flags;
    const selected = this.inventory.selected;

    // An inventory object is being used on this hotspot.
    if (selected) {
      this.inventory.clearSelection();
      if (spot.id === 'lighthouse-door' && selected === 'key' && !f.doorUnlocked) {
        f.doorUnlocked = true;
        this.sounds.unlock();
        this.sounds.creak();
        this.say(DIALOGUE.keyOnDoor);
        this.renderScene();
        return;
      }
      if (spot.id === 'great-lamp' && selected === 'oil' && !f.lampOiled) {
        f.lampOiled = true;
        this.inventory.remove('oil');
        this.sounds.creak();
        this.say(DIALOGUE.oilOnLamp);
        this.paintLampState();
        this.renderScene();
        return;
      }
      if (spot.id === 'great-lamp' && selected === 'flint' && f.lampOiled && !f.lampLit) {
        this.lightLamp();
        return;
      }
      this.sounds.wrong();
      this.say(DIALOGUE.wrongItem);
      // The selection is cleared above, so the "Holding the …" toast must
      // go too — fall back to the current objective instead.
      this.showToast(this.objectiveHint());
      return;
    }

    switch (spot.id) {
      case 'anselm': {
        const lines = anselmGreeting(f);
        if (!f.metAnselm) f.metAnselm = true;
        this.sounds.talk();
        this.say(lines);
        break;
      }
      case 'loose-stone': {
        if (!f.metAnselm) { this.say(DIALOGUE.stoneBeforeTalk); break; }
        if (!f.hasKey) {
          f.hasKey = true;
          this.inventory.add('key');
          this.sounds.pickup();
          this.say(DIALOGUE.stoneTakeKey);
          this.renderScene();
        } else this.say(DIALOGUE.stoneEmpty);
        break;
      }
      case 'shed': {
        if (!f.hasOil) {
          f.hasOil = true;
          this.inventory.add('oil');
          this.sounds.pickup();
          this.say(DIALOGUE.shedTakeOil);
          this.renderScene();
        } else this.say(DIALOGUE.shedEmpty);
        break;
      }
      case 'lighthouse-door': {
        if (f.doorUnlocked) {
          this.sounds.creak();
          this.goTo('interior');
        } else this.say(DIALOGUE.doorLocked);
        break;
      }
      case 'sea': this.say(DIALOGUE.sea); break;
      case 'logbook': {
        if (!f.readLogbook) {
          f.readLogbook = true;
          this.inventory.add('note');
          this.sounds.page();
          this.say(DIALOGUE.logbook);
          this.renderScene();
        } else this.say(DIALOGUE.logbookAgain);
        break;
      }
      case 'drawer': {
        if (!f.hasFlint) {
          f.hasFlint = true;
          this.inventory.add('flint');
          this.sounds.pickup();
          this.say(DIALOGUE.drawerBefore);
          this.renderScene();
        } else this.say(DIALOGUE.drawerEmpty);
        break;
      }
      case 'portrait': this.say(DIALOGUE.portrait); break;
      case 'window': this.say(DIALOGUE.window); break;
      case 'stairs': this.goTo('lamp'); break;
      case 'stairs-down': this.goTo('interior'); break;
      case 'door-out': this.goTo('cliff'); break;
      case 'great-lamp': {
        if (f.lampLit) this.say(DIALOGUE.lampAlreadyLit);
        else if (!f.lampOiled) this.say(DIALOGUE.lampDry);
        else this.say(DIALOGUE.lampOiled);
        break;
      }
      case 'oil-gauge': this.say(f.lampOiled ? DIALOGUE.gaugeFull : DIALOGUE.gaugeEmpty); break;
      case 'ship': this.say(f.lampLit ? DIALOGUE.shipLit : DIALOGUE.ship); break;
      case 'spare-lens': this.say(DIALOGUE.spareLens); break;
      default: this.say(DIALOGUE.sea);
    }
    this.saveToHash();
  }

  lightLamp() {
    const f = this.flags;
    f.lampLit = true;
    this.inventory.remove('flint');
    this.sounds.ignite();
    this.say(DIALOGUE.lampLit);
    this.paintLampState(true);
    this.renderScene();
    window.setTimeout(() => this.showEnding(), 2600);
  }

  // The lamp room art reacts to the story: oil fills the gauge, the flame
  // and lens glow once the lamp is lit.
  paintLampState(lit = this.flags.lampLit) {
    const glow = $('lamp-glow');
    const core = $('lamp-core');
    const flame = $('lamp-flame');
    const level = $('oil-level');
    if (glow) glow.setAttribute('opacity', lit ? '0.85' : '0');
    if (core) core.setAttribute('opacity', lit ? '0.95' : '0.25');
    if (flame) flame.setAttribute('opacity', this.flags.lampOiled ? '0.9' : '0.25');
    if (level) {
      level.setAttribute('y', this.flags.lampOiled ? '348' : '400');
      level.setAttribute('height', this.flags.lampOiled ? '65' : '13');
    }
    const label = $('oil-label');
    if (label) label.textContent = this.flags.lampOiled ? 'FULL' : 'EMPTY';
  }

  goTo(sceneId) {
    this.sceneId = sceneId;
    this.wrenPos = { ...SCENES[sceneId].wrenStart };
    const old = $('anselm-figure');
    if (old) old.remove();
    this.renderScene();
    if (sceneId === 'lamp') this.say(DIALOGUE.stairsUp);
  }

  // ---- dialogue ----
  say(lines) {
    this.dialogueQueue = [...lines];
    this.dialogueOpen = true;
    $('dialogue').classList.remove('hidden');
    this.showDialogueLine();
  }

  showDialogueLine() {
    const line = this.dialogueQueue[0];
    if (!line) {
      this.closeDialogue();
      return;
    }
    $('dialogue-speaker').textContent = line.speaker;
    $('dialogue-line').textContent = line.line;
  }

  advanceDialogue() {
    if (!this.dialogueOpen) return;
    this.dialogueQueue.shift();
    this.sounds.click();
    this.showDialogueLine();
  }

  closeDialogue() {
    this.dialogueQueue = [];
    this.dialogueOpen = false;
    $('dialogue').classList.add('hidden');
    this.saveToHash();
  }

  // One line saying what the lamp needs next, from the story state.
  // Every branch names only what is still undone, so the toast that
  // shows this hint can never contradict the visible state.
  objectiveHint() {
    const f = this.flags;
    if (f.lampLit) return 'The lamp is lit and the ship is safe. Dawn has come.';
    if (f.lampOiled) return 'The lamp is oiled. Strike the flint on the great lamp.';
    if (f.doorUnlocked) {
      if (!f.readLogbook) return 'The door is open. Read Anselm\u2019s logbook inside.';
      if (!f.hasOil) return 'The logbook says oil first, then flint. Oil is in the shed outside.';
      if (!f.hasFlint) return 'Oil in hand. The flint is in the drawer inside.';
      return 'Oil and flint in hand. Climb to the lamp room.';
    }
    if (f.hasKey) return 'You have the brass key. Unlock the lighthouse door with it.';
    if (f.metAnselm) return 'The key is under the loose stone by the path.';
    return 'Talk to Anselm by the lighthouse door — he knows where the key is.';
  }

  showToast(text) {
    const toast = $('toast');
    toast.textContent = text;
    toast.classList.add('show');
    window.clearTimeout(this.toastTimer);
    this.toastTimer = window.setTimeout(() => toast.classList.remove('show'), 4200);
  }

  toast(text) { this.showToast(text); }

  updateInventoryHint() {
    $('inventory-hint').textContent = this.inventory.items.length === 0
      ? 'Click an object, then click where to use it. Keys 1–9 use hotspots.'
      : 'Click an object to hold it, then click where to use it.';
  }

  toggleSound() {
    const on = !this.sounds.enabled;
    this.sounds.setEnabled(on);
    const btn = $('sound-toggle');
    btn.textContent = on ? 'Sound: on' : 'Sound: off';
    btn.setAttribute('aria-pressed', String(on));
    if (on) this.sounds.pickup();
  }

  showEnding() {
    const f = this.flags;
    f.won = true;
    const minutes = Math.max(1, Math.round((Date.now() - this.startedAt) / 60000));
    $('ending-text').textContent = 'The lamp turns, gold over grey water, and the supply ship steers for the rock. Anselm is smiling at the door. Gull Rock has a keeper again — and her name is Wren.';
    $('ending-stats').textContent = `Finished in about ${minutes} minute${minutes === 1 ? '' : 's'} and ${this.moves} walk${this.moves === 1 ? '' : 's'} across the rock.`;
    $('ending').classList.remove('hidden');
    this.sounds.win();
    this.saveToHash();
  }

  reset() {
    this.sceneId = 'cliff';
    this.flags = {
      metAnselm: false, hasKey: false, doorUnlocked: false,
      hasOil: false, hasFlint: false, readLogbook: false,
      lampOiled: false, lampLit: false, won: false,
    };
    this.wrenPos = { ...SCENES.cliff.wrenStart };
    this.inventory.items = [];
    this.inventory.selected = null;
    this.inventory.render();
    this.closeDialogue();
    $('ending').classList.add('hidden');
    this.moves = 0;
    this.startedAt = Date.now();
    const old = $('anselm-figure');
    if (old) old.remove();
    this.renderScene(true);
    this.updateInventoryHint();
    this.say(DIALOGUE.intro);
  }
}
