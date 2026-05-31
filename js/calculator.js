/* ============================================================
   RM AMBIENTAL — Calculadora de pegada de carbono
   Estimativa educativa (fatores médios simplificados).
   ============================================================ */
(function () {
  "use strict";
  const $ = (s) => document.querySelector(s);
  if (!$("#rEmp")) return;

  const rEmp = $("#rEmp"), rEne = $("#rEne"), rKm = $("#rKm");
  const vEmp = $("#vEmp"), vEne = $("#vEne"), vKm = $("#vKm");
  const crTon = $("#crTon"), crGauge = $("#crGauge"), crLevel = $("#crLevel");
  const eqTrees = $("#eqTrees"), eqCars = $("#eqCars");
  let gridFactor = 0.35, segFactor = 1;

  function fmt(n) { return Math.round(n).toLocaleString("pt-BR"); }

  function compute() {
    const emp = +rEmp.value, ene = +rEne.value, km = +rKm.value;
    // fatores simplificados (tCO2e)
    const fromEnergy = ene * 0.12 * gridFactor;      // MWh -> tCO2e (matriz)
    const fromTravel = km * 0.00021 * 1000;          // mil km -> tCO2e
    const fromPeople = emp * 0.9 * segFactor;        // por colaborador (segmento)
    const total = fromEnergy + fromTravel + fromPeople;

    crTon.textContent = fmt(total);
    eqTrees.textContent = fmt(total * 7);            // ~7 árvores/tCO2e
    eqCars.textContent = fmt(total / 4.6);           // ~4.6 tCO2e por carro/ano

    const pct = Math.min((total / 6000) * 100, 100);
    crGauge.style.width = pct + "%";
    crLevel.textContent = total < 800 ? "Impacto baixo" : total < 2500 ? "Impacto moderado" : "Impacto elevado";
  }

  function bindSeg(wrap, set) {
    wrap.addEventListener("click", (e) => {
      const b = e.target.closest("button"); if (!b) return;
      [...wrap.children].forEach(c => c.classList.remove("active"));
      b.classList.add("active"); set(+b.dataset.f); compute();
    });
  }

  rEmp.addEventListener("input", () => { vEmp.textContent = (+rEmp.value).toLocaleString("pt-BR"); compute(); });
  rEne.addEventListener("input", () => { vEne.textContent = (+rEne.value).toLocaleString("pt-BR"); compute(); });
  rKm.addEventListener("input", () => { vKm.textContent = (+rKm.value).toLocaleString("pt-BR"); compute(); });
  bindSeg($("#segGrid"), (f) => gridFactor = f);
  bindSeg($("#segSeg"), (f) => segFactor = f);

  compute();
})();
