// ===================== ESTADO =====================

// 7 cartas: { rank: 'A' | null, suit: 'S' | null }
const cardState = Array.from({ length: 7 }, () => ({ rank: null, suit: null }));
let currentSlotIndex = null;

// ===================== ELEMENTOS =====================

const slots = document.querySelectorAll(".slot");

// Creamos el picker en el DOM
const overlay = document.createElement("div");
overlay.className = "picker-overlay hidden";

overlay.innerHTML = `
  <div class="picker-box">
    <h3 class="picker-title">Elige carta</h3>
    <p class="picker-subtitle">Primero rango, luego palo</p>
    <div class="picker-ranks"></div>
    <div class="picker-suits"></div>
    <div class="picker-actions">
      <button class="picker-confirm">Confirmar</button>
      <button class="picker-cancel">Cancelar</button>
    </div>
  </div>
`;

document.body.appendChild(overlay);

const ranksBox = overlay.querySelector(".picker-ranks");
const suitsBox = overlay.querySelector(".picker-suits");
const confirmBtn = overlay.querySelector(".picker-confirm");
const cancelBtn = overlay.querySelector(".picker-cancel");

// ===================== CONSTRUCCIÓN DEL PICKER =====================

const SUIT_SYMBOL = { S: "♠️", H: "♥️", C: "♣️", D: "♦️" };

let selectedRank = null;
let selectedSuit = null;

for (const r of RANKS) {
  const btn = document.createElement("button");
  btn.className = "picker-btn rank";
  btn.textContent = r;
  btn.dataset.rank = r;
  btn.addEventListener("click", () => {
    selectedRank = r;
    ranksBox.querySelectorAll(".picker-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
  });
  ranksBox.appendChild(btn);
}

for (const s of SUITS) {
  const btn = document.createElement("button");
  btn.className = "picker-btn suit";
  btn.textContent = SUIT_SYMBOL[s];
  btn.dataset.suit = s;
  btn.addEventListener("click", () => {
    selectedSuit = s;
    suitsBox.querySelectorAll(".picker-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
  });
  suitsBox.appendChild(btn);
}

// ===================== APERTURA DEL PICKER DESDE LOS SLOTS =====================

slots.forEach(slot => {
  slot.addEventListener("click", () => {
    currentSlotIndex = parseInt(slot.dataset.index, 10);
    openPickerForSlot(currentSlotIndex);
  });
});

function openPickerForSlot(index) {
  selectedRank = null;
  selectedSuit = null;
  ranksBox.querySelectorAll(".picker-btn").forEach(b => b.classList.remove("active"));
  suitsBox.querySelectorAll(".picker-btn").forEach(b => b.classList.remove("active"));
  overlay.classList.remove("hidden");
}

// ===================== CONFIRMAR / CANCELAR =====================

confirmBtn.addEventListener("click", () => {
  if (!selectedRank || !selectedSuit) return;

  const newCard = selectedRank + selectedSuit;

  // Evitar duplicados
  for (let i = 0; i < cardState.length; i++) {
    if (i === currentSlotIndex) continue;
    const c = cardState[i];
    if (c.rank && c.suit && c.rank + c.suit === newCard) {
      alert("Esa carta ya está usada.");
      return;
    }
  }

  cardState[currentSlotIndex] = { rank: selectedRank, suit: selectedSuit };
  renderSlot(currentSlotIndex);
  overlay.classList.add("hidden");
});

cancelBtn.addEventListener("click", () => {
  overlay.classList.add("hidden");
});

function renderSlot(index) {
  const slot = document.querySelector(`.slot[data-index="${index}"]`);
  const { rank, suit } = cardState[index];

  if (rank && suit) {
    slot.textContent = rank + SUIT_SYMBOL[suit];
    slot.classList.add("filled");
  } else {
    slot.textContent = "";
    slot.classList.remove("filled");
  }
}

// ===================== VALIDACIÓN Y API PARA MONTECARLO =====================

function validateCards() {
  const cards = [];
  const rowsUsed = [];

  for (let i = 0; i < cardState.length; i++) {
    const { rank, suit } = cardState[i];
    if (rank && suit) {
      cards.push(rank + suit);
      rowsUsed.push(i);
    }
  }

  if (![2, 5, 6, 7].includes(cards.length)) {
    throw new Error("Debes elegir exactamente 2, 5, 6 o 7 cartas.");
  }

  // deben ser las primeras N sin huecos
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

// ===================== SELECTOR DE JUGADORES =====================

const playerSlots = document.querySelectorAll("#player-slots .mini-slot");
const playersInput = document.getElementById("players");

playerSlots.forEach(slot => {
  slot.addEventListener("click", () => {
    playerSlots.forEach(s => s.classList.remove("active"));
    slot.classList.add("active");
    playersInput.value = slot.dataset.value;
  });
});

// Por defecto seleccionamos 2 jugadores
playerSlots[0].classList.add("active");


// ===================== SELECTOR DE ITERACIONES =====================

const iterSlots = document.querySelectorAll("#iter-slots .mini-slot");
const itersInput = document.getElementById("iters");

iterSlots.forEach(slot => {
  slot.addEventListener("click", () => {
    iterSlots.forEach(s => s.classList.remove("active"));
    slot.classList.add("active");
    itersInput.value = slot.dataset.value;
  });
});

// Por defecto seleccionamos 10K
iterSlots[0].classList.add("active");
