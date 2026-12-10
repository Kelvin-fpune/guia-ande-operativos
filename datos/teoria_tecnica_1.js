TEORIA.push({
id: "t-tec", titulo: "Conocimientos técnicos", color: "#c2410c", ejercicios: "fun",
intro: `Teoría para la <b>prueba de competencias técnicas (hasta 30 puntos)</b>, siguiendo los 7 puntos del temario oficial (Acta 01/2026, "todos los cargos convocados"): fundamentos de electricidad, leyes y cálculos, seguridad, mediciones, sistemas de potencia, distribución y comercialización. Cada tema trae definiciones, fórmulas y ejemplos resueltos. La prueba puede tener <b>preguntas conceptuales, identificación de equipos y magnitudes, situaciones prácticas y cálculos básicos</b> de tensión, corriente, resistencia, potencia y energía: practicá los cálculos con la calculadora. Al terminar cada tema, marcalo como leído.`,
temas: [

{id:"tt-01", titulo:"1. Magnitudes eléctricas y unidades", html:`
<div class="def">La electricidad es el movimiento ordenado de cargas eléctricas (electrones) por un conductor. Para describirla se usan cinco magnitudes: <b>tensión, corriente, resistencia, potencia y energía</b>.</div>
<table>
<tr><th>Magnitud</th><th>Símbolo</th><th>Unidad</th><th>Qué es</th></tr>
<tr><td>Tensión (diferencia de potencial)</td><td>V o U</td><td><b>volt (V)</b></td><td>El "empuje" que mueve las cargas entre dos puntos. Se mide <b>entre dos puntos</b>.</td></tr>
<tr><td>Corriente (intensidad)</td><td>I</td><td><b>ampere (A)</b></td><td>Cantidad de carga que pasa por un conductor en cada segundo: 1 A = 1 coulomb por segundo. Se mide <b>a través</b> del conductor.</td></tr>
<tr><td>Resistencia</td><td>R</td><td><b>ohm (Ω)</b></td><td>Oposición que presenta un material al paso de la corriente.</td></tr>
<tr><td>Potencia</td><td>P</td><td><b>watt (W)</b>, kilowatt (kW)</td><td>Rapidez con que se consume o se entrega energía: energía por segundo.</td></tr>
<tr><td>Energía</td><td>E</td><td>joule (J); en electricidad <b>kilowatt-hora (kWh)</b></td><td>Trabajo realizado: potencia × tiempo. Es lo que mide el medidor y lo que se factura.</td></tr>
</table>
<h4>Comparación con el agua (para entender)</h4>
<ul><li><b>Tensión</b> = presión del agua (la diferencia de altura entre dos tanques).</li>
<li><b>Corriente</b> = caudal (litros por segundo que pasan por el caño).</li>
<li><b>Resistencia</b> = lo angosto del caño: cuanto más angosto, menos caudal con la misma presión.</li></ul>
<h4>Múltiplos y submúltiplos</h4>
<table><tr><th>Prefijo</th><th>Símbolo</th><th>Factor</th><th>Ejemplo</th></tr>
<tr><td>mega</td><td>M</td><td>× 1.000.000 (10⁶)</td><td>14.000 MW (Itaipú) · 2 MΩ</td></tr>
<tr><td>kilo</td><td>k</td><td>× 1.000 (10³)</td><td>23 kV = 23.000 V · 5 kW = 5.000 W</td></tr>
<tr><td>mili</td><td>m</td><td>÷ 1.000 (10⁻³)</td><td>30 mA = 0,030 A</td></tr>
<tr><td>micro</td><td>µ</td><td>÷ 1.000.000 (10⁻⁶)</td><td>50 µΩ (resistencia de contactos)</td></tr></table>
<div class="tip"><b>Ojo con kW y kWh:</b> el <b>kW</b> es potencia (cuánto "tira" un aparato en un instante); el <b>kWh</b> es energía (cuánto consumió durante un tiempo). Una plancha de 1 kW encendida 3 horas consume 3 kWh.</div>
<h4>Conductores y aislantes</h4>
<ul><li><b>Conductores</b>: dejan pasar la corriente con facilidad (cobre, aluminio, plata). En redes se usan cobre y aluminio (más liviano y barato).</li>
<li><b>Aislantes</b>: casi no dejan pasar la corriente (porcelana, vidrio, goma, PVC, polietileno, aire seco, aceite de transformador).</li></ul>
<h4>Resistencia de un conductor</h4>
<div class="form">R = ρ · L / S</div>
<p>ρ (rho) = resistividad del material (Ω·mm²/m) · L = largo (m) · S = sección (mm²). Más largo → más resistencia; más grueso → menos resistencia. Cobre: ρ ≈ 0,0178 Ω·mm²/m; aluminio: ρ ≈ 0,028 Ω·mm²/m. La resistencia de los metales <b>aumenta con la temperatura</b>.</p>
<div class="ej"><b>Ejemplo:</b> 100 m de cable de cobre de 2,5 mm². R = 0,0178 × 100 / 2,5 = <b>0,71 Ω</b>.</div>`},

{id:"tt-02", titulo:"2. Corriente continua, corriente alterna y frecuencia", html:`
<h4>Corriente continua (CC)</h4>
<div class="def">La <b>corriente continua</b> circula siempre en el <b>mismo sentido</b> y con valor constante. Tiene polaridad: polo positivo (+) y negativo (−).</div>
<p>Ejemplos: pilas, baterías, paneles solares, cargadores. En las subestaciones, los <b>bancos de baterías de 110/125 V CC</b> alimentan las protecciones, el control y las bobinas de apertura de los interruptores: funcionan aunque falte la corriente alterna.</p>
<h4>Corriente alterna (CA)</h4>
<div class="def">La <b>corriente alterna</b> cambia de sentido periódicamente: la tensión sube, baja, se invierte y vuelve a empezar, siguiendo una <b>onda senoidal</b>.</div>
<p>Es la que se genera en las centrales y llega a los hogares. Se usa porque su tensión se puede <b>subir y bajar fácilmente con transformadores</b>: se transmite en alta tensión (menos corriente, menos pérdidas) y se baja para el consumo.</p>
<h4>Frecuencia y período</h4>
<div class="form">f = 1 / T · · · T = 1 / f</div>
<ul><li><b>Frecuencia (f)</b>: cantidad de ciclos completos por segundo. Unidad: <b>hertz (Hz)</b>.</li>
<li><b>Período (T)</b>: tiempo que dura un ciclo, en segundos.</li>
<li>En el Paraguay la frecuencia es <b>50 Hz</b> → T = 1/50 = 0,02 s = <b>20 ms</b>. La corriente cambia de sentido 100 veces por segundo.</li>
<li>En Brasil y EE.UU. es 60 Hz (por eso Itaipú tiene 10 unidades de 50 Hz y 10 de 60 Hz).</li></ul>
<h4>Valor eficaz y valor pico</h4>
<div class="form">V<sub>pico</sub> = V<sub>eficaz</sub> × √2 ≈ V<sub>eficaz</sub> × 1,414</div>
<p>Los 220 V de un tomacorriente son el <b>valor eficaz</b> (RMS): la CA de 220 V eficaces produce el mismo calor que una CC de 220 V. El valor máximo de la onda es 220 × 1,414 ≈ <b>311 V</b>. Los voltímetros y amperímetros de CA indican valores eficaces.</p>
<h4>Diferencias CC – CA</h4>
<table><tr><th></th><th>CC</th><th>CA</th></tr>
<tr><td>Sentido</td><td>Constante</td><td>Se invierte periódicamente</td></tr>
<tr><td>Frecuencia</td><td>0 Hz</td><td>50 Hz en Paraguay</td></tr>
<tr><td>Transformación de tensión</td><td>No con transformadores</td><td>Sí, con transformadores</td></tr>
<tr><td>Fuentes típicas</td><td>Pilas, baterías, rectificadores</td><td>Generadores de las centrales, red</td></tr>
<tr><td>Uso típico</td><td>Electrónica, control y protección, baterías</td><td>Transmisión, distribución, hogares e industria</td></tr></table>
<div class="tip">En CA, además de la resistencia, aparecen la <b>reactancia inductiva</b> (bobinas, motores, transformadores) y la <b>capacitiva</b> (capacitores, cables largos). Por eso en CA hay potencia activa, reactiva y aparente (tema 7).</div>`},

{id:"tt-03", titulo:"3. Circuitos en serie y en paralelo", html:`
<div class="def">Un <b>circuito eléctrico</b> es un camino cerrado formado por una <b>fuente</b> (da la tensión), <b>conductores</b>, una <b>carga</b> (consume: lámpara, motor, resistencia) y normalmente un elemento de <b>maniobra</b> (interruptor) y de <b>protección</b> (fusible, disyuntor).</div>
<h4>Circuito en serie</h4>
<p>Los elementos van uno detrás del otro: hay <b>un solo camino</b>.</p>
<ul><li>La <b>corriente es la misma</b> en todos los elementos.</li>
<li>La <b>tensión se reparte</b>: V = V₁ + V₂ + V₃.</li>
<li>Resistencia total: <b>R<sub>T</sub> = R₁ + R₂ + R₃</b> (siempre mayor que la mayor).</li>
<li>Si un elemento se abre (se quema una lámpara), <b>se corta todo</b> el circuito.</li></ul>
<div class="ej"><b>Ejemplo:</b> 3 resistencias de 10, 20 y 30 Ω en serie con 120 V. R<sub>T</sub> = 60 Ω → I = 120/60 = 2 A. Tensiones: 20 V, 40 V y 60 V (suman 120 V).</div>
<h4>Circuito en paralelo</h4>
<p>Los elementos se conectan a los <b>mismos dos puntos</b>: hay varios caminos.</p>
<ul><li>La <b>tensión es la misma</b> en todos los elementos.</li>
<li>La <b>corriente se reparte</b>: I = I₁ + I₂ + I₃.</li>
<li>Resistencia total: <b>1/R<sub>T</sub> = 1/R₁ + 1/R₂ + 1/R₃</b> (siempre menor que la menor).</li>
<li>Para dos resistencias: <b>R<sub>T</sub> = R₁·R₂ / (R₁ + R₂)</b>. Para n resistencias iguales: R<sub>T</sub> = R/n.</li>
<li>Si un elemento se abre, <b>los demás siguen funcionando</b>. Así se conectan las cargas de una casa: todas reciben 220 V.</li></ul>
<div class="ej"><b>Ejemplo:</b> 6 Ω y 3 Ω en paralelo con 12 V. R<sub>T</sub> = 6·3/(6+3) = 2 Ω. I₁ = 12/6 = 2 A, I₂ = 12/3 = 4 A, I = 6 A (= 12/2 ✓).</div>
<h4>Circuito mixto</h4>
<p>Combina serie y paralelo. Se resuelve por partes: primero se reducen los paralelos, después se suman las series.</p>
<div class="ej"><b>Ejemplo:</b> R₁ = 4 Ω en serie con un paralelo de 6 Ω y 12 Ω, alimentado con 24 V.<br>Paralelo: 6·12/18 = 4 Ω → R<sub>T</sub> = 4 + 4 = 8 Ω → I = 24/8 = 3 A.<br>V en R₁ = 3 × 4 = 12 V; V en el paralelo = 12 V → I₆ = 2 A, I₁₂ = 1 A.</div>
<h4>Cortocircuito y circuito abierto</h4>
<ul><li><b>Cortocircuito</b>: dos puntos de distinta tensión se unen con resistencia casi nula → la corriente sube muchísimo. Lo deben despejar las protecciones (fusible, disyuntor, interruptor).</li>
<li><b>Circuito abierto</b>: el camino está cortado → no circula corriente (I = 0), aunque haya tensión.</li>
<li><b>Sobrecarga</b>: circula más corriente que la nominal, sin llegar a un cortocircuito (demasiados aparatos en un circuito). Calienta los conductores.</li></ul>`},

{id:"tt-04", titulo:"4. Sistemas monofásicos y trifásicos", html:`
<div class="def">Un sistema <b>monofásico</b> usa una tensión alterna (una fase y un neutro, o dos fases). Un sistema <b>trifásico</b> usa tres tensiones alternas iguales, desfasadas <b>120°</b> entre sí (fases R, S y T, o L1, L2 y L3).</div>
<h4>Por qué trifásico</h4>
<ul><li>Transmite más potencia con menos material de conductor.</li>
<li>Los <b>motores trifásicos</b> arrancan solos y giran parejo; son más simples y robustos.</li>
<li>La generación, transmisión y distribución principal son trifásicas.</li></ul>
<h4>Tensión de fase y tensión de línea</h4>
<div class="form">V<sub>línea</sub> = √3 × V<sub>fase</sub> ≈ 1,732 × V<sub>fase</sub></div>
<ul><li><b>Tensión de línea</b> (entre fases): 380 V en BT; 23 kV en MT.</li>
<li><b>Tensión de fase</b> (entre fase y neutro): 380/√3 = <b>220 V</b> en BT; 23.000/√3 ≈ <b>13,2 kV</b> en MT (líneas monofásicas rurales de la ANDE).</li></ul>
<h4>Conexión estrella (Y) y triángulo (Δ)</h4>
<table><tr><th></th><th>Estrella (Y)</th><th>Triángulo (Δ)</th></tr>
<tr><td>Neutro</td><td>Tiene punto común (neutro)</td><td>No tiene neutro</td></tr>
<tr><td>Tensiones</td><td>V<sub>L</sub> = √3 · V<sub>F</sub></td><td>V<sub>L</sub> = V<sub>F</sub></td></tr>
<tr><td>Corrientes</td><td>I<sub>L</sub> = I<sub>F</sub></td><td>I<sub>L</sub> = √3 · I<sub>F</sub></td></tr>
<tr><td>Uso típico</td><td>Secundario de BT 380/220 V (4 hilos)</td><td>Primario de transformadores de distribución, motores</td></tr></table>
<h4>Fórmulas de potencia</h4>
<table><tr><th>Sistema</th><th>Potencia activa</th><th>Corriente</th></tr>
<tr><td>Monofásico</td><td>P = V · I · cos φ</td><td>I = P / (V · cos φ)</td></tr>
<tr><td>Trifásico</td><td>P = √3 · V<sub>L</sub> · I<sub>L</sub> · cos φ</td><td>I = P / (√3 · V<sub>L</sub> · cos φ)</td></tr></table>
<div class="ej"><b>Ejemplo:</b> un motor trifásico de 15 kW, 380 V, cos φ = 0,85. I = 15.000 / (1,732 × 380 × 0,85) = 15.000 / 559,4 ≈ <b>26,8 A</b>.<br>La misma potencia en monofásico 220 V: I = 15.000 / (220 × 0,85) ≈ 80 A: tres veces más corriente.</div>
<h4>Carga equilibrada</h4>
<p>Si las tres fases llevan la misma corriente, por el neutro no circula corriente. Por eso se reparten las cargas monofásicas entre las tres fases. Un gran <b>desequilibrio</b> sobrecarga una fase, aumenta la corriente del neutro y las pérdidas.</p>
<div class="tip">Secuencia de fases: el orden en que las fases alcanzan su máximo (R-S-T). Si se invierten dos fases, un motor trifásico <b>gira al revés</b>.</div>`},

{id:"tt-05", titulo:"5. Ley de Ohm, potencia y energía", html:`
<h4>Ley de Ohm</h4>
<div class="def">La corriente que circula por una resistencia es <b>directamente proporcional a la tensión</b> e <b>inversamente proporcional a la resistencia</b>.</div>
<div class="form">V = I × R · · · I = V / R · · · R = V / I</div>
<p>Truco del triángulo: V arriba; I y R abajo. Se tapa lo que se busca: V = I·R (están "al lado"); I = V/R; R = V/I.</p>
<div class="ej"><b>Ejemplos:</b><br>a) Una resistencia de 44 Ω conectada a 220 V: I = 220/44 = <b>5 A</b>.<br>b) Por una lámpara pasan 0,5 A con 220 V: R = 220/0,5 = <b>440 Ω</b>.<br>c) Por una resistencia de 8 Ω circulan 3 A: V = 3 × 8 = <b>24 V</b>.</div>
<h4>Potencia eléctrica</h4>
<div class="form">P = V × I = I² × R = V² / R</div>
<ul><li>Unidad: <b>watt (W)</b>. 1 kW = 1.000 W. (En motores aún se usa el HP o CV: 1 HP ≈ 746 W; 1 CV ≈ 736 W.)</li>
<li>La potencia que se pierde en un conductor es I²·R: si la corriente se duplica, las pérdidas se <b>cuadruplican</b>. Por eso se transmite en alta tensión.</li></ul>
<div class="ej"><b>Ejemplo:</b> una ducha de 5.500 W en 220 V: I = P/V = 5.500/220 = <b>25 A</b>; su resistencia es R = V²/P = 220²/5.500 = <b>8,8 Ω</b>.</div>
<h4>Energía y consumo</h4>
<div class="form">E (kWh) = P (kW) × t (h)</div>
<ul><li>Pasar W a kW: dividir entre 1.000. Pasar minutos a horas: dividir entre 60.</li>
<li>Consumo mensual = potencia × horas por día × días.</li>
<li>Costo = energía (kWh) × precio por kWh.</li></ul>
<div class="ej"><b>Ejemplo:</b> una heladera de 150 W funciona en promedio 10 h por día. Por día: 0,15 kW × 10 h = 1,5 kWh. Por mes (30 días): <b>45 kWh</b>. Si el kWh costara 500 Gs., serían 45 × 500 = <b>22.500 Gs.</b></div>
<div class="ej"><b>Ejemplo:</b> un aire acondicionado de 1.200 W encendido 8 h por día durante 30 días: 1,2 × 8 × 30 = <b>288 kWh</b>.</div>
<div class="tip">Rendimiento: η = P<sub>útil</sub> / P<sub>absorbida</sub>. Un motor que absorbe 10 kW y entrega 8,5 kW en el eje tiene η = 85 %; los 1,5 kW restantes son pérdidas (calor).</div>`},

{id:"tt-06", titulo:"6. Leyes de Kirchhoff", html:`
<h4>1.ª ley: ley de los nudos (de las corrientes)</h4>
<div class="def">En un <b>nudo</b> (punto donde se unen tres o más conductores), la suma de las corrientes que <b>entran</b> es igual a la suma de las corrientes que <b>salen</b>. Σ I<sub>entrantes</sub> = Σ I<sub>salientes</sub>.</div>
<p>La carga no se acumula ni desaparece: lo que llega a un punto tiene que salir. Es la base del circuito en paralelo.</p>
<div class="ej"><b>Ejemplo:</b> a un nudo entran 10 A y salen dos ramas: una lleva 4 A. La otra lleva 10 − 4 = <b>6 A</b>.</div>
<div class="ej"><b>Aplicación:</b> en una casa, la corriente que entra por el medidor es la suma de las corrientes de todos los circuitos encendidos. Con una lámpara de 0,5 A, una heladera de 1,5 A y una ducha de 25 A: 27 A.</div>
<h4>2.ª ley: ley de las mallas (de las tensiones)</h4>
<div class="def">En cualquier camino cerrado (<b>malla</b>), la suma de las subidas de tensión (fuentes) es igual a la suma de las caídas de tensión (en las resistencias). Σ V<sub>fuentes</sub> = Σ I·R.</div>
<p>Es la base del circuito en serie: la tensión de la fuente se reparte entre las cargas.</p>
<div class="ej"><b>Ejemplo:</b> una fuente de 24 V alimenta dos resistencias en serie. En la primera se miden 9 V. En la segunda hay 24 − 9 = <b>15 V</b>.</div>
<h4>Caída de tensión en un alimentador</h4>
<p>Una aplicación práctica de la 2.ª ley: la tensión que llega a la carga es la de la fuente menos lo que "se pierde" en los conductores.</p>
<div class="ej"><b>Ejemplo:</b> un circuito monofásico de 220 V alimenta 20 A por un cable cuya resistencia total (ida y vuelta) es 0,4 Ω. Caída = 20 × 0,4 = 8 V → a la carga llegan 220 − 8 = <b>212 V</b> (3,6 % de caída).</div>
<div class="tip">Para resolver circuitos más complejos se plantean las dos leyes y se arma un sistema de ecuaciones. En la prueba basta con aplicarlas a casos simples: sumar corrientes en un nudo o tensiones en una malla.</div>`},

{id:"tt-07", titulo:"7. Potencia activa, reactiva y aparente. Factor de potencia", html:`
<p>En corriente alterna, los motores, transformadores y balastos necesitan además de la energía útil una energía para crear su <b>campo magnético</b>. Por eso hay tres potencias.</p>
<table><tr><th>Potencia</th><th>Símbolo</th><th>Unidad</th><th>Qué representa</th></tr>
<tr><td><b>Activa</b> (real)</td><td>P</td><td>watt (W), kW</td><td>La que se transforma en trabajo útil: calor, luz, movimiento. La que mide el medidor de kWh.</td></tr>
<tr><td><b>Reactiva</b></td><td>Q</td><td>volt-ampere reactivo (VAr), kVAr</td><td>La que va y viene entre la red y los campos magnéticos (inductiva) o eléctricos (capacitiva). No produce trabajo pero ocupa la red.</td></tr>
<tr><td><b>Aparente</b></td><td>S</td><td>volt-ampere (VA), kVA</td><td>La total que entrega la red: S = V·I. Con ella se dimensionan transformadores, cables y generadores.</td></tr></table>
<h4>Triángulo de potencias</h4>
<div class="form">S² = P² + Q² · · · S = √(P² + Q²)<br>P = S · cos φ · · · Q = S · sen φ</div>
<h4>Factor de potencia</h4>
<div class="form">fp = cos φ = P / S</div>
<ul><li>Va de 0 a 1. Indica qué parte de la potencia aparente se aprovecha como activa.</li>
<li>Resistencias puras (ducha, plancha, lámpara incandescente): fp = 1.</li>
<li>Motores, transformadores, fluorescentes: fp inductivo (corriente atrasada respecto de la tensión), típico 0,7 a 0,9.</li>
<li>Capacitores: fp capacitivo (corriente adelantada).</li></ul>
<h4>Por qué importa un fp bajo</h4>
<ul><li>Para la misma potencia activa, <b>circula más corriente</b>: I = P/(V·cos φ).</li>
<li>Más corriente → más <b>pérdidas</b> (I²R), más <b>caída de tensión</b>, cables y transformadores más cargados.</li>
<li>La ANDE exige un fp mínimo y <b>recarga</b> la factura si es bajo. Según el <b>Pliego de Tarifas N.º 21</b> (punto 4.5): el fp en la demanda máxima no debe ser menor a <b>0,95</b> y el <b>fp medio del mes</b> no debe ser menor a <b>0,92</b>. Por cada centésimo por debajo de 0,92, el precio del kWh se aumenta un <b>4 %</b>. Si el fp medio baja de <b>0,80</b>, el cliente debe corregir su instalación o la ANDE puede suspender el suministro.</li></ul>
<div class="ej"><b>Ejemplo del recargo:</b> un cliente tiene fp medio 0,89 → está 3 centésimos debajo de 0,92 → el kWh se le cobra 3 × 4 % = <b>12 % más caro</b>.</div>
<p>El <b>fp medio del mes</b> se calcula con la energía activa (kWh) y reactiva (kVArh) del mes: fp = kWh / √(kWh² + kVArh²).</p>
<h4>Corrección del factor de potencia</h4>
<p>Se conectan <b>capacitores</b> en paralelo con la carga: entregan la reactiva que necesitan los motores, y la red ya no la tiene que transportar.</p>
<div class="form">Q<sub>c</sub> = P · (tan φ₁ − tan φ₂)</div>
<div class="ej"><b>Ejemplo:</b> una carga de 100 kW con fp 0,8.<br>S = 100/0,8 = <b>125 kVA</b>; Q = √(125² − 100²) = <b>75 kVAr</b>.<br>Para llevar el fp a 0,95: tan φ₁ = 0,75; tan φ₂ = 0,329 → Q<sub>c</sub> = 100 × (0,75 − 0,329) ≈ <b>42 kVAr</b>.<br>La nueva S = 100/0,95 ≈ 105 kVA: la corriente baja 16 %.</div>
<div class="ej"><b>Ejemplo (trifásico):</b> un transformador de 100 kVA, 380 V, alimenta una carga de 72 kW con fp 0,9. S = 72/0,9 = 80 kVA (80 % de carga). I = 80.000/(1,732 × 380) ≈ <b>121,5 A</b>.</div>`},

{id:"tt-08", titulo:"8. Cálculos prácticos resueltos", html:`
<p>La prueba incluye "resolución de cálculos eléctricos básicos aplicados a situaciones prácticas". Método para todos: <b>1)</b> anotá los datos con sus unidades; <b>2)</b> pasá todo a unidades base (V, A, Ω, W, h); <b>3)</b> elegí la fórmula; <b>4)</b> calculá; <b>5)</b> revisá que el resultado tenga sentido.</p>
<div class="ej"><b>1. Corriente de un aparato.</b> Un termocalefón de 1.500 W en 220 V. I = P/V = 1.500/220 = <b>6,8 A</b>.</div>
<div class="ej"><b>2. ¿Alcanza el disyuntor?</b> En un circuito de 220 V con disyuntor de 20 A se conectan una plancha de 1.200 W, un microondas de 1.000 W y un hervidor de 2.000 W. Total 4.200 W → I = 4.200/220 = 19,1 A. Está casi al límite: si se suma algo más, dispara.</div>
<div class="ej"><b>3. Consumo mensual de una casa.</b><br>
<table><tr><th>Aparato</th><th>Potencia</th><th>h/día</th><th>kWh/mes (30 d)</th></tr>
<tr><td>10 lámparas LED</td><td>10 × 9 W = 90 W</td><td>5</td><td>0,09 × 5 × 30 = 13,5</td></tr>
<tr><td>Heladera</td><td>150 W</td><td>10</td><td>45</td></tr>
<tr><td>Aire acondicionado</td><td>1.100 W</td><td>6</td><td>198</td></tr>
<tr><td>Ducha</td><td>5.500 W</td><td>0,5</td><td>82,5</td></tr>
<tr><td>Televisor</td><td>100 W</td><td>4</td><td>12</td></tr>
<tr><th colspan="3">Total</th><th>351 kWh</th></tr></table></div>
<div class="ej"><b>4. Lectura del medidor.</b> Lectura anterior 12.450 kWh; actual 12.801 kWh. Consumo = 12.801 − 12.450 = <b>351 kWh</b>. Si el medidor tuviera constante de multiplicación 40 (medición indirecta con TC), el consumo sería 351 × 40 = 14.040 kWh.</div>
<div class="ej"><b>5. Potencia instalada vs. demanda.</b> Una casa tiene 8 kW de aparatos (potencia instalada), pero nunca los usa todos juntos: la mayor potencia simultánea medida fue 4,5 kW (demanda máxima). Factor de demanda = 4,5/8 = 0,56.</div>
<div class="ej"><b>6. Motor trifásico.</b> Un motor de 7,5 kW, 380 V, fp 0,85, rendimiento 90 %. Potencia absorbida = 7,5/0,90 = 8,33 kW. I = 8.330/(1,732 × 380 × 0,85) ≈ <b>14,9 A</b>.</div>
<div class="ej"><b>7. Corriente nominal de un transformador.</b> Transformador trifásico de 250 kVA, 23 kV / 380 V.<br>Lado MT: I = 250.000/(1,732 × 23.000) ≈ <b>6,3 A</b>. Lado BT: I = 250.000/(1,732 × 380) ≈ <b>380 A</b>.<br>Relación de tensiones 23.000/380 ≈ 60,5: la corriente en BT es unas 60 veces mayor.</div>
<div class="ej"><b>8. Pérdidas en una línea.</b> Por un conductor de 0,5 Ω circulan 40 A. P<sub>pérdidas</sub> = I²·R = 1.600 × 0,5 = <b>800 W</b>. Si la corriente bajara a 20 A (por ejemplo, transmitiendo con el doble de tensión), las pérdidas serían 200 W: la cuarta parte.</div>
<div class="ej"><b>9. Transformador ideal.</b> V₁/V₂ = N₁/N₂ = I₂/I₁. Un transformador 220/12 V alimenta 5 A en el secundario: I₁ = 5 × 12/220 ≈ <b>0,27 A</b>.</div>`}
]});
