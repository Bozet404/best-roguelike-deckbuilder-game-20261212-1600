// Enemies with readable intents, plus canal events.
export const FOES = {
  eel:{name:'Toll Eel', art:'🐍', hp:34, moves:[['atk',7],['atk',9],['buff',2],['atk',11]]},
  crab:{name:'Ledger Crab', art:'🦀', hp:44, moves:[['def',10],['atk',8],['atk',12],['def',8]]},
  heron:{name:'Debt Heron', art:'🦩', hp:38, moves:[['atk',10],['atk',6],['multi',5],['atk',12]]},
  rat:{name:'Cargo Rat', art:'🐀', hp:28, moves:[['atk',6],['multi',4],['atk',9]]},
  frog:{name:'Sluice Frog', art:'🐸', hp:40, moves:[['atk',8],['def',9],['atk',13]]},
  moth:{name:'Lamp Moth', art:'🦋', hp:30, moves:[['buff',2],['atk',8],['atk',10]]},
  turtle:{name:'Vault Turtle', art:'🐢', hp:62, moves:[['def',14],['atk',10],['def',10],['atk',15]]},
  otter:{name:'Smuggler Otter', art:'🦦', hp:46, moves:[['multi',5],['atk',11],['buff',2],['atk',13]]},
  catfish:{name:'Old Catfish', art:'🐟', hp:58, moves:[['atk',12],['atk',9],['multi',6],['def',12]]},
  crane:{name:'Crane Revenant', art:'🕊️', hp:74, moves:[['atk',14],['buff',3],['multi',7],['atk',17]]},
  barge:{name:'Haunted Barge', art:'⛵', hp:88, moves:[['def',16],['atk',15],['multi',6],['atk',19]]},
  keeper:{name:'The Ninth Tollkeeper', art:'👺', hp:138, moves:[['atk',16],['multi',8],['buff',3],['def',18],['atk',24]]},
};
export const ENCOUNTERS = {
  early:[['eel'],['rat','rat'],['crab'],['frog'],['moth','rat'],['heron']],
  mid:[['eel','frog'],['otter'],['catfish'],['heron','moth'],['turtle'],['crab','rat']],
  late:[['crane'],['barge'],['otter','catfish'],['turtle','heron'],['crane','moth']],
  elite:[['barge'],['crane','eel'],['turtle','otter']],
  boss:[['keeper']],
};
export const EVENTS = [
  {art:'🎣', title:'The Fisher of Receipts', text:'An old fisher hauls up a chest of soggy receipts. "One stamp, one secret," she says.',
   choices:[
     {label:'Trade 8 HP for a relic', fx:{hp:-8, relic:1}},
     {label:'Sell her your map for 55 gold', fx:{gold:55}},
     {label:'Help haul nets: heal 10', fx:{heal:10}}]},
  {art:'🛕', title:'Shrine of the Ninth Toll', text:'Nine bells hang silent. The smallest is warm to the touch.',
   choices:[
     {label:'Ring it: upgrade a random card', fx:{upgrade:1}},
     {label:'Leave 40 gold: +8 Max HP', fx:{gold:-40, maxhp:8}},
     {label:'Walk on, untouched', fx:{}}]},
  {art:'🦆', title:'A Duck With a Ledger', text:'The duck audits you. Its arithmetic is, annoyingly, perfect.',
   choices:[
     {label:'Pay the 30 gold fine', fx:{gold:-30}},
     {label:'Argue: gain a rare card, lose 6 HP', fx:{hp:-6, rare:1}},
     {label:'Feed it: remove a card from your deck', fx:{remove:1}}]},
  {art:'🌉', title:'The Sunken Bridge', text:'Half the bridge is under black water. Something glints below.',
   choices:[
     {label:'Dive: 70 gold, lose 9 HP', fx:{gold:70, hp:-9}},
     {label:'Cross carefully: heal 6', fx:{heal:6}},
     {label:'Mark the spot: gain a tonic', fx:{tonic:1}}]},
];
