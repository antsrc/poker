document.getElementById("run").addEventListener("click", () => {
  const out = document.getElementById("output");
  const selectedCards = [];
  let valid = true;

  // Recolectar cartas seleccionadas
  const checkboxes = document.querySelectorAll('.card-checkbox:checked');
  checkboxes.forEach(checkbox => {
    selectedCards.push(checkbox.dataset.card);
  });

  // Validar el número de cartas seleccionadas (entre 2 y 7)
  if (selectedCards.length < 2 || selectedCards.length > 7) {
    valid = false;
  }

  // Comprobar si hay cartas repetidas
  const uniqueCards = new Set(selectedCards);
  if (uniqueCards.size !== selectedCards.length) {
    valid = false;
  }

  // Validar que la selección no esté vacía o con cartas repetidas
  if (!valid) {
    out.textContent = "Error: Debes seleccionar entre 2 y 7 cartas diferentes.";
    return;
  }

  // Validar las iteraciones de Monte Carlo
  const iterations = parseInt(document.getElementById("iterations").value, 10);
  if (iterations < 100 || iterations > 1000000) {
    out.textContent = "Error: El número de iteraciones debe estar entre 100 y 1,000,000.";
    return;
  }

  // Mostrar mensaje de simulación en curso
  out.textContent = "Simulando...\n";

  setTimeout(() => {
    const t0 = performance.now();

    // Reemplazar esta línea por la lógica real de Monte Carlo
    const eq = Math.random();  // Simulación de ejemplo

    const t1 = performance.now();

    out.textContent =
      `Cartas seleccionadas: ${selectedCards.join(", ")}\n` +
      `Iteraciones: ${iterations}\n\n` +
      `Equity estimado: ${(eq * 100).toFixed(2)}%\n` +
      `Tiempo de simulación: ${(t1 - t0).toFixed(0)} ms`;

  }, 20);
});
