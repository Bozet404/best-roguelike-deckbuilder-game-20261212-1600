// Card, relic, tonic and keeper definitions for Ember Ledger.
export const CARDS = {
  stamp:    {name:'Toll Stamp', cost:1, type:'atk', art:'🧾', rarity:'starter', target:1, fx:{dmg:7}, text:'Deal 7 damage. The receipt is final.', up:{fx:{dmg:10}, text:'Deal 10 damage. The receipt is final.'}},
  lantern:  {name:'Raise Lantern', cost:1, type:'skl', art:'🏮', rarity:'starter', fx:{block:7}, text:'Gain 7 Block.', up:{fx:{block:10}, text:'Gain 10 Block.'}},
  oar:      {name:'Oar Sweep', cost:1, type:'atk', art:'🛶', rarity:'starter', fx:{dmg:5, all:1}, text:'Deal 5 damage to ALL enemies.', up:{fx:{dmg:8, all:1}, text:'Deal 8 damage to ALL enemies.'}},
  ledger:   {name:'Open Ledger', cost:1, type:'skl', art:'📖', rarity:'starter', fx:{draw:2}, text:'Draw 2 cards.', up:{cost:0, fx:{draw:2}, text:'Draw 2 cards.'}},
  ember:    {name:'Ember Toss', cost:0, type:'atk', art:'🔥', rarity:'common', target:1, fx:{dmg:4, burn:2}, text:'Deal 4 damage. Apply 2 Burn.', up:{fx:{dmg:6, burn:3}, text:'Deal 6 damage. Apply 3 Burn.'}},
  bucket:   {name:'Canal Bucket', cost:1, type:'skl', art:'🪣', rarity:'common', target:1, fx:{soak:3, block:4}, text:'Apply 3 Soak. Gain 4 Block.', up:{fx:{soak:5, block:6}, text:'Apply 5 Soak. Gain 6 Block.'}},
  hook:     {name:'Boat Hook', cost:1, type:'atk', art:'🪝', rarity:'common', target:1, fx:{dmg:6, brittle:1}, text:'Deal 6 damage. Apply 1 Brittle.', up:{fx:{dmg:9, brittle:2}, text:'Deal 9 damage. Apply 2 Brittle.'}},
  tollbell: {name:'Toll Bell', cost:1, type:'skl', art:'🔔', rarity:'common', fx:{weakAll:1, block:5}, text:'ALL enemies gain 1 Weak. Gain 5 Block.', up:{fx:{weakAll:2, block:7}, text:'ALL enemies gain 2 Weak. Gain 7 Block.'}},
  rope:     {name:'Mooring Rope', cost:1, type:'skl', art:'🪢', rarity:'common', fx:{block:9}, text:'Gain 9 Block.', up:{fx:{block:13}, text:'Gain 13 Block.'}},
  kettle:   {name:'Kettle Steam', cost:1, type:'atk', art:'🫖', rarity:'common', fx:{dmg:4, all:1, burnAll:1}, text:'Deal 4 to ALL. Apply 1 Burn to ALL.', up:{fx:{dmg:6, all:1, burnAll:2}, text:'Deal 6 to ALL. Apply 2 Burn to ALL.'}},
  bribe:    {name:'Exact Change', cost:0, type:'skl', art:'🪙', rarity:'common', fx:{gold:12, exhaust:1}, text:'Gain 12 gold. Exhaust.', up:{fx:{gold:20, exhaust:1}, text:'Gain 20 gold. Exhaust.'}},
  tea:      {name:'Night Tea', cost:1, type:'skl', art:'🍵', rarity:'common', fx:{heal:5, exhaust:1}, text:'Heal 5 HP. Exhaust.', up:{fx:{heal:9, exhaust:1}, text:'Heal 9 HP. Exhaust.'}},
  double:   {name:'Double Entry', cost:1, type:'atk', art:'✌️', rarity:'common', target:1, fx:{dmg:4, hits:2}, text:'Deal 4 damage twice.', up:{fx:{dmg:6, hits:2}, text:'Deal 6 damage twice.'}},
  anchor:   {name:'Drop Anchor', cost:2, type:'atk', art:'⚓', rarity:'uncommon', target:1, fx:{dmg:16, weak:1}, text:'Deal 16 damage. Apply 1 Weak.', up:{fx:{dmg:22, weak:2}, text:'Deal 22 damage. Apply 2 Weak.'}},
  flood:    {name:'Open Sluice', cost:2, type:'atk', art:'🌊', rarity:'uncommon', fx:{dmg:9, all:1, soakAll:2}, text:'Deal 9 to ALL. Apply 2 Soak to ALL.', up:{fx:{dmg:13, all:1, soakAll:3}, text:'Deal 13 to ALL. Apply 3 Soak to ALL.'}},
  audit:    {name:'Surprise Audit', cost:1, type:'skl', art:'🔍', rarity:'uncommon', fx:{draw:3, exhaust:1}, text:'Draw 3 cards. Exhaust.', up:{fx:{draw:4, exhaust:1}, text:'Draw 4 cards. Exhaust.'}},
  coal:     {name:'Coal Shovel', cost:1, type:'atk', art:'⛏️', rarity:'uncommon', target:1, fx:{dmg:8, burn:3}, text:'Deal 8 damage. Apply 3 Burn.', up:{fx:{dmg:11, burn:5}, text:'Deal 11 damage. Apply 5 Burn.'}},
  tar:      {name:'Tarred Planks', cost:1, type:'pwr', art:'🪵', rarity:'uncommon', fx:{thorns:3}, text:'Power: gain 3 Thorns for this fight.', up:{fx:{thorns:5}, text:'Power: gain 5 Thorns for this fight.'}},
  bellows:  {name:'Bellows Breath', cost:1, type:'pwr', art:'🌬️', rarity:'uncommon', fx:{str:2}, text:'Power: gain 2 Strength.', up:{fx:{str:3}, text:'Power: gain 3 Strength.'}},
  tide:     {name:'Tide Table', cost:1, type:'pwr', art:'🌙', rarity:'uncommon', fx:{regen:3}, text:'Power: heal 3 HP each turn.', up:{fx:{regen:5}, text:'Power: heal 5 HP each turn.'}},
  shortcut: {name:'Smuggler Cut', cost:0, type:'skl', art:'🗺️', rarity:'uncommon', fx:{energy:1, draw:1, exhaust:1}, text:'Gain 1 Energy. Draw 1. Exhaust.', up:{fx:{energy:2, draw:1, exhaust:1}, text:'Gain 2 Energy. Draw 1. Exhaust.'}},
  mirror:   {name:'Mirror Toll', cost:1, type:'skl', art:'🪞', rarity:'uncommon', fx:{block:6, draw:1}, text:'Gain 6 Block. Draw 1 card.', up:{fx:{block:9, draw:2}, text:'Gain 9 Block. Draw 2 cards.'}},
  gaff:     {name:'Gaff & Grab', cost:1, type:'atk', art:'🎣', rarity:'uncommon', target:1, fx:{dmg:7, gold:8}, text:'Deal 7 damage. Gain 8 gold.', up:{fx:{dmg:10, gold:14}, text:'Deal 10 damage. Gain 14 gold.'}},
  oil:      {name:'Lamp Oil', cost:1, type:'skl', art:'🛢️', rarity:'uncommon', target:1, fx:{burn:6}, text:'Apply 6 Burn.', up:{fx:{burn:9}, text:'Apply 9 Burn.'}},
  crack:    {name:'Crack the Hull', cost:1, type:'skl', art:'💥', rarity:'uncommon', target:1, fx:{brittle:3}, text:'Apply 3 Brittle.', up:{cost:0, fx:{brittle:3}, text:'Apply 3 Brittle.'}},
  barrage:  {name:'Receipt Barrage', cost:2, type:'atk', art:'🧨', rarity:'rare', fx:{dmg:5, hits:3, random:1}, text:'Deal 5 damage to a random enemy 3 times.', up:{fx:{dmg:7, hits:3, random:1}, text:'Deal 7 damage to a random enemy 3 times.'}},
  inferno:  {name:'Ledger Inferno', cost:3, type:'atk', art:'🌋', rarity:'rare', fx:{dmg:14, all:1, burnAll:4}, text:'Deal 14 to ALL. Apply 4 Burn to ALL.', up:{fx:{dmg:19, all:1, burnAll:6}, text:'Deal 19 to ALL. Apply 6 Burn to ALL.'}},
  vault:    {name:'Iron Vault', cost:2, type:'skl', art:'🔐', rarity:'rare', fx:{block:20}, text:'Gain 20 Block.', up:{fx:{block:28}, text:'Gain 28 Block.'}},
  phoenix:  {name:'Phoenix Stamp', cost:2, type:'pwr', art:'🦚', rarity:'rare', fx:{str:2, regen:2, thorns:2}, text:'Power: +2 Strength, +2 Regen, +2 Thorns.', up:{cost:1, fx:{str:2, regen:2, thorns:2}, text:'Power: +2 Strength, +2 Regen, +2 Thorns.'}},
  cascade:  {name:'Canal Cascade', cost:2, type:'atk', art:'🏞️', rarity:'rare', fx:{dmg:7, hits:2, all:1}, text:'Deal 7 damage to ALL enemies twice.', up:{fx:{dmg:10, hits:2, all:1}, text:'Deal 10 damage to ALL enemies twice.'}},
  secondwind:{name:'Second Wind', cost:0, type:'skl', art:'💨', rarity:'rare', fx:{energy:2, exhaust:1}, text:'Gain 2 Energy. Exhaust.', up:{fx:{energy:3, exhaust:1}, text:'Gain 3 Energy. Exhaust.'}},
  verdict:  {name:'Final Verdict', cost:2, type:'atk', art:'⚖️', rarity:'rare', target:1, fx:{dmg:24}, text:'Deal 24 damage.', up:{fx:{dmg:32}, text:'Deal 32 damage.'}},
  feast:    {name:'Harbour Feast', cost:1, type:'skl', art:'🍲', rarity:'rare', fx:{heal:10, draw:1, exhaust:1}, text:'Heal 10 HP. Draw 1. Exhaust.', up:{fx:{heal:15, draw:2, exhaust:1}, text:'Heal 15 HP. Draw 2. Exhaust.'}},
};
export const RELICS = {
  brasskey:{name:'Brass Key', art:'🗝️', text:'Start each fight with 6 Block.'},
  oilskin:{name:'Oilskin Coat', art:'🧥', text:'Soak you apply is +1.'},
  emberheart:{name:'Ember Heart', art:'❤️‍🔥', text:'Burn you apply is +1.'},
  wideledger:{name:'Wide Ledger', art:'📒', text:'Draw 1 extra card each turn.'},
  tollpurse:{name:'Toll Purse', art:'👛', text:'Gain 25% more gold from fights.'},
  spareoar:{name:'Spare Oar', art:'🚣', text:'Your first attack each fight deals +5.'},
  kettlecharm:{name:'Kettle Charm', art:'🫖', text:'Heal 4 HP after each fight.'},
  stormglass:{name:'Storm Glass', art:'🌡️', text:'Start each fight with 1 extra Energy.'},
  ironshoes:{name:'Iron Shoes', art:'🥾', text:'Gain 2 Thorns in every fight.'},
  mooncoin:{name:'Moon Coin', art:'🌕', text:'+12 Max HP, heal 12 now.'},
  waxseal:{name:'Wax Seal', art:'🕯️', text:'Brittle you apply is +1.'},
  catbell:{name:'Cat Bell', art:'🐱', text:'Tonics are twice as strong.'},
};
export const TONICS = {
  tonic_fire:{name:'Fire Tonic', art:'🧪', text:'Deal 12 damage to ALL enemies.'},
  tonic_mend:{name:'Mend Tonic', art:'🍶', text:'Heal 14 HP.'},
  tonic_surge:{name:'Surge Tonic', art:'⚡', text:'Gain 2 Energy and draw 2.'},
  tonic_wall:{name:'Wall Tonic', art:'🧱', text:'Gain 16 Block.'},
};
export const KEEPERS = [
  {id:'mira', name:'Mira the Stamper', face:'👩‍✈️', hp:72, gold:60, relic:'brasskey',
   deck:['stamp','stamp','stamp','stamp','lantern','lantern','lantern','oar','ledger','ember'],
   blurb:'Balanced toll-keeper. Starts with the Brass Key: 6 Block every fight. Reliable receipts, steady lantern light.'},
  {id:'otto', name:'Otto the Dredger', face:'🧔', hp:84, gold:40, relic:'ironshoes',
   deck:['stamp','stamp','stamp','lantern','lantern','oar','oar','bucket','rope','ledger'],
   blurb:'A wall of a ferryman. More HP, Iron Shoes thorns, and bucketfuls of Soak to make every hit land harder.'},
  {id:'sable', name:'Sable the Arsonist', face:'🦊', hp:64, gold:85, relic:'emberheart',
   deck:['stamp','stamp','stamp','lantern','lantern','ember','ember','coal','ledger','bribe'],
   blurb:'Pays no toll she cannot burn. Fragile, rich, and every Burn she lights burns one hotter with the Ember Heart.'},
];
export const cardDef = (inst) => {
  const base = CARDS[inst.id];
  if (!inst.up || !base.up) return base;
  return {...base, ...base.up, name: base.name + '+', fx: base.up.fx || base.fx};
};
export const rewardPool = () => Object.keys(CARDS).filter(id => CARDS[id].rarity !== 'starter');
