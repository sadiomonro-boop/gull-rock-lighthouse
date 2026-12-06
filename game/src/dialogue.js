// Dialogue for The Last Light of Gull Rock.
//
// Anselm remembers what Wren has done: his lines change after the key is
// found, after the door is unlocked, and after the lamp is lit. Wren's own
// lines are narration, not a menu — the game speaks in full sentences so
// the story, not a puzzle grid, drives each step.

export const DIALOGUE = {
  intro: [
    { speaker: 'Wren', line: 'The lamp is dark, the wind is rising, and the supply ship rounds the point at dawn. One night to put it right.' },
    { speaker: 'Wren', line: 'Anselm is waiting by the door. He has kept this light for forty years — and tonight he is letting me try.' },
  ],

  anselmFirst: [
    { speaker: 'Anselm', line: 'There you are, Wren. The lamp went out at dusk and my knees won\u2019t climb the stairs any more.' },
    { speaker: 'Anselm', line: 'The door key is where it always is — under the loose stone by the path. Take it, and mind the wind.' },
    { speaker: 'Wren', line: 'Under the loose stone. And then?' },
    { speaker: 'Anselm', line: 'Then read my logbook inside. It tells you what the lamp needs. I wrote it down so I would not forget — and now I have forgotten where I put it.' },
  ],

  anselmHasKey: [
    { speaker: 'Anselm', line: 'You found the key. Good hands, steady hands. Now the logbook, Wren. The lamp will not wait for guessing.' },
  ],

  anselmDoorOpen: [
    { speaker: 'Anselm', line: 'The door is open — I heard it from here. Up the stairs, mind the third step, it creaks like a gull.' },
    { speaker: 'Wren', line: 'What does the lamp need, Anselm?' },
    { speaker: 'Anselm', line: 'Oil first, then flint. Never flint on a dry wick, or you will burn the wick and light nothing at all.' },
  ],

  anselmLit: [
    { speaker: 'Anselm', line: 'There it is. There is my light, turning again. You did it, Wren — the rock has a keeper.' },
    { speaker: 'Wren', line: 'It was your logbook that did it. And your key. And your patience.' },
    { speaker: 'Anselm', line: 'Then keep them both. A keeper is only the one who shows up on the dark night.' },
  ],

  anselmLampReady: [
    { speaker: 'Anselm', line: 'I can smell the oil from here — the lamp is ready, and the wick is wet. One spark, Wren. One good spark.' },
  ],

  anselmIdle: [
    { speaker: 'Anselm', line: 'The sea does not wait, and neither does the ship. What does the lamp need next?' },
  ],

  stoneBeforeTalk: [
    { speaker: 'Wren', line: 'A loose stone on the path. Something glints under it — but Anselm is standing right there. Best ask him first.' },
  ],

  stoneTakeKey: [
    { speaker: 'Wren', line: 'Under the stone: a brass key, heavy and warm from the sun. The lighthouse door, at last.' },
  ],

  stoneEmpty: [
    { speaker: 'Wren', line: 'Only dust and a beetle under the stone now. The key is in my satchel.' },
  ],

  shedBefore: [
    { speaker: 'Wren', line: 'The tool shed. Ropes, a bucket, a spare wick — and an oil can, still half full. I should take it.' },
  ],

  shedTakeOil: [
    { speaker: 'Wren', line: 'The oil can comes with me. Lamp oil, sloshing — enough for one long night.' },
  ],

  shedEmpty: [
    { speaker: 'Wren', line: 'The shed is picked clean now. Ropes and a bucket, and nothing I still need.' },
  ],

  doorLocked: [
    { speaker: 'Wren', line: 'Locked. The lighthouse door has not opened in weeks, and the key is not in my hand.' },
  ],

  doorUnlocked: [
    { speaker: 'Wren', line: 'The brass key turns with a clunk that echoes up the tower. The door swings open — and the stairs are waiting.' },
  ],

  sea: [
    { speaker: 'Wren', line: 'Grey water all the way to the edge of the world. Somewhere out there, the supply ship is coming — and it is counting on my light.' },
  ],

  logbook: [
    { speaker: 'Wren', line: 'Anselm\u2019s logbook, in his careful hand. "The lamp drinks oil before it takes fire. Oil first. Then flint. Never flint on a dry wick."' },
    { speaker: 'Wren', line: 'I tear out the page and tuck it into my satchel, so I will not forget.' },
  ],

  logbookAgain: [
    { speaker: 'Wren', line: 'The logbook again: "Oil first. Then flint." I have the page in my satchel already.' },
  ],

  drawerBefore: [
    { speaker: 'Wren', line: 'The old drawer sticks, then gives. Inside: a grey shard of flint, wrapped in cloth. The lamp\u2019s spark.' },
  ],

  drawerEmpty: [
    { speaker: 'Wren', line: 'The drawer is empty now, except for dust and the smell of old oil.' },
  ],

  portrait: [
    { speaker: 'Wren', line: 'The first keeper of Gull Rock, painted a hundred years ago. She is holding a lamp, and she is looking straight at me.' },
  ],

  window: [
    { speaker: 'Wren', line: 'Through the round window the sea is turning silver. Dawn is not far — and neither is the ship.' },
  ],

  stairsUp: [
    { speaker: 'Wren', line: 'Up the spiral stairs, one careful step at a time. The lamp room waits at the top.' },
  ],

  lampDry: [
    { speaker: 'Wren', line: 'The great lamp sits cold and dry, its wick pale as bone. It needs oil before it will take any fire.' },
  ],

  lampOiled: [
    { speaker: 'Wren', line: 'The oil glugs into the lamp\u2019s belly, and the gauge needle climbs. Now — a spark.' },
  ],

  lampLit: [
    { speaker: 'Wren', line: 'The flint strikes. A spark catches the wick, and the great lens wakes — gold light sweeping the sea, sweeping the dark away.' },
  ],

  lampAlreadyLit: [
    { speaker: 'Wren', line: 'The lamp is burning bright, turning slow and steady. The ship will see it from ten miles out.' },
  ],

  gaugeEmpty: [
    { speaker: 'Wren', line: 'The oil gauge reads EMPTY, and the needle has not moved in weeks. The lamp is thirsty.' },
  ],

  gaugeFull: [
    { speaker: 'Wren', line: 'The gauge reads FULL now. The lamp has drunk its fill.' },
  ],

  ship: [
    { speaker: 'Wren', line: 'There — a shape on the horizon, low and slow. The supply ship, coming in on the dawn tide.' },
  ],

  shipLit: [
    { speaker: 'Wren', line: 'The ship has seen the light — it is turning toward the rock, safe and sure. Dawn, and the light, and home.' },
  ],

  spareLens: [
    { speaker: 'Wren', line: 'A spare lens, wrapped in sailcloth. Beautiful, and far too heavy to carry up a cliff in the dark.' },
  ],

  wrongItem: [
    { speaker: 'Wren', line: 'That does not belong here. The lamp needs oil first, then flint — in that order.' },
  ],

  keyOnDoor: [
    { speaker: 'Wren', line: 'The key fits. The lighthouse door is open.' },
  ],

  oilOnLamp: [
    { speaker: 'Wren', line: 'Oil into the lamp, slow and steady. The gauge climbs.' },
  ],

  flintOnLamp: [
    { speaker: 'Wren', line: 'Flint against steel — a spark, a catch, a bloom of gold.' },
  ],

  ending: [
    { speaker: 'Wren', line: 'Dawn breaks over Gull Rock, and the lamp turns, and the ship comes home. The light is mine to keep now.' },
  ],
};

// Pick Anselm's greeting from what Wren has already done.
export function anselmGreeting(flags) {
  if (flags.lampLit) return DIALOGUE.anselmLit;
  if (flags.lampOiled) return DIALOGUE.anselmLampReady;
  if (flags.doorUnlocked) return DIALOGUE.anselmDoorOpen;
  if (flags.hasKey) return DIALOGUE.anselmHasKey;
  if (flags.metAnselm) return DIALOGUE.anselmIdle;
  return DIALOGUE.anselmFirst;
}
