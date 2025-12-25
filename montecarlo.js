document.getElementById("run").addEventListener("click", () => {
  const out = document.getElementById("output");

  try {
    const myHand = UI.getMyHand();
    const fixedBoard = UI.getBoard();
    const street = UI.getStreet();

    const players = parseInt(document.getElementById("players").value, 10);
    const iterations = parseInt(document.getElementById("iters").value, 10);

    if (players < 2 || players > 9) {
      throw new Error("Jugadores debe estar entre 2 y 9");
    }

    out.textContent = "Simulando...\n";

    setTimeout(() => {
      const t0 = performance.now();

      const eq = monteCarlo(
        myHand,
        players,
        street,
        iterations,
        fixedBoard,
        fixedBoard.length
      );

      const t1 = performance.now();

      out.textContent =
        `Mano: ${myHand.join(" ")}\n` +
        `Board: ${fixedBoard.length ? fixedBoard.join(" ") : "(vacío)"}\n` +
        `Calle: ${street}\n` +
        `Jugadores: ${players}\n` +
        `Iteraciones: ${iterations}\n\n` +
        `Equity: ${(eq * 100).toFixed(2)} %\n` +
        `Tiempo: ${(t1 - t0).toFixed(0)} ms`;

    }, 20);

  } catch (e) {
    out.textContent = "Error: " + e.message;
  }
});
