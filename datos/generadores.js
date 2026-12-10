/* Preguntas de cálculo con números al azar: cada simulacro trae valores nuevos.
   Cada generador devuelve { q, ops, ok, a }: ops[ok] es la correcta; las otras son errores típicos.
   El simulacro mezcla el orden de las opciones. */
(function () {
  const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const de = (lista) => lista[Math.floor(Math.random() * lista.length)];
  const n = (x, d) => { const v = Number(x.toFixed(d === undefined ? 2 : d)); return v.toLocaleString("es-PY", { maximumFractionDigits: d === undefined ? 2 : d }); };
  const gs = (x) => Math.round(x).toLocaleString("es-PY");
  const R3 = Math.sqrt(3);
  /* arma 4 opciones distintas: correcta + 3 distractores (si alguno coincide, se reemplaza por otra variante) */
  function opciones(correcta, distractores, fmt) {
    const vistos = new Set([fmt(correcta)]), ops = [fmt(correcta)];
    for (const d of distractores) { const t = fmt(d); if (!vistos.has(t) && isFinite(d) && d > 0) { vistos.add(t); ops.push(t); } if (ops.length === 4) break; }
    let k = 2;
    while (ops.length < 4) { const t = fmt(correcta * (k % 2 ? 1 + k / 10 : 1 - k / 20)); if (!vistos.has(t)) { vistos.add(t); ops.push(t); } k++; }
    return { ops, ok: 0 };
  }
  const G = [];
  const add = (id, sec, f) => G.push({ id, sec, f });

  add("ohm-i", "cal", () => {
    const V = de([12, 24, 48, 110, 220, 380]), R = de([2, 4, 5, 8, 10, 11, 20, 22, 40, 44, 55, 100]);
    const I = V / R, o = opciones(I, [V * R, R / V, I * 2], (x) => n(x) + " A");
    return Object.assign(o, { q: "Una resistencia de " + R + " Ω se conecta a " + V + " V. ¿Qué corriente circula?",
      a: "Ley de Ohm: I = V / R = " + V + " / " + R + " = <b>" + n(I) + " A</b>." });
  });
  add("ohm-r", "cal", () => {
    const V = de([12, 24, 110, 220, 380]), I = de([0.5, 1, 2, 2.5, 4, 5, 8, 10]);
    const R = V / I, o = opciones(R, [V * I, I / V, R / 2], (x) => n(x) + " Ω");
    return Object.assign(o, { q: "Un aparato conectado a " + V + " V consume " + n(I) + " A. ¿Cuál es su resistencia?",
      a: "R = V / I = " + V + " / " + n(I) + " = <b>" + n(R) + " Ω</b>." });
  });
  add("ohm-v", "cal", () => {
    const I = de([0.5, 1.5, 2, 3, 4, 6, 12]), R = de([3, 5, 8, 10, 12, 15, 20]);
    const V = I * R, o = opciones(V, [I / R, R / I, V * 2], (x) => n(x) + " V");
    return Object.assign(o, { q: "Por una resistencia de " + R + " Ω circulan " + n(I) + " A. ¿Qué tensión hay entre sus extremos?",
      a: "V = I × R = " + n(I) + " × " + R + " = <b>" + n(V) + " V</b>." });
  });
  add("pot-i", "cal", () => {
    const P = de([600, 1000, 1200, 1500, 2000, 2200, 3300, 4400, 5500]), V = 220;
    const I = P / V, o = opciones(I, [P * V / 1000, V / P * 100, P / 380], (x) => n(x, 1) + " A");
    return Object.assign(o, { q: "Un aparato de " + gs(P) + " W funciona en 220 V (monofásico, resistivo). ¿Qué corriente consume?",
      a: "I = P / V = " + gs(P) + " / 220 = <b>" + n(I, 1) + " A</b>." });
  });
  add("pot-vi", "cal", () => {
    const V = de([12, 24, 110, 220]), I = de([2, 3, 5, 8, 10, 15]);
    const P = V * I, o = opciones(P, [V / I, P / 1000 * 100, V + I], (x) => gs(x) + " W");
    return Object.assign(o, { q: "Una carga resistiva conectada a " + V + " V consume " + I + " A. ¿Qué potencia absorbe?",
      a: "P = V × I = " + V + " × " + I + " = <b>" + gs(P) + " W</b>." });
  });
  add("pot-i2r", "cal", () => {
    const I = de([2, 4, 5, 10, 20, 30, 40]), R = de([0.2, 0.5, 1, 2, 5]);
    const P = I * I * R, o = opciones(P, [I * R, I * I / R, 2 * I * R], (x) => n(x) + " W");
    return Object.assign(o, { q: "Por un conductor de " + n(R) + " Ω circulan " + I + " A. ¿Cuánta potencia se pierde en él (en calor)?",
      a: "P = I² × R = " + I + "² × " + n(R) + " = " + (I * I) + " × " + n(R) + " = <b>" + n(P) + " W</b>." });
  });
  add("energia", "cal", () => {
    const P = de([60, 100, 150, 250, 500, 800, 1000, 1200, 1500, 2000]), h = de([2, 3, 4, 5, 6, 8, 10, 12]), d = de([30]);
    const E = P / 1000 * h * d, o = opciones(E, [P * h * d, P / 1000 * h, P * h * d / 100], (x) => n(x, 1) + " kWh");
    return Object.assign(o, { q: "Un aparato de " + gs(P) + " W funciona " + h + " horas por día durante " + d + " días. ¿Cuánta energía consume?",
      a: "E = P × t = " + n(P / 1000, 3) + " kW × (" + h + " h × " + d + ") = " + n(P / 1000, 3) + " × " + h * d + " = <b>" + n(E, 1) + " kWh</b>. (Primero se pasan los W a kW dividiendo entre 1.000.)" });
  });
  add("costo", "com", () => {
    const L1 = r(10000, 40000), c = r(150, 600), L2 = L1 + c, p = de([350, 400, 450, 500, 550]);
    const T = c * p, o = opciones(T, [L2 * p, c * p / 10, c * p * 1.1], (x) => gs(x) + " Gs.");
    return Object.assign(o, { q: "La lectura anterior del medidor fue " + gs(L1) + " kWh y la actual " + gs(L2) + " kWh. Si el kWh cuesta " + p + " Gs., ¿cuánto cuesta la energía consumida (sin impuestos ni cargos)?",
      a: "Consumo = lectura actual − anterior = " + gs(L2) + " − " + gs(L1) + " = " + c + " kWh. Costo = " + c + " × " + p + " = <b>" + gs(T) + " Gs.</b>" });
  });
  add("consumo-lect", "com", () => {
    const L1 = r(1000, 9000), c = r(80, 900), L2 = L1 + c;
    const o = opciones(c, [L1 + L2, L2, c * 30], (x) => gs(x) + " kWh");
    return Object.assign(o, { q: "Un medidor marcaba " + gs(L1) + " kWh el mes pasado y hoy marca " + gs(L2) + " kWh. ¿Cuál fue el consumo del período?",
      a: "Consumo = lectura actual − lectura anterior = " + gs(L2) + " − " + gs(L1) + " = <b>" + gs(c) + " kWh</b>." });
  });
  add("serie", "fun", () => {
    const a = r(2, 30), b = r(2, 30), c = r(2, 30);
    const T = a + b + c, o = opciones(T, [1 / (1 / a + 1 / b + 1 / c), a * b * c / 100, T / 3], (x) => n(x) + " Ω");
    return Object.assign(o, { q: "Tres resistencias de " + a + " Ω, " + b + " Ω y " + c + " Ω se conectan en <b>serie</b>. ¿Cuál es la resistencia total?",
      a: "En serie se suman: R<sub>T</sub> = " + a + " + " + b + " + " + c + " = <b>" + T + " Ω</b>." });
  });
  add("paralelo", "fun", () => {
    const [a, b] = de([[6, 3], [12, 6], [10, 10], [20, 5], [30, 60], [4, 12], [8, 8], [15, 10], [40, 10], [24, 12]]);
    const T = a * b / (a + b), o = opciones(T, [a + b, (a + b) / 2, Math.abs(a - b) || a / 3], (x) => n(x) + " Ω");
    return Object.assign(o, { q: "Dos resistencias de " + a + " Ω y " + b + " Ω se conectan en <b>paralelo</b>. ¿Cuál es la resistencia equivalente?",
      a: "R<sub>T</sub> = R₁·R₂ / (R₁ + R₂) = " + a + "·" + b + " / (" + a + " + " + b + ") = " + a * b + " / " + (a + b) + " = <b>" + n(T) + " Ω</b>. Siempre es menor que la menor de las dos." });
  });
  add("paralelo-iguales", "fun", () => {
    const R = de([100, 120, 240, 440, 484, 600]), k = de([2, 3, 4, 5, 6]);
    const T = R / k, o = opciones(T, [R * k, R, R / (k + 1)], (x) => n(x) + " Ω");
    return Object.assign(o, { q: k + " lámparas iguales de " + R + " Ω cada una se conectan en paralelo. ¿Cuál es la resistencia equivalente?",
      a: "Con n resistencias iguales en paralelo: R<sub>T</sub> = R / n = " + R + " / " + k + " = <b>" + n(T) + " Ω</b>." });
  });
  add("kirchhoff-nudo", "cal", () => {
    const tot = r(10, 60), x1 = r(2, Math.floor(tot / 3)), x2 = r(1, Math.floor(tot / 3));
    const x3 = tot - x1 - x2, o = opciones(x3, [tot + x1 + x2, x1 + x2, tot - x1], (x) => x + " A");
    return Object.assign(o, { q: "A un nudo llegan " + tot + " A y salen tres ramas. Dos llevan " + x1 + " A y " + x2 + " A. ¿Cuánto lleva la tercera?",
      a: "1.ª ley de Kirchhoff: lo que entra = lo que sale. I₃ = " + tot + " − " + x1 + " − " + x2 + " = <b>" + x3 + " A</b>." });
  });
  add("kirchhoff-malla", "cal", () => {
    const V = de([12, 24, 48, 110, 220]), v1 = r(1, Math.floor(V / 2)), v2 = r(1, Math.floor(V / 4));
    const v3 = V - v1 - v2, o = opciones(v3, [V + v1 + v2, v1 + v2, V - v1], (x) => x + " V");
    return Object.assign(o, { q: "Una fuente de " + V + " V alimenta tres resistencias en serie. En dos de ellas se miden " + v1 + " V y " + v2 + " V. ¿Qué tensión hay en la tercera?",
      a: "2.ª ley de Kirchhoff: la suma de las caídas es igual a la tensión de la fuente. V₃ = " + V + " − " + v1 + " − " + v2 + " = <b>" + v3 + " V</b>." });
  });
  add("trif-i", "cal", () => {
    const P = de([5, 7.5, 11, 15, 22, 30, 45, 55]) * 1000, fp = de([0.8, 0.85, 0.9]);
    const I = P / (R3 * 380 * fp), o = opciones(I, [P / (380 * fp), P / (220 * fp), P / (R3 * 380)], (x) => n(x, 1) + " A");
    return Object.assign(o, { q: "Un motor trifásico de " + n(P / 1000, 1) + " kW, 380 V, con factor de potencia " + n(fp) + ". ¿Qué corriente de línea consume (sin considerar el rendimiento)?",
      a: "I = P / (√3 × V × cos φ) = " + gs(P) + " / (1,732 × 380 × " + n(fp) + ") = " + gs(P) + " / " + n(R3 * 380 * fp, 1) + " = <b>" + n(I, 1) + " A</b>." });
  });
  add("trafo-in", "sep", () => {
    const S = de([63, 100, 160, 250, 400, 630]), V = de([380, 23000]);
    const I = S * 1000 / (R3 * V), o = opciones(I, [S * 1000 / V, S * 1000 / (R3 * (V === 380 ? 23000 : 380)), I * R3], (x) => n(x, 1) + " A");
    return Object.assign(o, { q: "Un transformador trifásico de distribución de " + S + " kVA, 23 kV / 380 V. ¿Cuál es su corriente nominal del lado de " + (V === 380 ? "380 V" : "23 kV") + "?",
      a: "I = S / (√3 × V) = " + gs(S * 1000) + " / (1,732 × " + gs(V) + ") = <b>" + n(I, 1) + " A</b>." });
  });
  add("tri-s", "cal", () => {
    const [P, Q] = de([[30, 40], [60, 80], [80, 60], [120, 90], [40, 30], [90, 120], [150, 200], [200, 150]]);
    const S = Math.sqrt(P * P + Q * Q), o = opciones(S, [P + Q, Math.abs(P - Q) || P / 2, P * Q / 100], (x) => n(x) + " kVA");
    return Object.assign(o, { q: "Una instalación consume " + P + " kW de potencia activa y " + Q + " kVAr de reactiva. ¿Cuál es la potencia aparente?",
      a: "Triángulo de potencias: S = √(P² + Q²) = √(" + P * P + " + " + Q * Q + ") = <b>" + n(S) + " kVA</b>. Factor de potencia = P/S = " + n(P / S) + "." });
  });
  add("fp", "cal", () => {
    const S = de([50, 100, 125, 200, 250]), fp = de([0.7, 0.75, 0.8, 0.85, 0.9, 0.95]);
    const P = S * fp, o = opciones(fp, [S / P + 0.1, 1 - fp + 0.05, Math.min(0.99, fp + 0.1)], (x) => n(x));
    return Object.assign(o, { q: "Una carga absorbe " + n(P, 1) + " kW con una potencia aparente de " + S + " kVA. ¿Cuál es su factor de potencia?",
      a: "fp = cos φ = P / S = " + n(P, 1) + " / " + S + " = <b>" + n(fp) + "</b>." });
  });
  add("frecuencia", "fun", () => {
    const f = de([50, 60, 25, 100, 400]);
    const T = 1000 / f, o = opciones(T, [f / 1000 * 100, 1000 * f / 100, T * 2], (x) => n(x) + " ms");
    return Object.assign(o, { q: "¿Cuál es el período de una corriente alterna de " + f + " Hz?",
      a: "T = 1 / f = 1 / " + f + " s = <b>" + n(T) + " ms</b>." + (f === 50 ? " Es la frecuencia del Paraguay." : "") });
  });
  add("tension-linea", "fun", () => {
    const Vf = de([127, 220, 230, 13200, 7620]);
    const VL = Vf * R3, o = opciones(VL, [Vf * 2, Vf / R3, Vf * 3], (x) => gs(x) + " V");
    return Object.assign(o, { q: "En un sistema trifásico en estrella, la tensión entre fase y neutro es " + gs(Vf) + " V. ¿Cuál es aproximadamente la tensión entre fases?",
      a: "V<sub>línea</sub> = √3 × V<sub>fase</sub> = 1,732 × " + gs(Vf) + " ≈ <b>" + gs(VL) + " V</b>." });
  });
  add("rendimiento", "cal", () => {
    const Pu = de([4, 7.5, 10, 15, 18, 30]), eta = de([0.8, 0.85, 0.88, 0.9, 0.92]);
    const Pa = Pu / eta, o = opciones(Pa, [Pu * eta, Pu + eta, Pa * eta * eta], (x) => n(x) + " kW");
    return Object.assign(o, { q: "Un motor entrega " + n(Pu, 1) + " kW en el eje con un rendimiento de " + Math.round(eta * 100) + " %. ¿Qué potencia eléctrica absorbe de la red?",
      a: "η = P<sub>útil</sub> / P<sub>absorbida</sub> → P<sub>absorbida</sub> = " + n(Pu, 1) + " / " + n(eta) + " = <b>" + n(Pa) + " kW</b>." });
  });
  add("trafo-rel", "sep", () => {
    const [V1, V2] = de([[220, 12], [220, 24], [380, 220], [23000, 380], [13200, 220], [66000, 23000]]), I2 = de([2, 5, 10, 20, 50, 100]);
    const I1 = I2 * V2 / V1, o = opciones(I1, [I2 * V1 / V2, I2, I2 * V2 / V1 * 10], (x) => n(x, 3) + " A");
    return Object.assign(o, { q: "Un transformador ideal de " + gs(V1) + " V / " + gs(V2) + " V entrega " + I2 + " A en el secundario. ¿Qué corriente toma del primario?",
      a: "En un transformador ideal V₁·I₁ = V₂·I₂ → I₁ = I₂ × V₂ / V₁ = " + I2 + " × " + gs(V2) + " / " + gs(V1) + " = <b>" + n(I1, 3) + " A</b>. Del lado de mayor tensión circula menos corriente." });
  });
  add("caida", "dis", () => {
    const I = de([10, 15, 20, 25, 32, 40]), R = de([0.1, 0.2, 0.25, 0.3, 0.4, 0.5]);
    const dV = I * R, V2 = 220 - dV, o = opciones(V2, [220 + dV, 220 - dV * 2, dV], (x) => n(x, 1) + " V");
    return Object.assign(o, { q: "Un circuito monofásico de 220 V alimenta una carga de " + I + " A. La resistencia total de los conductores (ida y vuelta) es " + n(R) + " Ω. ¿Qué tensión llega a la carga?",
      a: "Caída en los conductores: ΔV = I × R = " + I + " × " + n(R) + " = " + n(dV, 1) + " V. Tensión en la carga = 220 − " + n(dV, 1) + " = <b>" + n(V2, 1) + " V</b> (" + n(dV / 220 * 100, 1) + " % de caída)." });
  });
  add("cable-r", "fun", () => {
    const L = de([50, 100, 150, 200, 300]), Sx = de([1.5, 2.5, 4, 6, 10]), rho = 0.0178;
    const R = rho * L / Sx, o = opciones(R, [rho * Sx / L * 1000, rho * L * Sx, R * 10], (x) => n(x, 3) + " Ω");
    return Object.assign(o, { q: "¿Qué resistencia tiene un conductor de cobre (ρ = 0,0178 Ω·mm²/m) de " + L + " m de largo y " + n(Sx, 1) + " mm² de sección?",
      a: "R = ρ × L / S = 0,0178 × " + L + " / " + n(Sx, 1) + " = <b>" + n(R, 3) + " Ω</b>." });
  });
  add("tc", "med", () => {
    const [Ip, Is] = de([[100, 5], [200, 5], [300, 5], [400, 5], [600, 5], [800, 5], [1000, 5]]), x = de([0.4, 0.5, 0.6, 0.75, 0.8, 0.9]);
    const Iprim = Ip * x, Isec = Iprim * Is / Ip, o = opciones(Isec, [Iprim, Iprim / Is, Is - Isec + 0.3], (x2) => n(x2, 2) + " A");
    return Object.assign(o, { q: "Un transformador de corriente de relación " + Ip + "/" + Is + " A tiene " + gs(Iprim) + " A en el primario. ¿Cuánto circula por el secundario (por el amperímetro)?",
      a: "I<sub>sec</sub> = I<sub>prim</sub> × " + Is + " / " + Ip + " = " + gs(Iprim) + " × " + Is + " / " + Ip + " = <b>" + n(Isec, 2) + " A</b>." });
  });
  add("factor-demanda", "com", () => {
    const Pi = de([6, 8, 10, 12, 15, 20]), Dm = Pi * de([0.4, 0.5, 0.6, 0.7, 0.75]);
    const fd = Dm / Pi, o = opciones(fd, [Pi / Dm, fd + 0.15, 1 - fd + 0.05], (x) => n(x));
    return Object.assign(o, { q: "Una vivienda tiene " + Pi + " kW de potencia instalada y su demanda máxima medida fue " + n(Dm, 1) + " kW. ¿Cuál es el factor de demanda?",
      a: "Factor de demanda = demanda máxima / potencia instalada = " + n(Dm, 1) + " / " + Pi + " = <b>" + n(fd) + "</b>. Es menor que 1 porque nunca se usan todos los aparatos a la vez." });
  });
  add("kva-motor", "cal", () => {
    const P = de([20, 40, 60, 80, 100]), fp = de([0.8, 0.85, 0.9]);
    const S = P / fp, o = opciones(S, [P * fp, P + fp * 10, S * 1.732], (x) => n(x, 1) + " kVA");
    return Object.assign(o, { q: "Un taller tiene una carga de " + P + " kW con factor de potencia " + n(fp) + ". ¿Qué potencia aparente debe tener, como mínimo, el transformador que lo alimenta?",
      a: "S = P / cos φ = " + P + " / " + n(fp) + " = <b>" + n(S, 1) + " kVA</b>. Los transformadores se dimensionan por potencia aparente." });
  });
  window.GENERADORES = G;
})();
