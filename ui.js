// ===================== CONFIG (solo para la UI) =====================

// OJO: nombres distintos a los de evaluator.js para evitar conflicto
const UI_RANKS = "23456789TJQKA";
const UI_SUITS = "SHDC";

const UI_SUIT_SYMBOL = {
  S: "♠️",
  H: "♥️",
  C: "♣️",
  D: "♦️"
};

// Estado de las 7 cartas
const cardState = Array.from({ length: 7 }, () => ({ rank: null, suit: null }));

// ===================== CREAR UI =====================

function createCardRows() {
  const container = document.getElementById("card-rows");

  for (let i = 0; i < 7; i++) {
    const row = document.createElement("div");
    row.className = "card-row";
    row.dataset.index = i;

    const label = document.createElement("div");
    label.className = "card-row-label";
    label.textContent = i < 2 ? `Carta ${i+1} (mano)` : `Carta ${i+1} (board)`;
    row.appendChild(label);

    // Ranks
    const rankGroup = document.createElement("div");
    rankGroup.className = "btn-group";

    for (const r of UI_RANKS) {
      const btn = document.createElement("button");
      btn.className = "card-btn";
      btn.textContent = r;
      btn.dataset.rank = r;
      btn.onclick = () => selectRank(i, r, btn, rankGroup);
      rankGroup.appendChild(btn);
    }

    // Suits
    const suitGroup = document.createElement("div");
    suitGroup.className = "btn-group";

    for (const s of UI_SUITS) {
      const btn = document.createElement("button");
      btn.className = "card-btn";
      btn.textContent = UI_SUIT_SYMBOL[s];
      btn.dataset.suit = s;
      btn.onclick = () => selectSuit(i, s, btn, suitGroup);
      suitGroup.appendChild(btn);
    }

    row.appendChild(rankGroup);
    row.appendChild(suitGroup);
    container.appendChild(row);
  }
}

createCardRows();

// ===================== SELECCIÓN =====================

function clearActive(group) {
  group.querySelectorAll(".card-btn.active").forEach(b => b.classList.remove("active"));
}

function selectRank(row, rank, btn, group) {
  clearActive(group);
  btn.classList.add("active");
  cardState[row].rank = rank;
}

function selectSuit(row, suit, btn, group) {
  clearActive(group);
  btn.classList.add("active");
  cardState[row].suit = suit;
}

// ===================== VALIDACIÓN =====================

function getSelectedCards() {
  const cards = [];
  const rowsUsed = [];

  for (let i = 0; i < 7; i++) {
    const { rank, suit } = cardState[i];
    if (rank && suit) {
      cards.push(rank + suit);
      rowsUsed.push(i);
    }
  }

  return { cards, rowsUsed };
}

function validateCards() {
  const { cards, rowsUsed } = getSelectedCards();

  if (![2, 5, 6, 7].includes(cards.length)) {
    throw new Error("Debes elegir 2, 5, 6 o 7 cartas.");
  }

  for (let i = 0; i < cards.length; i++) {
    if (!rowsUsed.includes(i)) {
      throw new Error("Las cartas deben ser las primeras filas sin huecos.");
    }
  }

  const set = new Set(cards);
  if (set.size !== cards.length) {
    throw new Error("No puedes repetir cartas.");
  }

  return cards;
}

// ===================== API PARA MONTECARLO =====================

window.UI = {
  getMyHand() {
    const cards = validateCards();
    return cards.slice(0, 2);
  },
  getBoard() {
    const cards = validateCards();
    return cards.slice(2);
  },
  getStreet() {
    return this.getBoard().length;
  }
};
