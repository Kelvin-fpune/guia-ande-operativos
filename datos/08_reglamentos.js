/* Preguntas sobre los Reglamentos de Baja y Media Tensión de la ANDE.
   Se agregan a las secciones existentes (seguridad, mediciones, distribución, comercialización). */
(function () {
const sec = (id) => GUIA.find((s) => s.id === id);
let n = 0;
const o = (s, q, ops, a) => sec(s).items.push({ id: "reg-" + String(++n).padStart(2, "0"), t: "o", q, ops, ok: 0, a: a + " <i>(Reglamentos de la ANDE)</i>" });
const p = (s, t, q, a) => sec(s).items.push({ id: "reg-" + String(++n).padStart(2, "0"), t, q, a });

p("dis", "p", `¿Cuáles son las alturas mínimas de los conductores sobre el suelo según los reglamentos de la ANDE?`,
  `<b>Media tensión</b>: 6 m como mínimo. <b>Baja tensión</b>: 5 m donde pasan vehículos y 3,5 m donde solo pasan peatones. Partes con tensión de un <b>puesto aéreo</b>: 5 m (3,5 m con malla metálica aterrada).`);
p("seg", "p", `¿Qué valores de resistencia de puesta a tierra exigen los reglamentos de la ANDE?`,
  `<b>MT</b>: no más de 5 Ω en cualquier época del año (si no se logra, más electrodos separados 3 m o más). En líneas aéreas: 25 Ω cada tierra y 15 Ω el conjunto, con conductor de 25 mm² Cu. <b>BT</b>: 10 Ω en instalaciones nuevas y 25 Ω en antiguas.`);
p("dis", "r", `Una casa tiene 12 kW de carga instalada. ¿Qué acometida le corresponde y cuántos circuitos monofásicos como mínimo, si cada uno admite hasta 2.200 W?`,
  `Más de 10 kW → acometida <b>trifásica</b>. Circuitos: 12.000 / 2.200 = 5,45 → al menos <b>6 circuitos</b>, repartidos en las tres fases (2 por fase).`);

o("seg", `Según el Reglamento de MT de la ANDE, la resistencia de una toma de tierra no debe superar:`, [`5 Ω en cualquier época del año`,`25 Ω`,`100 Ω`,`1 Ω solo en verano`], `Numeral 16.5.1.`);
o("seg", `Si con un solo electrodo no se llega al valor de tierra exigido, se agregan otros separados como mínimo:`, [`3 m`,`30 cm`,`10 m`,`50 cm`], `Reglamento de MT, 16.5.2.`);
o("seg", `En una instalación de BT nueva, la resistencia del electrodo de tierra no debe superar:`, [`10 Ω`,`5 Ω`,`25 Ω`,`50 Ω`], `Reglamento de BT, 22.5.1: 10 Ω en nuevas; 25 Ω en antiguas.`);
o("seg", `En líneas aéreas de MT, cada tierra individual no debe superar 25 Ω y la tierra integrada no debe superar:`, [`15 Ω`,`25 Ω`,`5 Ω`,`50 Ω`], `Reglamento de MT, 16.7.`);
o("seg", `La sección mínima del conductor de tierra en líneas aéreas de MT es:`, [`25 mm² de cobre`,`4 mm² de cobre`,`1,5 mm² de cobre`,`100 mm² de aluminio`], `Reglamento de MT, 16.7.`);
o("seg", `¿Qué elementos NO se pueden usar como puesta a tierra de una instalación eléctrica de BT?`, [`La bajada de los pararrayos y las cañerías de combustible`,`Un electrodo enterrado`,`Una jabalina de cobre`,`Una malla de tierra`], `Reglamento de BT, 15.4.2.`);
o("seg", `Los conductores y aparatos de una instalación de BT deben tener una aislación adecuada para, como mínimo:`, [`600 V`,`220 V`,`1.000 kV`,`110 V`], `Reglamento de BT, 15.1.1 y 17.2.3.`);
o("seg", `Las partes desnudas (sin aislación) de una instalación deben:`, [`Estar protegidas con envolturas o fuera del alcance normal de las personas`,`Pintarse de rojo`,`Quedar a la altura de la mano para revisarlas`,`Conectarse al neutro`], `Reglamento de BT, 15.2.1.`);
o("seg", `Los seccionadores y seccionadores fusibles de MT deben instalarse de manera que:`, [`No puedan cerrarse por la acción de la gravedad`,`Se cierren solos al caer`,`Queden ocultos`,`Se operen con la mano`], `Reglamento de MT, 24: si no se puede, deben tener enclavamiento.`);
o("dis", `La distancia mínima de los conductores de media tensión al suelo es, en general:`, [`6 m`,`3,5 m`,`2,5 m`,`10 m`], `Reglamento de MT, 21.4.7.`);
o("dis", `La altura mínima de una línea aérea de BT donde circulan vehículos es:`, [`5 m`,`3,5 m`,`2 m`,`8 m`], `Reglamento de BT, 32: 5 m con vehículos; 3,5 m solo peatones.`);
o("dis", `La altura mínima de una línea aérea de BT donde solo pasan peatones es:`, [`3,5 m`,`5 m`,`2,5 m`,`6 m`], `Reglamento de BT, 32.`);
o("dis", `En un mismo poste con líneas de MT (23 kV) y de BT, la separación vertical mínima entre ellas es:`, [`1,20 m`,`30 cm`,`60 cm`,`3 m`], `Reglamento de BT, 32. Entre líneas de BT: 60 cm.`);
o("dis", `Cuando varias líneas van en los mismos soportes, se ubican de arriba hacia abajo:`, [`En orden decreciente de tensión (la de mayor tensión arriba; teléfono abajo)`,`La de menor tensión arriba`,`Sin un orden fijo`,`Teléfono arriba de todo`], `Reglamento de BT, 32.`);
o("dis", `En un puesto de transformación aéreo, las partes con tensión deben estar a una altura mínima de:`, [`5 m del suelo`,`2 m del suelo`,`1,80 m del suelo`,`10 m del suelo`], `Reglamento de MT, 23.6.1 (3,5 m solo con malla metálica aterrada).`);
o("dis", `La separación entre conductores de circuitos distintos en la misma estructura de MT no puede ser menor a:`, [`65 cm`,`10 cm`,`3 m`,`20 cm`], `Reglamento de MT, 21.4.2.`);
o("dis", `El conductor de servicio de una acometida de BT de hasta 20 m debe tener una sección mínima de:`, [`4 mm² de cobre`,`1,5 mm² de cobre`,`10 mm² de cobre`,`0,5 mm² de cobre`], `Reglamento de BT, 11.4.4. Más de 20 m: 6 mm².`);
o("dis", `Según el Reglamento de BT, el servicio de una acometida:`, [`No debe tener uniones, empalmes ni derivaciones intermedias`,`Puede empalmarse en el vano`,`Puede alimentar varias propiedades`,`Puede derivarse a otra casa`], `Reglamento de BT, 11.4.4.`);
o("dis", `La altura de llegada del servicio (acometida aérea) a la propiedad es, en general:`, [`5 m`,`2 m`,`8 m`,`1,80 m`], `Reglamento de BT, 11.4.5.`);
o("dis", `¿Cuántos servicios (acometidas) tiene, como regla, cada propiedad?`, [`Uno solo`,`Uno por habitación`,`Dos: uno monofásico y uno trifásico`,`Tantos como quiera el usuario`], `Reglamento de BT, 11.1.2.`);
o("dis", `Después de conectada, la acometida (servicio) queda a cargo de:`, [`La ANDE, y el usuario no puede modificarla sin autorización`,`El usuario`,`La municipalidad`,`El electricista que la instaló`], `Reglamento de BT, 11.4.2 y 11.4.3.`);
o("dis", `Según el Reglamento de BT, una instalación con más de 10 kW de carga instalada se alimenta con acometida:`, [`Trifásica`,`Monofásica`,`De media tensión obligatoriamente`,`De corriente continua`], `Reglamento de BT, 14.5.2.`);
o("dis", `La carga máxima de un circuito monofásico interno según el Reglamento de BT es:`, [`10 A (2.200 W con fp 1)`,`50 A`,`2 A`,`100 A`], `Reglamento de BT, 14.4.2.`);
o("dis", `Una salida de MT con una carga total de hasta 200 kVA se protege, como mínimo, con:`, [`Seccionadores fusibles`,`Un interruptor de 500 kV`,`Un relé Buchholz`,`Nada`], `Reglamento de MT, 24.5. De 200 a 630 kVA: seccionador de carga con fusibles.`);
o("dis", `La acometida (servicio) en media tensión debe tener un conductor de cobre de al menos:`, [`10 mm²`,`1,5 mm²`,`4 mm²`,`100 mm²`], `Reglamento de MT, 18.4.3; vano libre máximo 50 m.`);
o("med", `Según el Reglamento de BT, la tolerancia admitida en la tensión nominal es:`, [`±10 %`,`±1 %`,`±50 %`,`No hay tolerancia`], `220 V ± 10 % → de 198 a 242 V.`);
o("med", `Según el Reglamento de BT, la tolerancia admitida en la frecuencia es:`, [`±2 % (49 a 51 Hz)`,`±10 %`,`±20 %`,`Ninguna`], `Reglamento de BT, 1.1, nota 1.`);
o("med", `La resistencia de aislación mínima de un circuito de hasta 10 A es:`, [`600.000 Ω`,`50 Ω`,`1.000 Ω`,`10 Ω`], `Reglamento de BT, 21: a mayor corriente, menor valor exigido (más de 400 A: 50.000 Ω).`);
o("med", `Se considera baja tensión a toda instalación con tensión de servicio:`, [`Igual o menor a 1.000 V`,`Menor a 220 V`,`Menor a 23 kV`,`Menor a 50 V`], `Reglamento de BT, 3.2.`);
o("com", `El medidor de un cliente de BT debe instalarse a una altura sobre la vereda de entre:`, [`0,60 y 1,80 m`,`2 y 3 m`,`0 y 0,30 m`,`3 y 5 m`], `Reglamento de BT, 11.8 nota 1. Además, accesible desde la calle.`);
o("com", `¿Por qué el medidor debe quedar accesible desde la calle?`, [`Para que el personal de la ANDE pueda leerlo sin entrar a la propiedad`,`Para que se refrigere`,`Para que el cliente lo vea desde adentro`,`Para que no se moje`], `Reglamento de BT, 11.8.`);
o("cal", `La caída de tensión máxima admitida en una instalación de iluminación es:`, [`4 %`,`10 %`,`1 %`,`20 %`], `Reglamento de BT, 19.2: 2 % en el alimentador + 2 % en el circuito. Fuerza motriz: 5 %.`);
o("cal", `La caída de tensión máxima admitida para fuerza motriz o calefacción es:`, [`5 %`,`2 %`,`15 %`,`0 %`], `Reglamento de BT, 19.2: 4 % en el alimentador + 1 % en el ramal.`);
o("cal", `En un circuito de iluminación de 220 V, la caída máxima admitida del 4 % equivale a:`, [`8,8 V`,`4 V`,`22 V`,`0,88 V`], `220 × 0,04 = 8,8 V.`);
})();
