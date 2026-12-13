// Run state, seeded randomness, map generation and combat rules.
import {CARDS, RELICS, TONICS, KEEPERS, cardDef, rewardPool} from './data.js';
import {FOES, ENCOUNTERS, EVENTS} from './foes.js';

export const G = {screen:'title', seedText:'EMBER-9', sound:true, log:[], modal:null, selected:-1, keeper:0};
let rngState = 1;
export function seedRng(text){
  let h = 2166136261;
  for (const ch of String(text)) { h ^= ch.codePointAt(0); h = Math.imul(h, 16777619); }
  rngState = h >>> 0 || 1;
}
export function rand(){ rngState ^= rngState << 13; rngState ^= rngState >>> 17; rngState ^= rngState << 5; rngState >>>= 0; return rngState / 4294967296; }
export const ri = (n) => Math.floor(rand() * n);
export const pick = (arr) => arr[ri(arr.length)];
export function shuffled(arr){ const a=[...arr]; for(let i=a.length-1;i>0;i--){const j=ri(i+1);[a[i],a[j]]=[a[j],a[i]];} return a; }
export function logMsg(msg){ G.log.unshift(msg); G.log = G.log.slice(0, 30); }
const inst = (id) => ({id, up:false, uid: Math.floor(rand()*1e9)});

export function buildMap(){
  const kinds = ['battle','battle','battle','event','battle','rest','shop','elite','battle'];
  const rows = [];
  for (let r = 0; r < 9; r++){
    const count = r === 0 ? 3 : 2 + ri(2);
    const row = [];
    for (let i = 0; i < count; i++){
      let kind = r === 0 ? 'battle' : kinds[r];
      if (r > 1 && r < 8 && rand() < 0.22) kind = pick(['battle','event','shop','rest','elite']);
      if (r === 5) kind = pick(['rest','shop']);
      row.push({kind, done:false, id:`${r}-${i}`});
    }
    rows.push(row);
  }
  rows.push([{kind:'boss', done:false, id:'9-0'}]);
  return rows;
}

export function startRun(keeperIdx, seedText){
  seedRng(seedText || 'EMBER-9');
  const k = KEEPERS[keeperIdx];
  Object.assign(G, {
    screen:'map', keeper:keeperIdx, seedText: seedText || 'EMBER-9',
    hp:k.hp, maxHp:k.hp, gold:k.gold, deck:k.deck.map(inst),
    relics:[k.relic], tonics:['tonic_mend'], map:buildMap(), row:-1, node:null,
    score:0, fights:0, cardsPlayed:0, turns:0, selected:-1, modal:null, log:[],
    reward:null, shop:null, event:null, combat:null, message:'',
  });
  logMsg(`<b>${k.name}</b> takes the lantern. Nine tolls stand between you and the far bank.`);
}

const has = (id) => G.relics.includes(id);
export function gainRelic(id){
  if (!id || G.relics.includes(id)) return false;
  G.relics.push(id);
  if (id === 'mooncoin'){ G.maxHp += 12; G.hp = Math.min(G.maxHp, G.hp + 12); }
  logMsg(`Relic gained: <b>${RELICS[id].art} ${RELICS[id].name}</b> — ${RELICS[id].text}`);
  return true;
}
export function randomRelic(){
  const left = Object.keys(RELICS).filter(id => !G.relics.includes(id));
  return left.length ? pick(left) : null;
}
export function randomCardChoices(n, rareBoost=0){
  const pool = rewardPool(); const out = [];
  while (out.length < n){
    const roll = rand() + rareBoost;
    const want = roll > 0.92 ? 'rare' : roll > 0.58 ? 'uncommon' : 'common';
    const cands = pool.filter(id => CARDS[id].rarity === want && !out.includes(id));
    out.push(cands.length ? pick(cands) : pick(pool));
  }
  return out;
}

function makeFoe(id, scale){
  const base = FOES[id];
  const hp = Math.round(base.hp * scale);
  return {id, name:base.name, art:base.art, hp, maxHp:hp, block:0, burn:0, soak:0,
          brittle:0, weak:0, str:0, moveIdx:ri(base.moves.length), intent:null};
}
function rollIntent(foe){
  const moves = FOES[foe.id].moves;
  foe.intent = moves[foe.moveIdx % moves.length];
  foe.moveIdx++;
}
export function intentText(foe){
  const [kind, v] = foe.intent;
  if (kind === 'atk') return `⚔️ Attack ${v + foe.str}`;
  if (kind === 'multi') return `⚔️⚔️ ${v + foe.str} × 2`;
  if (kind === 'def') return `🛡️ Guard ${v}`;
  return `⬆️ Strength +${v}`;
}

export function startCombat(node){
  const tier = node.kind === 'boss' ? 'boss' : node.kind === 'elite' ? 'elite'
    : G.row < 3 ? 'early' : G.row < 6 ? 'mid' : 'late';
  const scale = node.kind === 'boss' ? 1 : 1 + G.row * 0.04 + (node.kind === 'elite' ? 0.15 : 0);
  G.combat = {
    foes: pick(ENCOUNTERS[tier]).map(id => makeFoe(id, scale)),
    drawPile: shuffled(G.deck), hand:[], discard:[], exhaust:[],
    energy:3, maxEnergy:3, block: has('brasskey') ? 6 : 0,
    str:0, thorns: has('ironshoes') ? 2 : 0, regen:0, turn:1,
    firstAttack:true, nodeKind:node.kind,
  };
  if (has('stormglass')) G.combat.energy += 1;
  G.combat.foes.forEach(rollIntent);
  G.screen = 'combat'; G.selected = -1;
  drawCards(5 + (has('wideledger') ? 1 : 0));
  logMsg(`<b>${G.combat.foes.map(f=>f.name).join(' & ')}</b> block the canal. Read their intents, then stamp your answer.`);
}
export function drawCards(n){
  const c = G.combat;
  for (let i = 0; i < n; i++){
    if (!c.drawPile.length){ c.drawPile = shuffled(c.discard); c.discard = []; }
    if (!c.drawPile.length) return;
    if (c.hand.length < 10) c.hand.push(c.drawPile.pop());
  }
}
function hurtFoe(foe, amount, ignoreBlock=false){
  let dmg = amount;
  if (foe.brittle > 0) dmg = Math.floor(dmg * 1.5);
  if (foe.soak > 0) dmg += foe.soak;
  if (!ignoreBlock && foe.block > 0){ const absorbed = Math.min(foe.block, dmg); foe.block -= absorbed; dmg -= absorbed; }
  foe.hp -= dmg;
  return dmg;
}
function hurtPlayer(amount){
  let dmg = amount;
  if (G.combat.block > 0){ const absorbed = Math.min(G.combat.block, dmg); G.combat.block -= absorbed; dmg -= absorbed; }
  G.hp -= dmg;
  return dmg;
}
const aliveFoes = () => G.combat.foes.filter(f => f.hp > 0);

export function playCard(handIdx, targetIdx){
  const c = G.combat; if (!c) return {ok:false};
  const cardInst = c.hand[handIdx]; if (!cardInst) return {ok:false};
  const def = cardDef(cardInst);
  if (def.cost > c.energy){ G.message = 'Not enough Energy for that card.'; return {ok:false, reason:'energy'}; }
  if (def.target && (targetIdx == null || !c.foes[targetIdx] || c.foes[targetIdx].hp <= 0)){
    G.selected = handIdx; G.message = `Choose a target for ${def.name}.`; return {ok:false, reason:'target'};
  }
  c.energy -= def.cost; c.hand.splice(handIdx, 1); G.selected = -1; G.message = '';
  G.cardsPlayed++;
  const fx = def.fx;
  const targets = fx.all ? aliveFoes() : def.target ? [c.foes[targetIdx]] : [];
  let dealt = 0;
  if (fx.dmg){
    const hits = fx.hits || 1;
    for (let h = 0; h < hits; h++){
      const list = fx.random ? [pick(aliveFoes())].filter(Boolean) : targets.filter(f => f.hp > 0);
      for (const foe of list){
        let amount = fx.dmg + c.str;
        if (c.firstAttack && has('spareoar')) amount += 5;
        dealt += hurtFoe(foe, amount);
      }
      c.firstAttack = false;
    }
  }
  const applyTo = (list, key, val, relicId) => {
    if (!val) return;
    const bonus = relicId && has(relicId) ? 1 : 0;
    list.forEach(f => { if (f.hp > 0) f[key] += val + bonus; });
  };
  applyTo(targets, 'burn', fx.burn, 'emberheart');
  applyTo(aliveFoes(), 'burn', fx.burnAll, 'emberheart');
  applyTo(targets, 'soak', fx.soak, 'oilskin');
  applyTo(aliveFoes(), 'soak', fx.soakAll, 'oilskin');
  applyTo(targets, 'brittle', fx.brittle, 'waxseal');
  applyTo(targets, 'weak', fx.weak);
  applyTo(aliveFoes(), 'weak', fx.weakAll);
  if (fx.block) c.block += fx.block;
  if (fx.energy) c.energy += fx.energy;
  if (fx.heal) G.hp = Math.min(G.maxHp, G.hp + fx.heal);
  if (fx.gold) G.gold += fx.gold;
  if (fx.str) c.str += fx.str;
  if (fx.thorns) c.thorns += fx.thorns;
  if (fx.regen) c.regen += fx.regen;
  if (fx.draw) drawCards(fx.draw);
  (fx.exhaust || def.type === 'pwr' ? c.exhaust : c.discard).push(cardInst);
  logMsg(`Played <b>${def.art} ${def.name}</b>${dealt ? ` for ${dealt} damage` : ''}.`);
  checkCombatEnd();
  return {ok:true, dealt};
}

export function useTonic(idx){
  const c = G.combat; const id = G.tonics[idx];
  if (!c || !id) return false;
  const mult = has('catbell') ? 2 : 1;
  if (id === 'tonic_fire') aliveFoes().forEach(f => hurtFoe(f, 12 * mult, true));
  if (id === 'tonic_mend') G.hp = Math.min(G.maxHp, G.hp + 14 * mult);
  if (id === 'tonic_surge'){ c.energy += 2 * mult; drawCards(2 * mult); }
  if (id === 'tonic_wall') c.block += 16 * mult;
  G.tonics.splice(idx, 1);
  logMsg(`Drank <b>${TONICS[id].art} ${TONICS[id].name}</b>.`);
  checkCombatEnd();
  return true;
}

export function endTurn(){
  const c = G.combat; if (!c) return;
  G.turns++;
  c.discard.push(...c.hand); c.hand = [];
  for (const foe of aliveFoes()){
    if (foe.burn > 0){ const d = hurtFoe(foe, foe.burn, true); logMsg(`🔥 ${foe.name} burns for ${d}.`); foe.burn--; }
  }
  if (checkCombatEnd()) return;
  for (const foe of aliveFoes()){
    const [kind, v] = foe.intent;
    if (kind === 'def'){ foe.block += v; logMsg(`🛡️ ${foe.name} guards for ${v}.`); }
    else if (kind === 'buff'){ foe.str += v; logMsg(`⬆️ ${foe.name} gains ${v} Strength.`); }
    else {
      const hits = kind === 'multi' ? 2 : 1;
      for (let h = 0; h < hits; h++){
        let amount = v + foe.str;
        if (foe.weak > 0) amount = Math.floor(amount * 0.75);
        const taken = hurtPlayer(amount);
        logMsg(`⚔️ ${foe.name} hits you for ${taken}${taken < amount ? ' (blocked)' : ''}.`);
        if (c.thorns > 0 && foe.hp > 0) hurtFoe(foe, c.thorns, true);
        if (G.hp <= 0) break;
      }
    }
    if (foe.weak > 0) foe.weak--;
    if (foe.brittle > 0) foe.brittle--;
    rollIntent(foe);
    if (G.hp <= 0) break;
  }
  if (checkCombatEnd()) return;
  c.turn++; c.block = 0; c.energy = c.maxEnergy;
  if (c.regen) G.hp = Math.min(G.maxHp, G.hp + c.regen);
  drawCards(5 + (has('wideledger') ? 1 : 0));
  logMsg(`— Turn ${c.turn}: your move. —`);
}

function checkCombatEnd(){
  const c = G.combat; if (!c) return false;
  if (G.hp <= 0){ G.hp = 0; G.screen = 'defeat'; G.score += G.row * 40 + G.fights * 25; return true; }
  if (aliveFoes().length) return false;
  G.fights++;
  const kind = c.nodeKind;
  let gold = kind === 'boss' ? 150 : kind === 'elite' ? 70 + ri(30) : 28 + ri(22) + G.row * 3;
  if (has('tollpurse')) gold = Math.round(gold * 1.25);
  G.gold += gold; G.score += kind === 'boss' ? 500 : kind === 'elite' ? 160 : 80;
  if (has('kettlecharm')) G.hp = Math.min(G.maxHp, G.hp + 4);
  const tonic = rand() < 0.35 && G.tonics.length < 3 ? pick(Object.keys(TONICS)) : null;
  if (tonic) G.tonics.push(tonic);
  G.reward = {gold, tonic, cards: randomCardChoices(3, kind === 'elite' ? 0.12 : 0),
              relic: (kind === 'elite' || kind === 'boss') ? randomRelic() : null, boss: kind === 'boss'};
  if (G.reward.relic) gainRelic(G.reward.relic);
  G.combat = null; G.screen = 'reward';
  logMsg(`Victory! <b>+${gold} gold</b>${tonic ? ` and a ${TONICS[tonic].name}` : ''}. Choose one card for your deck.`);
  return true;
}

export function takeRewardCard(id){
  if (id) { G.deck.push(inst(id)); logMsg(`Added <b>${CARDS[id].art} ${CARDS[id].name}</b> to your deck (${G.deck.length} cards).`); }
  const wasBoss = G.reward?.boss;
  G.reward = null;
  if (wasBoss){ G.screen = 'victory'; G.score += G.hp * 5 + G.gold; }
  else G.screen = 'map';
}

export function enterNode(rowIdx, nodeIdx){
  if (rowIdx !== G.row + 1) return false;
  const node = G.map[rowIdx][nodeIdx];
  G.row = rowIdx; G.node = node; node.done = true; G.message = '';
  if (node.kind === 'battle' || node.kind === 'elite' || node.kind === 'boss') startCombat(node);
  else if (node.kind === 'rest') G.screen = 'rest';
  else if (node.kind === 'shop'){
    G.shop = {cards: randomCardChoices(4).map(id => ({id, price: 45 + ri(50) + (CARDS[id].rarity === 'rare' ? 60 : 0), sold:false})),
              relic: randomRelic(), relicPrice: 150, healPrice: 40, removePrice: 60, removed:false};
    G.screen = 'shop';
  } else if (node.kind === 'event'){ G.event = pick(EVENTS); G.screen = 'event'; }
  return true;
}

export function applyEventChoice(choice){
  const fx = choice.fx || {};
  if (fx.hp) G.hp += fx.hp;
  if (fx.heal) G.hp = Math.min(G.maxHp, G.hp + fx.heal);
  if (fx.gold) G.gold = Math.max(0, G.gold + fx.gold);
  if (fx.maxhp){ G.maxHp += fx.maxhp; G.hp += fx.maxhp; }
  if (fx.relic) gainRelic(randomRelic());
  if (fx.tonic && G.tonics.length < 3) G.tonics.push(pick(Object.keys(TONICS)));
  if (fx.rare){ const id = pick(rewardPool().filter(c => CARDS[c].rarity === 'rare')); G.deck.push(inst(id)); logMsg(`Gained rare card <b>${CARDS[id].name}</b>.`); }
  if (fx.upgrade){ const cands = G.deck.filter(c => !c.up); if (cands.length){ const c = pick(cands); c.up = true; logMsg(`Upgraded <b>${CARDS[c.id].name}+</b>.`); } }
  if (fx.remove && G.deck.length > 5){ const i = ri(G.deck.length); logMsg(`Removed <b>${CARDS[G.deck[i].id].name}</b> from your deck.`); G.deck.splice(i, 1); }
  G.event = null;
  G.screen = G.hp <= 0 ? 'defeat' : 'map';
  if (G.hp <= 0) G.hp = 0;
}
export {inst as newCardInstance, has as hasRelic};
