// The satchel: Wren's inventory.
//
// Items are plain ids ('key', 'oil', 'flint', 'note'). The strip renders
// one button per item, and clicking a button selects it; clicking a hotspot
// afterwards tries to use the selected item there. Selection is cleared
// after a use, a failed use, or a second click on the same item.

import { ITEMS, ITEM_ICONS } from './scenes.js';

export class Inventory {
  constructor(listEl, onSelect) {
    this.items = [];
    this.selected = null;
    this.listEl = listEl;
    this.onSelect = onSelect;
    this.render();
  }

  has(id) {
    return this.items.includes(id);
  }

  add(id) {
    if (!this.has(id)) {
      this.items.push(id);
      this.render();
      return true;
    }
    return false;
  }

  remove(id) {
    const at = this.items.indexOf(id);
    if (at >= 0) {
      this.items.splice(at, 1);
      if (this.selected === id) this.selected = null;
      this.render();
      return true;
    }
    return false;
  }

  select(id) {
    this.selected = this.selected === id ? null : id;
    this.render();
    if (this.onSelect) this.onSelect(this.selected);
  }

  clearSelection() {
    if (this.selected !== null) {
      this.selected = null;
      this.render();
    }
  }

  render() {
    // Remember focus so re-rendering the strip never drops the keyboard
    // user back to the top of the page.
    const focused = document.activeElement?.dataset?.item ?? null;
    this.listEl.innerHTML = '';
    if (this.items.length === 0) {
      const empty = document.createElement('li');
      empty.className = 'empty';
      empty.textContent = 'Empty — nothing gathered yet.';
      this.listEl.appendChild(empty);
      return;
    }
    for (const id of this.items) {
      const item = ITEMS[id];
      const li = document.createElement('li');
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'inventory-item' + (this.selected === id ? ' selected' : '');
      button.dataset.item = id;
      button.title = item.blurb;
      button.setAttribute('aria-label', `${item.name}: ${item.blurb}`);
      button.setAttribute('aria-pressed', this.selected === id ? 'true' : 'false');
      button.innerHTML = ITEM_ICONS[id] + `<span>${item.name}</span>`;
      button.addEventListener('click', () => this.select(id));
      li.appendChild(button);
      this.listEl.appendChild(li);
    }
    if (focused) {
      const again = this.listEl.querySelector(`[data-item="${focused}"]`);
      if (again) again.focus();
    }
  }
}
