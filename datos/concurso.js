window.CONCURSO = {
titulo: "ANDE · Concurso Público de Ingreso 2026 · Cargos operativos, región Este (Alto Paraná)",
subtitulo: "Operador de Estaciones y Subestaciones IV · Electricista de Distribución IV · Alto Paraná",
prueba: {
  fecha: null, /* cuando la ANDE publique la fecha, poner aquí "AAAA-MM-DDTHH:MM:00-03:00" */
  texto: "Fecha a confirmar por la Comisión de Selección",
  nota: "Todavía no se publicó la fecha de la prueba de conocimientos. Se anuncia por acta en <b>Paraguay Concursa</b>. Vale <b>hasta 35 puntos</b>: técnica (hasta 30) + guaraní escrito (hasta 5)."
},
cargos: [
  { nombre: "Operador de Estaciones y Subestaciones IV", codigo: "765_CPI_ANDE", convocatoria: "ANDE-CPI-08-2026", idPortal: "12603",
    lugar: "Alto Paraná · Departamento de Transmisión Este (GT/TES)", vacancias: "4", salario: "Gs. 4.300.900", horario: "Según el perfil del cargo (operación de estaciones, con turnos)",
    funciones: [
      "Operar estaciones y subestaciones de 500, 220, 66 y 23 kV.",
      "Inspección diaria de equipos y registro de tensiones, corrientes y eventos.",
      "Maniobras ordenadas por los centros de control; habilitar equipos para mantenimiento.",
      "Atender los sistemas de emergencia: grupos generadores, compensadores estáticos, baterías.",
      "Cumplir las normas de seguridad; conducir vehículos de la institución."
    ] },
  { nombre: "Electricista de Distribución IV", codigo: "721_CPI_ANDE", convocatoria: "ANDE-CPI-06-2026", idPortal: "12543",
    lugar: "Alto Paraná · Departamento de Distribución Regional Alto Paraná (DR/DAP)", vacancias: "1", salario: "Gs. 4.731.400", horario: "Lunes a viernes, 8 horas, con turnos rotativos",
    funciones: [
      "Construcción y mantenimiento de redes aéreas y subterráneas de distribución.",
      "Instalación de transformadores y equipos de distribución; control de la red.",
      "Operación del sistema de distribución y atención de fallas.",
      "Mantenimiento del alumbrado público; supervisión de obras.",
      "Cumplir las normas de seguridad; conducir vehículos de la institución."
    ] }
],
partes: [
  { nombre: "Conocimientos técnicos", puntos: 30, teoria: "t-tec", secs: ["fun", "cal", "seg", "med", "sep", "dis", "com"], color: "#c2410c" },
  { nombre: "Guaraní escrito", puntos: 5, teoria: "t-gua", secs: ["gua"], color: "#8a3fb0" }
],
evaluacion: {
  nota: "Total 100 puntos. Para quedar seleccionado hay que llegar al <b>60 %</b> del puntaje total.",
  matriz: [["Evaluación curricular", 50], ["Prueba de conocimientos (técnica 30 + guaraní 5)", 35], ["Evaluación psicotécnica", 10], ["Entrevista", 5]],
  detalle: [
    ["Experiencia laboral", 25, "Específica: hasta 15 (desde 3 meses). General: hasta 10 (desde 2 años)."],
    ["Formación académica", 15, "Bachiller técnico (electricidad, electromecánica, electrotecnia): 15. Bachiller: 12."],
    ["Capacitación", 10, "Por curso: 5 pts (40 h o más), 4 (20 a 39 h), 3 (13 a 19 h), 2 (5 a 12 h), 1 (1 a 4 h). Hasta 10."],
    ["Prueba técnica", 30, "Los 7 puntos del temario: preguntas conceptuales, identificación de equipos, situaciones prácticas y cálculos básicos."],
    ["Guaraní escrito", 5, "Art. 17 de la Ley 4251/10 de Lenguas."],
    ["Psicotécnica", 10, "Aptitudes y personalidad para el cargo."],
    ["Entrevista", 5, "Con la Comisión de Selección."]
  ],
  desempate: "<b>Desempate</b>: 1) prueba teórico-práctica; 2) experiencia específica; 3) capacitación; 4) años de experiencia; 5) horas de capacitación."
},
llevar: [
  "Requisito: <b>Educación Media</b> concluida (el bachiller técnico en electricidad, electromecánica o electrotecnia suma más puntos) y <b>240 horas</b> de capacitación.",
  "Formulario de postulación y título, con certificados de capacitación (con carga horaria).",
  "Certificado de vida y residencia: hay que <b>residir en el departamento</b> del cargo.",
  "Certificado médico (de no más de 3 meses) que diga que es apta para trabajos en altura, esfuerzo físico moderado y a la intemperie.",
  "La postulación fue por carpeta digital en postulaciones.ande.gov.py con Identidad Electrónica (del 20 al 26/10/2026).",
  "Para la prueba: cédula de identidad, bolígrafo y <b>calculadora</b> (confirmalo en el acta que fije la fecha)."
],
estado: {
  acta: "Actas del 24/11/2026: Acta N.º 2 (operadores) y Acta N.º 03 (electricista): listas de admitidos y no admitidos y apertura del período de tachas.",
  pasos: [
    ["hecho", "Convocatoria", "Octubre 2026"],
    ["hecho", "Postulación", "20 al 26/10"],
    ["hecho", "Admitidos", "24/11"],
    ["actual", "Tachas y evaluación curricular", "Desde el 24/11"],
    ["", "Prueba de conocimientos", "Fecha a confirmar"],
    ["", "Psicotécnica y entrevista", "Después de la prueba"]
  ],
  texto: "Los pasos siguientes y la fecha de la prueba se publican por acta. Revisá Paraguay Concursa cada semana: buscá los cargos por su código (765_CPI_ANDE y 721_CPI_ANDE).",
  contacto: "Sección Selección del Personal de la ANDE · andeseleccion2026@gmail.com · (021) 217 2880 / 217 2559 / 217 2765 / 217 2865 · lunes a viernes de 08:00 a 15:00"
},
temarioNota: "Temario del Acta 01/2026 (operadores) y del Acta 02/2026 (electricista): \"todos los cargos convocados\" tienen el mismo temario técnico. El acta del electricista agrega una <b>prueba de habilidades</b> en el patio de maniobras de la ANDE. Tocá cada punto para ir a su tema.",
temario: [
  { parte: "1. Fundamentos de electricidad", items: [
    ["Tensión, corriente, resistencia, potencia y energía; unidades V, A, Ω, W, kW, kWh", "t-tec/tt-01"],
    ["Corriente continua y alterna; frecuencia", "t-tec/tt-02"],
    ["Circuitos en serie y en paralelo", "t-tec/tt-03"],
    ["Sistemas monofásicos y trifásicos", "t-tec/tt-04"] ] },
  { parte: "2. Leyes y cálculos eléctricos básicos", items: [
    ["Ley de Ohm, potencia, energía y consumo", "t-tec/tt-05"],
    ["Leyes de Kirchhoff", "t-tec/tt-06"],
    ["Potencia activa, reactiva y aparente; factor de potencia", "t-tec/tt-07"],
    ["Cálculos aplicados a situaciones prácticas", "t-tec/tt-08"] ] },
  { parte: "3. Seguridad eléctrica", items: [
    ["Riesgo eléctrico; contacto directo e indirecto", "t-tec/tt-09"],
    ["Prevención, EPP y distancias de seguridad", "t-tec/tt-10"],
    ["Cinco reglas de oro y precauciones generales", "t-tec/tt-11"] ] },
  { parte: "4. Mediciones eléctricas", items: [
    ["Instrumentos, conexión, escalas, interpretación y seguridad", "t-tec/tt-12"] ] },
  { parte: "5. Sistemas eléctricos de potencia (acta de operadores)", items: [
    ["SEP, etapas y niveles de tensión", "t-tec/tt-13"],
    ["Estaciones y subestaciones: equipos y maniobras", "t-tec/tt-14"] ] },
  { parte: "6. Distribución de energía eléctrica", items: [
    ["Redes de MT y BT, puestos de distribución, conductores, postes, equipos", "t-tec/tt-15"],
    ["Acometidas y suministro", "t-tec/tt-16"],
    ["Valores clave de los Reglamentos de BT y MT de la ANDE", "t-tec/tt-19"] ] },
  { parte: "7. Comercialización y suministro", items: [
    ["Cliente, tensión de abastecimiento, demanda, horario de punta, grupos, factura, medidores", "t-tec/tt-17"] ] },
  { parte: "Prueba de habilidades (acta del electricista)", items: [
    ["Habilidades prácticas en el patio de maniobras y situaciones prácticas", "t-tec/tt-18"] ] },
  { parte: "Guaraní escrito (5 puntos)", items: [
    ["Gramática básica y vocabulario", "t-gua/tg-01"] ] }
],
bibliografiaNota: "Bibliografía indicada en las actas. Para los temas propios de la ANDE manda la documentación institucional vigente.",
bibliografia: [
  ["Fundamentos, leyes, circuitos (caps. 9, 10 y 15)", "OpenStax · Física universitaria, volumen 2 (gratis, en español)", "https://openstax.org/details/books/f%C3%ADsica-universitaria-volumen-2/"],
  ["Instalaciones de baja tensión", "ANDE · Reglamento de Baja Tensión", "https://www.ande.gov.py/documentos/Reglamentos_de_la_ande/Reglamento%20de%20Baja%20Tension%20ANDE.pdf"],
  ["Instalaciones de media tensión", "ANDE · Reglamento de Media Tensión", "https://www.ande.gov.py/documentos/Reglamentos_de_la_ande/Reglamento%20MT%20de%20la%20ANDE.pdf"],
  ["Distribución y suministro", "ANDE · Instrucciones técnicas e Informaciones útiles", "https://www.ande.gov.py/informaciones_utiles.php"],
  ["Comercialización y tarifas", "ANDE · Tarifas vigentes y Pliego de Tarifas N.º 21", "https://www.ande.gov.py/tarifas_vigentes.php"],
  ["Novedades del concurso", "Paraguay Concursa", "https://paraguayconcursa.mef.gov.py/"]
]
};
