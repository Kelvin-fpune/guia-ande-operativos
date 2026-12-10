/* Guía de estudio – Concurso ANDE 2026 · cargos operativos (Operador de Estaciones y
   Subestaciones IV / Electricista de Distribución IV).
   Página estática: funciona abierta como archivo, con servidor.py (guarda en progreso.json) y
   publicada en GitHub Pages. Con usuario y contraseña guarda el avance en un repositorio
   privado de GitHub, el mismo en todos los equipos. */
(function () {
"use strict";

const CLAVE = "guia-op-2026";             // claves propias: no se mezclan con otra guía en la misma dirección
const CLAVE_PREFS = "guia-op-prefs";
let S = { items: {}, simulacros: [], teoria: {}, vistos: {}, actualizado: null };
let modo = "navegador", fallo = false, tGuardar = null;
let prefs = {};
try { prefs = JSON.parse(localStorage.getItem(CLAVE_PREFS) || "{}"); } catch (e) {}

const $ = (id) => document.getElementById(id);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const LETRAS = "ABCDE";
const TIPOS = { p: "Pregunta", r: "Problema resuelto", o: "Opción múltiple" };
const enGithub = /github\.io$/i.test(location.hostname);

/* ---------- íconos (trazo de línea, estilo de la guía) ---------- */
const ICON = {
  inicio: '<path d="M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
  libro: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/>',
  lapiz: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
  reloj: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  barras: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  impr: '<path d="M6 9V2h12v7"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><path d="M6 14h12v8H6z"/>',
  izq: '<path d="M15 18l-6-6 6-6"/>', der: '<path d="M9 18l6-6-6-6"/>',
  lista: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
  play: '<rect x="2" y="5" width="20" height="14" rx="4"/><path d="M10 9l5 3-5 3z"/>',
  nota: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
  bajar: '<path d="M12 3v12M7 10l5 5 5-5M5 21h14"/>', subir: '<path d="M12 21V9M7 14l5-5 5 5M5 3h14"/>',
  buscar: '<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/>',
  ok: '<path d="M20 6L9 17l-5-5"/>',
  cal: '<rect x="3" y="4" width="18" height="17" rx="3"/><path d="M3 9h18M8 2v4M16 2v4"/>'
};
const svg = (n) => '<svg viewBox="0 0 24 24">' + ICON[n] + "</svg>";

/* ---------- índices de datos ---------- */
const ITEM = {}, SEC_DE = {};
GUIA.forEach((s) => s.items.forEach((i) => { ITEM[i.id] = i; SEC_DE[i.id] = s; }));
/* mezcla el orden de las opciones en cada sesión, para no memorizar la letra */
Object.values(ITEM).forEach((i) => {
  if (i.t !== "o") return;
  const idx = i.ops.map((_, k) => k);
  for (let k = idx.length - 1; k > 0; k--) { const j = Math.floor(Math.random() * (k + 1)); [idx[k], idx[j]] = [idx[j], idx[k]]; }
  i.ops = idx.map((k) => i.ops[k]); i.ok = idx.indexOf(i.ok);
});
const materia = (id) => TEORIA.find((t) => t.id === id);
const C = window.CONCURSO || null;
const FUERA = new Set((C && C.fuera) || []);
const oficial = (i) => !FUERA.has(i.id) && !!SEC_DE[i.id].puntos;
const chipFuera = '<span class="estado e-gris" title="Fuera del temario oficial">Complementario</span>';
function diasPrueba() {
  if (!C || !C.prueba.fecha) return null;
  const f = new Date(C.prueba.fecha), hoy = new Date();
  const d0 = Date.UTC(hoy.getFullYear(), hoy.getMonth(), hoy.getDate()), d1 = Date.UTC(f.getFullYear(), f.getMonth(), f.getDate());
  return Math.round((d1 - d0) / 86400000);
}
function textoDias(d) { return d === null ? "Fecha a confirmar" : d > 1 ? "Faltan " + d + " días" : d === 1 ? "Es mañana" : d === 0 ? "Es hoy" : "Ya se rindió"; }
const seccion = (id) => GUIA.find((s) => s.id === id);

/* ---------- guardado ----------
   Tres modos:
   · "cuenta": la estudiante entra con usuario y contraseña; el avance se guarda en un archivo
     de un repositorio PRIVADO de GitHub (mismo avance en el iPhone, el iPad y la PC).
   · "archivo": servidor.py en la computadora (progreso.json)
   · "navegador": solo localStorage
   Siempre queda además una copia en el navegador. */
const CLAVE_CUENTA = "guia-op-cuenta", CLAVE_PEND = "guia-op-pendiente";
let cuenta = null, shaRemoto = null, estadoNube = "", subiendo = false, cambios = 0, tSubir = null, ultimaSync = null;
try { cuenta = JSON.parse(localStorage.getItem(CLAVE_CUENTA) || "null"); } catch (e) {}
if (cuenta && (!cuenta.token || !cuenta.owner || !cuenta.repo)) cuenta = null;
const pendienteLocal = () => { try { return localStorage.getItem(CLAVE_PEND) === "1"; } catch (e) { return false; } };
function marcarPendiente(v) { try { if (v) localStorage.setItem(CLAVE_PEND, "1"); else localStorage.removeItem(CLAVE_PEND); } catch (e) {} }

function normalizar(d) {
  if (!d || typeof d !== "object") return null;
  return {
    items: d.items && typeof d.items === "object" ? d.items : {},
    simulacros: Array.isArray(d.simulacros) ? d.simulacros : [],
    teoria: d.teoria && typeof d.teoria === "object" ? d.teoria : {},
    vistos: d.vistos && typeof d.vistos === "object" ? d.vistos : {},
    actualizado: d.actualizado || null
  };
}
function vacio(d) { return !d || (!Object.keys(d.items).length && !d.simulacros.length && !Object.keys(d.teoria).length && !Object.keys(d.vistos).length); }
function leerLocal() { try { return normalizar(JSON.parse(localStorage.getItem(CLAVE) || "null")); } catch (e) { return null; } }
function guardarLocal() { try { localStorage.setItem(CLAVE, JSON.stringify(S)); } catch (e) {} }

/* Une dos estados: en cada ejercicio gana el cambio más reciente; temas leídos, videos vistos y simulacros se suman. */
function fusionar(a, b) {
  if (!a) return b; if (!b) return a;
  const r = { items: {}, simulacros: [], teoria: Object.assign({}, b.teoria, a.teoria), vistos: Object.assign({}, b.vistos, a.vistos),
    actualizado: (a.actualizado || "") > (b.actualizado || "") ? a.actualizado : b.actualizado };
  new Set(Object.keys(a.items).concat(Object.keys(b.items))).forEach((id) => {
    const x = a.items[id], y = b.items[id];
    if (!x || !y) { r.items[id] = x || y; return; }
    const gana = (x.t || "") >= (y.t || "") ? x : y, otro = gana === x ? y : x;
    r.items[id] = Object.assign({}, gana);
    if (!("n" in gana) && otro.n) r.items[id].n = otro.n;
    /* veces en simulacro: se queda con el mayor contador y la fecha más reciente */
    if ((otro.vs || 0) > (gana.vs || 0)) r.items[id].vs = otro.vs;
    if ((otro.us || "") > (gana.us || "")) r.items[id].us = otro.us;
  });
  const sims = {}; a.simulacros.concat(b.simulacros).forEach((x) => { sims[x.fecha] = x; });
  r.simulacros = Object.values(sims).sort((p, q) => (p.fecha < q.fecha ? -1 : 1));
  return r;
}

/* --- Acceso con usuario y contraseña ---
   datos/acceso.js trae los datos de la cuenta CIFRADOS (AES-GCM, clave derivada con PBKDF2 de
   usuario + contraseña). Sin la contraseña no se pueden leer. El token solo da acceso al
   repositorio privado donde se guarda el avance. */
const b64aBytes = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
const bytesAb64 = (b) => { let s = ""; const u = new Uint8Array(b); for (let i = 0; i < u.length; i += 0x8000) s += String.fromCharCode.apply(null, u.subarray(i, i + 0x8000)); return btoa(s); };
const normUsuario = (u) => String(u || "").trim().toLowerCase();
async function derivarClave(usuario, clave, sal, iteraciones) {
  const base = await crypto.subtle.importKey("raw", new TextEncoder().encode(normUsuario(usuario) + "\n" + clave), "PBKDF2", false, ["deriveKey"]);
  return crypto.subtle.deriveKey({ name: "PBKDF2", salt: sal, iterations: iteraciones, hash: "SHA-256" }, base, { name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]);
}
async function cifrarCuenta(usuario, clave, datos) {
  const sal = crypto.getRandomValues(new Uint8Array(16)), iv = crypto.getRandomValues(new Uint8Array(12)), it = 600000;
  const k = await derivarClave(usuario, clave, sal, it);
  const ct = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, k, new TextEncoder().encode(JSON.stringify(datos)));
  return { it, sal: bytesAb64(sal), iv: bytesAb64(iv), ct: bytesAb64(ct) };
}
async function abrirCuenta(usuario, clave) {
  if (!window.crypto || !crypto.subtle) throw new Error("cripto");
  const A = window.ACCESO;
  if (!A || !Array.isArray(A.cuentas) || !A.cuentas.length) throw new Error("sin-acceso");
  for (const c of A.cuentas) {
    try {
      const k = await derivarClave(usuario, clave, b64aBytes(c.sal), c.it);
      const pt = await crypto.subtle.decrypt({ name: "AES-GCM", iv: b64aBytes(c.iv) }, k, b64aBytes(c.ct));
      return JSON.parse(new TextDecoder().decode(pt));
    } catch (e) { /* no es esta cuenta: se prueba la siguiente */ }
  }
  throw new Error("clave");
}

/* --- GitHub: un archivo JSON en un repositorio privado --- */
const utf8a64 = (s) => bytesAb64(new TextEncoder().encode(s));
const b64aUtf8 = (s) => new TextDecoder().decode(b64aBytes(String(s).replace(/\s/g, "")));
function urlArchivo(c) {
  return "https://api.github.com/repos/" + encodeURIComponent(c.owner) + "/" + encodeURIComponent(c.repo) + "/contents/" +
    String(c.ruta || "progreso.json").split("/").map(encodeURIComponent).join("/");
}
async function gh(c, url, opciones) {
  const ctl = new AbortController(), t = setTimeout(() => ctl.abort(), 20000);
  try {
    const o = Object.assign({ cache: "no-store", signal: ctl.signal }, opciones || {});
    o.headers = Object.assign({ "Authorization": "Bearer " + c.token, "Accept": "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28" }, o.headers || {});
    return await fetch(url, o);
  } finally { clearTimeout(t); }
}
async function ghLeer(c) {
  c = c || cuenta;
  const r = await gh(c, urlArchivo(c) + "?ref=" + encodeURIComponent(c.rama || "main") + "&t=" + Date.now());
  if (r.status === 404) return { sha: null, datos: null };
  if (r.status === 401 || r.status === 403) throw new Error("token");
  if (!r.ok) throw new Error("servidor");
  const j = await r.json();
  let datos = null;
  try { datos = normalizar(JSON.parse(b64aUtf8(j.content || ""))); } catch (e) { datos = null; }
  return { sha: j.sha, datos };
}
async function ghEscribir(datos, sha) {
  const cuerpo = { message: "Avance " + new Date().toISOString().slice(0, 16).replace("T", " "), content: utf8a64(JSON.stringify(datos)), branch: cuenta.rama || "main" };
  if (sha) cuerpo.sha = sha;
  const r = await gh(cuenta, urlArchivo(cuenta), { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(cuerpo) });
  if (r.status === 409 || r.status === 422) return { conflicto: true };   // el archivo cambió desde otro equipo
  if (r.status === 401 || r.status === 403) throw new Error("token");
  if (!r.ok) throw new Error("servidor");
  const j = await r.json();
  return { ok: true, sha: j.content && j.content.sha };
}
function errorNube(e) {
  estadoNube = e && e.message === "token" ? "error-token" : (navigator.onLine === false ? "sin-conexion" : "error");
}
async function subir() {
  if (!cuenta || subiendo) return;
  subiendo = true; estadoNube = "subiendo"; pintarGuardado();
  const marca = cambios;
  try {
    for (let intento = 0; intento < 4; intento++) {
      const j = await ghEscribir(S, shaRemoto);
      if (j.ok) {
        shaRemoto = j.sha; ultimaSync = new Date();
        if (marca === cambios) marcarPendiente(false);
        estadoNube = "ok"; break;
      }
      /* conflicto: otro equipo guardó antes. Se trae lo de GitHub, se une con lo de acá y se reintenta. */
      const r = await ghLeer();
      const antes = JSON.stringify(S);
      S = fusionar(S, r.datos); shaRemoto = r.sha; guardarLocal();
      if (JSON.stringify(S) !== antes) repintar();
    }
  } catch (e) { errorNube(e); }
  subiendo = false; pintarGuardado();
  if (pendienteLocal() && estadoNube === "ok" && marca !== cambios) programarSubida(1500);
}
function programarSubida(ms) { clearTimeout(tSubir); tSubir = setTimeout(subir, ms); }
/* Trae lo que se cargó desde otro equipo (al abrir la guía o al volver a la pestaña). */
async function traerNube() {
  if (!cuenta || subiendo) return;
  try {
    const r = await ghLeer();
    if (r.sha !== shaRemoto || !r.datos) {
      const antes = JSON.stringify(S);
      if (!r.datos) { shaRemoto = r.sha; marcarPendiente(true); programarSubida(100); }
      else if (pendienteLocal()) { S = fusionar(S, r.datos); shaRemoto = r.sha; programarSubida(100); }
      else { S = r.datos; shaRemoto = r.sha; }
      guardarLocal();
      if (JSON.stringify(S) !== antes) repintar();
    }
    ultimaSync = new Date();
    if (!pendienteLocal()) estadoNube = "ok";
  } catch (e) { errorNube(e); }
  pintarGuardado();
}
function repintar() { const y = window.scrollY; if (typeof render === "function" && !(sim && !sim.fin)) { render(); window.scrollTo(0, y); } }

/* Entra con usuario y contraseña: abre los datos cifrados, prueba el acceso y une el avance. */
async function entrar(usuario, clave) {
  const d = await abrirCuenta(usuario, clave);
  const c = { usuario: normUsuario(usuario), nombre: d.nombre || usuario, token: d.token, owner: d.owner, repo: d.repo, ruta: d.ruta || "progreso.json", rama: d.rama || "main" };
  const r = await ghLeer(c);                 // valida el token y trae el avance guardado
  cuenta = c; modo = "cuenta"; shaRemoto = r.sha;
  try { localStorage.setItem(CLAVE_CUENTA, JSON.stringify(c)); } catch (e) {}
  S = fusionar(S, r.datos);                  // la primera vez se junta lo de este equipo con lo de GitHub
  guardarLocal(); marcarPendiente(true); cambios++;
  prefs.sinCuenta = false; guardarPrefs();
  await subir();
}
function salir() {
  cuenta = null; shaRemoto = null; estadoNube = "";
  try { localStorage.removeItem(CLAVE_CUENTA); } catch (e) {}
  marcarPendiente(false);
  modo = "navegador";
}

async function cargar() {
  const local = leerLocal();
  if (cuenta) {
    modo = "cuenta";
    S = local || S;
    try {
      const r = await ghLeer(); shaRemoto = r.sha; ultimaSync = new Date();
      if (!r.datos) { marcarPendiente(true); }
      else if (pendienteLocal() && local) { S = fusionar(local, r.datos); }
      else { S = r.datos; }
      guardarLocal(); estadoNube = "ok";
      if (pendienteLocal()) programarSubida(200);
    } catch (e) { errorNube(e); }
  } else if (location.protocol.indexOf("http") === 0 && !enGithub) {
    try {
      const ctl = new AbortController(); const t = setTimeout(() => ctl.abort(), 1500);
      const r = await fetch("api/progreso", { cache: "no-store", signal: ctl.signal });
      clearTimeout(t);
      if (r.ok) {
        const arch = normalizar(await r.json());
        modo = "archivo";
        if (vacio(arch) && local) { S = local; guardar(); }
        else if (arch) {
          S = (local && local.actualizado && arch.actualizado && local.actualizado > arch.actualizado) ? local : arch;
          if (S === local) guardar();
        }
      }
    } catch (e) { /* sin servidor: queda en el navegador */ }
  }
  if (modo === "navegador" && local) S = local;
  Object.values(S.items).forEach((d) => { delete d.r; }); // las opciones se mezclan en cada sesión
}
function guardar() {
  S.actualizado = new Date().toISOString();
  guardarLocal();
  if (modo === "cuenta") { cambios++; marcarPendiente(true); programarSubida(4000); }
  else if (modo === "archivo") {
    clearTimeout(tGuardar);
    tGuardar = setTimeout(() => {
      fetch("api/progreso", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(S) })
        .then((r) => { fallo = !r.ok; pintarGuardado(); })
        .catch(() => { fallo = true; pintarGuardado(); });
    }, 300);
  }
  pintarGuardado();
}
/* Al salir de la app (cambiar de app en el iPhone/iPad, cerrar la pestaña) se sube enseguida lo pendiente;
   al volver se trae lo que se haya cargado desde otro equipo. */
document.addEventListener("visibilitychange", () => {
  if (!cuenta) return;
  if (document.visibilityState === "hidden") { if (pendienteLocal()) { clearTimeout(tSubir); subir(); } }
  else if (pendienteLocal()) subir(); else traerNube();
});
window.addEventListener("online", () => { if (cuenta) { if (pendienteLocal()) subir(); else traerNube(); } });
window.addEventListener("pagehide", () => { if (cuenta && pendienteLocal() && !subiendo) { clearTimeout(tSubir); subir(); } });
function guardarPrefs() {
  try { localStorage.setItem(CLAVE_PREFS, JSON.stringify(prefs)); } catch (e) {}
  const h = document.documentElement;
  h.classList.toggle("oscuro", !!prefs.oscuro);
  h.classList.remove("letra-1", "letra-2");
  if (prefs.letra) h.classList.add("letra-" + prefs.letra);
  pintarGuardado();
}
function pintarGuardado() {
  let t;
  if (modo === "cuenta") {
    const quien = esc(cuenta.nombre || cuenta.usuario);
    if (estadoNube === "ok") t = '<span class="punto ok"></span><b>Guardado en tu cuenta</b><br>' + quien + ' · el mismo avance en todos tus equipos.';
    else if (estadoNube === "subiendo") t = '<span class="punto ok"></span><b>Guardando en tu cuenta…</b><br>' + quien + ' · el mismo avance en todos tus equipos.';
    else if (estadoNube === "sin-conexion") t = '<span class="punto"></span><b>Sin conexión</b><br>Se guarda en este equipo y se sube solo cuando vuelva internet.';
    else if (estadoNube === "error-token") t = '<span class="punto mal"></span><b>La cuenta no tiene acceso al guardado.</b><br>Puede haber vencido el permiso: avisá a quien configuró la guía.';
    else t = '<span class="punto"></span><b>No se pudo guardar en la cuenta ahora.</b><br>Queda guardado en este equipo; se reintenta solo.';
  }
  else if (modo === "archivo" && !fallo) t = '<span class="punto ok"></span><b>Guardado en progreso.json</b><br>en la carpeta de la guía.';
  else if (modo === "archivo") t = '<span class="punto"></span><b>No se pudo guardar el archivo.</b><br>¿Se cerró la ventana del servidor? Queda una copia en este navegador.';
  else t = '<span class="punto"></span><b>Guardado solo en este equipo.</b><br>' + (hayAcceso() ? '<a href="#/entrar">Entrá con tu usuario</a> para tener el mismo avance en todos tus equipos.' : "Para usarla en varios equipos, descargá una copia en «Mi progreso».");
  t += '<div class="prefs"><button data-a="letra-" title="Letra más chica">A−</button><button data-a="letra+" title="Letra más grande">A+</button>' +
       '<button data-a="tema">' + (prefs.oscuro ? "Claro" : "Oscuro") + "</button></div>";
  $("guardado").innerHTML = t;
}
const hayAcceso = () => !!(window.ACCESO && Array.isArray(window.ACCESO.cuentas) && window.ACCESO.cuentas.length);

/* ---------- cálculos de avance ---------- */
const est = (id) => (S.items[id] && S.items[id].e) || "";
function avSec(s) { let ok = 0, rep = 0; s.items.forEach((i) => { const e = est(i.id); if (e === "ok") ok++; else if (e === "rep") rep++; }); return { n: s.items.length, ok, rep }; }
function avMat(t) { let ok = 0; t.temas.forEach((x) => { if (S.teoria[x.id]) ok++; }); return { n: t.temas.length, ok, rep: 0 }; }
function total(lista, fn) { return lista.reduce((a, x) => { const r = fn(x); a.n += r.n; a.ok += r.ok; a.rep += r.rep; return a; }, { n: 0, ok: 0, rep: 0 }); }
const pct = (r) => (r.n ? Math.round((100 * r.ok) / r.n) : 0);
const pista = (r, cls) => '<div class="pista"><i class="' + (cls || "p-ok") + '" style="width:' + (r.n ? (100 * r.ok) / r.n : 0) + '%"></i>' +
  (r.rep ? '<i class="p-rep" style="width:' + (100 * r.rep) / r.n + '%"></i>' : "") + "</div>";
function siguienteTema() {
  for (const t of TEORIA) for (const x of t.temas) if (!S.teoria[x.id]) return { t, x };
  return null;
}

/* ---------- avisos ---------- */
let tAviso = null, deshacer = null;
function aviso(txt, fnDeshacer) {
  $("avisoTxt").textContent = txt; deshacer = fnDeshacer || null;
  $("avisoBtn").classList.toggle("oculto", !deshacer);
  $("aviso").classList.add("ver");
  clearTimeout(tAviso); tAviso = setTimeout(() => $("aviso").classList.remove("ver"), 3500);
}

/* ---------- menú y cabecera ---------- */
function pintarMenu(p) {
  const k = p[0] || "inicio", id = p[1];
  const a = (href, act, ico, txt, extra) => '<a href="' + href + '" class="' + (act ? "activo" : "") + '">' + ico + "<span>" + esc(txt) + "</span>" + (extra || "") + "</a>";
  let h = a("#/", k === "inicio", svg("inicio"), "Inicio");
  if (C) h += a("#/concurso", k === "concurso", svg("cal"), "El concurso", '<span class="pct">' + (diasPrueba() === null ? "—" : Math.max(0, diasPrueba()) + " d") + "</span>");
  h += '<div class="nav-tit">Teoría</div>';
  TEORIA.forEach((t) => { h += a("#/teoria/" + t.id, k === "teoria" && id === t.id, svg("libro"), t.titulo, '<span class="pct">' + pct(avMat(t)) + "%</span>"); });
  if (V) h += a("#/videos", k === "videos", svg("play"), "Videos de estadística", '<span class="pct">' + videosVistos().ok + "/" + videosVistos().n + "</span>");
  h += '<div class="nav-tit">Ejercicios</div>';
  GUIA.forEach((s) => { h += a("#/ejercicios/" + s.id, k === "ejercicios" && id === s.id, svg("lapiz"), s.titulo, '<span class="pct">' + pct(avSec(s)) + "%</span>"); });
  h += '<div class="nav-tit">Práctica</div>';
  h += a("#/simulacro", k === "simulacro", svg("reloj"), "Simulacro");
  h += a("#/progreso", k === "progreso", svg("barras"), "Mi progreso");
  $("menu").innerHTML = h;
}
function cabecera(tit, sub, der) {
  $("titulo").textContent = tit; $("subtitulo").innerHTML = sub || ""; $("cabDer").innerHTML = der || "";
  document.title = tit + " · Guía ANDE operativos";
}

/* ---------- router ---------- */
let vistaActual = "";
function ruta() { return (location.hash || "#/").replace(/^#\/?/, "").split("/").filter(Boolean).map(decodeURIComponent); }
function render() {
  const p = ruta(), k = p[0] || "inicio";
  const clave = p.slice(0, 3).join("/");
  pintarMenu(p);
  clearInterval(tReloj);
  if (k === "configurar") vConfigurar();
  else if (k === "entrar" || (!cuenta && !prefs.sinCuenta && hayAcceso() && enGithub)) vEntrar();
  else if (k === "teoria" && p[2]) vTema(p[1], p[2]);
  else if (k === "teoria") vTeoria(p[1]);
  else if (k === "ejercicios") vEjercicios(p[1], p[2]);
  else if (k === "simulacro") vSimulacro();
  else if (k === "concurso" && C) vConcurso();
  else if (k === "videos" && V) vVideos();
  else if (k === "progreso") vProgreso();
  else vInicio();
  if (clave !== vistaActual && !(k === "ejercicios" && p[2])) window.scrollTo(0, 0);
  vistaActual = clave;
}
function ir(hash) { if (location.hash === hash) render(); else location.hash = hash; }

/* ---------- INICIO ---------- */
function vInicio() {
  const teo = total(TEORIA, avMat), ej = total(GUIA, avSec), sig = siguienteTema();
  const ult = S.simulacros[S.simulacros.length - 1];
  cabecera(cuenta ? "Hola, " + (cuenta.nombre || cuenta.usuario) + ". ¡A estudiar!" : "Hola, ¡a estudiar!", C ? esc(C.subtitulo) : "");
  const paso = (cls, n, tit, sub) => '<div class="paso ' + cls + '"><div class="bola">' + (cls === "hecho" ? "✓" : n) + "</div><span>" + tit + "</span><small>" + sub + "</small></div>";
  const p1 = teo.ok === teo.n ? "hecho" : "actual";
  const p2 = ej.ok === ej.n ? "hecho" : (p1 === "hecho" || ej.ok ? "actual" : "");
  const p3 = S.simulacros.length ? "hecho" : (p2 === "hecho" ? "actual" : "");
  const accion = sig
    ? '<a class="btn btn-azul" href="#/teoria/' + sig.t.id + "/" + sig.x.id + '">' + svg("libro") + "Seguir leyendo</a>"
    : '<a class="btn btn-azul" href="#/ejercicios/' + GUIA[0].id + '">' + svg("lapiz") + "Practicar ejercicios</a>";
  let h = "";
  if (C) {
    const d = diasPrueba();
    h += '<div class="tarjeta vidrio semana prueba-cab"><div><h2>' + svg("cal") + " Prueba de conocimientos: " + esc(C.prueba.texto) + '</h2><div class="ayuda">' + C.prueba.nota + "</div></div>" +
      '<div class="cuenta-reg"><b>' + (d > 0 ? d : "—") + "</b><span>" + textoDias(d) + '</span><a class="btn btn-blanco btn-chico" href="#/concurso">Ver todo sobre el concurso</a></div></div>';
  }
  h += '<div class="tarjeta vidrio semana"><div><h2>Tu recorrido</h2><div class="ayuda">' +
    (sig ? "Próximo tema: <b>" + esc(sig.t.titulo) + " · " + esc(sig.x.titulo) + "</b>" : "Terminaste la teoría. Ahora practicá con los ejercicios y los simulacros.") +
    '</div><div class="pasos">' + paso(p1, 1, "Leer la teoría", teo.ok + " de " + teo.n + " temas") + '<div class="linea ' + (p1 === "hecho" ? "hecho" : "") + '"></div>' +
    paso(p2, 2, "Ejercicios", ej.ok + " de " + ej.n + " dominados") + '<div class="linea ' + (p2 === "hecho" ? "hecho" : "") + '"></div>' +
    paso(p3, 3, "Simulacro", S.simulacros.length ? S.simulacros.length + " hechos" : "Todavía ninguno") +
    '</div></div><div style="display:flex;flex-direction:column;gap:10px">' + accion +
    '<a class="btn btn-blanco" href="#/simulacro">' + svg("reloj") + "Hacer un simulacro</a></div></div>";
  h += '<div class="kpis">' +
    kpi("var(--azul)", "Temas de teoría leídos", teo.ok + " / " + teo.n, pct(teo) + " % de la teoría") +
    kpi("var(--verde)", "Ejercicios dominados", ej.ok + " / " + ej.n, pct(ej) + " % de los ejercicios") +
    kpi("var(--ambar)", "Para repasar", ej.rep, ej.rep ? '<a href="#/progreso">Ver la lista</a>' : "Nada pendiente") +
    kpi("var(--rojo)", "Último simulacro", ult ? Math.round((100 * ult.ok) / ult.total) + " %" : "—", ult ? ult.ok + " de " + ult.total + " correctas" : "Probá uno cuando termines la teoría") +
    "</div>";
  h += '<div class="grilla-2"><div class="tarjeta vidrio"><h2>Avance por materia</h2><div class="ayuda">Verde: leído o dominado. Ámbar: para repasar.</div>';
  TEORIA.forEach((t) => { const r = avMat(t); h += avanceFila("#/teoria/" + t.id, "Teoría · " + t.titulo, r); });
  GUIA.forEach((s) => { const r = avSec(s); h += avanceFila("#/ejercicios/" + s.id, "Ejercicios · " + s.titulo, r); });
  h += '</div><div class="tarjeta vidrio"><h2>Qué se evalúa</h2>';
  if (C) {
    h += '<div class="ayuda">' + C.evaluacion.nota + "</div>" +
      '<table class="tabla-simple"><tr><th>Etapa</th><th class="n">Puntos</th></tr>' + C.evaluacion.matriz.map((r) => "<tr><td>" + r[0] + '</td><td class="n">' + r[1] + "</td></tr>").join("") + "</table>";
  }
  h += "</div></div>";
  $("vista").innerHTML = h;
}
function kpi(color, tit, valor, nota) {
  return '<div class="kpi vidrio"><div class="tit"><i style="background:' + color + '"></i>' + tit + '</div><div class="valor">' + valor + '</div><div class="nota">' + nota + "</div></div>";
}
function avanceFila(href, txt, r) {
  return '<div class="avance"><a href="' + href + '">' + esc(txt) + "</a>" + pista(r) + "<b>" + pct(r) + " %</b></div>";
}

/* ---------- TEORÍA: índice ---------- */
function vTeoria(id) {
  const t = materia(id); if (!t) return ir("#/");
  const r = avMat(t), sig = t.temas.find((x) => !S.teoria[x.id]);
  cabecera("Teoría · " + t.titulo, r.n + " temas · " + r.ok + " leídos",
    '<button class="btn btn-blanco" data-a="imprimir" data-id="' + t.id + '">' + svg("impr") + "Imprimir</button>" +
    (t.ejercicios ? '<a class="btn btn-blanco" href="#/ejercicios/' + t.ejercicios + '">' + svg("lapiz") + "Ejercicios</a>" : ""));
  let h = '<div class="tarjeta vidrio"><h2>Cómo estudiar esta materia</h2><p class="ayuda" style="margin:6px 0 14px;font-size:14px;line-height:1.55">' + t.intro + "</p>" +
    '<div class="barra-acciones">' +
    (sig ? '<a class="btn btn-azul" href="#/teoria/' + t.id + "/" + sig.id + '">' + svg("libro") + (r.ok ? "Seguir con: " + esc(sig.titulo) : "Empezar por el tema 1") + "</a>"
         : '<span class="estado e-ok">Leíste todos los temas</span>' + (t.ejercicios ? '<a class="btn btn-azul" href="#/ejercicios/' + t.ejercicios + '">Pasar a los ejercicios</a>' : "")) +
    '<div style="flex:1;min-width:160px">' + pista(r) + "</div><b>" + pct(r) + " %</b></div></div>";
  if (LB && LB.paginas && t.id === LB.materia) h += tablaPaginasLibro();
  h += '<div class="tarjeta vidrio"><h2>Temas</h2><div class="ayuda">Tocá un tema para leerlo. Al terminarlo, marcalo como leído.</div><div class="lista-sel" style="margin-top:14px">';
  t.temas.forEach((x, n) => {
    const l = !!S.teoria[x.id], tit = x.titulo.replace(/^\d+\.\s*/, "");
    h += '<a class="item-sel tema-it' + (l ? " leido" : "") + '" href="#/teoria/' + t.id + "/" + x.id + '"><span class="check">' + (l ? "✓" : "") +
      '</span><span class="nro">' + (n + 1) + '</span><span class="t">' + esc(tit) + (cuentaLibro(x.id) ? '<div class="d">' + cuentaLibro(x.id) + " ejercicios resueltos al final</div>" : "") + '</span><span class="der">' +
      (FUERA.has(x.id) ? chipFuera + " " : "") + (l ? '<span class="estado e-ok">Leído</span>' : '<span class="estado e-gris">Sin leer</span>') + "</span></a>";
  });
  $("vista").innerHTML = h + "</div></div>";
}

/* ---------- TEORÍA: lectura de un tema ---------- */
function vTema(mid, tid) {
  const t = materia(mid); if (!t) return ir("#/");
  const n = t.temas.findIndex((x) => x.id === tid); if (n < 0) return ir("#/teoria/" + mid);
  const x = t.temas[n], l = !!S.teoria[x.id], ant = t.temas[n - 1], sig = t.temas[n + 1];
  cabecera(x.titulo.replace(/^\d+\.\s*/, ""), "Teoría · " + esc(t.titulo) + " · Tema " + (n + 1) + " de " + t.temas.length + (FUERA.has(x.id) ? " · " + chipFuera : ""),
    '<a class="btn btn-blanco" href="#/teoria/' + t.id + '">' + svg("lista") + "Todos los temas</a>");
  const urlSig = sig ? "#/teoria/" + t.id + "/" + sig.id : (t.ejercicios ? "#/ejercicios/" + t.ejercicios : "#/teoria/" + t.id);
  const txtSig = sig ? "Siguiente tema" : (t.ejercicios ? "Ir a los ejercicios" : "Volver al índice");
  let h = '<article class="tarjeta vidrio lectura"><div class="contenido">' + x.html + "</div></article>";
  h += bloqueEjerciciosLibro(x.id);
  if (V) {
    const grupos = V.temas.filter((g) => g.tema === t.id + "/" + x.id);
    if (grupos.length) {
      const ids = []; grupos.forEach((g) => g.v.forEach((v) => ids.push(v[0])));
      h += '<div class="tarjeta vidrio lectura"><div class="titulo-sec"><h2>' + svg("play") + ' Videos de este tema</h2><a class="btn btn-blanco btn-chico" style="margin-left:auto" target="_blank" rel="noopener" href="' + urlLista(ids) + '">Ver todos seguidos</a></div>' +
        grupos.map((g) => (grupos.length > 1 ? '<p class="ayuda" style="margin:14px 0 0;font-weight:600">' + esc(g.titulo) + "</p>" : "") + '<div class="videos">' + g.v.map((v, i) => tarjetaVideo(v, i === 0)).join("") + "</div>").join("") + "</div>";
    }
  }
  h += '<div class="barra-fija vidrio"><div class="resumen">Tema <b>' + (n + 1) + "</b> de " + t.temas.length + " · " +
    (l ? '<span class="estado e-ok">Leído</span>' : '<span class="estado e-gris">Sin leer</span>') + '</div><div class="der">' +
    (ant ? '<a class="btn btn-blanco" href="#/teoria/' + t.id + "/" + ant.id + '">' + svg("izq") + "Anterior</a>" : "") +
    (l ? '<button class="btn btn-blanco" data-a="leido" data-id="' + x.id + '">Marcar como no leído</button><a class="btn btn-azul" href="' + urlSig + '">' + txtSig + svg("der") + "</a>"
       : '<button class="btn btn-azul" data-a="leido-sig" data-id="' + x.id + '" data-sig="' + urlSig + '">' + svg("ok") + "Marcar como leído y seguir</button>") +
    "</div></div>";
  $("vista").innerHTML = h;
}

/* ---------- EJERCICIOS ---------- */
let filtro = { sec: "", estado: "todas", tipo: "todas", q: "", oficial: false };
const abiertas = {}, notas = {};
function vEjercicios(id, foco) {
  const s = seccion(id); if (!s) return ir("#/");
  if (filtro.sec !== id) filtro = { sec: id, estado: "todas", tipo: "todas", q: "", oficial: filtro.oficial };
  const r = avSec(s), teo = TEORIA.find((t) => t.ejercicios === id);
  cabecera("Ejercicios · " + s.titulo, (s.puntosTxt || (s.puntos ? "Hasta " + s.puntos + " puntos de la prueba" : "Sin puntaje propio")) + " · " + r.n + " ítems · " + r.ok + " dominados · " + r.rep + " para repasar",
    '<label class="buscar">' + svg("buscar") + '<input id="busca" type="search" placeholder="Buscar en esta sección" value="' + esc(filtro.q) + '"></label>');
  const chip = (v, txt) => '<button class="chip-f' + (filtro.estado === v ? " on" : "") + '" data-a="festado" data-v="' + v + '">' + txt + "</button>";
  const seg = (v, txt) => '<button class="' + (filtro.tipo === v ? "on" : "") + '" data-a="ftipo" data-v="' + v + '">' + txt + "</button>";
  let h = '<div class="tarjeta vidrio"><p class="ayuda" style="font-size:14px;line-height:1.55">' + s.intro + "</p>" +
    '<div class="barra-acciones" style="margin-top:14px"><div class="segmento">' + seg("todas", "Todo") + seg("p", "Preguntas") + seg("r", "Problemas") + seg("o", "Opción múltiple") + "</div>" +
    '<div class="filtros">' + chip("todas", "Todas") + chip("nuevas", "Sin ver") + chip("rep", "Para repasar") + chip("ok", "Dominadas") + (C && s.puntos ? '<button class="chip-f' + (filtro.oficial ? " on" : "") + '" data-a="foficial">✓ Solo temario oficial</button>' : "") + "</div></div>" +
    '<div class="barra-acciones" style="margin-top:12px"><span class="ayuda" id="cuenta"></span>' +
    (teo ? '<a class="btn btn-blanco btn-chico" style="margin-left:auto" href="#/teoria/' + teo.id + '">' + svg("libro") + "Repasar la teoría</a>" : "") + "</div></div>" +
    '<div id="lista" style="display:flex;flex-direction:column;gap:14px"></div>';
  $("vista").innerHTML = h;
  pintarLista();
  if (foco && ITEM[foco]) {
    abiertas[foco] = true; actualizarTarjeta(foco);
    const el = $("ej-" + foco); if (el) el.scrollIntoView({ block: "center" });
  }
}
function visibles(s) {
  const q = filtro.q.trim().toLowerCase();
  return s.items.filter((i) => {
    const e = est(i.id);
    if (filtro.estado === "nuevas" && e) return false;
    if (filtro.estado === "rep" && e !== "rep") return false;
    if (filtro.estado === "ok" && e !== "ok") return false;
    if (filtro.tipo !== "todas" && i.t !== filtro.tipo) return false;
    if (filtro.oficial && !oficial(i)) return false;
    if (q) { const txt = (i.q + " " + i.a + " " + (i.ops || []).join(" ")).replace(/<[^>]+>/g, " ").toLowerCase(); if (txt.indexOf(q) < 0) return false; }
    return true;
  });
}
function pintarLista() {
  const s = seccion(filtro.sec); if (!s || !$("lista")) return;
  const v = visibles(s);
  $("cuenta").textContent = "Mostrando " + v.length + " de " + s.items.length;
  $("lista").innerHTML = v.length ? v.map(tarjeta).join("")
    : '<div class="tarjeta vidrio vacio"><div class="ico">' + svg("buscar") + "</div><b>No hay ejercicios con ese filtro</b>Probá con «Todas» o borrá la búsqueda.</div>";
}
function tarjeta(i) {
  const e = est(i.id), d = S.items[i.id] || {}, ver = !!abiertas[i.id];
  let h = '<article class="tarjeta vidrio ejercicio' + (e === "ok" ? " e-dom" : e === "rep" ? " e-rep" : "") + '" id="ej-' + i.id + '">';
  h += '<div class="chips"><span class="estado e-gris">' + i.id.toUpperCase() + '</span><span class="estado e-azul">' + TIPOS[i.t] + "</span>" + (FUERA.has(i.id) ? chipFuera : "") +
    (e === "ok" ? '<span class="estado e-ok">Dominada</span>' : e === "rep" ? '<span class="estado e-pend">Para repasar</span>' : "") + "</div>";
  h += '<div class="preg">' + i.q + "</div>";
  if (i.t === "o") {
    h += '<div class="lista-sel">';
    i.ops.forEach((o, k) => {
      let c = "item-sel opcion";
      if (ver) { if (k === i.ok) c += " correcta"; else if (k === d.r) c += " incorrecta"; }
      h += '<button class="' + c + '" data-a="op" data-id="' + i.id + '" data-k="' + k + '"><span class="check">' + LETRAS[k] + '</span><span class="t" style="font-weight:500">' + o + "</span></button>";
    });
    h += "</div>";
  }
  if (ver) h += '<div class="respuesta contenido">' + (i.t === "o" ? "<p><b>Respuesta correcta: " + LETRAS[i.ok] + ".</b></p>" : "") + i.a + "</div>";
  h += '<div class="acciones">';
  if (i.t !== "o" || ver) h += '<button class="btn ' + (ver ? "btn-blanco" : "btn-azul") + ' btn-chico" data-a="ver" data-id="' + i.id + '">' + (ver ? "Ocultar respuesta" : i.t === "r" ? "Ver solución" : "Ver respuesta") + "</button>";
  h += '<button class="btn btn-blanco btn-chico btn-verde' + (e === "ok" ? " on" : "") + '" data-a="ok" data-id="' + i.id + '">' + svg("ok") + "La sé</button>";
  h += '<button class="btn btn-blanco btn-chico btn-ambar' + (e === "rep" ? " on" : "") + '" data-a="rep" data-id="' + i.id + '">Repasar</button>';
  h += '<button class="icono" data-a="nota" data-id="' + i.id + '" title="' + (d.n ? "Ver mi nota" : "Agregar una nota") + '">' + svg("nota") + "</button>";
  if (d.n) h += '<span class="ayuda">Tiene nota</span>';
  h += "</div>";
  if (notas[i.id] || d.n) h += '<textarea class="nota-area" data-id="' + i.id + '" placeholder="Tus apuntes sobre este ejercicio">' + esc(d.n || "") + "</textarea>";
  return h + "</article>";
}
function actualizarTarjeta(id) {
  const el = $("ej-" + id); if (!el) return;
  const tmp = document.createElement("div"); tmp.innerHTML = tarjeta(ITEM[id]); el.replaceWith(tmp.firstChild);
  const s = SEC_DE[id], r = avSec(s);
  $("subtitulo").innerHTML = (s.puntosTxt || (s.puntos ? "Hasta " + s.puntos + " puntos de la prueba" : "Sin puntaje propio")) + " · " + r.n + " ítems · " + r.ok + " dominados · " + r.rep + " para repasar";
  pintarMenu(ruta());
}
function marcar(id, e) {
  const d = S.items[id] || (S.items[id] = {}), antes = d.e || "";
  d.e = antes === e ? "" : e; d.t = new Date().toISOString();
  guardar(); actualizarTarjeta(id);
  aviso(d.e === "ok" ? "Marcada como dominada" : d.e === "rep" ? "Marcada para repasar" : "Marca quitada", () => { d.e = antes; guardar(); actualizarTarjeta(id); });
}

/* ---------- EL CONCURSO ---------- */
function vConcurso() {
  const d = diasPrueba(), E = C.estado;
  cabecera("El concurso", esc(C.titulo));
  const paso = (cls, n, tit, sub) => '<div class="paso ' + cls + '"><div class="bola">' + (cls === "hecho" ? "✓" : n) + "</div><span>" + tit + "</span><small>" + sub + "</small></div>";
  let h = '<div class="tarjeta vidrio semana prueba-cab"><div><h2>' + svg("cal") + " Prueba de conocimientos</h2>" +
    '<p style="font-size:17px;font-weight:600;margin:8px 0 4px">' + esc(C.prueba.texto) + '</p><div class="ayuda">' + C.prueba.nota + "</div></div>" +
    '<div class="cuenta-reg"><b>' + (d > 0 ? d : "—") + "</b><span>" + textoDias(d) + "</span></div></div>";
  h += '<div class="grilla-2">' + C.cargos.map((c) =>
    '<div class="tarjeta vidrio"><h2>' + esc(c.nombre) + '</h2><div class="ayuda">' + esc(c.codigo) + " · " + esc(c.convocatoria) + " · ID " + esc(c.idPortal) + "</div>" +
    '<table class="tabla-simple"><tr><td>Lugar</td><td>' + c.lugar + "</td></tr><tr><td>Vacancias</td><td>" + c.vacancias + "</td></tr><tr><td>Salario</td><td>" + c.salario + "</td></tr><tr><td>Horario</td><td>" + c.horario + "</td></tr></table>" +
    '<p class="ayuda" style="margin:12px 0 6px;font-weight:600">Funciones principales</p><ul class="lista-llevar">' + c.funciones.map((x) => "<li>" + x + "</li>").join("") + "</ul></div>").join("") + "</div>";
  h += '<div class="kpis">';
  C.partes.forEach((p) => {
    const t = materia(p.teoria), secs = (p.secs || []).map(seccion).filter(Boolean);
    const rt = t ? avMat(t) : { n: 0, ok: 0, rep: 0 }, re = total(secs, avSec);
    h += '<div class="kpi vidrio"><div class="tit"><i style="background:' + (p.color || "var(--azul)") + '"></i>' + esc(p.nombre) + '</div><div class="valor">' + p.puntos +
      ' <small style="font-size:14px;font-weight:500;color:var(--texto-2)">puntos</small></div><div class="nota">Teoría ' + pct(rt) + " % · Ejercicios " + pct(re) + " %<br>" +
      (t ? '<a href="#/teoria/' + t.id + '">Teoría</a>' : "") + (secs[0] ? ' · <a href="#/ejercicios/' + secs[0].id + '">Ejercicios</a>' : "") + "</div></div>";
  });
  h += "</div>";
  h += '<div class="grilla-2"><div class="tarjeta vidrio"><h2>Requisitos y documentos</h2><ul class="lista-llevar">' + C.llevar.map((x) => "<li>" + x + "</li>").join("") + "</ul></div>";
  h += '<div class="tarjeta vidrio"><h2>Estado del concurso</h2><div class="ayuda">' + E.acta + "</div>" +
    '<div class="pasos" style="margin-top:16px">' + E.pasos.map((x, i) => paso(x[0], i + 1, x[1], x[2])).join('<div class="linea"></div>') + "</div>" +
    '<p class="ayuda" style="margin-top:12px;line-height:1.5">' + E.texto + "</p></div></div>";
  h += '<div class="tarjeta vidrio"><h2>Cómo se califica</h2><div class="ayuda">' + C.evaluacion.nota + '</div><div class="tabla-scroll"><table class="tabla-simple"><tr><th>Factor</th><th class="n">Puntos</th><th>Detalle</th></tr>' +
    C.evaluacion.detalle.map((r) => "<tr><td>" + r[0] + '</td><td class="n">' + r[1] + "</td><td>" + r[2] + "</td></tr>").join("") + "</table></div>" +
    '<p class="ayuda" style="margin-top:10px">' + C.evaluacion.desempate + "</p></div>";
  h += '<div class="tarjeta vidrio"><h2>Temario oficial y dónde estudiarlo</h2><div class="ayuda">' + C.temarioNota + "</div>";
  C.temario.forEach((p) => {
    h += '<p style="font-weight:700;margin:18px 0 8px">' + esc(p.parte) + '</p><div class="lista-sel">';
    p.items.forEach((x) => {
      const [mid, tid] = x[1].split("/"), l = !!S.teoria[tid], t = materia(mid), tema = t && t.temas.find((y) => y.id === tid);
      h += '<a class="item-sel tema-it temario-it' + (l ? " leido" : "") + '" href="#/teoria/' + x[1] + '"><span class="check">' + (l ? "✓" : "") + '</span><span class="t">' + esc(x[0]) +
        '</span><span class="der"><span class="sec">' + (tema ? esc(t.titulo) + " · tema " + (t.temas.indexOf(tema) + 1) : "") + "</span></span></a>";
    });
    h += "</div>";
  });
  h += "</div>";
  h += '<div class="tarjeta vidrio"><h2>Bibliografía oficial</h2><div class="ayuda">' + C.bibliografiaNota + '</div><div class="tabla-scroll"><table class="tabla-simple"><tr><th>Tema</th><th>Fuente</th></tr>' +
    C.bibliografia.map((b) => "<tr><td>" + b[0] + '</td><td><a href="' + b[2] + '" target="_blank" rel="noopener">' + b[1] + "</a></td></tr>").join("") + "</table></div>" +
    '<p class="ayuda" style="margin-top:14px">Consultas: ' + esc(E.contacto) + ". Toda novedad se publica en <b>paraguayconcursa.mef.gov.py</b>.</p></div>";
  $("vista").innerHTML = h;
}

/* ---------- VIDEOS ---------- */
const V = window.VIDEOS || null;
function urlLista(ids) { return "https://www.youtube.com/watch_videos?video_ids=" + ids.join(","); }
function videosVistos() {
  if (!V) return { n: 0, ok: 0, rep: 0 };
  const ids = new Set(); V.temas.forEach((g) => g.v.forEach((v) => ids.add(v[0])));
  let ok = 0; ids.forEach((id) => { if (S.vistos[id]) ok++; });
  return { n: ids.size, ok, rep: 0 };
}
function aSeg(d) { const p = d.split(":").map(Number); return p.length === 2 ? p[0] * 60 + p[1] : 0; }
function tarjetaVideo(v, principal) {
  const [id, tit, canal, dur, nota] = v, visto = !!S.vistos[id];
  return '<div class="video' + (visto ? " visto" : "") + '"><a class="miniatura" href="https://www.youtube.com/watch?v=' + id + '" target="_blank" rel="noopener" title="Ver en YouTube">' +
    '<img loading="lazy" src="https://i.ytimg.com/vi/' + id + '/mqdefault.jpg" alt=""><span class="dur">' + dur + "</span>" + (principal ? '<span class="rec">Empezá por este</span>' : "") + "</a>" +
    '<div class="info"><a class="tit" href="https://www.youtube.com/watch?v=' + id + '" target="_blank" rel="noopener">' + esc(tit) + '</a><div class="canal">' + esc(canal) + "</div>" +
    (nota ? '<div class="nota">' + esc(nota) + "</div>" : "") +
    '<button class="btn btn-blanco btn-chico btn-verde' + (visto ? " on" : "") + '" data-a="visto" data-id="' + id + '">' + svg("ok") + (visto ? "Visto" : "Marcar como visto") + "</button></div></div>";
}
function vVideos() {
  const r = videosVistos();
  cabecera("Videos de estadística", r.n + " videos por tema del temario oficial · " + r.ok + " vistos");
  const primeros = V.temas.map((g) => g.v[0]), total = primeros.reduce((a, v) => a + aSeg(v[3]), 0);
  let h = '<div class="tarjeta vidrio"><p class="ayuda" style="font-size:14px;line-height:1.55">' + V.intro + "</p>" +
    '<div class="barra-acciones" style="margin-top:14px"><a class="btn btn-azul" target="_blank" rel="noopener" href="' + urlLista(primeros.map((v) => v[0])) + '">' + svg("play") +
    "Recorrido completo: " + primeros.length + " videos (" + Math.round(total / 60) + " min)</a>" +
    '<div style="flex:1;min-width:160px">' + pista(r) + "</div><b>" + pct(r) + ' %</b></div><p class="ayuda" style="margin-top:8px">El recorrido completo reproduce seguido el video recomendado de cada tema, en el orden del temario.</p></div>';
  h += '<div class="tarjeta vidrio"><h2>Cursos y listas completas</h2><div class="lista-sel" style="margin-top:12px">' + V.cursos.map((c) => {
    const lista = c[3] === "lista", url = lista ? "https://www.youtube.com/playlist?list=" + c[0] : "https://www.youtube.com/watch?v=" + c[0];
    return '<a class="item-sel temario-it" target="_blank" rel="noopener" href="' + url + '"><span class="check">' + svg("play") + '</span><span class="t">' + esc(c[1]) + '<div class="d">' + esc(c[2]) + "</div></span><span class=\"der\"><span class=\"sec\">" + (lista ? "Lista de reproducción" : c[3]) + "</span></span></a>";
  }).join("") + "</div></div>";
  V.temas.forEach((g, n) => {
    const [mid, tid] = g.tema.split("/"), t = materia(mid), tema = t && t.temas.find((y) => y.id === tid);
    const vist = g.v.filter((v) => S.vistos[v[0]]).length;
    h += '<div class="tarjeta vidrio"><div class="titulo-sec"><h2>' + (n + 1) + ". " + esc(g.titulo) + '</h2><span class="estado ' + (vist === g.v.length ? "e-ok" : vist ? "e-azul" : "e-gris") + '">' + vist + "/" + g.v.length + " vistos</span></div>" +
      '<div class="barra-acciones" style="margin-top:10px">' + (g.v.length > 1 ? '<a class="btn btn-blanco btn-chico" target="_blank" rel="noopener" href="' + urlLista(g.v.map((v) => v[0])) + '">' + svg("play") + "Ver todos seguidos</a>" : "") +
      (tema ? '<a class="btn btn-blanco btn-chico" href="#/teoria/' + g.tema + '">' + svg("libro") + "Leer la teoría (tema " + (t.temas.indexOf(tema) + 1) + ")</a>" : "") + "</div>" +
      '<div class="videos">' + g.v.map((v, i) => tarjetaVideo(v, i === 0)).join("") + "</div></div>";
  });
  $("vista").innerHTML = h;
}

/* ---------- EJERCICIOS DEL LIBRO (al final de cada tema de teoría) ---------- */
const LB = window.LIBRO_EJ || null;
const ejLibro = (tid) => (LB ? LB.ejercicios.filter((e) => e.tema === tid) : []);
const cuentaLibro = (tid) => ejLibro(tid).length;
function bloqueEjerciciosLibro(tid, imprimiendo) {
  const lista = ejLibro(tid);
  if (!lista.length) return "";
  const nombre = (e) => (e.libro === "G" ? "Ejercicio de la guía" : (LB.libros[e.libro] || e.libro) + " · " + e.ref + " · p. " + e.pagina);
  const deLibro = lista.filter((e) => e.libro !== "G").length;
  let h = '<section class="tarjeta vidrio lectura ejlibro-bloque"><h2>' + svg("lapiz") + " Ejercicios resueltos</h2>" +
    '<p class="ayuda" style="margin:6px 0 4px">' + (deLibro ? "Ejercicios de los libros de la bibliografía oficial (OpenStax). <b>Respuesta del libro</b>: el libro trae la respuesta y la solución coincide con ella. <b>Resuelto en la guía</b>: el libro no trae respuesta (ejercicios pares) y lo resolvimos acá. " : "") +
    "Intentá resolverlo antes de abrir la solución.</p>";
  lista.forEach((e, i) => {
    const chip = e.libro === "G" ? '<span class="estado e-azul">Ejercicio de la guía</span>' :
      e.origen === "libro" ? '<span class="estado e-ok">Respuesta del libro</span>' : '<span class="estado e-pend">Resuelto en la guía</span>';
    h += '<div class="ejlib"><div class="chips"><span class="estado e-gris">' + (i + 1) + "</span>" +
      '<span class="ejlib-ref">' + esc(nombre(e)) + "</span>" + chip + "</div>" +
      '<div class="contenido">' + e.enunciado + "</div>" +
      (imprimiendo ? '<div class="contenido ejlib-sol"><p><b>Solución</b></p>' + e.solucion + "</div>"
                   : '<details><summary>Ver solución</summary><div class="contenido ejlib-sol">' + e.solucion + "</div></details>") + "</div>";
  });
  if (deLibro) h += '<p class="ayuda" style="margin-top:12px">Fuente de los enunciados: ' + LB.fuente + "</p>";
  return h + "</section>";
}
function tablaPaginasLibro() {
  let h = '<div class="tarjeta vidrio"><h2>Dónde está cada tema en los libros de la bibliografía</h2><div class="ayuda">' + LB.notaPaginas + '</div><table class="tabla-simple"><tr><th>Tema del temario</th><th>Libro A: teoría</th><th>Libro A: ejercicios</th><th>Libro B</th><th>En la guía</th></tr>';
  LB.paginas.forEach((r) => {
    h += "<tr><td>" + esc(r[0]) + "</td><td>" + r[1] + "</td><td>" + r[2] + "</td><td>" + r[3] + '</td><td><a href="#/teoria/t-est/' + r[4] + '">Tema ' + r[4].replace("te-", "").replace(/^0/, "") + "</a></td></tr>";
  });
  return h + "</table></div>";
}

/* ---------- SIMULACRO ----------
   · Elige primero las preguntas que nunca salieron en un simulacro, después las que fallaste y por último
     las que salieron hace más tiempo: así no se repiten hasta agotar el banco.
   · Reparte las preguntas entre las materias elegidas, en proporción al tamaño de cada banco.
   · Suma cálculos con números al azar (cada vez distintos), generados por datos/generadores.js.
   · Si el celular recarga la página en medio del simulacro, se recupera. */
const GEN = window.GENERADORES || [];
const CLAVE_SIM = "guia-op-simulacro";
let sim = null, tReloj = null;
let simCfg = { secs: GUIA.filter((s) => s.puntos).map((s) => s.id), n: 20, gen: GEN.length > 0, reloj: false };
try { const g = JSON.parse(localStorage.getItem(CLAVE_SIM + "-cfg") || "null"); if (g && Array.isArray(g.secs)) { simCfg = Object.assign(simCfg, g); simCfg.secs = simCfg.secs.filter((id) => seccion(id)); } } catch (e) {}
try {
  const g = JSON.parse(localStorage.getItem(CLAVE_SIM) || "null");
  if (g && !g.fin && Array.isArray(g.items) && Date.now() - g.inicio < 12 * 3600e3) {
    g.items = g.items.map((i) => (i.gen ? i : ITEM[i.id] ? Object.assign({}, ITEM[i.id], { ops: i.ops, ok: i.ok }) : null)).filter(Boolean);
    if (g.items.length) sim = g;
  }
} catch (e) {}
function simGuardarLocal() {
  try {
    if (!sim || sim.fin) localStorage.removeItem(CLAVE_SIM);
    else localStorage.setItem(CLAVE_SIM, JSON.stringify(Object.assign({}, sim, { items: sim.items.map((i) => (i.gen ? i : { id: i.id, ops: i.ops, ok: i.ok })) })));
  } catch (e) {}
}
const secTit = (i) => (i.gen ? (seccion(i.sec) || { titulo: "Cálculos" }).titulo : SEC_DE[i.id].titulo);
const bancoOpc = (s) => s.items.filter((i) => i.t === "o");
const yaSalio = (i) => !!(S.items[i.id] && S.items[i.id].vs);
function vSimulacro() {
  clearInterval(tReloj);
  if (!sim) return simConfig();
  if (!sim.fin) return simCorriendo();
  simResultado();
}
function simConfig() {
  cabecera("Simulacro", "Preguntas de opción múltiple como en la prueba, sin repetir hasta agotar el banco");
  const elegidas = GUIA.filter((s) => simCfg.secs.includes(s.id));
  const banco = elegidas.reduce((a, s) => a + bancoOpc(s).length, 0), nuevas = elegidas.reduce((a, s) => a + bancoOpc(s).filter((i) => !yaSalio(i)).length, 0);
  let h = '<div class="tarjeta vidrio"><h2>Armá tu simulacro</h2><div class="ayuda">Elegí las materias y la cantidad de preguntas. Al corregir, cada pregunta queda marcada como dominada o para repasar.</div>' +
    '<p class="ayuda" style="margin:18px 0 8px;font-weight:600">Materias</p><div class="filtros" style="margin-left:0">';
  GUIA.forEach((s) => { h += '<button class="chip-f' + (simCfg.secs.includes(s.id) ? " on" : "") + '" data-a="simsec" data-id="' + s.id + '">' + esc(s.titulo) + " (" + bancoOpc(s).length + ")</button>"; });
  h += '</div><div class="filtros" style="margin:10px 0 0"><button class="chip-f" data-a="simtodas">Todas</button><button class="chip-f" data-a="simninguna">Ninguna</button></div>' +
    '<p class="ayuda" style="margin:18px 0 8px;font-weight:600">Cantidad de preguntas</p><div class="segmento">';
  [10, 20, 30, 50].forEach((n) => { h += '<button class="' + (simCfg.n === n ? "on" : "") + '" data-a="simn" data-v="' + n + '">' + n + "</button>"; });
  h += "</div>";
  if (GEN.length) h += '<label class="interruptor' + (simCfg.gen ? " on" : "") + '" data-a="simgen" style="margin-top:16px"><i></i>Incluir cálculos con números al azar (Ley de Ohm, potencia, consumo, factura…)</label>';
  h += '<label class="interruptor' + (simCfg.reloj ? " on" : "") + '" data-a="simreloj" style="margin-top:10px"><i></i>Con tiempo límite: 1 minuto por pregunta</label>' +
    '<p class="ayuda" style="margin-top:14px">Banco elegido: <b>' + banco + "</b> preguntas · <b>" + nuevas + "</b> todavía no salieron en un simulacro" + (simCfg.gen ? " · más cálculos nuevos en cada intento" : "") + ".</p>" +
    '<div style="margin-top:18px"><button class="btn btn-azul btn-grande" data-a="simstart">' + svg("reloj") + "Empezar simulacro</button></div></div>";
  if (S.simulacros.length) h += '<div class="tarjeta vidrio"><h2>Tus últimos simulacros</h2>' + tablaSims(5) + "</div>";
  $("vista").innerHTML = h;
}
function mmss(s) { s = Math.max(0, Math.round(s)); return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); }
function textoReloj() {
  const pas = (Date.now() - sim.inicio) / 1000;
  return sim.limite ? "Quedan <b>" + mmss(sim.limite - pas) + "</b>" : "Tiempo <b>" + mmss(pas) + "</b>";
}
function simCorriendo() {
  const resp = Object.keys(sim.resp).length;
  cabecera("Simulacro en curso", sim.items.length + " preguntas · respondé todas y corregí al final");
  let h = "";
  sim.items.forEach((i, n) => {
    h += '<article class="tarjeta vidrio ejercicio"><div class="chips"><span class="estado e-azul">' + (n + 1) + " / " + sim.items.length + '</span><span class="estado e-gris">' + esc(secTit(i)) + "</span>" +
      (i.gen ? '<span class="estado e-pend">Cálculo</span>' : "") + '</div><div class="preg">' + i.q + '</div><div class="lista-sel">';
    i.ops.forEach((o, k) => { h += '<button class="item-sel opcion' + (sim.resp[i.id] === k ? " elegida" : "") + '" data-a="simop" data-id="' + i.id + '" data-k="' + k + '"><span class="check">' + LETRAS[k] + '</span><span class="t" style="font-weight:500">' + o + "</span></button>"; });
    h += "</div></article>";
  });
  h += '<div class="barra-fija vidrio"><div class="resumen"><span id="simCuenta">Respondidas <b>' + resp + "</b> de " + sim.items.length + '</span> · <span id="simReloj">' + textoReloj() + '</span></div><div class="der">' +
    '<button class="btn btn-blanco" data-a="simcancel">Cancelar</button><button class="btn btn-azul" data-a="simfin">' + svg("ok") + "Corregir</button></div></div>";
  $("vista").innerHTML = h;
  tReloj = setInterval(() => {
    if (!sim || sim.fin || !$("simReloj")) return clearInterval(tReloj);
    $("simReloj").innerHTML = textoReloj();
    if (sim.limite && (Date.now() - sim.inicio) / 1000 >= sim.limite) { clearInterval(tReloj); aviso("Se terminó el tiempo"); simCorregir(true); }
  }, 1000);
}
function simResultado() {
  const n = sim.items.length, sinR = sim.items.filter((i) => sim.resp[i.id] === undefined).length, p = Math.round((100 * sim.ok) / n);
  cabecera("Resultado del simulacro", p >= 60 ? "Superaste el 60 % mínimo de aprobación" : "Todavía por debajo del 60 % mínimo: repasá las incorrectas");
  let h = '<div class="kpis">' + kpi(p >= 60 ? "var(--verde)" : "var(--rojo)", "Resultado", p + " %", sim.ok + " de " + n + " correctas" + (sim.dur ? " · " + mmss(sim.dur) : "")) +
    kpi("var(--verde)", "Correctas", sim.ok, "Quedaron como dominadas") + kpi("var(--rojo)", "Incorrectas", n - sim.ok - sinR, "Quedaron para repasar") +
    kpi("var(--ambar)", "Sin responder", sinR, "También quedaron para repasar") + "</div>";
  /* resultado por materia */
  const porSec = {};
  sim.items.forEach((i) => { const t = secTit(i), x = porSec[t] || (porSec[t] = { n: 0, ok: 0 }); x.n++; if (sim.resp[i.id] === i.ok) x.ok++; });
  h += '<div class="tarjeta vidrio"><h2>Por materia</h2>' + Object.keys(porSec).map((t) => { const r = porSec[t]; return '<div class="avance"><span>' + esc(t) + "</span>" + pista({ n: r.n, ok: r.ok, rep: 0 }) + "<b>" + r.ok + "/" + r.n + "</b></div>"; }).join("") + "</div>";
  sim.items.forEach((i, k) => {
    const r = sim.resp[i.id], bien = r === i.ok;
    h += '<article class="tarjeta vidrio ejercicio ' + (bien ? "e-dom" : "e-rep") + '"><div class="chips"><span class="estado e-gris">' + (k + 1) + '</span><span class="estado e-gris">' + esc(secTit(i)) + "</span>" +
      (bien ? '<span class="estado e-ok">Correcta</span>' : r === undefined ? '<span class="estado e-pend">Sin responder</span>' : '<span class="estado e-no">Incorrecta</span>') +
      '</div><div class="preg">' + i.q + '</div><div class="lista-sel">';
    i.ops.forEach((o, j) => { h += '<div class="item-sel opcion' + (j === i.ok ? " correcta" : j === r ? " incorrecta" : "") + '" style="cursor:default"><span class="check">' + LETRAS[j] + '</span><span class="t" style="font-weight:500">' + o + "</span></div>"; });
    h += '</div><div class="respuesta contenido">' + i.a + "</div></article>";
  });
  h += '<div class="barra-fija vidrio"><div class="resumen">Resultado: <b>' + p + ' %</b></div><div class="der"><a class="btn btn-blanco" href="#/progreso">Ver mi progreso</a><button class="btn btn-azul" data-a="simnew">Otro simulacro</button></div></div>';
  $("vista").innerHTML = h;
}
function mezclar(a) { for (let k = a.length - 1; k > 0; k--) { const j = Math.floor(Math.random() * (k + 1)); [a[k], a[j]] = [a[j], a[k]]; } return a; }
/* 0 = nunca salió en un simulacro · 1 = la última vez quedó para repasar · 2 = salió y la sabías (primero la más antigua) */
function prioridad(i) {
  const d = S.items[i.id] || {};
  if (!d.vs) return Math.random();
  if (d.e === "rep") return 1 + Math.random();
  return 2 + (Date.parse(d.us || d.t || 0) || 0) / 1e14 + Math.random() * 1e-6;
}
function generar(n) {
  const out = [], usados = {};
  for (let k = 0; k < n && GEN.length; k++) {
    let g, intentos = 0;
    do { g = GEN[Math.floor(Math.random() * GEN.length)]; } while (usados[g.id] && intentos++ < 20);
    usados[g.id] = true;
    try {
      const x = g.f();
      const ops = x.ops.map(String), correcta = ops[x.ok];
      if (new Set(ops).size !== ops.length) { k--; continue; }   // opciones repetidas por redondeo: se genera otra
      const idx = mezclar(ops.map((_, j) => j));
      out.push({ id: "gen-" + g.id + "-" + k + "-" + Date.now().toString(36), gen: g.id, sec: g.sec, t: "o", q: x.q, a: x.a, ops: idx.map((j) => ops[j]), ok: idx.map((j) => ops[j]).indexOf(correcta) });
    } catch (e) { /* un generador con error no frena el simulacro */ }
  }
  return out;
}
function simEmpezar() {
  const secs = GUIA.filter((s) => simCfg.secs.includes(s.id) && bancoOpc(s).length);
  if (!secs.length) return aviso("Elegí al menos una materia");
  const nGen = simCfg.gen && GEN.length ? Math.round(simCfg.n * 0.2) : 0;
  let resto = simCfg.n - nGen;
  const pools = secs.map((s) => bancoOpc(s).slice().sort((a, b) => prioridad(a) - prioridad(b)));
  const total = pools.reduce((a, p) => a + p.length, 0);
  resto = Math.min(resto, total);
  /* cupo de cada materia proporcional a su banco (al menos 1 si alcanza) */
  const cupo = pools.map((p) => Math.min(p.length, Math.max(resto >= pools.length ? 1 : 0, Math.floor((resto * p.length) / total))));
  let falta = resto - cupo.reduce((a, b) => a + b, 0), j = 0;
  while (falta > 0) { const k = j++ % pools.length; if (cupo[k] < pools[k].length) { cupo[k]++; falta--; } if (j > 10000) break; }
  while (falta < 0) { const k = cupo.indexOf(Math.max.apply(null, cupo)); cupo[k]--; falta++; }
  let elegidas = [];
  pools.forEach((p, k) => { elegidas = elegidas.concat(p.slice(0, cupo[k])); });
  elegidas = mezclar(elegidas.concat(generar(nGen)));
  sim = { items: elegidas, resp: {}, secs: simCfg.secs.slice(), fin: false, inicio: Date.now(), limite: simCfg.reloj ? elegidas.length * 60 : 0 };
  simGuardarLocal();
  render(); window.scrollTo(0, 0);
}
function simCorregir(forzado) {
  const falta = sim.items.filter((i) => sim.resp[i.id] === undefined).length;
  if (!forzado && falta && !confirm("Quedan " + falta + " preguntas sin responder. ¿Corregir igual?")) return;
  clearInterval(tReloj);
  sim.ok = 0; sim.dur = Math.round((Date.now() - sim.inicio) / 1000);
  const ahora = new Date().toISOString();
  sim.items.forEach((i) => {
    const bien = sim.resp[i.id] === i.ok; if (bien) sim.ok++;
    if (i.gen) return;                          // los cálculos al azar no quedan como ejercicios
    const d = S.items[i.id] || (S.items[i.id] = {}); d.e = bien ? "ok" : "rep"; d.t = ahora; d.vs = (d.vs || 0) + 1; d.us = ahora;
  });
  sim.fin = true;
  S.simulacros.push({ fecha: ahora, secciones: sim.secs, total: sim.items.length, ok: sim.ok, dur: sim.dur });
  simGuardarLocal(); guardar(); render(); window.scrollTo(0, 0);
}
function tablaSims(max) {
  const lista = S.simulacros.slice().reverse().slice(0, max || 999);
  let h = '<div class="tabla-scroll"><table><thead><tr><th>Fecha</th><th>Materias</th><th>Correctas</th><th>Resultado</th></tr></thead><tbody>';
  lista.forEach((x) => {
    const p = Math.round((100 * x.ok) / x.total);
    h += "<tr><td>" + fecha(x.fecha) + "</td><td class=\"sec\">" + esc((x.secciones || []).map((id) => (seccion(id) || { titulo: id }).titulo).join(", ")) +
      "</td><td>" + x.ok + " / " + x.total + (x.dur ? '<div class="ayuda">' + mmss(x.dur) + "</div>" : "") + '</td><td><span class="estado ' + (p >= 60 ? "e-ok" : "e-no") + '">' + p + " %</span></td></tr>";
  });
  return h + "</tbody></table></div>";
}
function fecha(iso) { try { return new Date(iso).toLocaleString("es-PY", { dateStyle: "medium", timeStyle: "short" }); } catch (e) { return iso; } }
const guardarSimCfg = () => { try { localStorage.setItem(CLAVE_SIM + "-cfg", JSON.stringify(simCfg)); } catch (e) {} };

/* ---------- MI PROGRESO ---------- */
function vProgreso() {
  const teo = total(TEORIA, avMat), ej = total(GUIA, avSec);
  const prom = S.simulacros.length ? Math.round(S.simulacros.reduce((a, x) => a + (100 * x.ok) / x.total, 0) / S.simulacros.length) : null;
  cabecera("Mi progreso", S.actualizado ? "Última actualización: " + fecha(S.actualizado) : "Todavía no marcaste nada");
  let h = '<div class="kpis">' + kpi("var(--azul)", "Temas leídos", teo.ok + " / " + teo.n, pct(teo) + " % de la teoría") +
    kpi("var(--verde)", "Ejercicios dominados", ej.ok + " / " + ej.n, pct(ej) + " % de los ejercicios") +
    kpi("var(--ambar)", "Para repasar", ej.rep, "Ejercicios marcados") +
    kpi("var(--rojo)", "Simulacros", S.simulacros.length, prom === null ? "Ninguno todavía" : "Promedio " + prom + " %") + "</div>";
  h += '<div class="tarjeta vidrio"><h2>Avance por materia</h2><table><thead><tr><th>Materia</th><th>Parte</th><th style="width:34%">Avance</th><th>Hecho</th><th>Estado</th></tr></thead><tbody>';
  const fila = (href, tit, parte, r, unidad) => {
    const e = r.ok === r.n ? '<span class="estado e-ok">Completo</span>' : r.ok || r.rep ? '<span class="estado e-azul">En curso</span>' : '<span class="estado e-gris">Sin empezar</span>';
    return '<tr><td><a href="' + href + '" style="color:var(--texto);font-weight:600;text-decoration:none">' + esc(tit) + '</a></td><td class="sec">' + parte + "</td><td>" + pista(r) + "</td><td>" + r.ok + " / " + r.n + " " + unidad + "</td><td>" + e + "</td></tr>";
  };
  TEORIA.forEach((t) => { h += fila("#/teoria/" + t.id, t.titulo, "Teoría", avMat(t), "leídos"); });
  GUIA.forEach((s) => { h += fila("#/ejercicios/" + s.id, s.titulo, "Ejercicios", avSec(s), "dominados"); });
  h += "</tbody></table></div>";
  const rep = Object.values(ITEM).filter((i) => est(i.id) === "rep");
  h += '<div class="tarjeta vidrio"><h2>Para repasar</h2><div class="ayuda">Tocá uno para abrirlo con la respuesta.</div>' +
    (rep.length ? '<div class="filtros" style="margin:12px 0 0">' + rep.map((i) => '<a class="chip-f" style="text-decoration:none" href="#/ejercicios/' + SEC_DE[i.id].id + "/" + i.id + '">' + i.id.toUpperCase() + "</a>").join("") + "</div>"
                : '<p class="ayuda" style="margin-top:10px">No tenés ejercicios marcados para repasar.</p>') + "</div>";
  if (S.simulacros.length) h += '<div class="tarjeta vidrio"><h2>Simulacros</h2>' + tablaSims() + "</div>";
  h += tarjetaCuenta();
  h += '<div class="tarjeta vidrio"><h2>Copia de seguridad</h2><div class="ayuda">' +
    (modo === "cuenta" ? "Tu avance se guarda en tu cuenta y en este equipo. Igual podés descargar una copia de respaldo." :
     modo === "archivo" ? "Tu avance se guarda en <b>progreso.json</b>, en la carpeta de la guía, y también en este navegador." :
     "Tu avance se guarda en este navegador. Si estudiás en otra computadora o celular, descargá una copia acá y restaurala allá.") +
    '</div><div class="barra-acciones" style="margin-top:14px"><button class="btn btn-blanco" data-a="exportar">' + svg("bajar") + "Descargar copia</button>" +
    '<button class="btn btn-blanco" data-a="importar">' + svg("subir") + 'Restaurar desde una copia</button><button class="btn btn-rojo" data-a="borrar" style="margin-left:auto">Borrar todo el progreso</button></div></div>';
  $("vista").innerHTML = h;
}

/* ---------- CUENTA: entrar, configurar y tarjeta en «Mi progreso» ---------- */
function vEntrar() {
  cabecera("Entrar", "Con tu usuario, tu avance queda guardado y es el mismo en el celular, la tablet y la computadora");
  let h = '<div class="tarjeta vidrio login"><div class="login-marca"><div class="logo">ANDE</div><div><b>Guía de estudio</b><small>' + esc(C ? C.titulo : "Concurso ANDE") + "</small></div></div>";
  if (!hayAcceso()) {
    h += '<p class="ayuda" style="margin-top:14px;font-size:14px;line-height:1.55">Esta copia de la guía todavía no tiene usuarios configurados. Quien la administra tiene que crearlos en <a href="#/configurar">Configurar acceso</a>.</p>' +
      '<div class="barra-acciones" style="margin-top:16px"><button class="btn btn-azul" data-a="sincuenta">Usar sin cuenta (solo en este equipo)</button></div></div>';
    $("vista").innerHTML = h; return;
  }
  h += '<form id="formEntrar" autocomplete="on" style="margin-top:18px">' +
    '<div class="campo"><label for="usu">Usuario</label><input id="usu" name="username" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" required></div>' +
    '<div class="campo" style="margin-top:12px"><label for="cla">Contraseña</label><input id="cla" name="password" type="password" autocomplete="current-password" required></div>' +
    '<div class="barra-acciones" style="margin-top:18px"><button class="btn btn-azul btn-grande" type="submit" id="btnEntrar">Entrar</button><span class="ayuda" id="msgEntrar" role="alert"></span></div></form>' +
    '<p class="ayuda" style="margin-top:16px;line-height:1.5">Entrás una sola vez en cada equipo: después la guía se abre directamente. Si el iPhone o el iPad ofrece <b>guardar la contraseña</b>, aceptá: así no tenés que escribirla de nuevo.</p>' +
    '<div class="barra-acciones" style="margin-top:12px"><button class="btn btn-blanco btn-chico" data-a="sincuenta">Usar sin cuenta (solo en este equipo)</button></div></div>';
  $("vista").innerHTML = h;
  const u = $("usu"); if (u && !matchMedia("(pointer:coarse)").matches) u.focus();
}
async function enviarEntrar(ev) {
  ev.preventDefault();
  const msg = $("msgEntrar"), btn = $("btnEntrar");
  btn.disabled = true; msg.textContent = "Entrando…";
  try {
    await entrar($("usu").value, $("cla").value);
    aviso("Listo: tu avance se guarda en tu cuenta");
    history.replaceState(null, "", location.pathname + "#/"); render();
  } catch (e) {
    btn.disabled = false;
    msg.textContent = e.message === "clave" ? "Usuario o contraseña incorrectos." :
      e.message === "token" ? "El usuario es correcto, pero el permiso de guardado venció o fue revocado. Avisá a quien configuró la guía." :
      e.message === "cripto" ? "Este navegador no permite el acceso seguro. Abrí la guía desde la dirección https://…github.io." :
      "No se pudo conectar. Revisá internet y probá otra vez.";
  }
}

function tarjetaCuenta() {
  let h = '<div class="tarjeta vidrio" id="sync"><h2>Tu cuenta</h2>';
  if (cuenta) {
    const est = { ok: '<span class="estado e-ok">Guardado</span>', subiendo: '<span class="estado e-azul">Guardando…</span>',
      "sin-conexion": '<span class="estado e-pend">Sin conexión</span>', "error-token": '<span class="estado e-no">Sin permiso de guardado</span>' }[estadoNube] || '<span class="estado e-pend">Sin guardar todavía</span>';
    h += '<div class="ayuda" style="font-size:14px;line-height:1.55">Entraste como <b>' + esc(cuenta.nombre || cuenta.usuario) + "</b>. Cada cambio se guarda solo en tu cuenta (un archivo privado en GitHub) y aparece en tus otros equipos al abrir la guía o al volver a ella.</div>" +
      '<div class="barra-acciones" style="margin-top:12px">' + est + '<span class="ayuda">' + (ultimaSync ? "Última vez: " + ultimaSync.toLocaleTimeString("es-PY", { hour: "2-digit", minute: "2-digit" }) : "") + "</span></div>" +
      '<div class="barra-acciones" style="margin-top:14px"><button class="btn btn-azul" data-a="syncahora">Guardar y actualizar ahora</button>' +
      '<button class="btn btn-blanco" data-a="salir" style="margin-left:auto">Cerrar sesión en este equipo</button></div>';
  } else if (hayAcceso()) {
    h += '<div class="ayuda" style="font-size:14px;line-height:1.55">Estás usando la guía <b>sin cuenta</b>: el avance queda solo en este equipo. Entrá con tu usuario para guardarlo en tu cuenta y verlo igual en el iPhone, el iPad y la PC. Lo que ya marcaste acá se suma a tu cuenta.</div>' +
      '<div class="barra-acciones" style="margin-top:14px"><a class="btn btn-azul" href="#/entrar">Entrar con mi usuario</a></div>';
  } else {
    h += '<div class="ayuda" style="font-size:14px;line-height:1.55">Esta copia no tiene usuarios configurados: el avance queda en este equipo. Para guardar en una cuenta de GitHub y usar varios equipos, configurá el acceso.</div>' +
      '<div class="barra-acciones" style="margin-top:14px"><a class="btn btn-blanco" href="#/configurar">Configurar acceso</a></div>';
  }
  return h + "</div>";
}

/* Configuración (la hace quien administra la guía, una vez). Nada de esto sale del navegador,
   salvo las consultas a api.github.com para probar el permiso. */
function vConfigurar() {
  cabecera("Configurar acceso", "Crear el usuario y la contraseña de la estudiante");
  const campo = (id, et, tipo, ph, extra) => '<div class="campo"><label for="' + id + '">' + et + '</label><input id="' + id + '" type="' + (tipo || "text") + '" placeholder="' + esc(ph || "") + '" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false"' + (extra || "") + "></div>";
  let h = '<div class="tarjeta vidrio"><h2>Cómo funciona</h2><div class="ayuda" style="font-size:14px;line-height:1.6">' +
    "El avance se guarda en un archivo <b>progreso.json</b> de un <b>repositorio privado</b> de GitHub. La guía lo lee y lo escribe con un <b>token</b> que solo tiene permiso sobre ese repositorio. " +
    "Acá elegís el usuario y la contraseña de la estudiante; con ellos se <b>cifra</b> el token (AES-256, clave derivada con PBKDF2 de 600.000 vueltas) y se genera el archivo <b>datos/acceso.js</b>, que se publica con la guía. " +
    "Sin la contraseña el archivo no sirve de nada. Usá una contraseña de <b>10 caracteres o más</b>, que no se use en otro lado.</div>" +
    '<ol class="ayuda" style="font-size:14px;line-height:1.6;margin:12px 0 0 18px"><li>En GitHub, creá un repositorio <b>privado</b> vacío (por ejemplo <i>progreso-guia</i>).</li>' +
    "<li>Creá un <b>token de acceso fino</b> (Settings → Developer settings → Fine-grained tokens): acceso solo a ese repositorio, permiso <b>Contents: Read and write</b>, vencimiento de 1 año.</li>" +
    "<li>Completá el formulario, tocá <b>Probar y generar</b> y guardá el archivo en la carpeta <i>datos</i> de la guía. Después se publica la guía de nuevo.</li></ol></div>";
  h += '<div class="tarjeta vidrio"><h2>Datos</h2><div class="dos" style="margin-top:12px">' +
    campo("cfOwner", "Dueño del repositorio (usuario de GitHub)", "text", "por ejemplo: mi-usuario") + campo("cfRepo", "Repositorio privado", "text", "progreso-guia") +
    campo("cfRuta", "Archivo", "text", "progreso.json", ' value="progreso.json"') + campo("cfRama", "Rama", "text", "main", ' value="main"') + "</div>" +
    '<div style="margin-top:12px">' + campo("cfToken", "Token de acceso (github_pat_…)", "password", "github_pat_…") + "</div>" +
    '<div class="dos" style="margin-top:12px">' + campo("cfNombre", "Nombre que se muestra", "text", "por ejemplo: Ana") + campo("cfUsu", "Usuario para entrar", "text", "por ejemplo: ana") +
    campo("cfCla", "Contraseña", "password", "10 caracteres o más") + campo("cfCla2", "Repetir la contraseña", "password", "") + "</div>" +
    '<div class="barra-acciones" style="margin-top:16px"><button class="btn btn-azul" data-a="cfgen">Probar y generar acceso.js</button><span class="ayuda" id="cfMsg" role="alert"></span></div></div>' +
    '<div id="cfRes"></div>';
  $("vista").innerHTML = h;
}
async function configurarGenerar() {
  const v = (id) => $(id).value.trim(), msg = $("cfMsg");
  const c = { owner: v("cfOwner"), repo: v("cfRepo"), ruta: v("cfRuta") || "progreso.json", rama: v("cfRama") || "main", token: v("cfToken") };
  const nombre = v("cfNombre"), usu = v("cfUsu"), cla = $("cfCla").value, cla2 = $("cfCla2").value;
  if (!c.owner || !c.repo || !c.token || !usu) return (msg.textContent = "Completá dueño, repositorio, token y usuario.");
  if (cla.length < 10) return (msg.textContent = "La contraseña debe tener 10 caracteres o más.");
  if (cla !== cla2) return (msg.textContent = "Las contraseñas no coinciden.");
  if (!window.crypto || !crypto.subtle) return (msg.textContent = "Abrí esta página desde https://…github.io o desde la computadora con «Abrir guia.bat».");
  msg.textContent = "Probando el permiso en GitHub…";
  try {
    const r = await gh(c, "https://api.github.com/repos/" + encodeURIComponent(c.owner) + "/" + encodeURIComponent(c.repo));
    if (r.status === 401) throw new Error("El token no es válido o venció.");
    if (r.status === 404 || r.status === 403) throw new Error("El token no tiene acceso a ese repositorio (o el nombre está mal).");
    if (!r.ok) throw new Error("GitHub respondió " + r.status + ".");
    const repo = await r.json();
    if (!repo.private) throw new Error("El repositorio es público: el avance quedaría a la vista. Usá un repositorio privado.");
    if (repo.permissions && repo.permissions.push === false) throw new Error("El token puede leer pero no escribir: dale permiso Contents: Read and write.");
    await ghLeer(c);
    msg.textContent = "Permiso correcto. Cifrando…";
    const datos = Object.assign({ nombre: nombre || usu }, c);
    const cifrado = await cifrarCuenta(usu, cla, datos);
    const txt = "/* Acceso cifrado a la cuenta de guardado (AES-256-GCM, PBKDF2-SHA256).\n   Sin el usuario y la contraseña no se puede leer. Generado el " + new Date().toLocaleDateString("es-PY") + ". */\n" +
      "window.ACCESO = " + JSON.stringify({ v: 1, cuentas: [cifrado] }, null, 1) + ";\n";
    const blob = new Blob([txt], { type: "text/javascript" }), u = URL.createObjectURL(blob);
    $("cfRes").innerHTML = '<div class="tarjeta vidrio"><h2>Listo</h2><div class="ayuda" style="font-size:14px;line-height:1.55">Guardá este archivo como <b>acceso.js</b> dentro de la carpeta <b>datos</b> de la guía (reemplazando el anterior) y publicá la guía de nuevo. El archivo no contiene el token a la vista: está cifrado.</div>' +
      '<div class="barra-acciones" style="margin-top:14px"><a class="btn btn-azul" href="' + u + '" download="acceso.js">' + svg("bajar") + 'Descargar acceso.js</a><button class="btn btn-blanco" data-a="cfprobar">Entrar en este equipo ahora</button></div>' +
      '<p class="ayuda" style="margin-top:12px">Pasale a la estudiante solo el <b>usuario</b> y la <b>contraseña</b>. El token no se lo des a nadie.</p></div>';
    window.ACCESO = { v: 1, cuentas: [cifrado] };
    $("cfToken").value = ""; $("cfCla").value = ""; $("cfCla2").value = "";
    msg.textContent = "Listo: el archivo está más abajo. (Por seguridad se borraron el token y las contraseñas de los campos.)";
    $("cfRes").scrollIntoView({ behavior: "smooth", block: "center" });
  } catch (e) {
    msg.textContent = e.message === "token" ? "El token no tiene permiso para leer el archivo." : e.message === "servidor" ? "GitHub no respondió bien; probá de nuevo." : (e.name === "AbortError" ? "Sin respuesta de GitHub." : e.message);
  }
}

/* ---------- impresión de la teoría ---------- */
function imprimir(mid) {
  const t = materia(mid); if (!t) return;
  $("imprimir").innerHTML = t.temas.map((x, n) => "<section>" + (n === 0 ? "<h1>Teoría · " + esc(t.titulo) + "</h1>" : "") + "<h3>" + esc(x.titulo) + '</h3><div class="contenido">' + x.html + "</div>" + bloqueEjerciciosLibro(x.id, true) + "</section>").join("");
  window.print();
}

/* ---------- eventos ---------- */
document.addEventListener("click", (ev) => {
  const b = ev.target.closest("[data-a]"); if (!b) return;
  const a = b.dataset.a, id = b.dataset.id;
  switch (a) {
    case "leido":
      if (S.teoria[id]) delete S.teoria[id]; else S.teoria[id] = new Date().toISOString();
      guardar(); render(); break;
    case "leido-sig":
      S.teoria[id] = new Date().toISOString(); guardar();
      aviso("Tema marcado como leído", () => { delete S.teoria[id]; guardar(); render(); });
      ir(b.dataset.sig); window.scrollTo(0, 0); break;
    case "imprimir": imprimir(id); break;
    case "visto": {
      if (S.vistos[id]) delete S.vistos[id]; else S.vistos[id] = new Date().toISOString();
      guardar(); const y = window.scrollY; render(); window.scrollTo(0, y); break;
    }
    case "ver": abiertas[id] = !abiertas[id]; actualizarTarjeta(id); break;
    case "ok": case "rep": marcar(id, a); break;
    case "nota": notas[id] = true; actualizarTarjeta(id); { const t = document.querySelector('textarea.nota-area[data-id="' + id + '"]'); if (t) t.focus(); } break;
    case "op": {
      const i = ITEM[id], k = +b.dataset.k, d = S.items[id] || (S.items[id] = {});
      d.r = k; d.e = k === i.ok ? "ok" : "rep"; d.t = new Date().toISOString();
      abiertas[id] = true; guardar(); actualizarTarjeta(id);
      aviso(k === i.ok ? "¡Correcta! Quedó como dominada" : "Incorrecta: quedó para repasar"); break;
    }
    case "festado": filtro.estado = b.dataset.v; vEjercicios(filtro.sec); break;
    case "ftipo": filtro.tipo = b.dataset.v; vEjercicios(filtro.sec); break;
    case "foficial": filtro.oficial = !filtro.oficial; vEjercicios(filtro.sec); break;
    case "simsec": simCfg.secs = simCfg.secs.includes(id) ? simCfg.secs.filter((x) => x !== id) : simCfg.secs.concat(id); guardarSimCfg(); simConfig(); break;
    case "simtodas": simCfg.secs = GUIA.map((s) => s.id); guardarSimCfg(); simConfig(); break;
    case "simninguna": simCfg.secs = []; guardarSimCfg(); simConfig(); break;
    case "simn": simCfg.n = +b.dataset.v; guardarSimCfg(); simConfig(); break;
    case "simgen": simCfg.gen = !simCfg.gen; guardarSimCfg(); simConfig(); break;
    case "simreloj": simCfg.reloj = !simCfg.reloj; guardarSimCfg(); simConfig(); break;
    case "simstart": simEmpezar(); break;
    case "simop":
      if (!sim || sim.fin) break;
      sim.resp[id] = +b.dataset.k; simGuardarLocal();
      b.parentNode.querySelectorAll(".opcion").forEach((x) => x.classList.toggle("elegida", x === b));
      $("simCuenta").innerHTML = "Respondidas <b>" + Object.keys(sim.resp).length + "</b> de " + sim.items.length; break;
    case "simfin": simCorregir(); break;
    case "simcancel": if (confirm("¿Cancelar el simulacro? No se guarda nada.")) { sim = null; simGuardarLocal(); render(); } break;
    case "simnew": sim = null; simGuardarLocal(); render(); window.scrollTo(0, 0); break;
    case "exportar": {
      const blob = new Blob([JSON.stringify(S, null, 1)], { type: "application/json" }), u = URL.createObjectURL(blob), l = document.createElement("a");
      l.href = u; l.download = "guia-op-progreso-" + new Date().toISOString().slice(0, 10) + ".json";
      document.body.appendChild(l); l.click(); l.remove(); URL.revokeObjectURL(u); aviso("Copia descargada"); break;
    }
    case "importar": $("archivoCopia").click(); break;
    case "syncahora": (pendienteLocal() ? subir() : traerNube()).then(() => { if (ruta()[0] === "progreso") render(); }); break;
    case "salir":
      if (confirm("Se cierra la sesión en este equipo. Tu avance queda guardado en tu cuenta. ¿Continuar?")) {
        const pend = pendienteLocal();
        (pend ? subir() : Promise.resolve()).then(() => { salir(); prefs.sinCuenta = true; guardarPrefs(); render(); aviso("Sesión cerrada en este equipo"); });
      }
      break;
    case "sincuenta": prefs.sinCuenta = true; guardarPrefs(); ir("#/"); break;
    case "cfgen": configurarGenerar(); break;
    case "cfprobar": ir("#/entrar"); break;
    case "borrar":
      if (confirm("Se borran todas las marcas, notas, temas leídos y simulacros. No se puede deshacer. ¿Continuar?")) {
        S = { items: {}, simulacros: [], teoria: {}, vistos: {}, actualizado: null }; guardar(); render(); aviso("Progreso borrado");
      } break;
    case "letra+": prefs.letra = Math.min(2, (prefs.letra || 0) + 1); guardarPrefs(); break;
    case "letra-": prefs.letra = Math.max(0, (prefs.letra || 0) - 1); guardarPrefs(); break;
    case "tema": prefs.oscuro = !prefs.oscuro; guardarPrefs(); break;
  }
});
document.addEventListener("submit", (ev) => { if (ev.target.id === "formEntrar") enviarEntrar(ev); });
$("avisoBtn").addEventListener("click", () => { if (deshacer) { deshacer(); deshacer = null; } $("aviso").classList.remove("ver"); });
document.addEventListener("input", (ev) => {
  const t = ev.target;
  if (t.id === "busca") { filtro.q = t.value; pintarLista(); }
  else if (t.classList.contains("nota-area")) { const d = S.items[t.dataset.id] || (S.items[t.dataset.id] = {}); d.n = t.value; d.t = new Date().toISOString(); guardar(); }
});
$("archivoCopia").addEventListener("change", (ev) => {
  const f = ev.target.files[0]; if (!f) return;
  const fr = new FileReader();
  fr.onload = () => {
    try { const d = normalizar(JSON.parse(fr.result)); if (!d) throw 0; S = d; guardar(); render(); aviso("Progreso restaurado desde la copia"); }
    catch (e) { aviso("Ese archivo no es una copia válida de la guía"); }
    ev.target.value = "";
  };
  fr.readAsText(f);
});
$("menuBtn").addEventListener("click", () => {
  const ab = $("lateral").classList.toggle("abierta");
  $("menuBtn").setAttribute("aria-expanded", ab); $("menuBtn").textContent = ab ? "Cerrar" : "Menú";
});
window.addEventListener("hashchange", () => {
  $("lateral").classList.remove("abierta"); $("menuBtn").setAttribute("aria-expanded", "false"); $("menuBtn").textContent = "Menú";
  render();
});

cargar().then(() => { pintarGuardado(); render(); });
})();
