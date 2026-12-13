// Input wiring: mouse, keyboard, and every button in the game.
import {G, startRun, enterNode, playCard, endTurn, useTonic, takeRewardCard,
        applyEventChoice, gainRelic, randomRelic, logMsg, newCardInstance} from './engine.js';
import {CARDS} from './data.js';
import {render, floater} from './view.js';
import {blip} from './audio.js';

const sound = (kind) => blip(kind, G.sound);
function refresh(){ render(); }

const actions = {
  'start': (el) => {
    const seed = document.getElementById('seed')?.value.trim() || 'EMBER-9';
    startRun(Number(el.dataset.i), seed); sound('win'); refresh();
  },
  'random-seed': () => {
    G.seedText = 'TOLL-' + Math.floor(Math.random() * 90000 + 10000); refresh();
  },
  'sound': () => { G.sound = !G.sound; if (G.sound) sound('click'); refresh(); },
  'help': () => { G.modal = 'help'; refresh(); },
  'deck': () => { G.modal = 'deck'; refresh(); },
  'pile': (el) => { G.modal = el.dataset.p; refresh(); },
  'close-modal': () => { G.modal = null; refresh(); },
  'modal-bg': (el, ev) => { if (ev.target === el){ G.modal = null; refresh(); } },
  'node': (el) => { if (enterNode(Number(el.dataset.r), Number(el.dataset.i))){ sound('click'); refresh(); } },
  'card': (el, ev) => {
    const i = Number(el.dataset.i);
    const before = G.combat?.foes.map(f => f.hp).join(',');
    const res = playCard(i, null);
    if (res.ok){ sound(res.dealt ? 'hit' : 'play'); floater(res.dealt ? `-${res.dealt}` : '✦', ev.clientX - 20, ev.clientY - 30); }
    else if (res.reason === 'target') sound('click');
    else sound('hurt');
    void before; refresh();
  },
  'foe': (el, ev) => {
    if (G.selected < 0) return;
    const res = playCard(G.selected, Number(el.dataset.i));
    if (res.ok){ sound(res.dealt ? 'hit' : 'play'); floater(res.dealt ? `-${res.dealt}` : '✦', ev.clientX - 20, ev.clientY - 30); }
    refresh();
  },
  'cancel': () => { G.selected = -1; G.message = ''; refresh(); },
  'end-turn': () => { const hp = G.hp; endTurn(); sound(G.hp < hp ? 'hurt' : 'click'); refresh(); },
  'tonic': (el) => { if (useTonic(Number(el.dataset.i))) sound('coin'); refresh(); },
  'reward-card': (el) => { takeRewardCard(el.dataset.id); sound('coin'); refresh(); },
  'reward-skip': () => { takeRewardCard(null); refresh(); },
  'rest-heal': () => {
    const heal = Math.round(G.maxHp * 0.3);
    G.hp = Math.min(G.maxHp, G.hp + heal);
    logMsg(`🏕️ Rested and healed <b>${heal} HP</b>.`); G.screen = 'map'; sound('coin'); refresh();
  },
  'rest-upgrade-menu': () => { G.modal = 'upgrade'; refresh(); },
  'rest-upgrade': (el) => {
    const card = G.deck[Number(el.dataset.i)];
    if (card){ card.up = true; logMsg(`⬆️ Upgraded <b>${CARDS[card.id].name}+</b>.`); }
    G.modal = null; G.screen = 'map'; sound('win'); refresh();
  },
  'buy-card': (el) => {
    const item = G.shop.cards[Number(el.dataset.i)];
    if (item && !item.sold && G.gold >= item.price){
      G.gold -= item.price; item.sold = true;
      G.deck.push(newCardInstance(item.id));
      logMsg(`🛒 Bought <b>${CARDS[item.id].name}</b> for ${item.price} gold.`);
      sound('coin');
    }
    refresh();
  },
  'buy-relic': () => {
    if (G.shop.relic && G.gold >= G.shop.relicPrice){
      G.gold -= G.shop.relicPrice; gainRelic(G.shop.relic); G.shop.relic = null; sound('win');
    }
    refresh();
  },
  'buy-heal': () => {
    if (G.gold >= G.shop.healPrice && G.hp < G.maxHp){
      G.gold -= G.shop.healPrice; G.hp = Math.min(G.maxHp, G.hp + 18);
      logMsg('🍵 A hot meal: healed <b>18 HP</b>.'); sound('coin');
    }
    refresh();
  },
  'buy-remove-menu': () => { G.modal = 'remove'; refresh(); },
  'buy-remove': (el) => {
    if (!G.shop.removed && G.gold >= G.shop.removePrice){
      const [gone] = G.deck.splice(Number(el.dataset.i), 1);
      G.gold -= G.shop.removePrice; G.shop.removed = true;
      if (gone) logMsg(`✂️ Removed <b>${CARDS[gone.id].name}</b> from your deck.`);
      sound('coin');
    }
    G.modal = null; refresh();
  },
  'leave-shop': () => { G.shop = null; G.screen = 'map'; refresh(); },
  'event-choice': (el) => { applyEventChoice(G.event.choices[Number(el.dataset.i)]); sound('coin'); refresh(); },
  'again-same': () => { startRun(G.keeper, G.seedText); refresh(); },
  'again-new': () => { startRun(G.keeper, 'TOLL-' + Math.floor(Math.random() * 90000 + 10000)); refresh(); },
  'to-title': () => { G.screen = 'title'; G.modal = null; refresh(); },
};

document.addEventListener('click', (ev) => {
  const el = ev.target.closest('[data-act]');
  if (!el || el.disabled) return;
  const fn = actions[el.dataset.act];
  if (fn) fn(el, ev);
});
document.addEventListener('keydown', (ev) => {
  if (ev.target.tagName === 'INPUT') return;
  const key = ev.key.toLowerCase();
  if (key === 'escape'){ G.modal = null; G.selected = -1; G.message = ''; refresh(); return; }
  if (key === 'h'){ G.modal = G.modal === 'help' ? null : 'help'; refresh(); return; }
  if (key === 'd' && G.screen !== 'title'){ G.modal = G.modal === 'deck' ? null : 'deck'; refresh(); return; }
  if (G.screen !== 'combat' || G.modal) return;
  if (key === 'e'){ actions['end-turn'](); return; }
  const n = Number(key);
  if (n >= 1 && n <= 9 && G.combat.hand[n - 1]){
    const res = playCard(n - 1, null);
    sound(res.ok ? 'play' : 'click'); refresh();
  }
});

// Deterministic showcase states for screenshots: ?shot=map|combat|reward|boss
function showcase(shot){
  startRun(2, 'EMBER-9');
  G.deck.push(newCardInstance('inferno'), newCardInstance('vault'), newCardInstance('barrage'));
  G.deck[3].up = true;
  gainRelic('wideledger'); gainRelic('stormglass'); gainRelic('tollpurse');
  G.gold = 214; G.score = 640; G.fights = 5;
  if (shot === 'map'){ G.row = 4; G.map.forEach((row, r) => row.forEach(n => { n.done = r <= 4; })); return; }
  if (shot === 'reward'){
    G.row = 4; G.map.forEach((row, r) => row.forEach(n => { n.done = r <= 4; }));
    G.reward = {gold: 96, tonic:'tonic_fire', cards:['inferno','cascade','phoenix'], relic:'mooncoin', boss:false};
    gainRelic('mooncoin'); G.screen = 'reward'; return;
  }
  const row = shot === 'boss' ? 9 : 5;
  if (shot === 'combat') G.map[row][0].kind = 'elite';
  G.row = row - 1;
  G.map.forEach((r, ri) => r.forEach(n => { n.done = ri < row; }));
  enterNode(row, 0);
  if (G.combat){
    G.combat.hand = ['inferno','vault','ember','hook','audit','stamp'].map(id => newCardInstance(id));
    G.combat.hand[0].up = false;
    G.combat.energy = 3;
    if (G.combat.foes[0]){ G.combat.foes[0].burn = 4; G.combat.foes[0].soak = 3; }
    if (G.combat.foes[1]) G.combat.foes[1].brittle = 2;
    G.combat.block = 9;
  }
}
const shot = new URLSearchParams(location.search).get('shot');
if (shot) showcase(shot);
refresh();
