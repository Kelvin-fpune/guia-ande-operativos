/* Segunda parte de la teoría técnica: se agrega a la materia "t-tec" creada en teoria_tecnica_1.js */
(function () {
const M = TEORIA.find((m) => m.id === "t-tec");
M.temas.push(

{id:"tt-09", titulo:"9. Riesgo eléctrico y contactos directos e indirectos", html:`
<div class="def"><b>Riesgo eléctrico</b>: posibilidad de que la corriente eléctrica circule por el cuerpo humano o de que se produzcan arcos, quemaduras, incendios o explosiones por causa de la electricidad.</div>
<h4>Principales peligros</h4>
<ul><li><b>Electrocución / choque eléctrico</b>: paso de corriente por el cuerpo. Puede causar contracción muscular (la persona "se queda pegada"), paro respiratorio, <b>fibrilación ventricular</b> (el corazón deja de bombear) y la muerte.</li>
<li><b>Arco eléctrico</b>: descarga a través del aire (por ejemplo al abrir un seccionador con carga o en un cortocircuito). Produce temperaturas altísimas, quemaduras graves, luz que daña la vista, proyección de metal fundido y onda de presión.</li>
<li><b>Quemaduras</b> internas y externas por el paso de corriente.</li>
<li><b>Caídas de altura</b> causadas por la descarga (trabajos en postes y estructuras).</li>
<li><b>Incendios</b> por sobrecalentamiento o arcos.</li></ul>
<h4>De qué depende la gravedad</h4>
<ul><li><b>Intensidad de la corriente</b> que atraviesa el cuerpo (es lo que daña, no la tensión por sí sola).</li>
<li><b>Tiempo</b> de contacto.</li>
<li><b>Recorrido</b> por el cuerpo: los más peligrosos pasan por el corazón (mano–mano, mano–pie).</li>
<li><b>Resistencia del cuerpo</b>: baja mucho con piel mojada, sudor, heridas o pies descalzos.</li>
<li>Tipo de corriente y frecuencia: la CA de 50 Hz es especialmente peligrosa para el corazón.</li></ul>
<table><tr><th>Corriente (CA 50 Hz, aprox.)</th><th>Efecto</th></tr>
<tr><td>0,5 – 1 mA</td><td>Umbral de percepción (cosquilleo)</td></tr>
<tr><td>≈ 10 mA</td><td>Umbral de no soltar: contracción muscular, no se puede soltar el conductor</td></tr>
<tr><td>≈ 25 – 30 mA</td><td>Dificultad respiratoria; por eso los disyuntores diferenciales de protección de personas actúan con <b>30 mA</b></td></tr>
<tr><td>> 50 mA (según el tiempo)</td><td>Riesgo de fibrilación ventricular y muerte</td></tr></table>
<div class="ej"><b>Por qué "la tensión no mata, mata la corriente"… pero la tensión la causa:</b> con 220 V y una resistencia del cuerpo de 1.000 Ω (piel mojada) circularían I = 220/1.000 = 0,22 A = 220 mA: mortal.</div>
<h4>Contacto directo e indirecto</h4>
<table><tr><th></th><th>Contacto directo</th><th>Contacto indirecto</th></tr>
<tr><td>Qué es</td><td>Tocar una <b>parte activa</b>, que normalmente tiene tensión: un conductor desnudo, un borne, una línea.</td><td>Tocar una <b>masa</b> (parte metálica que normalmente no tiene tensión) que quedó con tensión <b>por una falla</b> de aislamiento: la carcasa de un motor, una heladera, un tablero.</td></tr>
<tr><td>Ejemplo</td><td>Tocar un cable pelado o la línea al podar un árbol.</td><td>Recibir una descarga al tocar el lavarropas porque un cable interno rozó la carcasa.</td></tr>
<tr><td>Protección</td><td>Aislamiento de las partes activas, barreras y envolventes, <b>alejamiento</b> (distancias de seguridad), obstáculos, uso de EPP; como complemento, disyuntor diferencial de 30 mA.</td><td><b>Puesta a tierra de las masas</b> + <b>disyuntor diferencial</b> que corta la alimentación; doble aislamiento; separación eléctrica.</td></tr></table>
<h4>Tensión de paso y tensión de contacto</h4>
<ul><li><b>Tensión de contacto</b>: la diferencia de tensión entre la mano que toca una estructura y los pies, cuando por esa estructura circula corriente de falla a tierra.</li>
<li><b>Tensión de paso</b>: la diferencia de tensión entre los dos pies separados, cerca de un punto donde la corriente entra a tierra (por ejemplo, un conductor caído). Por eso, ante un cable caído, <b>no acercarse</b>; si uno ya está cerca, alejarse con pasos muy cortos o saltando con los pies juntos.</li>
<li>La <b>malla de tierra</b> de las estaciones y subestaciones está diseñada para limitar estas tensiones.</li></ul>
<div class="tip">Todo conductor se considera <b>energizado</b> hasta que se compruebe lo contrario y se ponga a tierra.</div>`},

{id:"tt-10", titulo:"10. Medidas de prevención, EPP y distancias de seguridad", html:`
<h4>Medidas básicas de prevención y protección</h4>
<ul><li><b>Trabajar sin tensión</b> siempre que sea posible, aplicando las cinco reglas de oro (tema 11).</li>
<li>Contar con <b>autorización</b> y procedimiento: orden de trabajo, coordinación con el centro de control, permiso de trabajo.</li>
<li>Personal <b>capacitado</b> y habilitado para la tarea.</li>
<li>Usar los <b>EPP</b> adecuados y revisarlos antes de cada uso.</li>
<li>Respetar las <b>distancias de seguridad</b> a las partes con tensión.</li>
<li>Usar herramientas <b>aisladas</b> y equipos certificados para la tensión de trabajo.</li>
<li>Mantener las protecciones (fusibles, disyuntores, diferenciales) y la <b>puesta a tierra</b> en buen estado.</li>
<li>Señalizar y delimitar la zona de trabajo.</li>
<li>No trabajar con lluvia, tormenta eléctrica o viento fuerte en instalaciones a la intemperie.</li></ul>
<h4>Equipos de Protección Personal (EPP)</h4>
<table><tr><th>Parte protegida</th><th>EPP</th></tr>
<tr><td>Cabeza</td><td><b>Casco dieléctrico</b> (clase E en electricidad), con barbijo.</td></tr>
<tr><td>Ojos y cara</td><td>Anteojos de seguridad; <b>protector facial</b> contra arco.</td></tr>
<tr><td>Manos</td><td><b>Guantes dieléctricos</b> de goma (clase según la tensión: BT o MT), con <b>guantes de cuero cobertores</b> encima para protegerlos de cortes. Se inflan para verificar que no tengan pinchaduras antes de usarlos.</td></tr>
<tr><td>Pies</td><td><b>Calzado de seguridad dieléctrico</b> (zapatón para riesgo eléctrico), sin partes metálicas.</td></tr>
<tr><td>Cuerpo</td><td>Ropa de trabajo ignífuga / resistente al arco, de manga larga; no usar ropa sintética que se derrite.</td></tr>
<tr><td>Altura</td><td><b>Arnés de seguridad</b> de cuerpo completo o cinturón de liniero con <b>estrobo</b> (cola de amarre), dispositivo anticaídas.</td></tr></table>
<p><b>Equipos de protección colectiva</b>: <b>pértiga</b> de maniobra aislada, <b>detector de tensión</b>, equipo de <b>puesta a tierra temporaria</b>, alfombras y banquetas aislantes, mantas y cubiertas aislantes, conos, cintas y carteles de señalización, vallas.</p>
<div class="tip">Nada de anillos, relojes, cadenas ni objetos metálicos al trabajar en instalaciones eléctricas. El EPP dañado no se usa: se reemplaza.</div>
<h4>Distancias de seguridad</h4>
<p>La regla básica: <b>cuanto mayor es la tensión, mayor la distancia</b> que hay que mantener, porque el aire puede "romperse" y formar un arco sin llegar a tocar el conductor.</p>
<ul><li><b>Zona de peligro</b>: el espacio alrededor de un conductor con tensión donde un acercamiento puede producir un arco o un contacto. Solo se entra con procedimientos de trabajo con tensión y personal habilitado.</li>
<li><b>Zona de proximidad</b>: un espacio más amplio alrededor de la zona de peligro, donde hay que trabajar con cuidado para no invadirla (con herramientas, escaleras, brazos de grúas, ramas).</li>
<li><b>Según los reglamentos de la ANDE</b>: los conductores de <b>MT</b> deben estar como mínimo a <b>6 m</b> del suelo; las líneas aéreas de <b>BT</b>, a <b>5 m</b> donde pasan vehículos y <b>3,5 m</b> donde solo pasan peatones; entre una línea de MT de 23 kV y una de BT en el mismo poste, <b>1,20 m</b> de separación vertical; las partes con tensión de un <b>puesto aéreo</b>, a <b>5 m</b> o más del suelo. Ver el tema 19 para todos los valores. Las distancias de trabajo (de acercamiento) las fijan los procedimientos de seguridad de la ANDE. Como referencia internacional (OSHA, EE.UU.), una persona no calificada no debe acercarse a menos de <b>3 m</b> de una línea de hasta 50 kV.</li>
<li>Al operar vehículos con brazo hidráulico, grúas o escaleras cerca de líneas: verificar la altura y mantener la distancia en todo el movimiento.</li></ul>
<h4>Primeros auxilios ante un accidente eléctrico</h4>
<ol><li><b>No tocar</b> al accidentado mientras esté en contacto con la tensión.</li>
<li><b>Cortar la alimentación</b> (o separar a la víctima con un elemento aislante seco, solo en BT).</li>
<li>Pedir ayuda (emergencias) y avisar al centro de control.</li>
<li>Si no respira, iniciar RCP si se está capacitado. Atender quemaduras.</li></ol>`},

{id:"tt-11", titulo:"11. Las cinco reglas de oro y la puesta a tierra temporaria", html:`
<div class="def">Las <b>cinco reglas de oro</b> son los pasos obligatorios, en este orden, para dejar una instalación <b>sin tensión</b> antes de trabajar en ella. Así figuran en el temario oficial:</div>
<table><tr><th>N.º</th><th>Regla</th><th>Qué se hace</th></tr>
<tr><td>1</td><td><b>Desconexión efectiva</b> (corte de todas las fuentes)</td><td>Abrir con <b>corte visible</b> todas las fuentes de tensión que puedan alimentar la zona: seccionadores abiertos, fusibles retirados, puentes abiertos. Considerar también los posibles retornos (generadores de clientes, otras salidas, circuitos de BT que alimentan un transformador desde abajo).</td></tr>
<tr><td>2</td><td><b>Prevenir cualquier posible realimentación</b> (enclavamiento o bloqueo)</td><td><b>Bloquear</b> los aparatos de corte en posición abierta (candado, traba mecánica, quitar el mando o el fusible de control) y poner <b>tarjeta de "No operar"</b>. Evita un <b>cierre intempestivo</b> (un cierre por error, a distancia o automático).</td></tr>
<tr><td>3</td><td><b>Verificar la ausencia de tensión</b></td><td>Con un <b>detector de tensión</b> adecuado a la tensión nominal, en <b>cada fase</b> y lo más cerca posible del lugar de trabajo. Comprobar el detector <b>antes y después</b> en un punto con tensión conocida.</td></tr>
<tr><td>4</td><td><b>Puesta a tierra y en cortocircuito</b></td><td>Conectar a tierra y cortocircuitar entre sí <b>todas</b> las fases, a ambos lados de la zona de trabajo, con el equipo de puesta a tierra temporaria. Así, si la línea se energiza por error o por inducción, la corriente se va a tierra y actúan las protecciones.</td></tr>
<tr><td>5</td><td><b>Señalizar y delimitar la zona de trabajo</b></td><td>Conos, cintas, vallas y carteles. Separar claramente la zona segura (sin tensión) de las partes que siguen energizadas.</td></tr></table>
<div class="tip">Truco para recordar: <b>Corto – Bloqueo – Verifico – Aterro – Señalizo</b>. La reposición del servicio se hace en el <b>orden inverso</b>: retirar personal y herramientas, retirar señalización, retirar tierras, desbloquear, cerrar.</div>
<h4>Puesta a tierra temporaria (PAT temporaria)</h4>
<p>Equipo portátil formado por grampas de fase, cables de cobre flexibles (sección según la corriente de cortocircuito del sistema), una grampa o barreno de tierra y una <b>pértiga</b> aislada para colocarlas.</p>
<p><b>Por qué se coloca</b>, aunque la línea esté abierta: la línea puede energizarse por</p>
<ul><li>tensión <b>inducida</b> por líneas energizadas cercanas,</li>
<li>descargas atmosféricas (<b>rayos</b>) en cualquier parte del circuito,</li>
<li><b>errores</b> de maniobra o fallas de los equipos (cierre intempestivo),</li>
<li>contacto accidental con otras líneas,</li>
<li>generadores de clientes que realimentan la red, o tensión residual (capacitancia de cables).</li></ul>
<p><b>Secuencia de colocación</b>:</p>
<ol><li>Verificar la ausencia de tensión con el detector en la pértiga.</li>
<li>Conectar <b>primero el extremo de tierra</b> (barreno clavado o malla de tierra).</li>
<li>Con la pértiga, conectar las grampas a las fases (empezando por la más cercana o la central, según el procedimiento).</li>
<li>Solo con todo instalado se accede a los conductores.</li></ol>
<p><b>Para retirarla</b>: el orden inverso: primero las fases (con la pértiga), al final el extremo de tierra.</p>
<div class="tip">Frases clave de los linieros: "<b>Si no está puesta a tierra, no está desenergizada</b>" y "Si no ves los dos extremos (las tierras a ambos lados), la línea está energizada". La puesta a tierra debe quedar a la vista del lugar de trabajo.</div>
<h4>Precauciones generales</h4>
<ul><li>Planificar el trabajo y conocer el esquema de la instalación.</li>
<li>Coordinar con el centro de control o despacho y respetar la orden de maniobra.</li>
<li>Nunca confiar en que "ya cortaron": verificar siempre.</li>
<li>Trabajar acompañado; no trabajar cansado ni bajo efectos de alcohol o medicamentos.</li>
<li>Mantener orden y limpieza; herramientas en buen estado.</li>
<li>Revisar pértigas, guantes y equipos de puesta a tierra antes de usarlos; las tierras sometidas a un cortocircuito se revisan antes de volver a usarlas.</li></ul>`},

{id:"tt-12", titulo:"12. Instrumentos de medición y cómo conectarlos", html:`
<table><tr><th>Instrumento</th><th>Mide</th><th>Conexión</th><th>Resistencia interna ideal</th></tr>
<tr><td><b>Voltímetro</b></td><td>Tensión (V)</td><td><b>En paralelo</b> con el elemento (entre los dos puntos)</td><td>Muy alta (para no desviar corriente)</td></tr>
<tr><td><b>Amperímetro</b></td><td>Corriente (A)</td><td><b>En serie</b>: hay que abrir el circuito e intercalarlo</td><td>Muy baja (para no agregar caída)</td></tr>
<tr><td><b>Óhmetro</b></td><td>Resistencia (Ω)</td><td>Entre los extremos del elemento, <b>con el circuito sin tensión</b> (y mejor desconectado)</td><td>Usa su propia pila</td></tr>
<tr><td><b>Pinza amperimétrica</b></td><td>Corriente (y con puntas, tensión y resistencia)</td><td>Abraza <b>un solo conductor</b>, sin abrir el circuito</td><td>No toca el conductor</td></tr>
<tr><td><b>Multímetro (tester)</b></td><td>V, A, Ω, continuidad, a veces Hz y temperatura</td><td>Según la función elegida</td><td>—</td></tr>
<tr><td><b>Megóhmetro (megger)</b></td><td>Resistencia de <b>aislamiento</b> (MΩ)</td><td>Aplica tensión alta (500 V a 5 kV) entre conductor y tierra, con la instalación desenergizada</td><td>—</td></tr>
<tr><td><b>Telurímetro</b></td><td>Resistencia de <b>puesta a tierra</b></td><td>Con jabalinas auxiliares clavadas en el suelo</td><td>—</td></tr>
<tr><td><b>Vatímetro</b></td><td>Potencia activa (W)</td><td>Bobina de corriente en serie y de tensión en paralelo</td><td>—</td></tr>
<tr><td><b>Medidor de energía</b></td><td>Energía (kWh)</td><td>Como el vatímetro, integrando en el tiempo</td><td>—</td></tr>
<tr><td><b>Frecuencímetro</b></td><td>Frecuencia (Hz)</td><td>En paralelo</td><td>—</td></tr></table>
<h4>Errores típicos que dañan el instrumento (o a la persona)</h4>
<ul><li>Conectar un <b>amperímetro en paralelo</b>: tiene resistencia casi nula → es un <b>cortocircuito</b>; se quema el fusible del instrumento o el instrumento.</li>
<li>Medir <b>tensión con el multímetro en función de corriente u ohmios</b> (puntas en el borne de A): cortocircuito o daño.</li>
<li>Medir <b>resistencia en un circuito con tensión</b>: lectura falsa y daño del óhmetro.</li>
<li>Abrazar con la pinza <b>fase y neutro juntos</b>: las corrientes se compensan y la lectura es cero (así funciona un diferencial).</li></ul>
<h4>Selección del instrumento y de la escala</h4>
<ul><li>Elegir el instrumento según la magnitud y el tipo de corriente: <b>CA (V~)</b> o <b>CC (V⎓)</b>.</li>
<li>Su <b>categoría de seguridad</b> (CAT II, III, IV) y tensión nominal deben ser adecuadas al lugar: CAT III/IV para tableros y acometidas.</li>
<li>Si no se conoce el valor, empezar por la <b>escala más alta</b> y bajar hasta la que dé mejor lectura (en instrumentos de rango manual). Los autorango lo hacen solos.</li>
<li>La mejor lectura de un instrumento analógico es en el último tercio de la escala.</li>
<li>Una pantalla con <b>"OL"</b> (overload) indica que el valor supera la escala, o en resistencia, que el circuito está abierto (infinito).</li></ul>
<h4>Interpretación básica de valores</h4>
<ul><li>Tomacorriente: fase–neutro ≈ 220 V; fase–tierra ≈ 220 V; neutro–tierra ≈ 0 V (unos pocos volts).</li>
<li>Tablero trifásico: entre fases ≈ 380 V; fase–neutro ≈ 220 V. Si una fase da mucho menos, puede haber una fase caída o un fusible abierto.</li>
<li>Continuidad: ≈ 0 Ω (o pitido) = conductor sano; OL = conductor cortado.</li>
<li>Aislamiento de un cable: debe dar valores <b>altos</b> (megaohmios); un valor bajo indica humedad o deterioro.</li>
<li>Tensión de la red: según el Reglamento de BT de la ANDE se admite <b>±10 %</b> del valor nominal (220 V → de 198 a 242 V) y la frecuencia ±2 % (49 a 51 Hz).</li></ul>
<h4>Medición en alta tensión: transformadores de medida</h4>
<ul><li><b>TC (transformador de corriente)</b>: reduce la corriente a 5 A o 1 A en el secundario (ej.: 400/5 A). Su secundario <b>nunca se debe dejar abierto</b> con carga en el primario: aparece una tensión peligrosísima. Para retirar un instrumento, primero se <b>cortocircuita</b> el secundario.</li>
<li><b>TP o TT (transformador de potencial)</b>: reduce la tensión a 110 V (o 110/√3 V) en el secundario. Su secundario <b>nunca se debe cortocircuitar</b>.</li>
<li>La lectura real = lectura del instrumento × relación del transformador. Ej.: TC 400/5 y el amperímetro marca 3 A → 3 × 80 = 240 A.</li></ul>
<h4>Precauciones de seguridad al medir</h4>
<ul><li>Verificar el instrumento y las puntas (aislamiento sano, sin cables pelados) y la función elegida <b>antes</b> de conectar.</li>
<li>Usar EPP (guantes, anteojos) y mantener los dedos detrás de las protecciones de las puntas.</li>
<li>Conectar primero la punta común (negra, COM) y después la de medición; retirar en orden inverso.</li>
<li>Comprobar el detector o tester en una fuente conocida antes y después de verificar ausencia de tensión.</li>
<li>No medir con las manos o el piso mojados.</li></ul>`},

{id:"tt-13", titulo:"13. El sistema eléctrico de potencia (SEP) y el SIN", html:`
<div class="def">El <b>sistema eléctrico de potencia</b> es el conjunto de instalaciones que <b>genera, transmite, distribuye y entrega</b> la energía eléctrica a los usuarios, en forma continua, segura y con calidad (tensión y frecuencia dentro de los valores normales).</div>
<h4>Las etapas</h4>
<table><tr><th>Etapa</th><th>Qué hace</th><th>En el Paraguay</th></tr>
<tr><td><b>Generación</b></td><td>Transforma otra energía (agua, combustibles, sol) en eléctrica, en las centrales.</td><td>Casi toda hidroeléctrica: <b>Itaipú</b> (binacional con Brasil, 14.000 MW, 20 unidades de 700 MW), <b>Yacyretá</b> (binacional con Argentina, 3.200 MW, 20 de 160 MW) y <b>Acaray</b> (de la ANDE, 210 MW, en Hernandarias, Alto Paraná).</td></tr>
<tr><td><b>Transmisión</b></td><td>Lleva grandes bloques de energía a largas distancias en <b>alta tensión</b> para reducir las pérdidas.</td><td>Líneas de <b>500 kV</b> y <b>220 kV</b>; subtransmisión en <b>66 kV</b>.</td></tr>
<tr><td><b>Distribución</b></td><td>Reparte la energía en las ciudades y zonas rurales hasta cada cliente.</td><td>Media tensión <b>23 kV</b> (13,2 kV monofásico) y baja tensión <b>380/220 V</b>.</td></tr>
<tr><td><b>Utilización / consumo</b></td><td>Los clientes usan la energía en sus aparatos.</td><td>Residencial, comercial, industrial, gubernamental, alumbrado público.</td></tr></table>
<p>El conjunto de centrales, líneas y estaciones interconectadas del país es el <b>Sistema Interconectado Nacional (SIN)</b>. La operación en tiempo real la coordinan los <b>centros de control</b> de la ANDE (despacho de carga), que autorizan y ordenan las maniobras.</p>
<h4>Niveles de tensión de la ANDE</h4>
<table><tr><th>Nivel</th><th>Tensión nominal (entre fases)</th><th>Uso</th></tr>
<tr><td>Muy alta tensión (MAT)</td><td>500 kV y 220 kV</td><td>Transmisión troncal</td></tr>
<tr><td>Alta tensión (AT)</td><td>66 kV</td><td>Subtransmisión, alimentación de subestaciones</td></tr>
<tr><td>Media tensión (MT)</td><td>23 kV (23/√3 ≈ 13,2 kV monofásico)</td><td>Distribución primaria, clientes industriales</td></tr>
<tr><td>Baja tensión (BT)</td><td>380 V (380/√3 ≈ 220 V monofásico)</td><td>Distribución secundaria, viviendas y comercios</td></tr></table>
<p>El Pliego de Tarifas N.º 21 define como tensiones de abastecimiento normalizadas: 220 kV (MAT), 66 kV (AT), 23 kV (MT) y 380 V (BT), y en monofásico 23/√3 kV y 380/√3 V.</p>
<h4>Por qué subir la tensión para transmitir</h4>
<div class="ej">Transmitir 100 MW: en 23 kV harían falta ≈ 2.900 A; en 220 kV, ≈ 300 A; en 500 kV, ≈ 130 A (con fp 0,9). Como las pérdidas son I²R, con 500 kV las pérdidas serían unas <b>500 veces menores</b> que con 23 kV para el mismo conductor.</div>
<h4>Calidad del servicio</h4>
<ul><li><b>Tensión</b> dentro de los límites (ni muy alta ni muy baja).</li>
<li><b>Frecuencia</b> estable en 50 Hz: depende del equilibrio entre generación y consumo. Si el consumo supera la generación, la frecuencia baja.</li>
<li><b>Continuidad</b>: la menor cantidad y duración de cortes.</li></ul>`},

{id:"tt-14", titulo:"14. Estaciones y subestaciones: equipos y operación", html:`
<div class="def">Según el Pliego de Tarifas de la ANDE, una <b>estación o subestación</b> es el conjunto de instalaciones electromecánicas que sirve para transformar la energía eléctrica en sus valores de tensión y de corriente (elevando o disminuyendo), <b>manteniendo constante la frecuencia</b>. En la práctica de la ANDE se llama <b>estación</b> a la que tiene una tensión de 220 kV (o 500 kV) y <b>subestación</b> a la que tiene 66 kV como mayor tensión.</div>
<h4>Funciones</h4>
<ul><li>Recibir energía, <b>transformar</b> la tensión y <b>distribuirla</b> en varias salidas (alimentadores).</li>
<li><b>Maniobrar</b>: conectar y desconectar líneas, transformadores y barras.</li>
<li><b>Proteger</b>: detectar fallas y aislarlas rápidamente.</li>
<li><b>Medir</b> y registrar tensiones, corrientes, potencias y energía.</li></ul>
<h4>Equipos principales (patio de maniobras)</h4>
<table><tr><th>Equipo</th><th>Función</th></tr>
<tr><td><b>Transformador de potencia</b></td><td>Cambia el nivel de tensión (ej. 220/66/23 kV). Tiene aceite aislante y refrigerante, conservador, radiadores, <b>relé Buchholz</b> (detecta gases por fallas internas), termómetros, cambiador de derivaciones (taps) para regular la tensión.</td></tr>
<tr><td><b>Interruptor</b> (disyuntor de potencia, código ANSI <b>52</b>)</td><td>Abre y cierra circuitos <b>con carga y en cortocircuito</b>: interrumpe la corriente de falla al recibir la orden de la protección. Su cámara extingue el arco (en SF₆, vacío o aceite).</td></tr>
<tr><td><b>Seccionador</b> (código ANSI <b>89</b>)</td><td>Da un <b>corte visible</b> para aislar equipos. <b>No se maniobra con carga</b>: se abre después de abrir el interruptor y se cierra antes de cerrarlo.</td></tr>
<tr><td><b>Seccionador de puesta a tierra</b></td><td>Pone a tierra un equipo o línea ya desconectado, para trabajar.</td></tr>
<tr><td><b>Barras</b></td><td>Conductores comunes donde se conectan las entradas y salidas. Esquemas: barra simple, barra simple con transferencia, doble barra, interruptor y medio.</td></tr>
<tr><td><b>TC y TP</b></td><td>Transformadores de medida: reducen corriente y tensión para alimentar instrumentos y relés.</td></tr>
<tr><td><b>Pararrayos (descargadores)</b></td><td>Protegen los equipos contra sobretensiones (rayos, maniobras), derivándolas a tierra.</td></tr>
<tr><td><b>Relés de protección</b></td><td>Detectan fallas y mandan abrir el interruptor. Códigos ANSI: <b>50/51</b> sobrecorriente, <b>21</b> distancia, <b>87</b> diferencial, <b>63</b> Buchholz, <b>27</b> subtensión, <b>49</b> temperatura, <b>86</b> bloqueo.</td></tr>
<tr><td><b>Bancos de capacitores y compensadores</b></td><td>Entregan reactiva: mejoran el factor de potencia y sostienen la tensión. Los <b>compensadores estáticos</b> regulan la reactiva automáticamente.</td></tr>
<tr><td><b>Malla de tierra</b></td><td>Red de conductores enterrados que une todas las partes metálicas; limita las tensiones de paso y de contacto.</td></tr>
<tr><td><b>Servicios auxiliares</b></td><td>Alimentan la propia estación: <b>CA 380/220 V</b> (transformador de servicios auxiliares y <b>grupo generador de emergencia</b>) y <b>CC 110/125 V</b> (cargador + <b>banco de baterías</b>) para protección, control y señalización.</td></tr>
<tr><td><b>Sala de control</b></td><td>Tableros de comando, señalización, alarmas, protecciones, registradores, comunicación con el centro de control.</td></tr></table>
<h4>Orden de maniobras (muy importante)</h4>
<div class="tip"><b>Para desconectar</b> una salida: 1) abrir el <b>interruptor</b>; 2) abrir los <b>seccionadores</b> (primero el del lado de la línea o carga, después el del lado de barra); 3) cerrar el seccionador de puesta a tierra si se va a trabajar.<br><b>Para conectar</b>: el orden inverso: abrir la tierra, cerrar los seccionadores (primero el de barra, después el de línea) y por último cerrar el <b>interruptor</b>.<br>Regla: <b>el seccionador nunca abre ni cierra corriente de carga; eso lo hace el interruptor</b>. Los enclavamientos (eléctricos y mecánicos) impiden errores.</div>
<h4>Identificación de equipos en la ANDE</h4>
<ul><li>Los equipos de maniobra se identifican con el código ANSI seguido de un número: <b>52-xx</b> los interruptores (números del 70 al 99) y <b>89-xx</b> los seccionadores (del 10 al 69 en estaciones y subestaciones; impares a la barra 1 y pares a la barra 2). Los seccionadores de tierra llevan la letra <b>T</b>.</li>
<li>Los circuitos se representan con un <b>color según el nivel de tensión</b> en los diagramas unifilares.</li>
<li>Cada instalación tiene un código: dos letras del tipo de instalación, guion y tres letras del nombre.</li></ul>
<p>(Datos de la normativa de denominación de la ANDE, según apuntes de concursos anteriores: verificalos con el material oficial si te los preguntan en detalle.)</p>
<h4>Tareas del operador de estaciones</h4>
<ul><li><b>Inspección diaria</b> de los equipos: niveles de aceite, temperaturas, ruidos, fugas, presión de SF₆, estado de baterías y cargadores, alarmas.</li>
<li><b>Registro</b> de tensiones, corrientes, potencias y eventos en las planillas o el libro de novedades.</li>
<li>Ejecución de <b>maniobras</b> ordenadas por el centro de control, siguiendo la orden de maniobra paso a paso.</li>
<li><b>Habilitar</b> equipos para mantenimiento (desconectar, bloquear, aterrar, señalizar, entregar la zona) y devolverlos al servicio.</li>
<li>Atención de los sistemas de <b>emergencia</b>: grupos generadores, compensadores, baterías.</li>
<li>Comunicar de inmediato al centro de control las fallas y actuaciones de protecciones.</li></ul>`},

{id:"tt-15", titulo:"15. Redes de distribución en MT y BT", html:`
<div class="def">La <b>distribución</b> es la etapa que lleva la energía desde las subestaciones hasta cada cliente. Comprende la <b>red de media tensión</b> (distribución primaria, 23 kV), los <b>puestos de distribución</b> (transformadores 23 kV / 380-220 V) y la <b>red de baja tensión</b> (distribución secundaria, 380/220 V).</div>
<h4>Componentes de un sistema de distribución</h4>
<ul><li><b>Subestaciones de distribución</b>: reducen de 66 o 220 kV a 23 kV y originan los <b>alimentadores</b> (circuitos primarios).</li>
<li><b>Alimentadores de MT</b>: recorren las zonas urbanas y rurales a 23 kV (trifásicos) o 13,2 kV (ramales monofásicos, fase–neutro).</li>
<li><b>Puestos de distribución</b>: transforman de 23 kV a 380/220 V. Según el Pliego de la ANDE: transforman de MT (23 kV trifásico o 23/√3 kV monofásico) a BT (380 V trifásico o 380/√3 V monofásico).</li>
<li><b>Red de BT</b> (circuitos secundarios): llevan la energía a 380/220 V por las calles.</li>
<li><b>Acometidas</b> y <b>medidores</b> de cada cliente.</li>
<li><b>Alumbrado público</b>.</li></ul>
<h4>Puestos de distribución</h4>
<ul><li><b>Aéreo</b>: transformador montado en uno o dos postes (plataforma). Lo más común en la ANDE.</li>
<li><b>A nivel / compacto</b> o en <b>cámara</b> (subterráneo o en un local), en zonas céntricas o clientes grandes.</li>
<li>Potencias típicas: monofásicos de 5 a 37,5 kVA aprox.; trifásicos de 25 a 630 kVA aprox. (valores habituales; confirmar con la norma de la ANDE).</li>
<li>Elementos de un puesto aéreo: <b>seccionador fusible (cut-out)</b> en MT, <b>pararrayos</b>, transformador, tablero o fusibles NH de BT, <b>puesta a tierra</b>.</li></ul>
<h4>Conductores, postes y accesorios</h4>
<table><tr><th>Elemento</th><th>Detalle</th></tr>
<tr><td>Conductores de MT</td><td>Desnudos de aluminio con alma de acero (<b>ACSR</b>) o de aleación de aluminio; en zonas arboladas, <b>cables protegidos</b> o <b>preensamblados</b>.</td></tr>
<tr><td>Conductores de BT</td><td>Cable <b>preensamblado</b> (multiplex: fases aisladas trenzadas sobre el neutro portante) o conductores desnudos en redes antiguas.</td></tr>
<tr><td>Postes</td><td>De <b>hormigón armado</b> (los más usados), de madera tratada o metálicos; alturas típicas 9, 11, 12, 15 m. Se identifican por su altura y su carga de rotura (daN).</td></tr>
<tr><td>Crucetas y ménsulas</td><td>Sostienen los aisladores y conductores en la parte superior del poste.</td></tr>
<tr><td>Aisladores</td><td>De porcelana, vidrio o polímero: <b>de soporte (pin, line post)</b> en alineación y de <b>suspensión/retención (cadena)</b> en remates y ángulos.</td></tr>
<tr><td>Riendas (tensores, retenidas)</td><td>Cables de acero anclados al suelo que compensan los esfuerzos en postes de ángulo y de fin de línea.</td></tr>
<tr><td>Puesta a tierra</td><td>Jabalinas (varillas copperweld) y conductor de bajada; el neutro se aterra a lo largo de la red.</td></tr></table>
<h4>Equipos de maniobra y protección en distribución</h4>
<table><tr><th>Equipo</th><th>Función</th></tr>
<tr><td><b>Seccionador fusible (cut-out)</b></td><td>Protege ramales y transformadores: el fusible se funde con sobrecorriente y el tubo cae (indicación visible). Se opera con <b>pértiga</b>.</td></tr>
<tr><td><b>Seccionador cuchilla</b></td><td>Corte visible para aislar tramos; sin carga (o con carga si es "bajo carga" o se usa herramienta rompe-arco).</td></tr>
<tr><td><b>Reconectador (recloser)</b></td><td>Interruptor automático que abre ante una falla y <b>vuelve a cerrar</b> automáticamente varias veces (falla transitoria: rama, animal, descarga). Si la falla persiste, queda abierto ("bloqueado").</td></tr>
<tr><td><b>Seccionalizador</b></td><td>Cuenta las aperturas del reconectador de respaldo y <b>abre cuando el circuito está sin tensión</b>, después de un número programado de operaciones; aísla el tramo con falla permanente. No interrumpe corriente de falla.</td></tr>
<tr><td><b>Pararrayos (descargador)</b></td><td>Deriva a tierra las sobretensiones por rayos.</td></tr>
<tr><td><b>Fusibles NH</b> / disyuntores de BT</td><td>Protegen los circuitos de baja tensión a la salida del transformador.</td></tr>
<tr><td><b>Banco de capacitores</b></td><td>Compensa reactiva y mejora la tensión en alimentadores largos.</td></tr>
<tr><td><b>Regulador de tensión</b></td><td>Corrige la tensión en alimentadores largos (cambia automáticamente de derivación).</td></tr></table>
<h4>Topologías (configuraciones)</h4>
<ul><li><b>Radial</b>: un solo camino desde la fuente; simple y barata, pero ante una falla quedan sin servicio todos los clientes aguas abajo. Típica en zonas rurales.</li>
<li><b>En anillo (lazo)</b>: dos caminos posibles, normalmente operada abierta en un punto (seccionador "normal abierto"); permite transferir carga y reponer más rápido.</li>
<li><b>Mallada</b>: varias interconexiones; la más confiable y la más cara.</li></ul>
<h4>Redes aéreas y subterráneas</h4>
<ul><li><b>Aéreas</b>: más baratas y fáciles de reparar; expuestas a árboles, viento, rayos y choques de vehículos.</li>
<li><b>Subterráneas</b>: cables aislados en ductos; más caras, más seguras y estéticas, pero las fallas son más difíciles de localizar y reparar.</li></ul>
<div class="tip"><b>Tareas del electricista de distribución</b>: construcción y mantenimiento de redes aéreas y subterráneas, instalación de transformadores, seccionadores, reconectadores, medidores, conexión y corte de suministros, mantenimiento del alumbrado público, atención de reclamos y fallas, poda cerca de líneas, maniobras coordinadas con el centro de operación de distribución.</div>`},

{id:"tt-16", titulo:"16. Acometidas y suministro de energía", html:`
<div class="def">La <b>acometida</b> es la parte de la instalación que une la red de distribución de la ANDE con la instalación del cliente, hasta el <b>medidor</b> (o el punto de entrega). Según el Pliego, el suministro es la instalación que recibe la energía a través de la acometida.</div>
<h4>Tipos</h4>
<ul><li><b>Aérea</b>: con cable desde el poste de la red hasta la fachada o un pilar (poste de acometida) del cliente.</li>
<li><b>Subterránea</b>: con cable enterrado en ducto desde la red o el puesto de distribución.</li>
<li><b>Monofásica</b> (fase + neutro, 220 V) o <b>trifásica</b> (3 fases + neutro, 380/220 V), según la potencia solicitada.</li>
<li>En MT: el cliente con su propio puesto de distribución recibe 23 kV.</li></ul>
<h4>Componentes</h4>
<ul><li>Conductor de acometida (cable concéntrico o preensamblado), conectores a la red, grampas de retención.</li>
<li>Caño o pipeta de entrada, <b>pilar o caja de medición</b> con el medidor.</li>
<li><b>Llave limitadora de carga o termomagnética (TM)</b> después del medidor: establece la potencia solicitada.</li>
<li><b>Puesta a tierra</b> en el tablero del cliente.</li></ul>
<h4>Potencia solicitada y nivel de suministro</h4>
<ul><li>En BT la potencia solicitada la fija la llave limitadora o TM de la instalación; con ella se calculan la tasa de conexión y el depósito de garantía.</li>
<li>Según el <b>Reglamento de BT</b> (14.5): si la carga instalada <b>no pasa de 10 kW</b>, la acometida es <b>monofásica</b>; si pasa de <b>10 kW</b>, es <b>trifásica</b> y las cargas se reparten equilibradas entre las tres fases. Según el Pliego N.º 21, las potencias solicitadas hasta aproximadamente <b>41 kW</b> se sirven en <b>baja tensión</b>; por encima de cierto límite, el suministro es en <b>media tensión</b>.</li>
<li><b>Reglas del Reglamento de BT para la acometida</b> (11.4): cada propiedad tiene <b>un solo servicio</b>; el conductor del servicio es de <b>4 mm² de cobre</b> como mínimo hasta 20 m de largo y de <b>6 mm²</b> si es más largo, <b>sin empalmes ni derivaciones</b>; la altura de llegada del servicio es <b>5 m</b>. El material lo compra el usuario y lo instala la ANDE; una vez conectado, queda a cargo de la ANDE y el usuario no puede tocarlo.</li>
<li>El <b>medidor</b> va en un nicho, un pilar (mínimo 45 × 30 cm) o un cajón tipo ANDE en un poste, <b>accesible desde la calle</b>, a una altura de entre <b>0,60 m y 1,80 m</b> sobre la vereda.</li>
<div class="ej"><b>Ejemplo:</b> una llave trifásica de 3 × 63 A en 380 V permite una potencia de √3 × 380 × 63 ≈ <b>41,5 kVA</b>.</div>
<h4>Buenas prácticas de conexión</h4>
<ul><li>Respetar la <b>secuencia</b>: el neutro se conecta <b>primero</b> y se desconecta <b>último</b>.</li>
<li>Respetar las alturas mínimas: 5 m sobre calles y 3,5 m sobre lugares solo de peatones (Reglamento de BT, 32), y mantener las líneas a 1 m o más de ventanas, terrazas y escaleras.</li>
<li>No hacer empalmes en el vano de la acometida; usar conectores adecuados (en especial entre cobre y aluminio, conectores bimetálicos).</li>
<li>Precintar el medidor y la caja de medición.</li></ul>
<p><b>Conexiones clandestinas</b> ("enganches"): son peligrosas (riesgo de electrocución, incendio, sobrecarga de transformadores) y constituyen pérdida no técnica de energía. Su detección forma parte del control de pérdidas.</p>`},

{id:"tt-17", titulo:"17. Comercialización: conceptos del Pliego de Tarifas", html:`
<p>El temario pide los conceptos de comercialización "a nivel general". La fuente es el <b>Pliego de Tarifas N.º 21</b> de la ANDE (versión actualizada a noviembre de 2024).</p>
<table><tr><th>Concepto</th><th>Definición (resumida)</th></tr>
<tr><td><b>Cliente</b></td><td>Persona física o jurídica titular del contrato de suministro con la ANDE: es quien responde por la cuenta.</td></tr>
<tr><td><b>Usuario</b></td><td>Quien usa la energía en el inmueble; puede no ser el titular (por ejemplo, un inquilino).</td></tr>
<tr><td><b>Suministro</b></td><td>Instalación que recibe el servicio a través de la acometida; cada suministro tiene su número (NIS / cuenta) y su medidor.</td></tr>
<tr><td><b>Tensión de abastecimiento</b></td><td>Tensión nominal en la que la ANDE entrega la energía: <b>220 kV</b> (MAT), <b>66 kV</b> (AT), <b>23 kV</b> (MT), <b>380 V</b> (BT); monofásicas 23/√3 kV y 380/√3 V (≈ 220 V).</td></tr>
<tr><td><b>Potencia instalada</b></td><td>Suma de las potencias nominales de todos los aparatos e instalaciones del cliente (kW).</td></tr>
<tr><td><b>Potencia solicitada / reservada</b></td><td>En BT, la que fija la llave limitadora o TM. En MT binómica y AT, la <b>potencia reservada</b>: la que el cliente pidió que la ANDE tenga siempre a su disposición.</td></tr>
<tr><td><b>Consumo</b></td><td>Energía utilizada por el cliente en un lapso: kWh. Se obtiene con la diferencia de lecturas del medidor.</td></tr>
<tr><td><b>Demanda</b></td><td>Potencia requerida por el cliente a la ANDE (kW).</td></tr>
<tr><td><b>Demanda máxima</b></td><td>La mayor demanda en un lapso definido. Se calcula integrando la energía de cada intervalo de <b>15 minutos</b>: kWh del intervalo ÷ 0,25 h.</td></tr>
<tr><td><b>Demanda media</b></td><td>Energía consumida ÷ número de horas del período.</td></tr>
<tr><td><b>Factor de carga</b></td><td>Demanda media ÷ demanda máxima (de 0 a 1; cuanto más alto, más pareja es la carga).</td></tr>
<tr><td><b>Período de consumo</b></td><td>Lapso entre la fecha de la lectura anterior y la actual.</td></tr>
<tr><td><b>Ciclo de facturación</b></td><td>El mes y año de emisión de la factura.</td></tr>
<tr><td><b>Horario de punta de carga</b></td><td>De <b>lunes a sábado, de 18 a 22 horas</b>: cuando el sistema tiene más demanda.</td></tr>
<tr><td><b>Horario fuera de punta</b></td><td>De lunes a sábado de 0 a 18 h y de 22 a 24 h; los <b>domingos todo el día</b>.</td></tr>
<tr><td><b>Factor de potencia medio del mes</b></td><td>kWh ÷ √(kWh² + kVArh²). Mínimo 0,92 (recargo de 4 % del precio del kWh por cada centésimo debajo).</td></tr></table>
<div class="ej"><b>Demanda máxima:</b> en el intervalo de 15 min de mayor consumo, el medidor registró 30 kWh → demanda = 30 / 0,25 = <b>120 kW</b>.</div>
<div class="ej"><b>Factor de carga:</b> un cliente consumió 36.000 kWh en un mes de 720 h, con demanda máxima de 100 kW. Demanda media = 36.000/720 = 50 kW → factor de carga = 50/100 = <b>0,5</b>.</div>
<h4>Grupos de consumo</h4>
<p>Los clientes se clasifican según el uso <b>principal</b> de la energía:</p>
<ul><li><b>Residencial o doméstico</b> (viviendas): iluminación, electrodomésticos, climatización.</li>
<li><b>Industrial</b>: procesos de producción y transformación.</li>
<li><b>Gubernamental</b>: entidades del Estado.</li>
<li><b>Otros</b>: comercios, servicios y todo lo que no entra en los anteriores.</li>
<li><b>Alta y muy alta tensión</b>: clientes de cualquier grupo abastecidos en 66 o 220 kV.</li>
<li><b>Diferencial</b>: clientes de MT que piden facturación con consumo y potencia discriminados en <b>punta y fuera de punta</b>.</li>
<li><b>Alumbrado público</b> e <b>intensivo especial</b> (centros de datos, criptominería en MAT).</li></ul>
<p>Cada grupo tiene <b>categorías tarifarias</b> identificadas por un número. Ejemplo: en BT residencial, la <b>categoría 142</b> es la residencial normal y la <b>141</b> la <b>tarifa social</b> (con subsidio según la Ley 3480/2008, para familias de bajo consumo).</p>
<h4>La factura</h4>
<ul><li><b>Tarifa monómica</b>: se cobra solo la energía (kWh). Es la de los clientes de BT.</li>
<li><b>Tarifa binómica</b>: se cobra energía (kWh) <b>y</b> potencia (kW de potencia reservada o demanda máxima). Clientes de MT y AT.</li>
<li>Datos de una factura: nombre del cliente y número de cuenta (NIS), dirección, categoría tarifaria, número de medidor, <b>lectura anterior y actual</b> con sus fechas, <b>consumo</b> (kWh), período, precio unitario, importe de energía, otros cargos (alumbrado público, tasas), IVA, total, fecha de vencimiento, historial de consumo de los últimos meses.</li></ul>
<div class="ej"><b>Lectura de factura:</b> lectura anterior 45.230; actual 45.610 → consumo 380 kWh en 31 días → promedio diario 12,3 kWh.</div>
<h4>Medidores de energía</h4>
<ul><li><b>Electromecánicos</b> (de disco): el disco gira proporcional a la potencia; un registrador de ruedas cuenta los kWh. Constante en vueltas por kWh.</li>
<li><b>Electrónicos</b>: pantalla digital, pueden registrar varias tarifas (punta / fuera de punta), demanda máxima, reactiva; algunos se leen a distancia (<b>medidores inteligentes</b>) o son <b>prepagos</b>.</li>
<li><b>Monofásicos</b> (2 hilos) o <b>trifásicos</b> (4 hilos).</li>
<li><b>Medición directa</b>: toda la corriente pasa por el medidor (clientes chicos). <b>Medición indirecta</b>: con TC (y TP en MT); el consumo real = lectura × <b>constante de multiplicación</b> (relación de TC × relación de TP).</li></ul>
<p>Las tarifas en guaraníes cambian con el tiempo: para los precios, consultá siempre la página de <b>tarifas vigentes</b> de la ANDE.</p>`},

{id:"tt-18", titulo:"18. Prueba de habilidades y preguntas prácticas", html:`
<p>El acta del <b>electricista de distribución</b> agrega al temario una <b>prueba de habilidades</b>: "habilidades prácticas relacionadas con las funciones del cargo, a desarrollarse en el <b>patio de maniobras y entrenamiento</b> de la ANDE". No se publicó el detalle; conviene estar preparada para:</p>
<ul><li><b>Identificar</b> equipos y materiales: transformador, seccionador fusible, pararrayos, reconectador, aisladores, crucetas, conectores, cable preensamblado, medidores, pértiga, detector de tensión, equipo de puesta a tierra temporaria.</li>
<li><b>Usar correctamente el EPP</b>: casco, guantes dieléctricos con cobertor (revisarlos e inflarlos), arnés o cinturón con estrobo, calzado.</li>
<li><b>Subir a un poste</b> con escalera o trepadores, con amarre permanente.</li>
<li>Aplicar las <b>cinco reglas de oro</b> en orden, en voz alta si te lo piden: abrir, bloquear, verificar con detector (probado antes y después), aterrar (primero tierra, después fases) y señalizar.</li>
<li><b>Usar el multímetro y la pinza</b>: elegir la función, conectar bien, leer.</li>
<li>Hacer <b>conexiones</b> simples: una acometida, un empalme, cambiar un fusible con pértiga.</li></ul>
<h4>Situaciones prácticas típicas (para pensar la respuesta)</h4>
<div class="ej"><b>1. Cable caído en la calle.</b> No acercarse ni dejar que nadie se acerque; considerarlo energizado; señalizar la zona; avisar al centro de control para que corten; esperar la confirmación de corte y aterrar antes de tocarlo.</div>
<div class="ej"><b>2. Cliente sin energía.</b> Verificar si es solo esa casa (llave del cliente, medidor, acometida) o todo el sector (fusible del transformador, alimentador). Medir tensión en la acometida y en la salida del medidor.</div>
<div class="ej"><b>3. Fusible de un transformador quemado.</b> No reponer sin buscar la causa: inspeccionar la red de BT (cortocircuito, sobrecarga), medir la carga con la pinza. Reponer con la pértiga y el EPP, con el fusible de la capacidad correcta.</div>
<div class="ej"><b>4. Tensión baja en el extremo de una red.</b> Puede ser sobrecarga del transformador, conductor de sección insuficiente o red muy larga (caída de tensión), conexiones flojas o un desequilibrio de fases.</div>
<div class="ej"><b>5. Alarma de temperatura alta en un transformador de una subestación.</b> Verificar en el lugar el termómetro, el nivel de aceite y los ventiladores; medir la carga; informar al centro de control y seguir sus instrucciones.</div>
<div class="ej"><b>6. Actuó la protección y abrió un interruptor.</b> Registrar las señalizaciones y relés actuados, la hora y los valores; informar al centro de control; <b>no reponer</b> sin su autorización.</div>`},
{id:"tt-19", titulo:"19. Reglamentos de BT y MT de la ANDE: valores clave", html:`
<p>Resumen de los datos con número de los <b>Reglamentos de Baja y Media Tensión</b> de la ANDE (la bibliografía oficial del temario). Son reglamentos antiguos (de los años 70) para las instalaciones que se conectan a la red de la ANDE; algunos valores comerciales, como el factor de potencia que se factura, hoy los fija el Pliego de Tarifas.</p>
<h4>Reglamento de Baja Tensión</h4>
<table><tr><th>Tema</th><th>Valor</th></tr>
<tr><td>Qué es baja tensión</td><td>Instalaciones con tensión de servicio <b>igual o menor a 1.000 V</b>.</td></tr>
<tr><td>Sistemas de la ANDE en BT</td><td><b>Trifásico con neutro aterrado: 380 V entre fases y 220 V fase-neutro</b> (el normal). En redes antiguas: trifásico de 220 V sin neutro, o monofásico trifilar de 220 V.</td></tr>
<tr><td>Tolerancias</td><td>Tensión <b>±10 %</b>; frecuencia <b>±2 %</b> (50 Hz).</td></tr>
<tr><td>Aislación de conductores y aparatos</td><td>Para <b>600 V</b> como mínimo.</td></tr>
<tr><td>Partes metálicas (cajas, tableros, carcasas)</td><td>Deben conectarse a tierra. No se usan como tierra las bajadas de pararrayos ni las cañerías de gas o combustibles.</td></tr>
<tr><td>Resistencia del electrodo de tierra</td><td>No más de <b>10 Ω</b> en instalaciones nuevas; <b>25 Ω</b> en antiguas.</td></tr>
<tr><td>Cobre de los conductores</td><td>Resistencia máxima 17,84 Ω por km para 1 mm² a 20 °C (ρ ≈ 0,0178 Ω·mm²/m).</td></tr>
<tr><td>Circuito monofásico</td><td>Carga máxima <b>10 A</b> (2.200 W con fp 1).</td></tr>
<tr><td>Acometida monofásica o trifásica</td><td>Hasta <b>10 kW</b> instalados: monofásica. Más de 10 kW: <b>trifásica</b>, equilibrando las fases.</td></tr>
<tr><td>Caída de tensión máxima</td><td>Iluminación: <b>4 %</b> (2 % en el alimentador + 2 % en el circuito). Fuerza motriz o calefacción: <b>5 %</b> (4 % + 1 %).</td></tr>
<tr><td>Acometida (servicio)</td><td>Un solo servicio por propiedad. Conductor mínimo <b>4 mm² Cu</b> (hasta 20 m), <b>6 mm²</b> si es más largo; sin empalmes. Altura de llegada: <b>5 m</b>.</td></tr>
<tr><td>Medidor</td><td>Accesible desde la calle, a <b>0,60–1,80 m</b> del piso de la vereda.</td></tr>
<tr><td>Líneas aéreas de BT: altura mínima</td><td><b>5 m</b> con tránsito de vehículos; <b>3,5 m</b> solo peatones.</td></tr>
<tr><td>Líneas en el mismo poste</td><td>De arriba hacia abajo en <b>orden decreciente de tensión</b>; teléfono y señales, abajo. Separación vertical: <b>1,20 m</b> entre MT de 23 kV y BT; 60 cm entre líneas de BT y entre BT y teléfono.</td></tr>
<tr><td>Líneas aéreas y edificios</td><td>A no menos de <b>1 m</b> de ventanas, terrazas y escaleras; fuera del alcance de la mano. No pasar sobre terrenos de terceros sin permiso escrito.</td></tr></table>
<p><b>Resistencia de aislación mínima</b> (contra tierra), según la corriente máxima del circuito:</p>
<table><tr><th>Corriente del circuito</th><th>Mínimo</th></tr>
<tr><td>Hasta 10 A</td><td>600.000 Ω</td></tr><tr><td>11 a 30 A</td><td>500.000 Ω</td></tr><tr><td>31 a 60 A</td><td>400.000 Ω</td></tr>
<tr><td>61 a 100 A</td><td>300.000 Ω</td></tr><tr><td>101 a 200 A</td><td>200.000 Ω</td></tr><tr><td>201 a 400 A</td><td>100.000 Ω</td></tr><tr><td>Más de 400 A</td><td>50.000 Ω</td></tr></table>
<h4>Reglamento de Media Tensión</h4>
<table><tr><th>Tema</th><th>Valor</th></tr>
<tr><td>Sistema de la ANDE en MT</td><td>Trifásico con <b>neutro aterrado</b>, <b>23.000 V</b> entre fases (≈ 13,2 kV fase-neutro). En redes antiguas, 6.000 V sin neutro.</td></tr>
<tr><td>Tolerancias</td><td>Frecuencia ±2 %; tensión ±5 %.</td></tr>
<tr><td>Puesta a tierra (instalaciones y puestos)</td><td>No más de <b>5 Ω</b> en cualquier época del año. Si con un electrodo no alcanza, se agregan otros separados <b>3 m</b> como mínimo.</td></tr>
<tr><td>Tierras de líneas aéreas</td><td>Cada tierra individual hasta <b>25 Ω</b>; el conjunto, hasta <b>15 Ω</b>. Conductor de tierra de <b>25 mm² de cobre</b> como mínimo. El neutro se aterra en más de un punto.</td></tr>
<tr><td>Conductores de MT al suelo</td><td>Mínimo <b>6 m</b> en las peores condiciones (con más flecha).</td></tr>
<tr><td>Separación entre circuitos</td><td>En la misma estructura, nunca menos de <b>65 cm</b>. En estructuras distintas: la flecha máxima + 1 cm por kV, y nunca menos de <b>1 m</b>.</td></tr>
<tr><td>Servicio (acometida) en MT</td><td>Sale de un poste de la ANDE; conductor mínimo <b>10 mm² de cobre</b> (o aluminio equivalente); vano libre de <b>50 m</b> como máximo.</td></tr>
<tr><td>Puestos de transformación aéreos</td><td>Partes con tensión a <b>5 m</b> o más del suelo (3,5 m si hay una malla metálica aterrada de protección).</td></tr>
<tr><td>Seccionadores y seccionadores fusibles</td><td>Instalados de modo que <b>no puedan cerrarse por la gravedad</b> (si no, con enclavamiento), en lugar accesible y visible; se operan con pértiga.</td></tr>
<tr><td>Protección de una salida según la carga</td><td>Hasta <b>200 kVA</b>: seccionadores fusibles. De <b>200 a 630 kVA</b>: seccionadores de carga con fusibles. Más de 630 kVA: interruptor con protección.</td></tr>
<tr><td>Factor de potencia (reglamentos)</td><td>No menor a <b>0,8</b> en la demanda máxima. Para la factura rige hoy el Pliego N.º 21: fp medio mensual ≥ <b>0,92</b>.</td></tr></table>
<div class="tip">Para memorizar: <b>MT al suelo 6 m · BT 5 m (calles) y 3,5 m (peatones) · MT-BT en el mismo poste 1,20 m · tierra en MT 5 Ω · tierra BT nueva 10 Ω · caída de tensión 4 % luz y 5 % motores · monofásica hasta 10 kW</b>.</div>`}
);
})();
