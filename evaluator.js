// ===================== Evaluador 7 cartas con BITMASKS ========================

const RANKS = "23456789TJQKA";
const SUITS = "SHDC";

const RANK_VAL = {};
for (let i = 0; i < 13; i++) RANK_VAL[RANKS[i]] = i;

// Patrones de escalera (bitmasks de 13 bits)
const STRAIGHT_MASKS = [];
for (let i = 0; i <= 8; i++) {
  STRAIGHT_MASKS.push(0b11111 << i);
}
// Rueda A-5
STRAIGHT_MASKS.push((1 << 12) | 0b1111);

// Todas las combinaciones 7-elige-5
const COMB_7_5 = [
  [0,1,2,3,4],[0,1,2,3,5],[0,1,2,3,6],[0,1,2,4,5],[0,1,2,4,6],
  [0,1,2,5,6],[0,1,3,4,5],[0,1,3,4,6],[0,1,3,5,6],[0,1,4,5,6],
  [0,2,3,4,5],[0,2,3,4,6],[0,2,3,5,6],[0,2,4,5,6],[0,3,4,5,6],
  [1,2,3,4,5],[1,2,3,4,6],[1,2,3,5,6],[1,2,4,5,6],[1,3,4,5,6],
  [2,3,4,5,6]
];

// Cuenta bits (popcount)
function popcount(x) {
  let c = 0;
  while (x) { x &= x - 1; c++; }
  return c;
}

// Detectar escalera en bitmask de rangos
function detectStraightMask(mask) {
  for (let i = 0; i < STRAIGHT_MASKS.length; i++) {
    const m = STRAIGHT_MASKS[i];
    if ((mask & m) === m) {
      // high card de la escalera
      if (i === STRAIGHT_MASKS.length - 1) return 3; // rueda
      return i + 4;
    }
  }
  return -1;
}

// Evalúa 5 cartas usando bitmasks
function evaluate5(cards5) {
  let rankMask = 0;
  let suitMask = { S:0, H:0, D:0, C:0 };
  const count = new Array(13).fill(0);

  for (let i = 0; i < 5; i++) {
    const c = cards5[i];
    const r = RANK_VAL[c[0]];
    const s = c[1];

    rankMask |= (1 << r);
    suitMask[s] |= (1 << r);
    count[r]++;
  }

  // Flush?
  let flushSuit = null;
  for (const s of SUITS) {
    if (popcount(suitMask[s]) >= 5) {
      flushSuit = s;
      break;
    }
  }

  // Straight?
  const straightHigh = detectStraightMask(rankMask);
  const isStraight = straightHigh !== -1;

  // Clasificar repeticiones
  const groups = [];
  for (let r = 12; r >= 0; r--) {
    if (count[r] > 0) groups.push([r, count[r]]);
  }
  groups.sort((a,b)=> b[1]-a[1] || b[0]-a[0]);

  const [r0,c0] = groups[0];
  const [r1,c1] = groups[1] || [0,0];

  let type, kickers = [];

  if (isStraight && flushSuit) {
    type = 8;
    kickers = [straightHigh];
  } else if (c0 === 4) {
    type = 7;
    const kicker = groups.find(g=>g[0]!==r0)[0];
    kickers = [r0, kicker];
  } else if (c0 === 3 && c1 === 2) {
    type = 6;
    kickers = [r0, r1];
  } else if (flushSuit) {
    type = 5;
    const ranks = [];
    for (let r = 12; r >= 0; r--) if (suitMask[flushSuit] & (1<<r)) ranks.push(r);
    kickers = ranks.slice(0,5);
  } else if (isStraight) {
    type = 4;
    kickers = [straightHigh];
  } else if (c0 === 3) {
    type = 3;
    const rest = [];
    for (const [rk,cnt] of groups) if (rk!==r0) for (let i=0;i<cnt;i++) rest.push(rk);
    rest.sort((a,b)=>b-a);
    kickers = [r0, rest[0], rest[1]];
  } else if (c0 === 2 && c1 === 2) {
    type = 2;
    const high = Math.max(r0,r1), low = Math.min(r0,r1);
    const kicker = groups.find(g=>g[1]===1)[0];
    kickers = [high, low, kicker];
  } else if (c0 === 2) {
    type = 1;
    const rest = [];
    for (const [rk,cnt] of groups) if (rk!==r0) for (let i=0;i<cnt;i++) rest.push(rk);
    rest.sort((a,b)=>b-a);
    kickers = [r0, ...rest];
  } else {
    type = 0;
    const ranks = [];
    for (let r = 12; r >= 0; r--) if (count[r]>0) ranks.push(r);
    kickers = ranks;
  }

  let kickerScore = 0;
  for (let k of kickers) kickerScore = kickerScore * 13 + k;

  return type * 10000000 + kickerScore;
}

// Evalúa 7 cartas con bitmasks (21 combinaciones)
function evaluate7(cards7) {
  let best = -1;
  const tmp = new Array(5);

  for (const idx of COMB_7_5) {
    tmp[0] = cards7[idx[0]];
    tmp[1] = cards7[idx[1]];
    tmp[2] = cards7[idx[2]];
    tmp[3] = cards7[idx[3]];
    tmp[4] = cards7[idx[4]];
    const val = evaluate5(tmp);
    if (val > best) best = val;
  }
  return best;
}

window.PokerEvaluator = { evaluate7 };
