// All screens as readable DOM: title, canal map, combat, rewards, shop, rest, events.
import {CARDS, RELICS, TONICS, KEEPERS, cardDef} from './data.js';
import {G, intentText} from './engine.js';

const esc = (s) => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
export const NODE_ICON = {battle:'⚔️', elite:'👹', rest:'🏕️', shop:'🛒', event:'❓', boss:'👺'};
export const NODE_NAME = {battle:'Battle', elite:'Elite', rest:'Rest', shop:'Shop', event:'Event', boss:'BOSS'};

export function cardHtml(inst, attrs = '', extra = ''){
  const d = cardDef(inst);
  return `<button class="card ${d.type} ${d.rarity === 'rare' ? 'rare' : ''} ${extra}" ${attrs} title="${esc(d.name)}">
    <span class="cost">${d.cost}</span><div class="art">${d.art}</div>
    <h4>${esc(d.name)}</h4><div class="type">${d.type === 'atk' ? 'Attack' : d.type === 'skl' ? 'Skill' : 'Power'} · ${d.rarity}</div>
    <p>${esc(d.text)}</p></button>`;
}
function topbar(){
  if (G.screen === 'title') return '';
  const k = KEEPERS[G.keeper];
  return `<div class="topbar"><div class="brand">🏮 EMBER <span>LEDGER</span></div>
    <div class="pills">
      <span class="pill">${k.face} ${esc(k.name)}</span>
      <span class="pill">❤️ <b>${G.hp}/${G.maxHp}</b></span>
      <span class="pill">🪙 <b>${G.gold}</b> gold</span>
      <span class="pill">🃏 Deck <b>${G.deck.length}</b></span>
      <span class="pill">🗺️ Toll <b>${Math.max(0, G.row + 1)}/10</b></span>
      <span class="pill">⭐ Score <b>${G.score}</b></span>
      <button class="iconbtn" data-act="deck">📖 Deck (D)</button>
      <button class="iconbtn" data-act="help">❓ Help (H)</button>
      <button class="iconbtn" data-act="sound">${G.sound ? '🔊 Sound on' : '🔇 Sound off'}</button>
    </div></div>
    <div class="relics">${G.relics.map(id => `<span class="relic" title="${esc(RELICS[id].text)}">${RELICS[id].art} ${RELICS[id].name}</span>`).join('')}</div>`;
}
function titleScreen(){
  return `<div class="hero"><h1>🏮 EMBER LEDGER</h1><h2>— THE NINE TOLLS —</h2>
    <p>A roguelike deckbuilder on a drowned canal. Stamp receipts, soak hulls, light lanterns:
    build a deck card by card, read every enemy <b>intent</b>, spend your <b>Energy</b> wisely,
    and cross nine tolls to face <b>The Ninth Tollkeeper</b>. Every run is seeded — share the seed, replay the river.</p></div>
    <div class="keepers">${KEEPERS.map((k, i) => `
      <div class="keeper"><div class="face">${k.face}</div><h3>${k.name}</h3>
      <span class="tag">❤️ ${k.hp} HP</span><span class="tag">🪙 ${k.gold} gold</span>
      <span class="tag">${RELICS[k.relic].art} ${RELICS[k.relic].name}</span>
      <p>${k.blurb}</p>
      <button class="btn ${i === 1 ? 'alt' : i === 2 ? 'gold' : ''}" data-act="start" data-i="${i}">▶ Start as ${k.name.split(' ')[0]}</button></div>`).join('')}
    </div>
    <div class="seedrow"><label for="seed"><b>Run seed:</b></label>
      <input id="seed" value="${esc(G.seedText)}" maxlength="24" aria-label="Run seed">
      <button class="btn ghost" data-act="random-seed">🎲 Random seed</button>
      <button class="btn ghost" data-act="help">❓ How to play</button>
      <button class="btn ghost" data-act="sound">${G.sound ? '🔊 Sound on' : '🔇 Sound off'}</button></div>
    <div class="grid2">
      <div class="panel"><h2>🃏 How a turn works</h2><p>Draw 5 cards, gain <b>3 Energy ⚡</b>. Click a card (or press <kbd>1</kbd>–<kbd>9</kbd>),
      then click an enemy if it needs a target. Enemy <b>intents</b> above their heads tell you exactly what happens when you press
      <b>End Turn</b> (<kbd>E</kbd>). Block absorbs damage and fades each turn.</p></div>
      <div class="panel"><h2>🔥 Combos to hunt</h2><p><b>Soak</b> makes every hit land harder, <b>Brittle</b> multiplies damage by 1.5×,
      <b>Burn</b> ticks through Block, <b>Weak</b> softens attacks. Draft cards that combine, grab relics from elites,
      rest to upgrade, and thin your deck at shops.</p></div>
    </div>`;
}
function mapScreen(){
  const rows = G.map.map((row, r) => `<div class="maprow">${row.map((node, i) => {
    const state = node.done ? 'done' : r === G.row + 1 ? 'avail' : 'locked';
    return `<button class="node ${state} ${node.kind === 'boss' ? 'boss' : ''}" data-act="node" data-r="${r}" data-i="${i}" ${state === 'avail' ? '' : 'disabled'}>
      <span class="ic">${node.done ? '✅' : NODE_ICON[node.kind]}</span>${NODE_NAME[node.kind]}</button>`;
  }).join('')}</div>`).join('');
  return `${topbar()}<div class="mapwrap"><h2>🗺️ The Canal of Nine Tolls</h2>
    <p class="mapsub">Choose your next toll — glowing rooms are reachable. The 👺 Ninth Tollkeeper waits at the far bank.</p>
    <div class="maprows">${rows}</div>
    <div class="legend"><span>⚔️ Battle</span><span>👹 Elite = relic</span><span>🏕️ Rest / upgrade</span><span>🛒 Shop</span><span>❓ Event</span><span>👺 Boss</span></div></div>
    ${logHtml()}`;
}
function statuses(foe){
  const s = [];
  if (foe.block) s.push(`<span class="status good">🛡️ Block ${foe.block}</span>`);
  if (foe.burn) s.push(`<span class="status bad">🔥 Burn ${foe.burn}</span>`);
  if (foe.soak) s.push(`<span class="status bad">💧 Soak ${foe.soak}</span>`);
  if (foe.brittle) s.push(`<span class="status bad">💥 Brittle ${foe.brittle}</span>`);
  if (foe.weak) s.push(`<span class="status">🌀 Weak ${foe.weak}</span>`);
  if (foe.str) s.push(`<span class="status bad">💪 Str +${foe.str}</span>`);
  return `<div class="statuses">${s.join('')}</div>`;
}
function minimap(){
  return `<div class="minimap">${G.map.map((row, r) =>
    `<div>${row.map(n => `<i class="${n.done ? 'done' : r === G.row ? 'here' : ''}" title="${NODE_NAME[n.kind]}">${NODE_ICON[n.kind]}</i>`).join('')}</div>`).join('')}</div>`;
}
function combatScreen(){
  const c = G.combat; const k = KEEPERS[G.keeper];
  const foes = c.foes.map((foe, i) => foe.hp <= 0
    ? `<div class="foe" style="opacity:.35"><div class="art">💀</div><h3>${esc(foe.name)}</h3><p>Paid in full.</p></div>`
    : `<div class="foe ${G.selected >= 0 ? 'targetable' : ''}" data-act="foe" data-i="${i}" role="button" tabindex="0" aria-label="Target ${esc(foe.name)}">
       <span class="intent ${foe.intent[0] === 'def' ? 'def' : foe.intent[0] === 'buff' ? 'buff' : ''}">${intentText(foe)}</span>
       <div class="art">${foe.art}</div><h3>${esc(foe.name)}</h3>
       <div class="hpbar"><i style="width:${Math.max(0, foe.hp / foe.maxHp * 100)}%"></i><span>❤️ ${foe.hp}/${foe.maxHp}</span></div>
       ${statuses(foe)}</div>`).join('');
  const orbs = Array.from({length: Math.max(c.maxEnergy, c.energy)}, (_, i) =>
    `<span class="orb ${i < c.energy ? '' : 'off'}">⚡</span>`).join('');
  const hand = c.hand.map((inst, i) => {
    const d = cardDef(inst);
    return cardHtml(inst, `data-act="card" data-i="${i}" ${d.cost > c.energy ? 'disabled' : ''}`,
      G.selected === i ? 'selected' : '').replace('</button>', `<span class="key">${i + 1}</span></button>`);
  }).join('');
  const tonics = G.tonics.map((id, i) =>
    `<button class="btn gold" data-act="tonic" data-i="${i}" title="${esc(TONICS[id].text)}">${TONICS[id].art} ${TONICS[id].name}</button>`).join('');
  return `${topbar()}<div class="arena">
    <aside class="rail"><h3>🗺️ Canal map</h3>${minimap()}
      <p>Turn <b>${c.turn}</b> · Toll ${G.row + 1}/10</p>
      <p>${G.selected >= 0 ? '🎯 Click an enemy to strike!' : 'Click a card, read the intents, plan the turn.'}</p>
      ${G.message ? `<p style="color:#ffd166"><b>${esc(G.message)}</b></p>` : ''}</aside>
    <section class="stage"><div class="foes">${foes}</div>
      <div class="playerrow">
        <div class="hero-card"><span class="face">${k.face}</span><b>${esc(k.name)}</b><br>
          ❤️ ${G.hp}/${G.maxHp} ${c.block ? `· 🛡️ Block ${c.block}` : ''}
          ${c.str ? `· 💪 Str +${c.str}` : ''}${c.thorns ? `· 🌵 Thorns ${c.thorns}` : ''}${c.regen ? `· 🌙 Regen ${c.regen}` : ''}
          <div class="energy">Energy ${orbs} <span>${c.energy}/${c.maxEnergy}</span></div></div>
        <div class="piles">
          <button class="pile" data-act="pile" data-p="draw">🃏 Draw pile<br>${c.drawPile.length}</button>
          <button class="pile" data-act="pile" data-p="discard">♻️ Discard<br>${c.discard.length}</button>
          <button class="pile" data-act="pile" data-p="exhaust">🔥 Exhaust<br>${c.exhaust.length}</button>
        </div>
      </div>
      <div class="hand">${hand || '<p><b>Hand empty — end the turn.</b></p>'}</div>
      <div class="turnbar">${tonics}
        <button class="btn alt" data-act="end-turn" style="font-size:20px">⏭️ End Turn (E)</button>
        <button class="btn ghost" data-act="cancel">✖ Cancel target (Esc)</button></div>
    </section></div>${logHtml()}`;
}
function logHtml(){ return `<div class="log">${G.log.slice(0, 6).map(l => `<div>${l}</div>`).join('')}</div>`; }
function rewardScreen(){
  const r = G.reward;
  return `${topbar()}<div class="panel" style="text-align:center"><h2>🏆 Toll paid! +${r.gold} gold${r.tonic ? ` · found a ${TONICS[r.tonic].art} ${TONICS[r.tonic].name}` : ''}${r.relic ? ` · relic ${RELICS[r.relic].art} ${RELICS[r.relic].name}` : ''}</h2>
    <p><b>Choose one card to add to your deck</b> — or skip to keep it lean. Deck size: ${G.deck.length}.</p></div>
    <div class="choices">${r.cards.map(id => `<div class="choice">${cardHtml({id, up:false}, `data-act="reward-card" data-id="${id}" style="margin:0 auto"`)}
      <p><button class="btn" data-act="reward-card" data-id="${id}">➕ Take ${CARDS[id].name}</button></p></div>`).join('')}</div>
    <div style="text-align:center"><button class="btn ghost" data-act="reward-skip">⏭️ Skip card reward</button></div>${logHtml()}`;
}
function restScreen(){
  return `${topbar()}<div class="panel" style="text-align:center"><h2>🏕️ Lantern Rest</h2>
    <p>The canal goes quiet. Mend your hull, or sharpen one card forever.</p></div>
    <div class="choices" style="grid-template-columns:1fr 1fr">
      <div class="choice"><div class="ic">🍲</div><h3>Rest &amp; Eat</h3><p>Heal ${Math.round(G.maxHp * 0.3)} HP (now ${G.hp}/${G.maxHp}).</p>
        <button class="btn" data-act="rest-heal">❤️ Heal</button></div>
      <div class="choice"><div class="ic">🔨</div><h3>Upgrade a Card</h3><p>Pick a card below to upgrade it permanently (+ version).</p>
        <button class="btn alt" data-act="rest-upgrade-menu">⬆️ Choose card</button></div>
    </div>${G.modal === 'upgrade' ? upgradePicker() : ''}${logHtml()}`;
}
function upgradePicker(){
  const cands = G.deck.map((c, i) => ({c, i})).filter(x => !x.c.up);
  return `<div class="panel"><h2>⬆️ Upgrade which card?</h2><div class="deckgrid">
    ${cands.map(({c, i}) => cardHtml({id:c.id, up:true}, `data-act="rest-upgrade" data-i="${i}"`)).join('') || '<p>Every card is already upgraded.</p>'}
    </div><p><button class="btn ghost" data-act="close-modal">✖ Back</button></p></div>`;
}
function shopScreen(){
  const s = G.shop;
  return `${topbar()}<div class="panel" style="text-align:center"><h2>🛒 The Floating Market</h2>
    <p>You carry <b>🪙 ${G.gold} gold</b>. Cards join your deck at once; the market drifts on when you leave.</p></div>
    <div class="choices" style="grid-template-columns:repeat(4,1fr)">${s.cards.map((item, i) => `
      <div class="choice">${cardHtml({id:item.id, up:false}, 'style="margin:0 auto" disabled')}
      <p><button class="btn gold" data-act="buy-card" data-i="${i}" ${item.sold || G.gold < item.price ? 'disabled' : ''}>
      ${item.sold ? '✅ Sold' : `🪙 Buy for ${item.price}`}</button></p></div>`).join('')}</div>
    <div class="choices">
      <div class="choice"><div class="ic">${s.relic ? RELICS[s.relic].art : '✨'}</div><h3>${s.relic ? RELICS[s.relic].name : 'Relic sold'}</h3>
        <p>${s.relic ? esc(RELICS[s.relic].text) : 'Nothing left on this shelf.'}</p>
        <button class="btn gold" data-act="buy-relic" ${!s.relic || G.gold < s.relicPrice ? 'disabled' : ''}>🪙 Buy relic · ${s.relicPrice}</button></div>
      <div class="choice"><div class="ic">🍵</div><h3>Hot Meal</h3><p>Heal 18 HP (now ${G.hp}/${G.maxHp}).</p>
        <button class="btn gold" data-act="buy-heal" ${G.gold < s.healPrice || G.hp >= G.maxHp ? 'disabled' : ''}>🪙 Heal · ${s.healPrice}</button></div>
      <div class="choice"><div class="ic">✂️</div><h3>Thin the Deck</h3><p>Remove one card forever. Lean decks draw their best cards.</p>
        <button class="btn gold" data-act="buy-remove-menu" ${s.removed || G.gold < s.removePrice ? 'disabled' : ''}>🪙 Remove a card · ${s.removePrice}</button></div>
    </div>
    ${G.modal === 'remove' ? `<div class="panel"><h2>✂️ Remove which card?</h2><div class="deckgrid">
      ${G.deck.map((c, i) => cardHtml(c, `data-act="buy-remove" data-i="${i}"`)).join('')}</div>
      <p><button class="btn ghost" data-act="close-modal">✖ Back</button></p></div>` : ''}
    <div style="text-align:center"><button class="btn" data-act="leave-shop">⛵ Sail on to the map</button></div>${logHtml()}`;
}
function eventScreen(){
  const ev = G.event;
  return `${topbar()}<div class="panel" style="text-align:center"><div style="font-size:72px">${ev.art}</div>
    <h2>${esc(ev.title)}</h2><p style="font-size:18px;max-width:680px;margin:10px auto">${esc(ev.text)}</p></div>
    <div class="choices">${ev.choices.map((ch, i) => `<div class="choice"><div class="ic">${['🌟','🎲','🍀'][i]}</div>
      <p><b>${esc(ch.label)}</b></p><button class="btn" data-act="event-choice" data-i="${i}">Choose</button></div>`).join('')}</div>${logHtml()}`;
}
function endScreen(won){
  const k = KEEPERS[G.keeper];
  return `${topbar()}<div class="bigend"><div style="font-size:90px">${won ? '🏆⛵🌅' : '💀🌊🏮'}</div>
    <h1>${won ? 'THE FAR BANK!' : 'THE CANAL CLAIMS YOU'}</h1>
    <p style="font-size:19px;max-width:720px;margin:0 auto">${won
      ? `${k.name} stamps the ninth receipt. The Tollkeeper bows, the bells ring themselves, and dawn breaks over a canal that finally lets you pass.`
      : `${k.name}'s lantern gutters out at toll ${Math.max(1, G.row + 1)}. The receipts scatter like leaves — but the river remembers the seed.`}</p>
    <div class="stats">
      <div class="stat"><b>${G.score}</b>Score</div>
      <div class="stat"><b>${G.fights}</b>Fights won</div>
      <div class="stat"><b>${G.deck.length}</b>Cards in deck</div>
      <div class="stat"><b>${G.relics.length}</b>Relics</div>
      <div class="stat"><b>${G.turns}</b>Turns taken</div>
      <div class="stat"><b>${esc(G.seedText)}</b>Seed</div>
    </div>
    <button class="btn" data-act="again-same">🔁 Run it again (same seed)</button>
    <button class="btn alt" data-act="again-new">🎲 New random run</button>
    <button class="btn ghost" data-act="to-title">🏠 Title screen</button></div>${logHtml()}`;
}
function modalHtml(){
  if (!G.modal || G.modal === 'upgrade' || G.modal === 'remove') return '';
  let body = '';
  if (G.modal === 'help') body = `<h2>❓ How to play Ember Ledger</h2>
    <p><b>Goal:</b> cross the canal map (10 tolls) and defeat The Ninth Tollkeeper.</p>
    <p><b>Combat:</b> 3 Energy ⚡ per turn, draw 5. Click a card or press <kbd>1</kbd>–<kbd>9</kbd>; targeted cards then ask you to click an enemy.
    <kbd>E</kbd> ends the turn, <kbd>Esc</kbd> cancels targeting, <kbd>D</kbd> shows your deck, <kbd>H</kbd> this help.</p>
    <p><b>Intents</b> above enemies are exact: ⚔️ attack, 🛡️ guard, ⬆️ strength. Plan Block before big hits.</p>
    <p><b>Statuses:</b> 🔥 Burn ticks through Block · 💧 Soak adds damage to every hit · 💥 Brittle = 1.5× damage taken · 🌀 Weak = 25% softer attacks.</p>
    <p><b>Between fights:</b> draft 1 of 3 cards, elites drop relics, rests heal or upgrade, shops sell cards/relics/healing/removal, events are gambles.</p>`;
  else {
    const piles = {deck:['📖 Your deck', G.deck],
      draw:['🃏 Draw pile', G.combat?.drawPile || []],
      discard:['♻️ Discard pile', G.combat?.discard || []],
      exhaust:['🔥 Exhaust pile', G.combat?.exhaust || []]};
    const [title, list] = piles[G.modal] || piles.deck;
    body = `<h2>${title} (${list.length})</h2><div class="deckgrid">
      ${list.map(c => cardHtml(c, 'disabled')).join('') || '<p>Empty.</p>'}</div>`;
  }
  return `<div class="modal" data-act="modal-bg"><div class="modalbox">${body}
    <p style="text-align:center"><button class="btn" data-act="close-modal">✖ Close (Esc)</button></p></div></div>`;
}
export function render(){
  const screens = {title:titleScreen, map:mapScreen, combat:combatScreen, reward:rewardScreen,
    rest:restScreen, shop:shopScreen, event:eventScreen,
    victory:() => endScreen(true), defeat:() => endScreen(false)};
  document.getElementById('app').innerHTML = (screens[G.screen] || titleScreen)() + modalHtml();
}
export function floater(text, x, y){
  const el = document.createElement('div');
  el.className = 'floater'; el.textContent = text;
  el.style.left = `${x}px`; el.style.top = `${y}px`;
  document.getElementById('floaters').appendChild(el);
  setTimeout(() => el.remove(), 1150);
}
