// Casa Rural Bonavista — App.jsx
// Versió: v2.15 — 28 novembre 2026
// - Calendaris de Reserves i Pack Romàntic: ara s'obren al mes actual (abans
//   estaven fixats a abril 2026). Si s'hi arriba des del Pack Romàntic amb
//   una data triada, Reserves s'obre al mes d'aquella data.
// - Els dies passats ja no es poden seleccionar i no es pot navegar abans
//   del mes actual (fletxa ‹ desactivada).
// - Disponibilitat per suite visible al calendari: tres puntets sota cada
//   dia (un per suite, color fix; ple = lliure, buit = ocupada), llegenda de
//   colors i, en tocar un dia, detall "Suite 1 lliure · Suite 2 ocupada ·
//   ...". Només lliure/ocupada (sense indicar portal d'origen ni clients).
// - Preus sense canvis (decisió expressa).
// Versió: v2.14 — 14 agost 2026
// - Disponibilitat real: substituït l'array fictici BLOCKED per la lectura
//   en directe de /api/disponibilitat (nova funció serverless, fitxer
//   separat api/disponibilitat.js), que combina els calendaris iCal reals
//   de Booking.com i EscapadaRural per a cada suite.
// - Nou hook useDisponibilitat(): carrega la disponibilitat un cop en
//   muntar Reserves/Pack Romàntic i calcula blockedGlobal (un dia només
//   es marca "no disponible" al calendari inicial si les 3 suites estan
//   ocupades — abans de triar suite no se sap encara quina es vol).
// - Pas "2. Suite" de Reserves: a més del filtre per capacitat, ara també
//   es filtren les suites que no tenen disponibilitat real per a les
//   nits exactes seleccionades (suiteTeDisponibilitat). Si no en queda
//   cap, es mostra un avís en lloc d'una llista buida.
// - Avisos discrets de "carregant disponibilitat" i d'error de xarxa (si
//   /api/disponibilitat falla, no es bloqueja el formulari: es deixa
//   triar lliurement i es confirma per correu, com fins ara).
// - LIMITACIÓ CONEGUDA: Booking.com i EscapadaRural actualitzen els seus
//   exports iCal cada 6-12h, no en temps real; i les reserves telefòniques
//   o directes cal bloquejar-les manualment als dos portals.
// Versió: v2.13 — 14 agost 2026
// - Corregits els noms de fitxer de les fotos de "La Casa": el
//   redimensionat/compressió que es va fer abans de pujar-les va
//   renumerar-les (ara casa-01, 02, 03, 04, 05, 06, 07, 09, 10, 11, 20,
//   21, 22, 23, 30, totes .jpg) — ja no coincidien amb els noms indicats
//   originalment (causava icones trencades). Verificat directament
//   contra el contingut real de public/images a GitHub.
// - No hi ha cap foto de "terrassa" pujada encara — s'han tret
//   temporalment de FOTOS_CASA fins que es pugin.
// - HOUSE_IMGS (miniatures "La Casa" a Inici) actualitzat als noms reals.
// - ROOM_IMGS (miniatures "Habitacions" a Inici): no tenien mai foto de
//   fons, només color — ara mostren la primera foto real de cada suite.
// Versió: v2.12 — 13 agost 2026
// - Fotos reals connectades (pujades pel client a public/images/):
//   · SUITES[].fotos: suite1-01..10.jpg, suite2-01..08.jpg,
//     suite3-02..16.jpg (només els números facilitats) — carrusels de
//     cada suite (Galeria ja suportava foto.src, no calia tocar-la).
//   · FOTOS_CASA: casa-00..10 (extensions .jpg/.jpeg exactes segons els
//     fitxers pujats) + terrassa-01..12 (.jpeg) — galeria de la pàgina
//     "La Casa".
//   · HOUSE_IMGS (graella petita "La Casa" a Inici): casa-00, casa-05,
//     terrassa-02 (mostra representativa).
//   · ENTORN_IMGS (graella petita "L'Entorn" a Inici): lloar-01, lloar-02,
//     lloar-03, lloar-mirador.
//   Els dos blocs de graella petita (HOUSE_IMGS/ENTORN_IMGS) no
//   suportaven <img>, només color de fons — s'ha afegit renderitzat
//   condicional d'imatge quan hi ha .src.
// - Alt text dels carrusels de suites genèric ("Suite X — Foto n") perquè
//   no sé què mostra cada fotografia concreta; se'ls pot personalitzar si
//   cal (p. ex. "Bany", "Balcó") indicant-me quin número és quina.
// Versió: v2.11 — 13 agost 2026
// - Contacte: telèfon real +34 695 842 727, ara clicable (tel:) i amb nova
//   opció de WhatsApp (wa.me), també clicable. Email també clicable
//   (mailto:).
// - L'Entorn ("El Lloar, el poble"): afegits dos paràgrafs verificats —
//   DOQ Priorat (única amb la Rioja a tot Espanya) i pertinença a l'Espai
//   de Medi Nocturn Protegit de la Serra de Montsant/Muntanyes de Prades
//   (zona de cel fosc protegit més gran d'Europa, Destinació Turística
//   Starlight, protecció màxima E1 segons Resolució ACC/3199/2021, que
//   inclou explícitament El Lloar entre els 32 municipis).
// - Senderisme i ciclisme: afegida fitxa "Xarxa de miradors astronòmics"
//   (10 miradors del Parc Natural de la Serra de Montsant, dada
//   verificada).
// PENDENT: fotos reals — s'ha acordat la convenció de noms (casa*,
// terrassa* → La Casa; lloar* → Inici/L'Entorn; suite1*/suite2*/suite3* →
// carrusels de cada suite) però calen els fitxers concrets (o accés a la
// carpeta) per completar el cablejat a SUITES[].fotos / FOTOS_CASA /
// HOUSE_IMGS / ENTORN_IMGS.
// Versió: v2.10 — 30 juliol 2026
// - Inici: "DO Priorat a la porta" → "DOQ Priorat a la porta" (denominació
//   correcta: DOQ Priorat).
// - L'Entorn: "Fira del Vi de Gratallops" → "Tastets de Gratallops"; data
//   "Juny" → "14 de novembre"; afegit enllaç a
//   https://www.tastetsdegratallops.com/
// - L'Entorn ("El Lloar, el poble"): afegit enllaç de Google Maps a
//   "Casal del Poble" (https://maps.app.goo.gl/6aBfdGkHpPT7f7949).
// - Afegit camp opcional item.url + enllaç "Obrir enllaç →" a les dues
//   graelles de targetes de L'Entorn (poble i seccions), reutilitzable
//   per a futurs enllaços similars.
// Versió: v2.9 — 21 juliol 2026
// - Descripcions de Suite 1 i Suite 2 actualitzades (bany, llum natural).
// - Suite 3: nova descripció (referència verificada a la Destinació
//   Turística Starlight del Priorat, des de 2021). Nom públic afegit
//   ('Suite "La Principal"') via el nou camp SUITES[].nomPublic i la
//   funció nomVisible(id) — "Suite 3" es manté com a IDENTIFICADOR INTERN
//   (clau de TARIFES, valor de pàgina, camp enviat a /api/reserva) per no
//   trencar preus ni el backend; només canvia el que es mostra. ROOM_IMGS
//   ara es deriva de SUITES (abans era una còpia manual: hauria pogut
//   desincronitzar id de navegació i text mostrat en renombrar).
// - Capacitat mostrada de la Suite 3: "2/4 persones" via nou camp
//   capacitatText (capacitat numèrica intacta per al filtre de pax).
// - "Balcó privatiu" → "Balcó privat" a tot arreu.
// - Afegit "· Preu per a 2 persones" a la barra de preu de cada suite.
// - Pack Romàntic: "nit dolça" → "nit màgica"; llista d'inclosos
//   actualitzada (vi, sopar amb ambient romàntic, detall de benvinguda).
// - Treta "cuina independent" de la descripció de La Casa.
// - Dates de "Fires del vi" sense any (només dia/setmana/mes).
// - "Història i patrimoni": afegides Mines de Bellmunt del Priorat i Ruta
//   de l'Oli del Priorat (dades verificades).
// - Nova secció "Esdeveniments" a L'Entorn: Fira del Vi d'El Lloar, Festa
//   Major d'Estiu, Festa Major de Sant Miquel (dades de l'Ajuntament del
//   Lloar, sense any). No s'hi ha afegit cap concert: no se n'ha trobat
//   cap de confirmat.
// - Subtítol de L'Entorn: afegida "gastronomia".
// - Eliminat el requadre "Aparcament" a Contacte.
// PENDENT (posposat expressament): confirmar recepció real d'email a
// contacta@casaruralbonavista.cat des del formulari de Reserves — una
// prova recent no va arribar; es reprendrà un cop aplicats aquests canvis.
// Versió: v2.8 — 21 juliol 2026
// - Fix del botó "enrere" natiu (sobretot Android): la navegació interna
//   (go) no tocava mai l'historial real del navegador, així que prémer
//   "enrere" en una pestanya sortia directament de la web en lloc de
//   tornar a la pàgina visitada abans. Ara cada "go" fa un pushState amb
//   la pàgina, i un listener de "popstate" torna a la pàgina interna
//   anterior en prémer "enrere".
// Versió: v2.7 — 21 juliol 2026
// - Nova secció "El Lloar, el poble" a dalt de tot de la pàgina L'Entorn:
//   text descriptiu del poble (situació, extensió 6,80 km², la Moleta
//   560m, història com a baronia de Cabacés/bisbat de Tortosa fins a la
//   segregació de La Figuera durant la Guerra del Francès) + 5 targetes
//   de llocs d'interès (Església de Sant Miquel d'Arcàngel, Piscina
//   Municipal, Mirador del Priorat, Casal del Poble, La Botigueta).
//   Dades del poble i de l'església contrastades amb la web oficial de
//   l'Ajuntament del Lloar (lloar.altanet.org): l'església parroquial es
//   va construir entre 1777 i 1778 — la referència a "segle XVII amb
//   mamposteria i carreus" que es va indicar no queda confirmada per cap
//   font i no s'ha inclòs.
// - Afegida la ruta "Camí de les Bassetes del Lloar" a la secció de
//   Senderisme i ciclisme (travessa les vinyes del celler Torres i el
//   paratge de roca vermella dels Rogerals).
// Versió: v2.6 — 21 juliol 2026
// - Logo de la barra de navegació superior doblat de mida un altre cop
//   (68px → 136px d'alçada). Alçada de la barra ampliada (100px → 170px)
//   perquè hi càpiga còmodament, i posició del menú mòbil desplegable
//   ajustada a la nova alçada. El logo del peu de pàgina (88px) no es toca.
// Versió: v2.5 — 21 juliol 2026
// - Preu del Pack Romàntic corregit: 120€ (abans 180€). Com que és una
//   única constant (PACK_ROMANTIC_PREU) llegida arreu (targetes de la
//   pestanya Pack Romàntic, preus combinats al pas "2. Suite" de
//   Reserves, preuTotal), el canvi es propaga sol: Suite 1/2 passen de
//   307€ a 247€ i Suite 3 de 362€ a 302€ (base + 120€).
// Versió: v2.4 — 21 juliol 2026
// - Fix: al pas "2. Suite" de Reserves, les targetes ara es filtren per
//   capacitat segons el nombre de persones triat (Suite 1 i 2 només si
//   pax ≤ 2; Suite 3 sempre). Abans es mostraven sempre les 3 encara que
//   la capacitat no hi arribés.
// - Pack Romàntic: deixa de ser un afegit exclusiu de la Suite 3 dins del
//   pas 3 de Reserves (casella + selector de nit, ara eliminats). Deixa
//   de ser exclusiu de la Suite 3 — ara les 3 suites l'ofereixen amb preu
//   combinat (base + 180€: 307/307/362€).
// - Nova pestanya "Pack Romàntic" al menú (3a posició, entre Habitacions
//   i La Casa): capçalera+imatge (pendent de definir)+text descriptiu, i
//   un calendari amb el mateix format visual que el de Reserves però que
//   només permet triar 1 nit (clic únic sobre un dia disponible selecciona
//   automàticament aquell dia i l'endemà; no es pot triar un dia si
//   l'endemà ja està bloquejat).
// - En confirmar la data a la nova pestanya, es reenruta cap al pas
//   "2. Suite" de Reserves (ja establert), amb les dates i pax=2 ja fixats
//   i els preus de suite mostrant-hi el combinat. Si l'usuari torna enrere
//   a "Canviar dates" des d'aquí, se surt del mode Pack Romàntic.
// - Eliminat el bloc informatiu de Pack Romàntic a la pàgina individual de
//   la Suite 3 (la informació ara viu només a la nova pestanya).
// Versió: v2.3 — 21 juliol 2026
// - A la targeta de Tarifes de Reserves (pas 1), el preu de la Suite 3 ara
//   mostra "182€/nit [2 persones] +40€/pax extra" en lloc de només
//   "182€/nit +40€/pax extra", per deixar clar que el preu base inclou
//   fins a 2 persones i que el suplement és només per als extres.
// PENDENT: api/reserva.js s'havia pujat dins de src/api/ — Vercel només
// detecta funcions serverless dins d'una carpeta "api" a l'ARREL del
// projecte (mateix nivell que src/, public/ i package.json), no dins de
// src/. Cal moure el fitxer a api/reserva.js (arrel) perquè l'endpoint
// funcioni; si es queda dins de src/, el formulari de Reserves seguirà
// donant error en enviar.
// Versió: v2.2 — 21 juliol 2026
// - Backend real per a Reserves: el formulari ja no es limita a canviar
//   d'estat local — ara fa POST a /api/reserva (nova funció serverless de
//   Vercel, fitxer api/reserva.js, entregat com a fitxer separat en
//   aquesta sessió) que envia un email a contacta@casaruralbonavista.cat
//   via Resend amb totes les dades de la sol·licitud (suite, dates, preu,
//   pack romàntic, dades de contacte). Nou estat "Enviant..." al botó i
//   missatge d'error si el backend no respon correctament.
// CAL (configuració manual, fora del codi, un sol cop): 1) Crear compte
// gratuït a resend.com. 2) Afegir-hi el domini casaruralbonavista.cat i
// configurar a IONOS els registres DNS que Resend indiqui, per verificar
// el domini. 3) Crear una API key a Resend. 4) Afegir-la com a variable
// d'entorn RESEND_API_KEY al projecte de Vercel (Settings → Environment
// Variables) i tornar a desplegar. 5) Pujar api/reserva.js a l'arrel del
// projecte, mateix nivell que src/ i public/.
// Versió: v2.1 — 21 juliol 2026
// - Eliminat el text "Màx. 8 persones" a la pàgina Habitacions i a la
//   secció d'Habitacions de la home (quedava desactualitzat).
// - Preus de les suites canviats a preu fix tot l'any (sense distinció de
//   temporada alta/baixa): Suite 1 127€/nit, Suite 2 127€/nit, Suite 3
//   182€/nit. TARIFES simplificat a { preu, extra } per suite. Eliminada
//   la funció temporada() i totes les referències a temp/baixa/alta a
//   Habitacions i Reserves (targetes de suite, resum de pas 2, capçalera
//   de tarifes a Reserves).
// - Logo de la barra de navegació i del peu de pàgina doblats de mida
//   (barra: 34px → 68px d'alçada d'imatge, alçada de la barra 56px →
//   100px, posició del menú mòbil desplegable ajustada a la nova alçada;
//   peu de pàgina: 44px → 88px).
// PENDENT: backend de Reserves (el formulari encara no envia enlloc la
// sol·licitud) — a l'espera de decidir l'enfocament (formulari extern
// sense codi vs. funció serverless pròpia a Vercel + servei d'email).
// Versió: v2.0 — 20 juliol 2026
// Afegit el logo real (imatge) a la barra de navegació i al peu de pàgina,
// referenciat com a /logo.png. CAL pujar el fitxer logo.png a la carpeta
// "public/" de l'arrel del projecte a StackBlitz (mateix nivell que src/)
// perquè es serveixi correctament a producció.
// Versió: v1.9 — 20 juliol 2026
// - Renumeració de suites: Suite 3 = quàdruple amb balcó privatiu (la "més
//   especial"); Suite 1 = petita; Suite 2 = mitjana. Actualitzat a SUITES,
//   ROOM_IMGS, TARIFES i totes les condicions suite === "Suite X" a Reserves.
// - Eliminades totes les referències a sopar al balcó (mai se sopa al balcó).
// - Nou Pack Romàntic: experiència d'1 nit exclusiva de la Suite 3, 180€ tot
//   inclòs (detall de benvinguda, sopar amb espelmes, vi DOQ Priorat), es
//   reserva com a afegit a una nit ja reservada de la Suite 3 (pas 3 de
//   Reserves: casella + selector de nit, preu total i missatge de
//   confirmació actualitzats en conseqüència).
// - Preus de la pàgina Habitacions ara llegeixen sempre de TARIFES (font
//   única de veritat), coherents amb els preus mostrats a Reserves.
// Versió: v1.8 — 13 juliol 2026
// Afegida casella de consentiment RGPD obligatòria al pas 3 de Reserves
// (abans no n'hi havia cap, tot i recollir nom/email/telèfon/notes). Ara
// l'enviament es bloqueja sense acceptar, amb validació de nom/email i
// missatges d'error clars, igual que a Contacte.
// Versió: v1.7 — 13 juliol 2026
// Totes les graelles de columnes fixes (gridTemplateColumns: "1fr 1fr",
// "repeat(3, 1fr)", "repeat(4, 1fr)") s'han canviat a
// "repeat(auto-fit, minmax(Xpx, 1fr))", perquè s'apilin automàticament en
// pantalles estretes en lloc de comprimir-se en columnes massa fines.
// Versió: v1.6 — 13 juliol 2026
// CAUSA CONFIRMADA I RESOLTA del bug "Contacte en blanc": l'iframe incrustat
// de Google Maps trencava el render en producció (motiu exacte no confirmat:
// probablement una restricció de seguretat del navegador o de la xarxa que
// StackBlitz no aplica). Substituït per un enllaç "Obrir a Google Maps" que
// s'obre en pestanya nova — sense iframe, sense crash, i sense carregar cap
// recurs de Google fins que l'usuari hi clica.
//
// Historial: v1.3 va afegir l'ErrorBoundary d'App. v1.2 va corregir el
// plural "persona/persones". v1.1 va introduir la selecció de dates per
// rang a Reserves. v1.0 va corregir el formulari de Contacte (enviament
// mailto, honeypot, validació d'email).
import { useState, useEffect, useMemo, Component } from "react";
// Xarxa de seguretat: si qualsevol pàgina llança un error durant el render,
// React buida tot #root per defecte (sense menú ni contingut — pantalla en blanc).
// Aquest ErrorBoundary intercepta l'error i el mostra en pantalla, per poder
// diagnosticar-lo sense necessitat d'obrir la consola del navegador.
class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }
  static getDerivedStateFromError(error) {
    return { error };
  }
  render() {
    if (this.state.error) {
      return (
        <div style={{ fontFamily: "Arial, sans-serif", padding: "3rem 2rem", maxWidth: 700, margin: "0 auto", color: "#3a2a18", background: "#faf8f4", minHeight: "100vh", boxSizing: "border-box" }}>
          <h1 style={{ fontFamily: "Georgia, serif", fontSize: 24, marginBottom: 8 }}>Hi ha hagut un error en aquesta pàgina</h1>
          <p style={{ fontSize: 14, color: "#666", marginBottom: 16 }}>Fes una captura d'aquest missatge i envia'l per continuar el diagnòstic:</p>
          <pre style={{ background: "#f0ebe2", padding: "1rem", borderRadius: 8, overflow: "auto", fontSize: 13, whiteSpace: "pre-wrap", border: "0.5px solid #e0dbd0" }}>
            {String(this.state.error && this.state.error.message)}
          </pre>
          <button onClick={() => { this.setState({ error: null }); window.location.href = "/"; }} style={{ background: "#5a3e28", color: "#fff", border: "none", padding: "10px 24px", borderRadius: 8, cursor: "pointer", fontSize: 14, marginTop: 16 }}>
            Tornar a l'inici
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
const NAV = ["Inici", "Habitacions", "Pack Romàntic", "La Casa", "L'Entorn", "Reserves", "Contacte"];
const SERVICES = [
  { icon: "❄️", label: "Aire condicionat" },
  { icon: "🔥", label: "Calefacció" },
  { icon: "📶", label: "WiFi gratuït" },
  { icon: "📺", label: "Smart TV" },
  { icon: "🧊", label: "Nevera" },
  { icon: "🍷", label: "Servei de sopars" },
  { icon: "🥐", label: "Esmorzar" },
  { icon: "🪵", label: "Llar de foc" },
  { icon: "🗺️", label: "Què fer" },
  { icon: "📚", label: "Biblioteca" },
  { icon: "🍸", label: "Gin & Tonic" },
];
// Numeració de suites (fixada): Suite 1 = petita, Suite 2 = mitjana,
// Suite 3 = quàdruple amb balcó privat (la "més especial").
// "Suite 3" es manté com a IDENTIFICADOR INTERN (clau de TARIFES, valor de
// pàgina, camp enviat per email al backend) — mai es toca. El nom que es
// mostra als visitants és nomPublic (si existeix), veure nomVisible().
const SUITES = [
  {
    id: "Suite 1", nomPublic: null, tipus: "Doble", color: "#9a8a72", capacitat: 2, capacitatText: "2",
    descripcio: "Suite doble amb bany, llum natural, equipada amb tots els elements per a una estada perfecta al Priorat. Tranquil·litat, confort i l'encant d'una casa de pedra restaurada al nucli d'El Lloar.",
    extras: ["Esmorzar inclòs"], badge: null,
    fotos: [
      "01", "02", "03", "04", "05", "06", "07", "08", "09", "10",
    ].map(n => ({ src: `/images/suite1-${n}.jpg`, color: "#9a8a72", alt: `Suite 1 — Foto ${n}` }))
  },
  {
    id: "Suite 2", nomPublic: null, tipus: "Doble", color: "#c4b09a", capacitat: 2, capacitatText: "2",
    descripcio: "Suite doble amb bany, llum natural, equipada amb tots els elements per a una estada perfecta al Priorat. Perfecta per a una escapada en parella al cor del Priorat.",
    extras: ["Esmorzar inclòs"], badge: null,
    fotos: [
      "01", "02", "03", "04", "05", "06", "07", "08",
    ].map(n => ({ src: `/images/suite2-${n}.jpg`, color: "#c4b09a", alt: `Suite 2 — Foto ${n}` }))
  },
  {
    id: "Suite 3", nomPublic: 'Suite "La Principal"', tipus: "Quàdruple · Balcó privat", color: "#b5a48a", capacitat: 4, capacitatText: "2/4",
    descripcio: "La Principal és la suite més especial de la casa. Disposa d'un balcó privat on podeu seure i gaudir d'una vista magnífica de la comarca. Ideal per gaudir de cel nocturn reconegut com a \"Destinació Turística Starlight\".",
    extras: ["Balcó privat amb vistes", "Esmorzar inclòs"],
    badge: "La més especial",
    fotos: [
      "02", "03", "04", "05", "06", "07", "08", "10", "11", "12", "13", "14", "15", "16",
    ].map(n => ({ src: `/images/suite3-${n}.jpg`, color: "#b5a48a", alt: `Suite 3 — Foto ${n}` }))
  }
];
const SUITE_AMENITIES = [
  { icon: "🛏️", label: "Llit doble" }, { icon: "🚿", label: "Bany privat equipat" },
  { icon: "🧊", label: "Nevera" }, { icon: "📺", label: "Smart TV" },
  { icon: "❄️", label: "Aire condicionat" }, { icon: "🔥", label: "Calefacció" },
  { icon: "💻", label: "Escriptori" }, { icon: "📶", label: "Fibra i WiFi" },
];
// Nom mostrat als visitants per a un id de suite intern: fa servir
// nomPublic si la suite en té (p. ex. Suite 3 → 'Suite "La Principal"'),
// i si no, l'id tal qual (Suite 1 / Suite 2).
const nomVisible = (id) => {
  const su = SUITES.find(s => s.id === id);
  return (su && su.nomPublic) || id;
};
// Derivat de SUITES (font única de veritat) perquè id (navegació) i
// etiqueta (text mostrat) no es puguin desincronitzar. Fa servir la
// primera foto real de cada suite com a miniatura.
const ROOM_IMGS = SUITES.map(su => ({ id: su.id, label: nomVisible(su.id), color: su.color, src: su.fotos[0]?.src }));
// Noms reals confirmats al repositori (public/images) — diferents dels
// que es van indicar inicialment perquè el redimensionat de les fotos va
// renumerar-les. Sense fotos de "terrassa": encara no s'han pujat.
const HOUSE_IMGS = [
  { src: "/images/casa-01.jpg", color: "#c8b89a" },
  { src: "/images/casa-05.jpg", color: "#baa88a" },
  { src: "/images/casa-11.jpg", color: "#d4c4a8" },
];
const ENTORN_IMGS = [
  { src: "/images/lloar-01.jpg", color: "#7a9a68" },
  { src: "/images/lloar-02.jpg", color: "#8aaa78" },
  { src: "/images/lloar-mirador.jpg", color: "#6a8a58" },
  { src: "/images/lloar-03.jpg", color: "#7a9a68" },
];
// Fotos reals de la casa, pujades a public/images. Noms confirmats
// directament al repositori de GitHub (v2.13) — el redimensionat de les
// fotos les va renumerar respecte a la llista original, i els fitxers de
// "terrassa" no s'hi van arribar a pujar (pendents).
const FOTOS_CASA = [
  "casa-01.jpg", "casa-02.jpg", "casa-03.jpg", "casa-04.jpg", "casa-05.jpg",
  "casa-06.jpg", "casa-07.jpg", "casa-09.jpg", "casa-10.jpg", "casa-11.jpg",
  "casa-20.jpg", "casa-21.jpg", "casa-22.jpg", "casa-23.jpg", "casa-30.jpg",
].map(f => ({ src: `/images/${f}`, color: "#c8b89a", alt: "La Casa" }));
// ─── MÒDUL: CONTACTE ────────────────────────────────────────────────────
// Component independent (no viu dins del render d'App) per evitar que es
// torni a crear i perdi l'estat del formulari en cada render del pare.
// Depèn únicament de props: go, s, NavBar, Footer, BackBtn.
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// Component independent (no viu dins del render d'App) per evitar que es
// torni a crear i perdi l'estat del formulari en cada render del pare.
// Depèn únicament de props: go, s, NavBar, Footer, BackBtn.
function ContactePage({ go, s, NavBar, Footer, BackBtn }) {
  const [cForm, setCForm] = useState({ nom: "", email: "", msg: "", website: "", consent: false });
  const [cEnviat, setCEnviat] = useState(false);
  const [intentValidar, setIntentValidar] = useState(false);
  const [errorEnviament, setErrorEnviament] = useState("");
  const emailValid = EMAIL_RE.test(cForm.email.trim());
  const cValid = Boolean(cForm.nom.trim() && emailValid && cForm.msg.trim() && cForm.consent);
  const errors = [];
  if (intentValidar && !cEnviat) {
    if (!cForm.nom.trim()) errors.push("Falta el nom.");
    if (!cForm.email.trim()) errors.push("Falta el correu electrònic.");
    else if (!emailValid) errors.push("El correu electrònic no té un format vàlid.");
    if (!cForm.msg.trim()) errors.push("Falta el missatge.");
    if (!cForm.consent) errors.push("Cal acceptar la Política de Privacitat per continuar.");
  }
  const enviar = () => {
    setIntentValidar(true);
    setErrorEnviament("");
    if (!cValid) return;
    if (cForm.website.trim() !== "") {
      setCEnviat(true);
      return;
    }
    try {
      const cos = `Nom: ${cForm.nom}\nEmail: ${cForm.email}\n\n${cForm.msg}`;
      const mailtoUrl = `mailto:contacta@casaruralbonavista.cat?subject=${encodeURIComponent("Missatge de contacte - web Casa Rural Bonavista")}&body=${encodeURIComponent(cos)}`;
      window.location.href = mailtoUrl;
      setCEnviat(true);
    } catch (err) {
      setErrorEnviament("No s'ha pogut obrir el client de correu. Escriu-nos directament a contacta@casaruralbonavista.cat.");
    }
  };
  return (
    <div style={s.wrap}>
      <NavBar />
      <div style={{ background: "#5a3e28", minHeight: 200, display: "flex", alignItems: "flex-end", padding: "0 2rem 2rem", position: "relative" }}>
        <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.2)" }} />
        <div style={{ position: "relative", zIndex: 2 }}>
          <h1 style={{ fontFamily: "Georgia, serif", fontSize: 36, color: "#fff", margin: 0 }}>Contacte</h1>
          <p style={{ fontFamily: "Arial, sans-serif", fontSize: 14, color: "#f0e8d8", margin: "4px 0 0" }}>Estem aquí per ajudar-vos</p>
        </div>
        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0 }}>
          <svg viewBox="0 0 1440 40" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" style={{ display: "block", width: "100%", height: 40 }}>
            <path d="M0,10 C400,40 1000,0 1440,25 L1440,40 L0,40 Z" fill="#faf8f4" />
          </svg>
        </div>
      </div>
      <div style={{ maxWidth: 820, margin: "0 auto", padding: "2rem 2rem 3rem" }}>
        <BackBtn to="Inici" label="Tornar a l'inici" />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 32, marginBottom: 48 }}>
          <div>
            <h2 style={{ fontFamily: "Georgia, serif", fontSize: 22, fontWeight: 500, color: "#3a2a18", marginTop: 0 }}>Envia'ns un missatge</h2>
            {!cEnviat ? (
              <>
                {[["Nom complet", "nom", "text"], ["Correu electrònic", "email", "email"]].map(([lbl, field, type]) => (
                  <div key={field} style={{ marginBottom: 12 }}>
                    <label style={{ fontFamily: "Arial, sans-serif", fontSize: 13, color: "#666", display: "block", marginBottom: 4 }}>{lbl}</label>
                    <input type={type} value={cForm[field]} onChange={e => setCForm({ ...cForm, [field]: e.target.value })} style={{ width: "100%", padding: "10px 12px", border: "0.5px solid #e0dbd0", borderRadius: 8, fontFamily: "Arial, sans-serif", fontSize: 14, boxSizing: "border-box" }} />
                  </div>
                ))}
                <div style={{ marginBottom: 16 }}>
                  <label style={{ fontFamily: "Arial, sans-serif", fontSize: 13, color: "#666", display: "block", marginBottom: 4 }}>Missatge</label>
                  <textarea value={cForm.msg} onChange={e => setCForm({ ...cForm, msg: e.target.value })} style={{ width: "100%", padding: "10px 12px", border: "0.5px solid #e0dbd0", borderRadius: 8, fontFamily: "Arial, sans-serif", fontSize: 14, minHeight: 100, resize: "vertical", boxSizing: "border-box" }} />
                </div>
                <input type="text" name="website" value={cForm.website} onChange={e => setCForm({ ...cForm, website: e.target.value })} style={{ display: "none" }} tabIndex="-1" autoComplete="off" />
                <div style={{ display: "flex", gap: 10, alignItems: "flex-start", marginBottom: 12, padding: "12px", background: "#fdf8f0", borderRadius: 8, border: "0.5px solid #e8e0d0" }}>
                  <input type="checkbox" id="consent-contact" checked={cForm.consent} onChange={e => setCForm({ ...cForm, consent: e.target.checked })} style={{ marginTop: 2, flexShrink: 0 }} />
                  <label htmlFor="consent-contact" style={{ fontFamily: "Arial, sans-serif", fontSize: 12, color: "#666", lineHeight: 1.6, cursor: "pointer" }}>
                    He llegit i accepto la <span style={{ color: "#5a3e28", textDecoration: "underline", cursor: "pointer" }} onClick={() => go("Privacitat")}>Política de Privacitat</span>. Accepto que les meves dades siguin tractades per respondre a la meva consulta (Art. 6.1.a RGPD).
                  </label>
                </div>
                {errors.length > 0 && (
                  <div style={{ marginBottom: 16, padding: "10px 14px", background: "#fdeceb", border: "0.5px solid #e8b0aa", borderRadius: 8 }}>
                    {errors.map(e => (
                      <div key={e} style={{ fontFamily: "Arial, sans-serif", fontSize: 12, color: "#a03028" }}>• {e}</div>
                    ))}
                  </div>
                )}
                {errorEnviament && (
                  <div style={{ marginBottom: 16, padding: "10px 14px", background: "#fdeceb", border: "0.5px solid #e8b0aa", borderRadius: 8, fontFamily: "Arial, sans-serif", fontSize: 12, color: "#a03028" }}>
                    {errorEnviament}
                  </div>
                )}
                <button onClick={enviar} aria-disabled={!cValid} style={{ background: cValid ? "#5a3e28" : "#ccc", color: "#fff", border: "none", width: "100%", padding: "12px", borderRadius: 8, fontFamily: "Arial, sans-serif", fontSize: 15, cursor: "pointer", fontWeight: 600 }}>
                  Enviar missatge
                </button>
              </>
            ) : (
              <div style={{ textAlign: "center", padding: "2rem 0" }}>
                <div style={{ fontSize: 40, marginBottom: 12 }}>📬</div>
                <h3 style={{ fontFamily: "Georgia, serif", fontWeight: 500, color: "#3a2a18" }}>S'ha obert el teu client de correu</h3>
                <p style={{ fontFamily: "Arial, sans-serif", fontSize: 14, color: "#666" }}>
                  Revisa el missatge preparat i prem "Enviar" des d'allà per completar l'enviament.<br />
                  Si no s'ha obert cap aplicació, escriu-nos directament a <strong>contacta@casaruralbonavista.cat</strong>.
                </p>
              </div>
            )}
          </div>
          <div>
            <h2 style={{ fontFamily: "Georgia, serif", fontSize: 22, fontWeight: 500, color: "#3a2a18", marginTop: 0 }}>Informació</h2>
            {[
              { icon: "✉️", label: "Email", val: "contacta@casaruralbonavista.cat", href: "mailto:contacta@casaruralbonavista.cat" },
              { icon: "📍", label: "Adreça", val: "Carrer del Pla More, 13\nEl Lloar · 43737 Tarragona" },
              { icon: "📞", label: "Telèfon", val: "+34 695 842 727", href: "tel:+34695842727" },
              { icon: "💬", label: "WhatsApp", val: "+34 695 842 727", href: "https://wa.me/34695842727" },
              { icon: "🕐", label: "Resposta", val: "En menys de 24 hores" },
            ].map(item => (
              <div key={item.label} style={{ display: "flex", gap: 14, marginBottom: 20, alignItems: "flex-start" }}>
                <span style={{ fontSize: 20, marginTop: 2 }}>{item.icon}</span>
                <div>
                  <div style={{ fontFamily: "Arial, sans-serif", fontSize: 12, color: "#9a8060", marginBottom: 2 }}>{item.label}</div>
                  <div style={{ fontFamily: "Arial, sans-serif", fontSize: 14, color: "#3a2a18", whiteSpace: "pre-line" }}>
                    {item.href ? (
                      <a href={item.href} target={item.href.startsWith("http") ? "_blank" : undefined} rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined} style={{ color: "#3a2a18", textDecoration: "none", borderBottom: "1px solid #9a8060" }}>
                        {item.val}
                      </a>
                    ) : item.val}
                  </div>
                </div>
              </div>
            ))}
            <div style={{ marginTop: 24, background: "#f0ebe2", borderRadius: 12, padding: "1rem 1.25rem" }}>
              <p style={{ fontFamily: "Arial, sans-serif", fontSize: 13, color: "#7a5a3a", margin: 0, lineHeight: 1.7 }}>
                Per a sol·licituds de reserva, utilitza el formulari de <span style={{ color: "#5a3e28", fontWeight: 600, cursor: "pointer" }} onClick={() => go("Reserves")}>Reserves</span> per obtenir disponibilitat i preu en temps real.
              </p>
            </div>
          </div>
        </div>
        <div>
          <h2 style={{ fontFamily: "Georgia, serif", fontSize: 22, fontWeight: 500, color: "#3a2a18", marginBottom: 20 }}>Com arribar</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 16, marginBottom: 24 }}>
            {[
              { icon: "🚗", title: "Des de Barcelona", text: "AP-2 / N-420 fins a Falset, T-710 fins a Gratallops i T-712 fins a El Lloar. Aprox. 1h 45min." },
              { icon: "🚗", title: "Des de Tarragona", text: "N-420 fins a Falset, T-710 i T-712. Aprox. 1h 15min." },
              { icon: "🚗", title: "Des de Lleida", text: "C-12 fins a Garcia, N-420 fins a Falset, T-710 i T-712. Aprox. 1h 30min." },
            ].map(item => (
              <div key={item.title} style={{ background: "#fff", border: "0.5px solid #e8e0d0", borderRadius: 12, padding: "1rem 1.25rem" }}>
                <div style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                  <span style={{ fontSize: 20 }}>{item.icon}</span>
                  <div>
                    <div style={{ fontFamily: "Arial, sans-serif", fontSize: 13, fontWeight: 600, color: "#5a3e28", marginBottom: 4 }}>{item.title}</div>
                    <div style={{ fontFamily: "Arial, sans-serif", fontSize: 13, color: "#888", lineHeight: 1.6 }}>{item.text}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div style={{ background: "#f0ebe2", borderRadius: 12, padding: "1rem 1.5rem", marginBottom: 24 }}>
            <p style={{ fontFamily: "Arial, sans-serif", fontSize: 13, color: "#7a5a3a", margin: 0 }}>
              📍 <strong>Carrer del Pla More, 13 · El Lloar · 43737 Tarragona</strong><br />
              <span style={{ fontSize: 12, color: "#9a8060" }}>Les instruccions d'accés detallades s'envien per correu un cop confirmada la reserva.</span>
            </p>
          </div>
          <div style={{ background: "#f0ebe2", borderRadius: 12, padding: "1.5rem", textAlign: "center" }}>
            <p style={{ fontFamily: "Arial, sans-serif", fontSize: 13, color: "#7a5a3a", margin: "0 0 12px" }}>
              Consulta la ubicació exacta a Google Maps.
            </p>
            <a href="https://www.google.com/maps?q=El+Lloar,+Tarragona" target="_blank" rel="noopener noreferrer" style={{ display: "inline-block", background: "#5a3e28", color: "#fff", padding: "10px 24px", borderRadius: 8, fontFamily: "Arial, sans-serif", fontSize: 14, fontWeight: 600, textDecoration: "none" }}>
              📍 Obrir a Google Maps
            </a>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
// ─── MÒDUL: RESERVES ────────────────────────────────────────────────────
// Component independent (no viu dins del render d'App), pel mateix motiu
// que ContactePage. Depèn únicament de props: go, s, NavBar, Footer.
// NOTA: aquest mòdul encara NO envia realment la sol·licitud enlloc
// (mateix problema detectat a Contacte) — pendent de decidir l'enfocament
// del backend (formulari extern vs. funció serverless pròpia).
// Font única de veritat per als preus — Habitacions i Reserves llegeixen
// sempre d'aquí, mai un número fix escrit a mà, per evitar descoordinacions.
// Preu fix tot l'any (sense distinció de temporada alta/baixa).
const TARIFES = {
  "Suite 1": { preu: 127, extra: 0 },
  "Suite 2": { preu: 127, extra: 0 },
  "Suite 3": { preu: 182, extra: 40 },
};
// La disponibilitat ja no és fictícia: es llegeix de /api/disponibilitat
// (calendaris reals de Booking.com + EscapadaRural, per suite). Vegeu
// useDisponibilitat() més avall.
// Retorna nits en format YYYY-MM-DD de l'interval [inici, fi).
const nitsEntreDates = (inici, fi) => {
  const out = [];
  let d = new Date(inici + "T00:00:00Z");
  const end = new Date(fi + "T00:00:00Z");
  while (d < end) {
    out.push(d.toISOString().slice(0, 10));
    d.setUTCDate(d.getUTCDate() + 1);
  }
  return out;
};
// Hook compartit per Reserves i Pack Romàntic: carrega la disponibilitat
// real un cop en muntar el component.
function useDisponibilitat() {
  const [disponibilitat, setDisponibilitat] = useState(null); // null = carregant
  const [dispError, setDispError] = useState(false);
  useEffect(() => {
    fetch("/api/disponibilitat")
      .then(r => r.json())
      .then(data => setDisponibilitat(data && data.blocked ? data.blocked : {}))
      .catch(() => { setDisponibilitat({}); setDispError(true); });
  }, []);
  // Un dia es considera "no disponible per a tothom" (calendari inicial,
  // abans de triar suite) només si les 3 suites estan ocupades aquell dia.
  const blockedGlobal = useMemo(() => {
    if (!disponibilitat) return [];
    const perSuite = SUITES.map(su => new Set(disponibilitat[su.id] || []));
    const totes = new Set(perSuite.flatMap(s => Array.from(s)));
    return Array.from(totes).filter(d => perSuite.every(s => s.has(d)));
  }, [disponibilitat]);
  return { disponibilitat, dispError, carregant: disponibilitat === null, blockedGlobal };
}
// ─── Ajudes compartides pels calendaris (Reserves i Pack Romàntic) ──────
// Data d'avui en format YYYY-MM-DD (hora local, no UTC).
const avuiKey = () => {
  const n = new Date();
  return `${n.getFullYear()}-${String(n.getMonth() + 1).padStart(2, "0")}-${String(n.getDate()).padStart(2, "0")}`;
};
// Color fix per suite als puntets del calendari.
const COLOR_SUITE = { "Suite 1": "#5a8a6a", "Suite 2": "#c8943a", "Suite 3": "#8a5a9a" };
// Tres puntets (un per suite) sota el número del dia: ple = lliure,
// buit = ocupada. Només es mostren quan ja s'ha carregat la disponibilitat.
function PuntetsSuites({ k, disponibilitat }) {
  if (!disponibilitat) return null;
  return (
    <div style={{ display: "flex", gap: 2, marginTop: 2 }}>
      {SUITES.map(su => {
        const ocupada = (disponibilitat[su.id] || []).includes(k);
        const c = COLOR_SUITE[su.id] || "#999";
        return <span key={su.id} style={{ width: 5, height: 5, borderRadius: "50%", boxSizing: "border-box", background: ocupada ? "transparent" : c, border: `1px solid ${ocupada ? "#ccc" : c}` }} />;
      })}
    </div>
  );
}
// Llegenda de colors + detall del dia tocat ("12 de desembre: Suite 1 lliure · ...").
function DetallDisponibilitat({ diaInfo, disponibilitat, mesos }) {
  if (!disponibilitat) return null;
  let detall = null;
  if (diaInfo) {
    const [, m, d] = diaInfo.split("-");
    detall = (
      <div style={{ marginTop: 10, padding: "8px 12px", background: "#fdf8f0", border: "0.5px solid #e8e0d0", borderRadius: 8, fontFamily: "Arial, sans-serif", fontSize: 12, color: "#5a3e28", lineHeight: 1.6 }}>
        <strong>{Number(d)} de {mesos[Number(m) - 1].toLowerCase()}:</strong>{" "}
        {SUITES.map((su, i) => {
          const ocupada = (disponibilitat[su.id] || []).includes(diaInfo);
          return <span key={su.id}>{i > 0 ? " · " : ""}{nomVisible(su.id)} <span style={{ color: ocupada ? "#a03028" : "#3a7a4a", fontWeight: 600 }}>{ocupada ? "ocupada" : "lliure"}</span></span>;
        })}
      </div>
    );
  }
  return (
    <>
      <div style={{ marginTop: 10, fontSize: 11, color: "#999", fontFamily: "Arial, sans-serif", display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
        {SUITES.map(su => (
          <span key={su.id} style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
            <span style={{ width: 7, height: 7, borderRadius: "50%", background: COLOR_SUITE[su.id] }} /> {nomVisible(su.id)}
          </span>
        ))}
        <span>(punt ple = lliure · buit = ocupada)</span>
      </div>
      {detall}
    </>
  );
}
// Pack Romàntic: experiència d'1 nit, disponible per a les 3 suites, preu
// combinat (tarifa base + PACK_ROMANTIC_PREU). Es reserva des de la
// pestanya "Pack Romàntic" (calendari propi, només 1 nit), que reenruta
// cap al pas "2. Suite" de Reserves ja amb el mode Pack Romàntic actiu.
// Mai se sopa al balcó.
const PACK_ROMANTIC_PREU = 120;
function ReservesPage({ go, s, NavBar, Footer, packSeed, onConsumSeed }) {
  const { disponibilitat, dispError, carregant, blockedGlobal } = useDisponibilitat();
  // El calendari s'obre al mes actual (o al de la data triada al Pack Romàntic).
  const dataObertura = packSeed && packSeed.dataInici ? new Date(packSeed.dataInici + "T00:00:00") : new Date();
  const [any, setAny] = useState(dataObertura.getFullYear());
  const [mes, setMes] = useState(dataObertura.getMonth());
  const [diaInfo, setDiaInfo] = useState(null);
  const [dataInici, setDataInici] = useState(packSeed ? packSeed.dataInici : null);
  const [dataFi, setDataFi] = useState(packSeed ? packSeed.dataFi : null);
  const [avisRang, setAvisRang] = useState("");
  const [suiteEsc, setSuiteEsc] = useState(null);
  const [pax, setPax] = useState(2);
  const [step, setStep] = useState(packSeed ? 2 : 1);
  const [form, setForm] = useState({ nom: "", email: "", tel: "", notes: "", consent: false });
  const [enviat, setEnviat] = useState(false);
  const [enviantReserva, setEnviantReserva] = useState(false);
  const [errorEnviamentReserva, setErrorEnviamentReserva] = useState("");
  const [intentValidarReserva, setIntentValidarReserva] = useState(false);
  const [packRomantic, setPackRomantic] = useState(Boolean(packSeed));
  // Consumeix la llavor de Pack Romàntic un sol cop, en muntar el component,
  // perquè una visita posterior a Reserves (sense passar per la pestanya
  // Pack Romàntic) no torni a activar el mode per error.
  useEffect(() => {
    if (packSeed && onConsumSeed) onConsumSeed();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const rEmailValid = EMAIL_RE.test(form.email.trim());
  const rValid = Boolean(form.nom.trim() && rEmailValid && form.consent);
  const rErrors = [];
  if (intentValidarReserva && !enviat) {
    if (!form.nom.trim()) rErrors.push("Falta el nom.");
    if (!form.email.trim()) rErrors.push("Falta el correu electrònic.");
    else if (!rEmailValid) rErrors.push("El correu electrònic no té un format vàlid.");
    if (!form.consent) rErrors.push("Cal acceptar la Política de Privacitat per continuar.");
  }
  const enviarReserva = async () => {
    setIntentValidarReserva(true);
    setErrorEnviamentReserva("");
    if (!rValid) return;
    setEnviantReserva(true);
    try {
      const resp = await fetch("/api/reserva", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          suite: suiteEsc,
          nits,
          dataInici,
          dataFi,
          pax,
          preuTotal,
          packRomantic,
          nitPack: packRomantic ? dataInici : null,
          nom: form.nom,
          email: form.email,
          tel: form.tel,
          notes: form.notes,
        }),
      });
      if (!resp.ok) throw new Error("send-failed");
      setEnviat(true);
    } catch (err) {
      setErrorEnviamentReserva("No s'ha pogut enviar la sol·licitud. Torna-ho a provar en uns segons o escriu-nos directament a contacta@casaruralbonavista.cat.");
    } finally {
      setEnviantReserva(false);
    }
  };
  const mesos = ["Gener", "Febrer", "Març", "Abril", "Maig", "Juny", "Juliol", "Agost", "Setembre", "Octubre", "Novembre", "Desembre"];
  const dies = new Date(any, mes + 1, 0).getDate();
  const primer = (new Date(any, mes, 1).getDay() + 6) % 7;
  const toKey = (d) => `${any}-${String(mes + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
  // Comprova si hi ha algun dia bloquejat estrictament entre dues dates del mateix mes.
  const rangConteBloquejats = (keyA, keyB) => {
    const diaA = Number(keyA.slice(-2));
    const diaB = Number(keyB.slice(-2));
    const lo = Math.min(diaA, diaB), hi = Math.max(diaA, diaB);
    for (let d = lo + 1; d < hi; d++) {
      if (blockedGlobal.includes(toKey(d))) return true;
    }
    return false;
  };
  // Selecció per rang: 1r clic = data d'entrada, 2n clic = data de sortida.
  // Un 3r clic (quan ja hi ha un rang complet) comença una nova selecció.
  const esPassat = (k) => k < avuiKey();
  const esMesActual = `${any}-${String(mes + 1).padStart(2, "0")}` <= avuiKey().slice(0, 7);
  const toggleDia = (d) => {
    const k = toKey(d);
    setDiaInfo(k);
    if (blockedGlobal.includes(k) || esPassat(k)) return;
    setAvisRang("");
    if (!dataInici) {
      setDataInici(k);
      setDataFi(null);
      setSuiteEsc(null);
      return;
    }
    if (!dataFi) {
      if (k === dataInici) {
        setDataInici(null);
        return;
      }
      const inici = k < dataInici ? k : dataInici;
      const fi = k < dataInici ? dataInici : k;
      if (rangConteBloquejats(inici, fi)) {
        setAvisRang("Hi ha dies no disponibles dins del rang seleccionat. Tria altres dates.");
        return;
      }
      setDataInici(inici);
      setDataFi(fi);
      setSuiteEsc(null);
      return;
    }
    setDataInici(k);
    setDataFi(null);
    setSuiteEsc(null);
  };
  const nits = (dataInici && dataFi) ? Math.round((new Date(dataFi) - new Date(dataInici)) / 86400000) : 0;
  const calcPreu = (suite) => {
    const t = TARIFES[suite];
    const base = t.preu * nits;
    const extra = (suite === "Suite 3" && pax > 2) ? t.extra * (pax - 2) * nits : 0;
    return base + extra;
  };
  const formatData = (key) => {
    const [, m, d] = key.split("-");
    return `${d} ${mesos[Number(m) - 1]}`;
  };
  const preuTotal = suiteEsc ? calcPreu(suiteEsc) + (packRomantic ? PACK_ROMANTIC_PREU : 0) : 0;
  // Una suite només es mostra al pas 2 si té capacitat suficient I si cap
  // de les nits seleccionades està ocupada per a aquella suite en concret
  // (disponibilitat real, no la global). Si encara no s'ha carregat la
  // disponibilitat, no es filtra per no amagar suites per error.
  const suiteTeDisponibilitat = (suiteId) => {
    if (!dataInici || !dataFi || !disponibilitat) return true;
    const blockedSuite = disponibilitat[suiteId] || [];
    return !nitsEntreDates(dataInici, dataFi).some(k => blockedSuite.includes(k));
  };
  const suitesDisp = SUITES.filter(su => su.capacitat >= pax && suiteTeDisponibilitat(su.id)).map(su => su.id);
  return (
    <div style={s.wrap}>
      <NavBar />
      <div style={{ background: "#5a3e28", minHeight: 200, display: "flex", alignItems: "flex-end", padding: "0 2rem 2rem", position: "relative" }}>
        <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.2)" }} />
        <div style={{ position: "relative", zIndex: 2 }}>
          <h1 style={{ fontFamily: "Georgia, serif", fontSize: 36, color: "#fff", margin: 0 }}>Reserves</h1>
          <p style={{ fontFamily: "Arial, sans-serif", fontSize: 14, color: "#f0e8d8", margin: "4px 0 0" }}>Selecciona dates, suite i completa la sol·licitud</p>
        </div>
        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0 }}>
          <svg viewBox="0 0 1440 40" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" style={{ display: "block", width: "100%", height: 40 }}>
            <path d="M0,10 C400,40 1000,0 1440,25 L1440,40 L0,40 Z" fill="#faf8f4" />
          </svg>
        </div>
      </div>
      <div style={{ maxWidth: 900, margin: "0 auto", padding: "2rem" }}>
        <div style={{ display: "flex", gap: 0, marginBottom: 32 }}>
          {["Dates", "Suite", "Sol·licitud"].map((st, i) => (
            <div key={st} style={{ flex: 1, textAlign: "center", padding: "10px", background: step === i + 1 ? "#5a3e28" : step > i + 1 ? "#f0ebe2" : "#fff", border: "0.5px solid #e0dbd0", fontFamily: "Arial, sans-serif", fontSize: 13, fontWeight: step === i + 1 ? 600 : 400, color: step === i + 1 ? "#fff" : step > i + 1 ? "#5a3e28" : "#999", borderRadius: i === 0 ? "8px 0 0 8px" : i === 2 ? "0 8px 8px 0" : 0 }}>
              {i + 1}. {st} {step > i + 1 ? "✓" : ""}
            </div>
          ))}
        </div>
        {step === 1 && (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 24 }}>
            <div style={{ background: "#fff", border: "0.5px solid #e0dbd0", borderRadius: 12, padding: "1.5rem" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
                <button disabled={esMesActual} onClick={() => { if (esMesActual) return; if (mes === 0) { setMes(11); setAny(y => y - 1); } else setMes(m => m - 1); setDataInici(null); setDataFi(null); setAvisRang(""); setDiaInfo(null); }} style={{ background: "none", border: "none", cursor: esMesActual ? "default" : "pointer", fontSize: 20, color: esMesActual ? "#ddd" : "#5a3e28" }}>‹</button>
                <span style={{ fontFamily: "Georgia, serif", fontSize: 16, fontWeight: 500 }}>{mesos[mes]} {any}</span>
                <button onClick={() => { if (mes === 11) { setMes(0); setAny(y => y + 1); } else setMes(m => m + 1); setDataInici(null); setDataFi(null); setAvisRang(""); setDiaInfo(null); }} style={{ background: "none", border: "none", cursor: "pointer", fontSize: 20, color: "#5a3e28" }}>›</button>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(7,1fr)", gap: 3 }}>
                {["Dl", "Dt", "Dc", "Dj", "Dv", "Ds", "Dg"].map(d => <div key={d} style={{ textAlign: "center", fontSize: 11, color: "#999", padding: "4px 0", fontFamily: "Arial, sans-serif" }}>{d}</div>)}
                {Array(primer).fill(null).map((_, i) => <div key={"e" + i} />)}
                {Array(dies).fill(null).map((_, i) => {
                  const k = toKey(i + 1);
                  const blocked = blockedGlobal.includes(k) || esPassat(k);
                  const isInici = k === dataInici;
                  const isFi = k === dataFi;
                  const isEnRang = Boolean(dataInici && dataFi && k > dataInici && k < dataFi);
                  return (
                    <div key={i} onClick={() => toggleDia(i + 1)} style={{ aspectRatio: "1", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", borderRadius: 6, fontSize: 13, cursor: blocked ? "not-allowed" : "pointer", background: blocked ? "#f0ece6" : (isInici || isFi) ? "#5a3e28" : isEnRang ? "#e0d0b8" : "transparent", color: blocked ? "#ccc" : (isInici || isFi) ? "#fff" : isEnRang ? "#5a3e28" : "#2c2a25", fontWeight: (isInici || isFi) ? 600 : 400, fontFamily: "Arial, sans-serif" }}>
                      {i + 1}
                      {!esPassat(k) && <PuntetsSuites k={k} disponibilitat={disponibilitat} />}
                    </div>
                  );
                })}
              </div>
              <div style={{ marginTop: 12, fontSize: 12, color: "#aaa", fontFamily: "Arial, sans-serif", display: "flex", gap: 16, flexWrap: "wrap" }}>
                <span>■ <span style={{ color: "#ccc" }}>No disponible</span></span>
                <span style={{ color: "#5a3e28" }}>■ Entrada / Sortida</span>
                <span style={{ color: "#c8a878" }}>■ Nits incloses</span>
              </div>
              <DetallDisponibilitat diaInfo={diaInfo} disponibilitat={disponibilitat} mesos={mesos} />
              {carregant && (
                <div style={{ marginTop: 10, fontFamily: "Arial, sans-serif", fontSize: 12, color: "#9a8060" }}>Carregant disponibilitat real...</div>
              )}
              {dispError && (
                <div style={{ marginTop: 10, padding: "8px 12px", background: "#fdf3e3", border: "0.5px solid #e8d0a0", borderRadius: 8, fontFamily: "Arial, sans-serif", fontSize: 12, color: "#8a6a20" }}>
                  No s'ha pogut comprovar la disponibilitat en temps real. Confirmarem la reserva per correu un cop rebuda la sol·licitud.
                </div>
              )}
              {avisRang && (
                <div style={{ marginTop: 10, padding: "8px 12px", background: "#fdeceb", border: "0.5px solid #e8b0aa", borderRadius: 8, fontFamily: "Arial, sans-serif", fontSize: 12, color: "#a03028" }}>
                  {avisRang}
                </div>
              )}
              <div style={{ marginTop: 10, fontFamily: "Arial, sans-serif", fontSize: 12, color: "#9a8060" }}>
                {!dataInici && "Selecciona la data d'entrada."}
                {dataInici && !dataFi && "Data d'entrada seleccionada. Ara selecciona la data de sortida."}
                {dataInici && dataFi && `Entrada: ${dataInici} · Sortida: ${dataFi}`}
              </div>
            </div>
            <div>
              <div style={{ background: "#f0ebe2", borderRadius: 12, padding: "1.5rem", marginBottom: 16 }}>
                <h3 style={{ fontFamily: "Georgia, serif", fontSize: 16, fontWeight: 500, color: "#3a2a18", marginTop: 0 }}>Tarifes</h3>
                {Object.entries(TARIFES).map(([suite, t]) => (
                  <div key={suite} style={{ display: "flex", justifyContent: "space-between", padding: "6px 0", borderBottom: "0.5px solid #e0dbd0", fontFamily: "Arial, sans-serif", fontSize: 13 }}>
                    <span style={{ color: "#666" }}>{nomVisible(suite)}</span>
                    <span style={{ fontWeight: 600, color: "#5a3e28" }}>{t.preu}€<span style={{ fontWeight: 400, color: "#999" }}>/nit</span>{suite === "Suite 3" ? <span style={{ color: "#aaa", fontSize: 11 }}> [2 persones] +{t.extra}€/pax extra</span> : ""}</span>
                  </div>
                ))}
              </div>
              <button onClick={() => go("Pack Romàntic")} style={{ display: "block", width: "100%", textAlign: "left", background: "#fdf8f0", border: "0.5px solid #e8e0d0", borderRadius: 12, padding: "1rem 1.25rem", marginTop: 16, cursor: "pointer", fontFamily: "Arial, sans-serif" }}>
                <span style={{ display: "block", fontSize: 13, fontWeight: 600, color: "#7a5a3a" }}>💐 Pack Romàntic — una nit especial en parella</span>
                <span style={{ display: "block", fontSize: 12, color: "#9a8060", marginTop: 4 }}>Descobreix l'experiència exclusiva d'una nit →</span>
              </button>
              {nits > 0 && (
                <div style={{ background: "#fff", border: "0.5px solid #e0dbd0", borderRadius: 12, padding: "1.5rem" }}>
                  <div style={{ fontFamily: "Arial, sans-serif", fontSize: 14, color: "#666", marginBottom: 12 }}>
                    <strong style={{ color: "#3a2a18" }}>{nits} nit{nits > 1 ? "s" : ""}</strong> seleccionada{nits > 1 ? "s" : ""}
                  </div>
                  <div style={{ marginBottom: 12 }}>
                    <label style={{ fontFamily: "Arial, sans-serif", fontSize: 13, color: "#666" }}>Nombre de persones</label>
                    <select value={pax} onChange={e => setPax(Number(e.target.value))} style={{ width: "100%", padding: "8px", border: "0.5px solid #e0dbd0", borderRadius: 8, fontFamily: "Arial, sans-serif", fontSize: 14, marginTop: 4 }}>
                      {[1, 2, 3, 4].map(n => <option key={n} value={n}>{n} {n > 1 ? "persones" : "persona"}</option>)}
                    </select>
                  </div>
                  <button onClick={() => setStep(2)} style={{ background: "#5a3e28", color: "#fff", border: "none", width: "100%", padding: "12px", borderRadius: 8, fontFamily: "Arial, sans-serif", fontSize: 15, cursor: "pointer", fontWeight: 600 }}>Veure suites disponibles →</button>
                </div>
              )}
              {nits === 0 && <div style={{ background: "#fdf8f0", border: "0.5px solid #e0dbd0", borderRadius: 12, padding: "1.5rem", textAlign: "center", fontFamily: "Arial, sans-serif", fontSize: 14, color: "#aaa" }}>Selecciona les dates d'entrada i sortida al calendari</div>}
            </div>
          </div>
        )}
        {step === 2 && (
          <div>
            <button onClick={() => { setStep(1); setPackRomantic(false); }} style={{ background: "none", border: "none", color: "#5a3e28", cursor: "pointer", fontFamily: "Arial, sans-serif", fontSize: 14, marginBottom: 20, display: "flex", alignItems: "center", gap: 6 }}>← Canviar dates</button>
            <div style={{ background: "#f0ebe2", borderRadius: 12, padding: "1rem 1.5rem", marginBottom: 24, fontFamily: "Arial, sans-serif", fontSize: 14, color: "#5a3e28" }}>
              📅 {nits} nit{nits > 1 ? "s" : ""} · {pax} {pax > 1 ? "persones" : "persona"}{packRomantic ? " · 💐 Pack Romàntic" : ""}
            </div>
            {suitesDisp.length === 0 && !carregant && (
              <div style={{ background: "#fdf8f0", border: "0.5px solid #e0dbd0", borderRadius: 12, padding: "1.5rem", textAlign: "center", fontFamily: "Arial, sans-serif", fontSize: 14, color: "#9a6a3a", marginBottom: 20 }}>
                Cap suite disponible per a les dates i persones seleccionades. Prova amb altres dates o escriu-nos directament.
              </div>
            )}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: 20 }}>
              {suitesDisp.map(suite => {
                const preu = calcPreu(suite) + (packRomantic ? PACK_ROMANTIC_PREU : 0);
                const sel = suiteEsc === suite;
                return (
                  <div key={suite} onClick={() => setSuiteEsc(suite)} style={{ cursor: "pointer", background: "#fff", border: sel ? "2px solid #5a3e28" : "0.5px solid #e0dbd0", borderRadius: 12, padding: "1.5rem" }}>
                    <div style={{ fontFamily: "Georgia, serif", fontSize: 18, fontWeight: 600, color: "#3a2a18", marginBottom: 4 }}>{nomVisible(suite)}</div>
                    <div style={{ fontFamily: "Arial, sans-serif", fontSize: 13, color: "#9a8060", marginBottom: 12 }}>{packRomantic ? "💐 Pack Romàntic inclòs" : suite === "Suite 3" ? "Quàdruple · Balcó privat" : "Doble"}</div>
                    <div style={{ fontFamily: "Georgia, serif", fontSize: 22, fontWeight: 600, color: "#5a3e28", marginBottom: 4 }}>{preu}€</div>
                    <div style={{ fontFamily: "Arial, sans-serif", fontSize: 12, color: "#aaa", marginBottom: 12 }}>total {nits} nit{nits > 1 ? "s" : ""}{suite === "Suite 3" && pax > 2 ? ` (incl. ${pax - 2} pax extra)` : ""}</div>
                    <div style={{ fontFamily: "Arial, sans-serif", fontSize: 12, color: "#5a3e28" }}>✓ Esmorzar inclòs · Estada mín. 2 nits</div>
                    {sel && <div style={{ marginTop: 12, background: "#5a3e28", color: "#fff", textAlign: "center", padding: "6px", borderRadius: 6, fontFamily: "Arial, sans-serif", fontSize: 13, fontWeight: 600 }}>Seleccionada ✓</div>}
                  </div>
                );
              })}
            </div>
            {suiteEsc && (
              <button onClick={() => setStep(3)} style={{ background: "#5a3e28", color: "#fff", border: "none", width: "100%", padding: "14px", borderRadius: 8, fontFamily: "Arial, sans-serif", fontSize: 15, cursor: "pointer", fontWeight: 600, marginTop: 24 }}>Continuar amb {nomVisible(suiteEsc)} — {calcPreu(suiteEsc) + (packRomantic ? PACK_ROMANTIC_PREU : 0)}€ →</button>
            )}
          </div>
        )}
        {step === 3 && !enviat && (
          <div style={{ maxWidth: 560, margin: "0 auto" }}>
            <button onClick={() => setStep(2)} style={{ background: "none", border: "none", color: "#5a3e28", cursor: "pointer", fontFamily: "Arial, sans-serif", fontSize: 14, marginBottom: 20, display: "flex", alignItems: "center", gap: 6 }}>← Canviar suite</button>
            <div style={{ background: "#f0ebe2", borderRadius: 12, padding: "1rem 1.5rem", marginBottom: 16, display: "flex", justifyContent: "space-between", fontFamily: "Arial, sans-serif", fontSize: 14 }}>
              <span style={{ color: "#5a3e28", fontWeight: 600 }}>{nomVisible(suiteEsc)}{packRomantic ? " + Pack Romàntic" : ""}</span>
              <span style={{ color: "#5a3e28", fontWeight: 600 }}>{preuTotal}€</span>
            </div>
            {[["Nom complet", "nom", "text"], ["Email", "email", "email"], ["Telèfon", "tel", "tel"]].map(([lbl, field, type]) => (
              <div key={field} style={{ marginBottom: 12 }}>
                <label style={{ fontFamily: "Arial, sans-serif", fontSize: 13, color: "#666", display: "block", marginBottom: 4 }}>{lbl}</label>
                <input type={type} value={form[field]} onChange={e => setForm({ ...form, [field]: e.target.value })} style={{ width: "100%", padding: "10px 12px", border: "0.5px solid #e0dbd0", borderRadius: 8, fontFamily: "Arial, sans-serif", fontSize: 14, boxSizing: "border-box" }} />
              </div>
            ))}
            <div style={{ marginBottom: 20 }}>
              <label style={{ fontFamily: "Arial, sans-serif", fontSize: 13, color: "#666", display: "block", marginBottom: 4 }}>Notes o peticions especials</label>
              <textarea value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} style={{ width: "100%", padding: "10px 12px", border: "0.5px solid #e0dbd0", borderRadius: 8, fontFamily: "Arial, sans-serif", fontSize: 14, minHeight: 80, resize: "vertical", boxSizing: "border-box" }} />
            </div>
            <div style={{ background: "#fdf8f0", border: "0.5px solid #e8e0d0", borderRadius: 12, padding: "1rem 1.25rem", marginBottom: 20, fontFamily: "Arial, sans-serif", fontSize: 13, color: "#666", lineHeight: 1.7 }}>
              <strong style={{ color: "#3a2a18" }}>Política de cancel·lació:</strong> Cancel·lació gratuïta fins a 14 dies abans de l'entrada. Passats els 14 dies, la reserva no és reemborsable.<br />
              <strong style={{ color: "#3a2a18" }}>Condicions:</strong> Check-in a partir de les 15h. Check-out abans de les 11h. Estada mínima 2 nits.
            </div>
            <div style={{ display: "flex", gap: 10, alignItems: "flex-start", marginBottom: 16, padding: "12px", background: "#fdf8f0", borderRadius: 8, border: "0.5px solid #e8e0d0" }}>
              <input type="checkbox" id="consent-reserva" checked={form.consent} onChange={e => setForm({ ...form, consent: e.target.checked })} style={{ marginTop: 2, flexShrink: 0 }} />
              <label htmlFor="consent-reserva" style={{ fontFamily: "Arial, sans-serif", fontSize: 12, color: "#666", lineHeight: 1.6, cursor: "pointer" }}>
                He llegit i accepto la <span style={{ color: "#5a3e28", textDecoration: "underline", cursor: "pointer" }} onClick={() => go("Privacitat")}>Política de Privacitat</span>. Accepto que les meves dades siguin tractades per gestionar aquesta sol·licitud de reserva (Art. 6.1.b RGPD).
              </label>
            </div>
            {rErrors.length > 0 && (
              <div style={{ marginBottom: 16, padding: "10px 14px", background: "#fdeceb", border: "0.5px solid #e8b0aa", borderRadius: 8 }}>
                {rErrors.map(e => (
                  <div key={e} style={{ fontFamily: "Arial, sans-serif", fontSize: 12, color: "#a03028" }}>• {e}</div>
                ))}
              </div>
            )}
            {errorEnviamentReserva && (
              <div style={{ marginBottom: 16, padding: "10px 14px", background: "#fdeceb", border: "0.5px solid #e8b0aa", borderRadius: 8, fontFamily: "Arial, sans-serif", fontSize: 12, color: "#a03028" }}>
                {errorEnviamentReserva}
              </div>
            )}
            <button onClick={enviarReserva} disabled={enviantReserva} aria-disabled={!rValid || enviantReserva} style={{ background: (rValid && !enviantReserva) ? "#5a3e28" : "#ccc", color: "#fff", border: "none", width: "100%", padding: "14px", borderRadius: 8, fontFamily: "Arial, sans-serif", fontSize: 15, cursor: enviantReserva ? "default" : "pointer", fontWeight: 600 }}>{enviantReserva ? "Enviant..." : "Enviar sol·licitud de reserva"}</button>
          </div>
        )}
        {enviat && (
          <div style={{ textAlign: "center", padding: "3rem 2rem" }}>
            <div style={{ fontSize: 48, marginBottom: 16 }}>✅</div>
            <h2 style={{ fontFamily: "Georgia, serif", fontSize: 24, color: "#3a2a18", fontWeight: 500 }}>Sol·licitud enviada!</h2>
            <p style={{ fontFamily: "Arial, sans-serif", fontSize: 15, color: "#666", lineHeight: 1.8 }}>
              Hem rebut la teva sol·licitud per <strong>{nomVisible(suiteEsc)}</strong>{packRomantic ? <> amb <strong>Pack Romàntic</strong> per la nit del <strong>{dataInici ? formatData(dataInici) : ""}</strong></> : ""}.<br />
              Et contactarem en menys de 24 hores a <strong>{form.email}</strong> per confirmar la reserva i les instruccions de pagament.
            </p>
            <button onClick={() => { setStep(1); setDataInici(null); setDataFi(null); setSuiteEsc(null); setEnviat(false); setIntentValidarReserva(false); setErrorEnviamentReserva(""); setForm({ nom: "", email: "", tel: "", notes: "", consent: false }); setPackRomantic(false); go("Inici"); }} style={{ background: "#5a3e28", color: "#fff", border: "none", padding: "12px 32px", borderRadius: 8, fontFamily: "Arial, sans-serif", fontSize: 14, cursor: "pointer", marginTop: 16 }}>Tornar a l'inici</button>
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}
// ─── MÒDUL: PACK ROMÀNTIC ───────────────────────────────────────────────
// Component independent, pel mateix motiu que ContactePage/ReservesPage.
// Calendari amb el mateix format visual que el de Reserves, però només
// permet triar 1 nit: un sol clic sobre un dia disponible selecciona
// automàticament aquell dia (entrada) i l'endemà (sortida). No es pot
// triar un dia si l'endemà ja està bloquejat. En confirmar, es reenruta
// cap al pas "2. Suite" de Reserves via onIniciarReserva (packSeed).
function PackRomanticPage({ go, s, NavBar, Footer, BackBtn, onIniciarReserva }) {
  const { disponibilitat, dispError, carregant, blockedGlobal } = useDisponibilitat();
  const [any, setAny] = useState(() => new Date().getFullYear());
  const [mes, setMes] = useState(() => new Date().getMonth());
  const [diaInfo, setDiaInfo] = useState(null);
  const [dataInici, setDataInici] = useState(null);
  const [dataFi, setDataFi] = useState(null);
  const [avis, setAvis] = useState("");
  const mesos = ["Gener", "Febrer", "Març", "Abril", "Maig", "Juny", "Juliol", "Agost", "Setembre", "Octubre", "Novembre", "Desembre"];
  const dies = new Date(any, mes + 1, 0).getDate();
  const primer = (new Date(any, mes, 1).getDay() + 6) % 7;
  const toKey = (d) => `${any}-${String(mes + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
  const esPassat = (k) => k < avuiKey();
  const esMesActual = `${any}-${String(mes + 1).padStart(2, "0")}` <= avuiKey().slice(0, 7);
  const toggleDia = (d) => {
    const k = toKey(d);
    setDiaInfo(k);
    if (blockedGlobal.includes(k) || esPassat(k)) return;
    const seguent = new Date(k);
    seguent.setDate(seguent.getDate() + 1);
    const kSeguent = seguent.toISOString().slice(0, 10);
    if (blockedGlobal.includes(kSeguent)) {
      setAvis("L'endemà d'aquest dia no està disponible. Tria un altre dia d'entrada.");
      setDataInici(null);
      setDataFi(null);
      return;
    }
    setAvis("");
    setDataInici(k);
    setDataFi(kSeguent);
  };
  const formatData = (key) => {
    const [, m, d] = key.split("-");
    return `${d} ${mesos[Number(m) - 1]}`;
  };
  const continuar = () => {
    onIniciarReserva({ dataInici, dataFi });
    go("Reserves");
  };
  return (
    <div style={s.wrap}>
      <NavBar />
      <div style={{ background: "#5a3e28", minHeight: 200, display: "flex", alignItems: "flex-end", padding: "0 2rem 2rem", position: "relative" }}>
        <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.2)" }} />
        <div style={{ position: "relative", zIndex: 2 }}>
          <h1 style={{ fontFamily: "Georgia, serif", fontSize: 36, color: "#fff", margin: 0 }}>Pack Romàntic</h1>
          <p style={{ fontFamily: "Arial, sans-serif", fontSize: 14, color: "#f0e8d8", margin: "4px 0 0" }}>Una nit màgica al cor del Priorat</p>
        </div>
        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0 }}>
          <svg viewBox="0 0 1440 40" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" style={{ display: "block", width: "100%", height: 40 }}>
            <path d="M0,10 C400,40 1000,0 1440,25 L1440,40 L0,40 Z" fill="#faf8f4" />
          </svg>
        </div>
      </div>
      <div style={{ maxWidth: 820, margin: "0 auto", padding: "2rem 2rem 3rem" }}>
        <BackBtn to="Inici" label="Tornar a l'inici" />
        <div style={{ aspectRatio: "16/9", background: "#b08a92", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 32 }}>
          <span style={{ fontFamily: "Arial, sans-serif", fontSize: 13, color: "rgba(255,255,255,0.7)" }}>Imatge pendent de definir</span>
        </div>
        <p style={{ fontFamily: "Arial, sans-serif", fontSize: 15, color: "#666", lineHeight: 1.9 }}>Disfruteu en parella d'una experiència inoblidable. El Pack Romàntic inclou:</p>
        <div style={{ marginBottom: 32 }}>
          {["Obsequi ampolla de vi negre DOQ Priorat.", "Sopar exclusiu amb ambient romàntic.", "Detall de benvinguda."].map(item => (
            <div key={item} style={{ display: "flex", gap: 10, marginBottom: 8, alignItems: "flex-start" }}>
              <span style={{ color: "#5a3e28" }}>✓</span>
              <span style={{ fontFamily: "Arial, sans-serif", fontSize: 14, color: "#666", lineHeight: 1.6 }}>{item}</span>
            </div>
          ))}
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 24 }}>
          <div style={{ background: "#fff", border: "0.5px solid #e0dbd0", borderRadius: 12, padding: "1.5rem" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
              <button disabled={esMesActual} onClick={() => { if (esMesActual) return; if (mes === 0) { setMes(11); setAny(y => y - 1); } else setMes(m => m - 1); setDataInici(null); setDataFi(null); setAvis(""); setDiaInfo(null); }} style={{ background: "none", border: "none", cursor: esMesActual ? "default" : "pointer", fontSize: 20, color: esMesActual ? "#ddd" : "#5a3e28" }}>‹</button>
              <span style={{ fontFamily: "Georgia, serif", fontSize: 16, fontWeight: 500 }}>{mesos[mes]} {any}</span>
              <button onClick={() => { if (mes === 11) { setMes(0); setAny(y => y + 1); } else setMes(m => m + 1); setDataInici(null); setDataFi(null); setAvis(""); setDiaInfo(null); }} style={{ background: "none", border: "none", cursor: "pointer", fontSize: 20, color: "#5a3e28" }}>›</button>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(7,1fr)", gap: 3 }}>
              {["Dl", "Dt", "Dc", "Dj", "Dv", "Ds", "Dg"].map(d => <div key={d} style={{ textAlign: "center", fontSize: 11, color: "#999", padding: "4px 0", fontFamily: "Arial, sans-serif" }}>{d}</div>)}
              {Array(primer).fill(null).map((_, i) => <div key={"e" + i} />)}
              {Array(dies).fill(null).map((_, i) => {
                const k = toKey(i + 1);
                const blocked = blockedGlobal.includes(k) || esPassat(k);
                const isInici = k === dataInici;
                const isFi = k === dataFi;
                return (
                  <div key={i} onClick={() => toggleDia(i + 1)} style={{ aspectRatio: "1", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", borderRadius: 6, fontSize: 13, cursor: blocked ? "not-allowed" : "pointer", background: blocked ? "#f0ece6" : (isInici || isFi) ? "#5a3e28" : "transparent", color: blocked ? "#ccc" : (isInici || isFi) ? "#fff" : "#2c2a25", fontWeight: (isInici || isFi) ? 600 : 400, fontFamily: "Arial, sans-serif" }}>
                    {i + 1}
                    {!esPassat(k) && <PuntetsSuites k={k} disponibilitat={disponibilitat} />}
                  </div>
                );
              })}
            </div>
            <div style={{ marginTop: 12, fontSize: 12, color: "#aaa", fontFamily: "Arial, sans-serif", display: "flex", gap: 16, flexWrap: "wrap" }}>
              <span>■ <span style={{ color: "#ccc" }}>No disponible</span></span>
              <span style={{ color: "#5a3e28" }}>■ Entrada / Sortida</span>
            </div>
            <DetallDisponibilitat diaInfo={diaInfo} disponibilitat={disponibilitat} mesos={mesos} />
            {carregant && (
              <div style={{ marginTop: 10, fontFamily: "Arial, sans-serif", fontSize: 12, color: "#9a8060" }}>Carregant disponibilitat real...</div>
            )}
            {dispError && (
              <div style={{ marginTop: 10, padding: "8px 12px", background: "#fdf3e3", border: "0.5px solid #e8d0a0", borderRadius: 8, fontFamily: "Arial, sans-serif", fontSize: 12, color: "#8a6a20" }}>
                No s'ha pogut comprovar la disponibilitat en temps real. Confirmarem la reserva per correu un cop rebuda la sol·licitud.
              </div>
            )}
            {avis && (
              <div style={{ marginTop: 10, padding: "8px 12px", background: "#fdeceb", border: "0.5px solid #e8b0aa", borderRadius: 8, fontFamily: "Arial, sans-serif", fontSize: 12, color: "#a03028" }}>
                {avis}
              </div>
            )}
            <div style={{ marginTop: 10, fontFamily: "Arial, sans-serif", fontSize: 12, color: "#9a8060" }}>
              {!dataInici && "Selecciona el dia d'entrada (1 nit)."}
              {dataInici && dataFi && `Entrada: ${formatData(dataInici)} · Sortida: ${formatData(dataFi)}`}
            </div>
          </div>
          <div>
            <div style={{ background: "#f0ebe2", borderRadius: 12, padding: "1.5rem", marginBottom: 16 }}>
              <h3 style={{ fontFamily: "Georgia, serif", fontSize: 16, fontWeight: 500, color: "#3a2a18", marginTop: 0 }}>Una nit Pack Romàntic</h3>
              {SUITES.map(su => (
                <div key={su.id} style={{ display: "flex", justifyContent: "space-between", padding: "6px 0", borderBottom: "0.5px solid #e0dbd0", fontFamily: "Arial, sans-serif", fontSize: 13 }}>
                  <span style={{ color: "#666" }}>{nomVisible(su.id)}</span>
                  <span style={{ fontWeight: 600, color: "#5a3e28" }}>{TARIFES[su.id].preu + PACK_ROMANTIC_PREU}€<span style={{ fontWeight: 400, color: "#999" }}> una nit</span></span>
                </div>
              ))}
            </div>
            {dataInici && dataFi ? (
              <button onClick={continuar} style={{ background: "#5a3e28", color: "#fff", border: "none", width: "100%", padding: "12px", borderRadius: 8, fontFamily: "Arial, sans-serif", fontSize: 15, cursor: "pointer", fontWeight: 600 }}>Continuar amb aquesta data →</button>
            ) : (
              <div style={{ background: "#fdf8f0", border: "0.5px solid #e0dbd0", borderRadius: 12, padding: "1.5rem", textAlign: "center", fontFamily: "Arial, sans-serif", fontSize: 14, color: "#aaa" }}>Selecciona un dia d'entrada al calendari</div>
            )}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
const mobileCSS = `
  @media (max-width: 768px) {
    .nav-desktop { display: none !important; }
    .nav-hamburger { display: block !important; }
  }
  @media (min-width: 769px) {
    .nav-desktop { display: flex !important; }
    .nav-hamburger { display: none !important; }
  }
`;
function AppInner() {
  const [page, setPage] = useState("Inici");
  const [menuObert, setMenuObert] = useState(false);
  const [packSeed, setPackSeed] = useState(null);
  if (typeof document !== "undefined") {
    let styleEl = document.getElementById("responsive-css");
    if (!styleEl) {
      styleEl = document.createElement("style");
      styleEl.id = "responsive-css";
      document.head.appendChild(styleEl);
    }
    styleEl.textContent = mobileCSS;
  }
  // Integració amb l'historial real del navegador: cada navegació interna
  // (go) afegeix una entrada a l'historial, i el botó "enrere" natiu (molt
  // important a Android) es respon amb "popstate" tornant a la pàgina
  // interna anterior, en lloc de sortir de la web (que era el bug: com que
  // abans no es tocava l'historial, "enrere" sortia directament del web).
  useEffect(() => {
    if (typeof window === "undefined") return;
    window.history.replaceState({ page: "Inici" }, "", window.location.pathname);
    const onPopState = (e) => {
      setPage((e.state && e.state.page) || "Inici");
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const go = (p) => {
    setPage(p);
    if (typeof window !== "undefined") {
      window.history.pushState({ page: p }, "", window.location.pathname);
    }
  };
  const s = {
    wrap: { fontFamily: "'Georgia', serif", color: "#2c2a25", background: "#faf8f4" },
    nav: { display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 2rem", height: 170, background: "#fff", borderBottom: "0.5px solid #e0dbd0", position: "sticky", top: 0, zIndex: 100 },
    logo: { fontWeight: 600, fontSize: 17, letterSpacing: "0.03em", color: "#5a3e28", fontFamily: "Georgia, serif", cursor: "pointer" },
    navBtn: (active) => ({ background: active ? "#f0ebe2" : "transparent", border: "none", padding: "6px 13px", borderRadius: 20, cursor: "pointer", fontSize: 13, color: active ? "#5a3e28" : "#777", fontWeight: active ? 600 : 400, fontFamily: "Arial, sans-serif" }),
  };
  const NavBar = () => (
    <nav style={s.nav}>
      <img src="/logo.png" alt="Casa Rural Bonavista" onClick={() => { go("Inici"); setMenuObert(false); }} style={{ height: 136, cursor: "pointer", display: "block" }} />
      <div style={{ display: "flex", gap: 2 }} className="nav-desktop">
        {NAV.map(n => <button key={n} style={s.navBtn(page === n)} onClick={() => go(n)}>{n}</button>)}
      </div>
      <button onClick={() => setMenuObert(o => !o)} style={{ display: "none", background: "none", border: "none", cursor: "pointer", fontSize: 24, color: "#5a3e28", padding: "4px 8px" }} className="nav-hamburger">
        {menuObert ? "✕" : "☰"}
      </button>
      {menuObert && (
        <div style={{ position: "absolute", top: 170, left: 0, right: 0, background: "#fff", borderBottom: "0.5px solid #e0dbd0", zIndex: 200, padding: "0.5rem 0" }}>
          {NAV.map(n => (
            <button key={n} onClick={() => { go(n); setMenuObert(false); }} style={{ display: "block", width: "100%", textAlign: "left", background: page === n ? "#f0ebe2" : "transparent", border: "none", padding: "12px 2rem", cursor: "pointer", fontSize: 15, color: page === n ? "#5a3e28" : "#555", fontWeight: page === n ? 600 : 400, fontFamily: "Arial, sans-serif" }}>
              {n}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
  const Footer = () => (
    <div style={{ background: "#3a2a18", color: "#c8b89a", textAlign: "center", padding: "2rem", fontFamily: "Arial, sans-serif", marginTop: "3rem" }}>
      <img src="/logo.png" alt="Casa Rural Bonavista" style={{ height: 88, margin: "0 0 12px", borderRadius: 6 }} />
      <p style={{ margin: "0 0 4px", fontWeight: 600, fontSize: 15, letterSpacing: "0.05em" }}>CASA RURAL BONAVISTA</p>
      <p style={{ margin: "0 0 8px", opacity: 0.6, fontSize: 13 }}>El Lloar · Priorat · casaruralbonavista.cat</p>
      <div style={{ display: "flex", justifyContent: "center", gap: 16, fontSize: 12, opacity: 0.7 }}>
        <span style={{ cursor: "pointer", textDecoration: "underline" }} onClick={() => go("Privacitat")}>Política de Privacitat</span>
        <span style={{ cursor: "pointer", textDecoration: "underline" }} onClick={() => go("AvisLegal")}>Avís Legal</span>
      </div>
    </div>
  );
  const BackBtn = ({ to, label }) => (
    <button onClick={() => go(to)} style={{ background: "none", border: "none", color: "#5a3e28", cursor: "pointer", fontFamily: "Arial, sans-serif", fontSize: 14, padding: "0 0 2rem", display: "flex", alignItems: "center", gap: 6 }}>
      ← {label}
    </button>
  );
  const Galeria = ({ fotos }) => {
    const [idx, setIdx] = useState(0);
    const prev = () => setIdx(i => (i === 0 ? fotos.length - 1 : i - 1));
    const next = () => setIdx(i => (i === fotos.length - 1 ? 0 : i + 1));
    const foto = fotos[idx];
    return (
      <div style={{ position: "relative", width: "100%", aspectRatio: "16/9", borderRadius: 12, overflow: "hidden", background: foto.color }}>
        {foto.src
          ? <img src={foto.src} alt={foto.alt || ""} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          : <div style={{ width: "100%", height: "100%", background: foto.color, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <span style={{ fontFamily: "Arial, sans-serif", fontSize: 13, color: "rgba(255,255,255,0.6)" }}>{foto.alt}</span>
            </div>
        }
        <button onClick={prev} style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", background: "rgba(0,0,0,0.4)", border: "none", color: "#fff", fontSize: 22, width: 40, height: 40, borderRadius: "50%", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>‹</button>
        <button onClick={next} style={{ position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)", background: "rgba(0,0,0,0.4)", border: "none", color: "#fff", fontSize: 22, width: 40, height: 40, borderRadius: "50%", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>›</button>
        <div style={{ position: "absolute", bottom: 12, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 6 }}>
          {fotos.map((_, i) => (
            <div key={i} onClick={() => setIdx(i)} style={{ width: i === idx ? 20 : 8, height: 8, borderRadius: 4, background: i === idx ? "#fff" : "rgba(255,255,255,0.5)", cursor: "pointer", transition: "width 0.2s" }} />
          ))}
        </div>
        <div style={{ position: "absolute", bottom: 12, right: 16, fontFamily: "Arial, sans-serif", fontSize: 12, color: "rgba(255,255,255,0.8)" }}>{idx + 1} / {fotos.length}</div>
      </div>
    );
  };
  // PÀGINA HABITACIONS
  if (page === "Habitacions") {
    return (
      <div style={s.wrap}>
        <NavBar />
        <div style={{ background: "#f0ebe2", padding: "3rem 2rem" }}>
          <div style={{ maxWidth: 900, margin: "0 auto" }}>
            <h2 style={{ fontFamily: "Georgia, serif", fontSize: 32, fontWeight: 500, color: "#3a2a18", margin: "0 0 0.4rem" }}>Habitacions</h2>
            <p style={{ fontFamily: "Arial, sans-serif", fontSize: 15, color: "#9a8060", margin: "0 0 2.5rem" }}>2 suites dobles · 1 suite quàdruple · Only Adults</p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 24 }}>
              {SUITES.map(suite => (
                <div key={suite.id} onClick={() => go(suite.id)} style={{ cursor: "pointer", background: "#fff", border: "0.5px solid #e0dbd0", borderRadius: 12, overflow: "hidden" }}>
                  <div style={{ position: "relative", background: suite.color, aspectRatio: "3/2", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    {suite.badge && <span style={{ position: "absolute", top: 12, left: 12, background: "#5a3e28", color: "#fff", fontSize: 11, padding: "4px 10px", borderRadius: 20, fontFamily: "Arial, sans-serif", fontWeight: 600 }}>{suite.badge}</span>}
                    <span style={{ fontSize: 48 }}>🛏️</span>
                  </div>
                  <div style={{ padding: "1.25rem" }}>
                    <div style={{ fontFamily: "Georgia, serif", fontSize: 20, fontWeight: 600, color: "#3a2a18", marginBottom: 4 }}>{nomVisible(suite.id)}</div>
                    <div style={{ fontFamily: "Arial, sans-serif", fontSize: 13, color: "#9a8060", marginBottom: 4 }}>{suite.tipus} · {suite.capacitatText} persones</div>
                    <div style={{ fontFamily: "Arial, sans-serif", fontSize: 13, color: "#5a3e28", fontWeight: 600, marginBottom: 12 }}>{TARIFES[suite.id].preu}€ <span style={{ color: "#9a8060", fontWeight: 400 }}>/nit</span></div>
                    <div style={{ fontFamily: "Arial, sans-serif", fontSize: 13, color: "#5a3e28", fontWeight: 600 }}>Veure detalls →</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <Footer />
      </div>
    );
  }
  // PÀGINES INDIVIDUALS DE CADA SUITE
  const suiteActual = SUITES.find(su => su.id === page);
  if (suiteActual) {
    return (
      <div style={s.wrap}>
        <NavBar />
        <div style={{ background: suiteActual.color, minHeight: 280, display: "flex", alignItems: "flex-end", padding: "0 2rem 2rem", position: "relative" }}>
          <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.25)" }} />
          <div style={{ position: "relative", zIndex: 2 }}>
            {suiteActual.badge && <span style={{ background: "#5a3e28", color: "#fff", fontSize: 11, padding: "4px 10px", borderRadius: 20, fontFamily: "Arial, sans-serif", fontWeight: 600, display: "inline-block", marginBottom: 8 }}>{suiteActual.badge}</span>}
            <h1 style={{ fontFamily: "Georgia, serif", fontSize: 36, color: "#fff", margin: "0 0 4px", textShadow: "0 2px 8px rgba(0,0,0,0.4)" }}>{nomVisible(suiteActual.id)}</h1>
            <p style={{ fontFamily: "Arial, sans-serif", fontSize: 15, color: "#f0e8d8", margin: 0 }}>{suiteActual.tipus} · {suiteActual.capacitatText} persones</p>
          </div>
          <div style={{ position: "absolute", bottom: 0, left: 0, right: 0 }}>
            <svg viewBox="0 0 1440 40" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" style={{ display: "block", width: "100%", height: 40 }}>
              <path d="M0,10 C400,40 1000,0 1440,25 L1440,40 L0,40 Z" fill="#faf8f4" />
            </svg>
          </div>
        </div>
        <div style={{ maxWidth: 820, margin: "0 auto", padding: "2rem 2rem 3rem" }}>
          <BackBtn to="Habitacions" label="Totes les habitacions" />
          <div style={{ marginBottom: 32 }}>
            <Galeria fotos={suiteActual.fotos} />
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 24 }}>
            <div>
              <h3 style={{ fontFamily: "Georgia, serif", fontSize: 20, fontWeight: 500, color: "#3a2a18", marginTop: 0 }}>Descripció</h3>
              <p style={{ fontFamily: "Arial, sans-serif", fontSize: 14, color: "#666", lineHeight: 1.8 }}>{suiteActual.descripcio}</p>
              <div style={{ marginTop: 16 }}>
                <h4 style={{ fontFamily: "Georgia, serif", fontSize: 15, color: "#5a3e28", marginBottom: 8 }}>Inclòs en aquesta suite</h4>
                {suiteActual.extras.map(e => (
                  <div key={e} style={{ fontFamily: "Arial, sans-serif", fontSize: 13, color: "#666", padding: "4px 0", display: "flex", gap: 8 }}>
                    <span style={{ color: "#5a3e28" }}>✓</span> {e}
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h3 style={{ fontFamily: "Georgia, serif", fontSize: 20, fontWeight: 500, color: "#3a2a18", marginTop: 0 }}>Equipament</h3>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))", gap: 10 }}>
                {SUITE_AMENITIES.map(a => (
                  <div key={a.label} style={{ display: "flex", alignItems: "center", gap: 8, fontFamily: "Arial, sans-serif", fontSize: 13, color: "#666" }}>
                    <span style={{ fontSize: 18 }}>{a.icon}</span> {a.label}
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div style={{ marginTop: 32, background: "#f0ebe2", borderRadius: 12, padding: "1.5rem 2rem", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16 }}>
            <div>
              <div style={{ fontFamily: "Georgia, serif", fontSize: 22, fontWeight: 600, color: "#3a2a18" }}>{TARIFES[suiteActual.id].preu}€ <span style={{ fontSize: 14, fontWeight: 400, color: "#999", fontFamily: "Arial, sans-serif" }}>/nit</span></div>
              <div style={{ fontFamily: "Arial, sans-serif", fontSize: 13, color: "#9a8060" }}>Esmorzar inclòs · Estada mínima 2 nits · Preu per a 2 persones</div>
            </div>
            <button onClick={() => go("Reserves")} style={{ background: "#5a3e28", color: "#fff", border: "none", padding: "12px 32px", borderRadius: 8, fontSize: 15, cursor: "pointer", fontFamily: "Arial, sans-serif", fontWeight: 600 }}>Reservar</button>
          </div>
        </div>
        <Footer />
      </div>
    );
  }
  // PÀGINA LA CASA
  if (page === "La Casa") {
    return (
      <div style={s.wrap}>
        <NavBar />
        <div style={{ background: "#c8b89a", minHeight: 260, display: "flex", alignItems: "flex-end", padding: "0 2rem 2rem", position: "relative" }}>
          <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.3)" }} />
          <div style={{ position: "relative", zIndex: 2 }}>
            <p style={{ fontFamily: "Arial, sans-serif", fontSize: 12, color: "#f0e0c0", letterSpacing: "0.1em", textTransform: "uppercase", margin: "0 0 6px" }}>El Lloar · Priorat</p>
            <h1 style={{ fontFamily: "Georgia, serif", fontSize: 36, color: "#fff", margin: 0, textShadow: "0 2px 8px rgba(0,0,0,0.4)" }}>La Casa</h1>
            <p style={{ fontFamily: "Arial, sans-serif", fontSize: 14, color: "#f0e8d8", margin: "4px 0 0" }}>Casa de pedra restaurada al nucli d'El Lloar</p>
          </div>
          <div style={{ position: "absolute", bottom: 0, left: 0, right: 0 }}>
            <svg viewBox="0 0 1440 40" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" style={{ display: "block", width: "100%", height: 40 }}>
              <path d="M0,10 C400,40 1000,0 1440,25 L1440,40 L0,40 Z" fill="#faf8f4" />
            </svg>
          </div>
        </div>
        <div style={{ maxWidth: 820, margin: "0 auto", padding: "2rem 2rem 0" }}>
          <BackBtn to="Inici" label="Tornar a l'inici" />
          <div style={{ marginBottom: 40 }}>
            <Galeria fotos={FOTOS_CASA} />
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 32, marginBottom: 40 }}>
            <div>
              <h2 style={{ fontFamily: "Georgia, serif", fontSize: 22, fontWeight: 500, color: "#3a2a18", marginTop: 0 }}>La Casa</h2>
              <p style={{ fontFamily: "Arial, sans-serif", fontSize: 14, color: "#666", lineHeight: 1.9 }}>Casa de pedra restaurada amb respecte pels materials originals — les vigues de fusta, la pedra vista i els terres de rajola tradicional conviuen amb totes les comoditats modernes.</p>
              <p style={{ fontFamily: "Arial, sans-serif", fontSize: 14, color: "#666", lineHeight: 1.9 }}>A la planta baixa hi trobareu el vestíbul d'accés, un ampli menjador i sala d'estar amb llar de foc i una gran terrassa exclusiva per als clients amb vistes al riu Montsant i a la Vall de Gratallops.</p>
              <p style={{ fontFamily: "Arial, sans-serif", fontSize: 14, color: "#666", lineHeight: 1.9 }}>Les tres suites se situen al primer pis, cadascuna amb accés independent i vistes a la comarca.</p>
            </div>
            <div>
              <h2 style={{ fontFamily: "Georgia, serif", fontSize: 22, fontWeight: 500, color: "#3a2a18", marginTop: 0 }}>Inclòs a l'estada</h2>
              {[
                { icon: "🥐", text: "Esmorzar casolà inclòs cada dia" },
                { icon: "🍷", text: "Servei de sopars opcionals — cuina casolana" },
                { icon: "🛏️", text: "Llençols i tovalloles inclosos" },
                { icon: "🧴", text: "Estris d'higiene a cada suite" },
                { icon: "📶", text: "Fibra òptica i WiFi a tota la casa" },
              ].map(item => (
                <div key={item.text} style={{ display: "flex", gap: 12, marginBottom: 12, alignItems: "flex-start" }}>
                  <span style={{ fontSize: 18, marginTop: 1 }}>{item.icon}</span>
                  <span style={{ fontFamily: "Arial, sans-serif", fontSize: 14, color: "#666", lineHeight: 1.6 }}>{item.text}</span>
                </div>
              ))}
            </div>
          </div>
          <div style={{ background: "#f0ebe2", borderRadius: 16, padding: "2rem", marginBottom: 40 }}>
            <div style={{ display: "flex", gap: 24, alignItems: "flex-start" }}>
              <div style={{ width: 72, height: 72, borderRadius: "50%", background: "#5a3e28", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <span style={{ fontFamily: "Georgia, serif", fontSize: 28, color: "#f0e8d8", fontWeight: 600 }}>B</span>
              </div>
              <div>
                <h2 style={{ fontFamily: "Georgia, serif", fontSize: 22, fontWeight: 500, color: "#3a2a18", margin: "0 0 4px" }}>La Bàrbara</h2>
                <p style={{ fontFamily: "Arial, sans-serif", fontSize: 13, color: "#9a7a5a", margin: "0 0 12px", fontStyle: "italic" }}>Propietària i amfitriona de Casa Rural Bonavista</p>
                <p style={{ fontFamily: "Arial, sans-serif", fontSize: 14, color: "#666", lineHeight: 1.9, margin: 0 }}>La Bàrbara és molt més que una amfitriona. Amb una llarga trajectòria professional en cuines de restaurant i col·lectives, formadora de cursos de cuina i autora de llibres de gastronomia, porta a la taula un coneixement profund de la nutrició i la sanitat alimentària. Els seus esmorzars i sopars casolans, elaborats amb productes de proximitat, són una de les experiències més valorades de l'estada.</p>
              </div>
            </div>
          </div>
          <div style={{ background: "#e8f0e0", borderRadius: 16, padding: "1.5rem 2rem", marginBottom: 40, display: "flex", gap: 16, alignItems: "center" }}>
            <span style={{ fontSize: 32 }}>🥾</span>
            <div>
              <h3 style={{ fontFamily: "Georgia, serif", fontSize: 17, fontWeight: 500, color: "#2a3a20", margin: "0 0 6px" }}>La Ruta GR135 passa per davant de la porta</h3>
              <p style={{ fontFamily: "Arial, sans-serif", fontSize: 14, color: "#6a8060", margin: 0, lineHeight: 1.7 }}>El camí de gran recorregut GR135 discorre pel nucli d'El Lloar. Podeu sortir a caminar directament des de la casa, sense cotxe.</p>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    );
  }
  // PÀGINA CONTACTE
  if (page === "Contacte") {
    return <ContactePage go={go} s={s} NavBar={NavBar} Footer={Footer} BackBtn={BackBtn} />;
  }
  // PÀGINA L'ENTORN
  if (page === "L'Entorn") {
    const seccions = [
      {
        id: "fires", icon: "🍷", titol: "Fires del vi", color: "#f0ebe2",
        items: [
          { nom: "Fira del Vi de Falset", lloc: "Falset", data: "1–4 maig", desc: "La fira de referència de la comarca. Tastos, venda directa i activitats. Dilluns: jornada professional B2B." },
          { nom: "Tast de Carinyenes", lloc: "Porrera", data: "1 maig", desc: "Sempre el divendres més proper a l'1 de maig. Sincronitzat amb la Fira de Falset." },
          { nom: "Nit de les Garnatxes", lloc: "Capçanes", data: "1 maig (nit)", desc: "Celebració nocturna de la garnatxa. Sincronitzada amb la Fira del Vi." },
          { nom: "Poboleda Vins", lloc: "Poboleda", data: "2a quinzena d'abril", desc: "Habitualment dues setmanes abans de la Fira de Falset." },
          { nom: "Tastets de Gratallops", lloc: "Gratallops", data: "14 de novembre", desc: "A 5 minuts d'El Lloar.", url: "https://www.tastetsdegratallops.com/" },
          { nom: "Fira de cooperatives del Priorat", lloc: "Falset", data: "Dissabte Sant", desc: "Data variable segons Setmana Santa cada any." },
        ]
      },
      {
        id: "senderisme", icon: "🥾", titol: "Senderisme i ciclisme", color: "#e8f0e0",
        items: [
          { nom: "GR-135 (pas per davant de la casa)", lloc: "El Lloar", data: "Tot l'any", desc: "El camí de gran recorregut passa directament pel nucli d'El Lloar. Sortida des de la porta." },
          { nom: "GR-174 · Ruta del Priorat", lloc: "Comarca del Priorat", data: "Tot l'any", desc: "Travessa diversos pobles del Priorat passant per Gratallops i amb connexió directa amb El Lloar." },
          { nom: "Camins del Siurana", lloc: "El Lloar – Gratallops – Bellmunt", data: "Tot l'any", desc: "Xarxa de camins històrics entre pobles de la comarca. Ideals per a caminades tranquil·les." },
          { nom: "Vinyes a vista d'ocell", lloc: "El Lloar → Damunt Roca → Rogerals", data: "Tot l'any", desc: "Excursió circular des del Lloar amb panorames espectaculars, vinyes i contrastos geològics entre pissarres, gresos i calcàries. Apta per a tothom, recomanable amb nens. Els més caminadors poden arribar fins a La Figuera pel GR-171." },
          { nom: "Camí de les Bassetes del Lloar", lloc: "El Lloar", data: "Tot l'any", desc: "Sender perfectament senyalitzat que travessa les vinyes del celler Torres i el pintoresc paratge de roca vermella dels Rogerals." },
          { nom: "Rutes BTT del Priorat", lloc: "Gratallops · Bellmunt · El Lloar", data: "Tot l'any", desc: "Xarxa oficial Centre BTT Priorat. Traçats que connecten amb El Lloar." },
          { nom: "Carretera del vi (cicloturisme)", lloc: "Falset – Gratallops – El Lloar", data: "Tot l'any", desc: "Ruta circular molt popular entre ciclistes. El Lloar és parada obligada." },
          { nom: "Xarxa de miradors astronòmics", lloc: "Parc Natural de la Serra de Montsant", data: "Tot l'any", desc: "10 miradors repartits pels municipis de l'entorn del parc, equipats per a l'observació del cel nocturn, més una ruta astronòmica nocturna des d'Albarca." },
        ]
      },
      {
        id: "historia", icon: "🪖", titol: "Història i patrimoni", color: "#faf8f4",
        items: [
          { nom: "Observatori de la Batalla de l'Ebre", lloc: "La Figuera (41.2407, 0.7625)", data: "Visita lliure", desc: "Trinxera circular excavada a la roca. Centre de tot el sistema defensiu republicà del Priorat amb vistes directes sobre el front de l'Ebre." },
          { nom: "Trinxeres de la Mola de Sant Pau", lloc: "La Figuera (41.2415, 0.7618)", data: "Visita lliure", desc: "Trinxeres excavades i reforçades amb formigó, connectades amb l'observatori. Restes visibles de parapets i refugis." },
          { nom: "Cartoixa d'Escaladei (Scala Dei)", lloc: "15–20 min en cotxe", data: "Visita guiada", desc: "Primer monestir cartoixà de la península Ibèrica i origen del nom 'Priorat'. Rutes associades: Camí de la Cartoixa, Ruta dels Cartoixans (PR-C 88)." },
          { nom: "Església de Sant Miquel", lloc: "El Lloar", data: "Visita lliure", desc: "Construïda entre 1777 i 1778. Estil neoclàssic amb tres naus, cor, cimbori i campanar. Bé Cultural d'Interès Local." },
          { nom: "Mirador del Priorat", lloc: "Carrer de Sant Miquel, El Lloar", data: "Sempre obert", desc: "Balconada natural al cor del poble amb vistes magnífiques al riu Montsant al fons de la vall." },
          { nom: "Coves dels Rogerals", lloc: "1,5 km del poble", data: "Visita lliure", desc: "Conjunt de coves prehistòriques prop del Nas del Quiuma (gran bloc d'arenisca rogenca) i la font de Minfami, d'origen sarraí." },
          { nom: "Mines de Bellmunt del Priorat", lloc: "Bellmunt del Priorat", data: "Visita guiada (reserva prèvia)", desc: "Antic complex miner-metal·lúrgic, el més important de Catalunya en extracció de plom. Visita guiada d'uns 45 minuts recorrent 700 metres de galeries." },
          { nom: "Ruta de l'Oli del Priorat", lloc: "Diversos municipis de la comarca", data: "Tot l'any", desc: "Recorregut per vuit molins i cooperatives de la comarca, amb tast dels millors olis d'oliva verges extra i altres productes locals." },
        ]
      },
      {
        id: "esdeveniments", icon: "🎉", titol: "Esdeveniments", color: "#f0ebe2",
        items: [
          { nom: "Fira del Vi d'El Lloar", lloc: "El Lloar", data: "Últim dissabte de juliol", desc: "Fira del vi local, amb cellers d'El Lloar i pobles veïns." },
          { nom: "Festa Major d'Estiu", lloc: "El Lloar", data: "1r cap de setmana d'agost", desc: "Ball amb orquestra, discomòbils, cercavila i altres activitats per a tots els públics." },
          { nom: "Festa Major de Sant Miquel", lloc: "El Lloar", data: "Dissabte més proper al 29 de setembre", desc: "Espectacle musical o activitat acompanyada d'un sopar popular." },
        ]
      },
    ];
    return (
      <div style={s.wrap}>
        <NavBar />
        <div style={{ background: "#7a9a68", minHeight: 260, display: "flex", alignItems: "flex-end", padding: "0 2rem 2rem", position: "relative" }}>
          <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.35)" }} />
          <div style={{ position: "relative", zIndex: 2 }}>
            <p style={{ fontFamily: "Arial, sans-serif", fontSize: 12, color: "#d0f0d0", letterSpacing: "0.1em", textTransform: "uppercase", margin: "0 0 6px" }}>Priorat · Catalunya</p>
            <h1 style={{ fontFamily: "Georgia, serif", fontSize: 36, color: "#fff", margin: 0, textShadow: "0 2px 8px rgba(0,0,0,0.4)" }}>L'Entorn</h1>
            <p style={{ fontFamily: "Arial, sans-serif", fontSize: 14, color: "#d0e8d0", margin: "4px 0 0" }}>Vi, gastronomia, natura, història i cultura al Priorat</p>
          </div>
          <div style={{ position: "absolute", bottom: 0, left: 0, right: 0 }}>
            <svg viewBox="0 0 1440 40" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" style={{ display: "block", width: "100%", height: 40 }}>
              <path d="M0,10 C400,40 1000,0 1440,25 L1440,40 L0,40 Z" fill="#faf8f4" />
            </svg>
          </div>
        </div>
        <div style={{ maxWidth: 900, margin: "0 auto", padding: "2rem 2rem 3rem" }}>
          <BackBtn to="Inici" label="Tornar a l'inici" />
          <div style={{ marginBottom: 48 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20, paddingBottom: 12, borderBottom: "0.5px solid #e0dbd0" }}>
              <span style={{ fontSize: 28 }}>🏘️</span>
              <h2 style={{ fontFamily: "Georgia, serif", fontSize: 24, fontWeight: 500, color: "#3a2a18", margin: 0 }}>El Lloar, el poble</h2>
            </div>
            <p style={{ fontFamily: "Arial, sans-serif", fontSize: 14, color: "#666", lineHeight: 1.9, marginBottom: 16 }}>
              Situat als contraforts sud-occidentals del Montsant, a la part oest de la comarca, El Lloar és un dels pobles més autèntics del Priorat: terra de vins i paisatges on la vinya és la protagonista, envoltat de muntanyes, valls i coves, i travessat pel riu Montsant poc abans de la seva unió amb el Siurana. El nucli antic, amb cases de pedra, conserva un ambient rural molt característic.
            </p>
            <p style={{ fontFamily: "Arial, sans-serif", fontSize: 14, color: "#666", lineHeight: 1.9, marginBottom: 24 }}>
              Amb una extensió de 6,80 km² i la Moleta (560 m) com a principal elevació, el poble va formar part de la baronia de Cabacés des de la seva fundació, sota l'autoritat del bisbat de Tortosa, fins que es va constituir com a municipi autònom amb ajuntament propi durant la Guerra del Francès, segregant-se de La Figuera.
            </p>
            <p style={{ fontFamily: "Arial, sans-serif", fontSize: 14, color: "#666", lineHeight: 1.9, marginBottom: 24 }}>
              El Lloar forma part de la DOQ Priorat, la Denominació d'Origen Qualificada dels seus vins — juntament amb la Rioja, l'única categoria d'aquest rang a tot Espanya.
            </p>
            <p style={{ fontFamily: "Arial, sans-serif", fontSize: 14, color: "#666", lineHeight: 1.9, marginBottom: 24 }}>
              El poble forma part també de l'Espai de Medi Nocturn Protegit de la Serra de Montsant i les Muntanyes de Prades, la zona de cel fosc protegit més gran d'Europa, certificada com a Destinació Turística Starlight i classificada amb la màxima protecció envers la contaminació lumínica (E1) segons la Resolució ACC/3199/2021.
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 16 }}>
              {[
                { nom: "Església de Sant Miquel d'Arcàngel", lloc: "Plaça de l'Església", data: "Visita lliure", desc: "Església parroquial construïda entre 1777 i 1778." },
                { nom: "Piscina Municipal", lloc: "Carrer Masons, s/n", data: "Temporada d'estiu", desc: "Piscina municipal a l'aire lliure." },
                { nom: "Mirador del Priorat", lloc: "Carrer de Sant Miquel", data: "Sempre obert", desc: "Balconada natural amb vistes magnífiques al riu Montsant." },
                { nom: "Casal del Poble", lloc: "Carrer del Pla Moré, 2", data: "Bar-cafeteria", desc: "Menjars i productes de proximitat.", url: "https://maps.app.goo.gl/6aBfdGkHpPT7f7949" },
                { nom: "La Botigueta", lloc: "Plaça Església, 2", data: "Botiga", desc: "Queviures i degustació de productes locals." },
              ].map(item => (
                <div key={item.nom} style={{ background: "#faf8f4", border: "0.5px solid #e0dbd0", borderRadius: 12, padding: "1.25rem" }}>
                  <div style={{ fontFamily: "Georgia, serif", fontSize: 15, fontWeight: 600, color: "#3a2a18", marginBottom: 4 }}>{item.nom}</div>
                  <div style={{ display: "flex", gap: 12, marginBottom: 8 }}>
                    <span style={{ fontFamily: "Arial, sans-serif", fontSize: 12, color: "#9a7a5a" }}>📍 {item.lloc}</span>
                    <span style={{ fontFamily: "Arial, sans-serif", fontSize: 12, color: "#9a7a5a" }}>ℹ️ {item.data}</span>
                  </div>
                  <p style={{ fontFamily: "Arial, sans-serif", fontSize: 13, color: "#666", lineHeight: 1.7, margin: 0 }}>{item.desc}</p>
                  {item.url && (
                    <a href={item.url} target="_blank" rel="noopener noreferrer" style={{ display: "inline-block", marginTop: 8, fontFamily: "Arial, sans-serif", fontSize: 12, color: "#7a5a3a", textDecoration: "none", borderBottom: "1px solid #7a5a3a" }}>
                      Obrir enllaç →
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>
          {seccions.map(seccio => (
            <div key={seccio.id} style={{ marginBottom: 48 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20, paddingBottom: 12, borderBottom: "0.5px solid #e0dbd0" }}>
                <span style={{ fontSize: 28 }}>{seccio.icon}</span>
                <h2 style={{ fontFamily: "Georgia, serif", fontSize: 24, fontWeight: 500, color: "#3a2a18", margin: 0 }}>{seccio.titol}</h2>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 16 }}>
                {seccio.items.map(item => (
                  <div key={item.nom} style={{ background: seccio.color, border: "0.5px solid #e0dbd0", borderRadius: 12, padding: "1.25rem" }}>
                    <div style={{ fontFamily: "Georgia, serif", fontSize: 15, fontWeight: 600, color: "#3a2a18", marginBottom: 4 }}>{item.nom}</div>
                    <div style={{ display: "flex", gap: 12, marginBottom: 8 }}>
                      <span style={{ fontFamily: "Arial, sans-serif", fontSize: 12, color: "#9a7a5a" }}>📍 {item.lloc}</span>
                      <span style={{ fontFamily: "Arial, sans-serif", fontSize: 12, color: "#9a7a5a" }}>📅 {item.data}</span>
                    </div>
                    <p style={{ fontFamily: "Arial, sans-serif", fontSize: 13, color: "#666", lineHeight: 1.7, margin: 0 }}>{item.desc}</p>
                    {item.url && (
                      <a href={item.url} target="_blank" rel="noopener noreferrer" style={{ display: "inline-block", marginTop: 8, fontFamily: "Arial, sans-serif", fontSize: 12, color: "#7a5a3a", textDecoration: "none", borderBottom: "1px solid #7a5a3a" }}>
                        Obrir enllaç →
                      </a>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        <Footer />
      </div>
    );
  }
  // PÀGINES LEGALS SIMPLES
  if (page === "Privacitat" || page === "AvisLegal") {
    const titol = page === "Privacitat" ? "Política de Privacitat" : "Avís Legal";
    return (
      <div style={s.wrap}>
        <NavBar />
        <div style={{ maxWidth: 720, margin: "0 auto", padding: "3rem 2rem" }}>
          <BackBtn to="Inici" label="Tornar a l'inici" />
          <h1 style={{ fontFamily: "Georgia, serif", fontSize: 28, color: "#3a2a18" }}>{titol}</h1>
          <p style={{ fontFamily: "Arial, sans-serif", fontSize: 14, color: "#666", lineHeight: 1.8 }}>
            Responsable: Bàrbara Beaumont Sàenz — Casa Rural Bonavista (en procés de constitució).<br />
            DNI: [DNI]<br />
            Adreça: [adreça]<br />
            Contacte: contacta@casaruralbonavista.cat
          </p>
          <p style={{ fontFamily: "Arial, sans-serif", fontSize: 13, color: "#999" }}>Contingut complet pendent de redacció final.</p>
        </div>
        <Footer />
      </div>
    );
  }
  // PÀGINA PACK ROMÀNTIC
  if (page === "Pack Romàntic") {
    return <PackRomanticPage go={go} s={s} NavBar={NavBar} Footer={Footer} BackBtn={BackBtn} onIniciarReserva={(seed) => setPackSeed(seed)} />;
  }
  // PÀGINA RESERVES
  if (page === "Reserves") {
    return <ReservesPage go={go} s={s} NavBar={NavBar} Footer={Footer} packSeed={packSeed} onConsumSeed={() => setPackSeed(null)} />;
  }
  // HOME
  return (
    <div style={s.wrap}>
      <NavBar />
      <div style={{ position: "relative", width: "100%", minHeight: 520, background: "#c4b090", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
        <img src="/el-lloar1.jpg" alt="El Lloar, Priorat" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "center" }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, rgba(20,12,4,0.35) 0%, rgba(20,12,4,0.55) 100%)" }} />
        <div style={{ position: "relative", zIndex: 2, textAlign: "center", padding: "4rem 2rem 5rem" }}>
          <p style={{ fontSize: 13, color: "#f0e0c0", letterSpacing: "0.12em", textTransform: "uppercase", margin: "0 0 0.5rem", fontFamily: "Arial, sans-serif" }}>Turisme rural · El Lloar · Priorat</p>
          <h1 style={{ fontFamily: "'Palatino Linotype', Palatino, 'Book Antiqua', Georgia, serif", fontSize: "clamp(28px, 6vw, 54px)", fontWeight: 700, color: "#fff", margin: "0 0 0.6rem", letterSpacing: "0.04em", textShadow: "0 2px 12px rgba(0,0,0,0.4)" }}>Casa rural Bonavista</h1>
          <p style={{ fontFamily: "Arial, sans-serif", fontSize: 22, color: "#f0e8d8", margin: "0 0 1.2rem", fontWeight: 400, textShadow: "0 1px 6px rgba(0,0,0,0.3)" }}>Benvinguts al cor del Priorat</p>
          <div style={{ display: "flex", gap: 20, justifyContent: "center", marginBottom: "2rem" }}>
            <span style={{ fontFamily: "Arial, sans-serif", fontSize: 15, color: "#f5e8d0", fontStyle: "italic" }}>Only Adults</span>
            <span style={{ color: "#c8a878" }}>·</span>
            <span style={{ fontFamily: "Arial, sans-serif", fontSize: 15, color: "#f5e8d0", fontStyle: "italic" }}>El Lloar, Priorat</span>
          </div>
          <button onClick={() => go("Reserves")} style={{ background: "#5a3e28", color: "#fff", border: "2px solid rgba(255,255,255,0.3)", padding: "14px 44px", borderRadius: 4, fontSize: 15, cursor: "pointer", fontFamily: "Arial, sans-serif", fontWeight: 700, letterSpacing: "0.12em" }}>RESERVAR</button>
        </div>
        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0 }}>
          <svg viewBox="0 0 1440 70" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" style={{ display: "block", width: "100%", height: 70 }}>
            <path d="M0,20 C300,70 900,0 1440,50 L1440,70 L0,70 Z" fill="#faf8f4" />
          </svg>
        </div>
      </div>
      <div style={{ background: "#faf8f4", padding: "3.5rem 2rem 0" }}>
        <div style={{ maxWidth: 720, margin: "0 auto", textAlign: "center" }}>
          <p style={{ fontFamily: "Arial, sans-serif", fontSize: 13, color: "#9a7a5a", letterSpacing: "0.12em", textTransform: "uppercase", margin: "0 0 1rem" }}>El Lloar · Priorat</p>
          <h2 style={{ fontFamily: "Georgia, serif", fontSize: 30, fontWeight: 500, color: "#3a2a18", margin: "0 0 1.5rem", lineHeight: 1.4 }}>Una escapada autèntica al cor de la Catalunya rural</h2>
          <p style={{ fontFamily: "Arial, sans-serif", fontSize: 15, color: "#666", lineHeight: 1.9, margin: "0 0 2.5rem" }}>Envoltats de vinyes i muntanyes de pissarra, al nucli medieval d'El Lloar, Casa Rural Bonavista és molt més que un allotjament. És una casa de poble autèntica amb vistes excepcionals a la comarca del Priorat, on la natura, el vi i la tranquil·litat conviuen amb un servei càlid i personalitzat.</p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))", gap: 16, marginBottom: "3rem" }}>
            {[
              { icon: "🏔️", text: "Vistes excepcionals" },
              { icon: "🍷", text: "DOQ Priorat a la porta" },
              { icon: "🥾", text: "Excursions i senderisme" },
              { icon: "🏊", text: "Piscina municipal" },
              { icon: "🍳", text: "Cuina casolana de mercat" },
            ].map(item => (
              <div key={item.text} style={{ background: "#fff", border: "0.5px solid #e8e0d0", borderRadius: 12, padding: "1.25rem 0.75rem", textAlign: "center" }}>
                <div style={{ fontSize: 26, marginBottom: 8 }}>{item.icon}</div>
                <div style={{ fontFamily: "Arial, sans-serif", fontSize: 12, color: "#7a5a3a", fontWeight: 500, lineHeight: 1.4 }}>{item.text}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div style={{ background: "#faf8f4", padding: "3rem 2rem 0" }}>
        <h2 style={{ fontFamily: "Georgia, serif", fontSize: 28, fontWeight: 500, color: "#3a2a18", textAlign: "center", margin: "0 0 0.4rem" }}>Habitacions</h2>
        <p style={{ textAlign: "center", fontFamily: "Arial, sans-serif", fontSize: 14, color: "#999", margin: "0 0 2rem" }}>2 suites dobles · 1 suite quàdruple</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(130px, 1fr))", gap: 16, maxWidth: 900, margin: "0 auto 3rem" }}>
          {ROOM_IMGS.map((r) => (
            <div key={r.id} onClick={() => go(r.id)} style={{ cursor: "pointer", position: "relative", borderRadius: 10, overflow: "hidden", aspectRatio: "2/3", background: r.color }}>
              {r.src && <img src={r.src} alt="" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />}
              <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.28)" }} />
              <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "1rem", background: "linear-gradient(to top, rgba(0,0,0,0.6), transparent)" }}>
                <p style={{ margin: 0, fontFamily: "Georgia, serif", fontSize: 18, fontWeight: 600, color: "#fff" }}>{r.label}</p>
                <p style={{ margin: "2px 0 0", fontFamily: "Arial, sans-serif", fontSize: 12, color: "#e0d0c0" }}>Veure detalls →</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <svg viewBox="0 0 1440 70" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" style={{ display: "block", width: "100%", height: 70, marginBottom: -1 }}>
        <path d="M0,0 C400,70 1000,10 1440,55 L1440,70 L0,70 Z" fill="#f0ebe2" />
      </svg>
      <div style={{ background: "#f0ebe2", padding: "2rem 2rem 0" }}>
        <h2 style={{ fontFamily: "Georgia, serif", fontSize: 28, fontWeight: 500, color: "#3a2a18", textAlign: "center", margin: "0 0 0.4rem" }}>La Casa</h2>
        <p style={{ textAlign: "center", fontFamily: "Arial, sans-serif", fontSize: 14, color: "#9a8060", margin: "0 0 2rem" }}>Casa de pedra restaurada al nucli d'El Lloar</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: 16, maxWidth: 900, margin: "0 auto 3rem" }}>
          {HOUSE_IMGS.map((r, i) => (
            <div key={i} onClick={() => go("La Casa")} style={{ cursor: "pointer", position: "relative", borderRadius: 10, overflow: "hidden", aspectRatio: "4/3", background: r.color }}>
              {r.src && <img src={r.src} alt="" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />}
              <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.15)" }} />
              <div style={{ position: "absolute", bottom: 8, right: 12 }}>
                <span style={{ fontFamily: "Arial, sans-serif", fontSize: 12, color: "#fff", opacity: 0.8 }}>Veure →</span>
              </div>
            </div>
          ))}
        </div>
      </div>
      <svg viewBox="0 0 1440 70" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" style={{ display: "block", width: "100%", height: 70, marginBottom: -1 }}>
        <path d="M0,55 C500,0 900,70 1440,20 L1440,70 L0,70 Z" fill="#e8f0e0" />
      </svg>
      <div style={{ background: "#e8f0e0", padding: "2rem 2rem 0" }}>
        <h2 style={{ fontFamily: "Georgia, serif", fontSize: 28, fontWeight: 500, color: "#2a3a20", textAlign: "center", margin: "0 0 0.4rem" }}>L'Entorn</h2>
        <p style={{ textAlign: "center", fontFamily: "Arial, sans-serif", fontSize: 14, color: "#6a8060", margin: "0 0 2rem" }}>Vinyes, gorgs, cellers i paisatge de pissarra</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: 16, maxWidth: 900, margin: "0 auto 3rem" }}>
          {ENTORN_IMGS.map((r, i) => (
            <div key={i} onClick={() => go("L'Entorn")} style={{ cursor: "pointer", position: "relative", borderRadius: 10, overflow: "hidden", aspectRatio: "4/3", background: r.color }}>
              {r.src && <img src={r.src} alt="" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />}
              <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.15)" }} />
              <div style={{ position: "absolute", bottom: 8, right: 12 }}>
                <span style={{ fontFamily: "Arial, sans-serif", fontSize: 12, color: "#fff", opacity: 0.8 }}>Descobrir →</span>
              </div>
            </div>
          ))}
        </div>
      </div>
      <svg viewBox="0 0 1440 70" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" style={{ display: "block", width: "100%", height: 70, marginBottom: -1 }}>
        <path d="M0,30 C360,70 1080,0 1440,45 L1440,70 L0,70 Z" fill="#fdf8f0" />
      </svg>
      <div style={{ background: "#fdf8f0", padding: "2rem 2rem 3.5rem" }}>
        <h2 style={{ fontFamily: "Georgia, serif", fontSize: 28, fontWeight: 500, color: "#3a2a18", textAlign: "center", margin: "0 0 0.4rem" }}>Serveis</h2>
        <p style={{ textAlign: "center", fontFamily: "Arial, sans-serif", fontSize: 14, color: "#9a8060", margin: "0 0 2.5rem" }}>Tot el que necessites per gaudir al màxim</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))", gap: 16, maxWidth: 820, margin: "0 auto" }}>
          {SERVICES.map(sv => (
            <div key={sv.label} style={{ background: "#fff", border: "0.5px solid #e8e0d0", borderRadius: 12, padding: "1.25rem 0.75rem", textAlign: "center" }}>
              <div style={{ fontSize: 28, marginBottom: 8 }}>{sv.icon}</div>
              <div style={{ fontFamily: "Arial, sans-serif", fontSize: 12, color: "#7a5a3a", fontWeight: 500, lineHeight: 1.4 }}>{sv.label}</div>
            </div>
          ))}
        </div>
      </div>
      <Footer />
    </div>
  );
}
export default function App() {
  return (
    <ErrorBoundary>
      <AppInner />
    </ErrorBoundary>
  );
}
