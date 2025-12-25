// ===================== MONTE CARLO ========================

function monteCarlo(myHand, players, street, iterations, fixedBoard, boardLen) {
  const deck = buildDeck();
  removeCards(deck, [...myHand, ...fixedBoard]);

  let wins = 0;

  for (let i = 0; i < iterations; i++) {
    shuffle(deck);

    // Construir board completo
    const board = fixedBoard.slice();
    const need = 5 - boardLen;
    for (let j = 0; j < need; j++) board.push(deck[j]);

    // Manos de rivales
    let ptr = need;
    const rivals = [];
    for (let p = 0; p < players - 1; p++) {
      rivals.push([deck[ptr], deck[ptr + 1]]);
      ptr += 2;
    }

    // Evaluar mi mano
    const my7 = [...myHand, ...board];
    const myScore = PokerEvaluator.evaluate7(my7);

    // Evaluar rivales
    let best = myScore;
    let iAmBest = true;

    for (const r of rivals) {
      const r7 = [...r, ...board];
      const rScore = PokerEvaluator.evaluate7(r7);

      if (rScore > best) {
        iAmBest = false;
        break;
      }
    }

    if (iAmBest) wins++;
  }

  return wins / iterations;
}

// ===================== UTILIDADES ========================

function buildDeck() {
  const deck = [];
  for (const r of RANKS) {
    for (const s of SUITS) {
      deck.push(r + s);
    }
  }
  return deck;
}

function removeCards(deck, cards) {
  for (const c of cards) {
    const idx = deck.indexOf(c);
    if (idx !== -1) deck.splice(idx, 1);
  }
}

function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = (Math.random() * (i + 1)) | 0;
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
}
