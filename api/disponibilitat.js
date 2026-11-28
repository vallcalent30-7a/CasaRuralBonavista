// Casa Rural Bonavista — api/disponibilitat.js
// Versió: v1.2 — 28 novembre 2026
// - Afegit mode de diagnòstic temporal (?debug=1) per veure si els dies
//   tancats a Booking.com surten a l'iCal.
// Versió: v1.1 — 28 novembre 2026
// - Enllaços iCal de Booking.com regenerats per a les 3 suites (el de la
//   Suite 1 donava HTTP 400).
// Versió: v1.0 — 14 agost 2026
// Funció serverless de Vercel que llegeix els calendaris iCal (.ics) reals
// de Booking.com i EscapadaRural per a cada suite, els combina, i retorna
// les dates realment ocupades. La web fa servir aquest resultat en lloc de
// l'antic array fictici BLOCKED.
//
// COL·LOCACIÓ: aquest fitxer ha d'anar a l'arrel del projecte, dins la
// carpeta "api" (mateix nivell que "src" i "public"), igual que reserva.js:
//   /api/disponibilitat.js
//
// LIMITACIONS CONEGUDES:
// - Booking.com i EscapadaRural actualitzen els seus propis exports iCal
//   cada 6-12h aproximadament (no en temps real), així que la disponibilitat
//   mostrada pot tenir aquest marge de desfasament respecte a una reserva
//   acabada de fer a qualsevol dels dos portals.
// - Reserves telefòniques o directes (fora de Booking/EscapadaRural/la web)
//   no queden reflectides aquí — cal bloquejar-les manualment als dos
//   portals perquè apareguin també a la web.
// - Si un dels 6 enllaços deixa de funcionar (canvia, es revoca, etc.), es
//   registra a "errors" de la resposta però no atura la resta: es continua
//   mostrant la disponibilitat de les fonts que sí han funcionat.

// Un enllaç iCal (.ics) per suite i per portal. Actualitza aquests
// enllaços si mai es regeneren des de Booking.com o EscapadaRural.
const FEEDS = {
  "Suite 1": [
    { portal: "Booking.com", url: "https://ical.booking.com/v1/export?t=09363f1e-b0a5-4f44-b05c-11f94e2c6bfc" },
    { portal: "EscapadaRural", url: "https://static.escapadarural.com/ical-export/calendar-6a842a4ccccab.ics" },
  ],
  "Suite 2": [
    { portal: "Booking.com", url: "https://ical.booking.com/v1/export?t=d571be67-8e42-422e-8e7c-ffd7ddaee02f" },
    { portal: "EscapadaRural", url: "https://static.escapadarural.com/ical-export/calendar-6a842a640b8cc.ics" },
  ],
  "Suite 3": [
    { portal: "Booking.com", url: "https://ical.booking.com/v1/export?t=374c1829-fd8a-420f-a842-ad2593b693e2" },
    { portal: "EscapadaRural", url: "https://static.escapadarural.com/ical-export/calendar-6a842afc61a5e.ics" },
  ],
};

// Extreu del text .ics el conjunt de dates (YYYY-MM-DD) ocupades. Cada
// VEVENT representa una reserva amb DTSTART (entrada, inclosa) i DTEND
// (sortida, exclosa — el dia de sortida no es bloqueja, ja que podria
// haver-hi una entrada nova aquell mateix dia).
function parseBlockedDates(icsText) {
  const dates = new Set();
  if (!icsText) return dates;
  const events = icsText.split("BEGIN:VEVENT").slice(1);
  for (const ev of events) {
    const dtStartMatch = ev.match(/DTSTART[^:\r\n]*:(\d{8})/);
    if (!dtStartMatch) continue;
    const dtEndMatch = ev.match(/DTEND[^:\r\n]*:(\d{8})/);
    const start = dtStartMatch[1];
    const end = dtEndMatch ? dtEndMatch[1] : start;
    const toDate = (s) => new Date(`${s.slice(0, 4)}-${s.slice(4, 6)}-${s.slice(6, 8)}T00:00:00Z`);
    const startDate = toDate(start);
    const endDate = toDate(end);
    if (endDate <= startDate) {
      dates.add(startDate.toISOString().slice(0, 10));
      continue;
    }
    for (let d = new Date(startDate); d < endDate; d.setUTCDate(d.getUTCDate() + 1)) {
      dates.add(d.toISOString().slice(0, 10));
    }
  }
  return dates;
}

// DIAGNÒSTIC TEMPORAL (obre /api/disponibilitat?debug=1): llista, per cada
// enllaç, els esdeveniments de l'iCal (inici, fi i un resum curt) per veure
// si els dies tancats hi surten. Només es mostra el resum si és una paraula
// "tècnica" (closed/reserved/blocked...); qualsevol altre text (que podria
// ser un nom de client) s'amaga. Es pot eliminar un cop resolt.
async function diagnostic() {
  const out = {};
  await Promise.all(
    Object.entries(FEEDS).flatMap(([suite, fonts]) =>
      fonts.map(async ({ portal, url }) => {
        const clau = `${suite} · ${portal}`;
        try {
          const r = await fetch(url);
          const text = await r.text();
          const events = text.split("BEGIN:VEVENT").slice(1).map((ev) => {
            const g = (re) => (ev.match(re) || [])[1] || "—";
            const sum = g(/SUMMARY[^:\r\n]*:([^\r\n]*)/);
            return {
              inici: g(/DTSTART[^:\r\n]*:([^\r\n]*)/),
              fi: g(/DTEND[^:\r\n]*:([^\r\n]*)/),
              resum: /closed|not available|reserved|blocked|booked/i.test(sum) ? sum.slice(0, 40) : "(altre text amagat)",
            };
          });
          out[clau] = { http: r.status, longitud: text.length, esdeveniments: events.length, llista: events.slice(0, 60) };
        } catch (err) {
          out[clau] = { error: err.message };
        }
      })
    )
  );
  return out;
}

export default async function handler(req, res) {
  if (req.query && req.query.debug === "1") {
    res.setHeader("Cache-Control", "no-store");
    res.status(200).json(await diagnostic());
    return;
  }
  const blocked = {};
  const errors = [];

  await Promise.all(
    Object.entries(FEEDS).map(async ([suite, fonts]) => {
      const merged = new Set();
      await Promise.all(
        fonts.map(async ({ portal, url }) => {
          try {
            const r = await fetch(url);
            if (!r.ok) throw new Error(`HTTP ${r.status}`);
            const text = await r.text();
            parseBlockedDates(text).forEach((d) => merged.add(d));
          } catch (err) {
            errors.push(`${suite} (${portal}): ${err.message}`);
          }
        })
      );
      blocked[suite] = Array.from(merged).sort();
    })
  );

  // Cache curta a nivell de xarxa: els calendaris d'origen no canvien en
  // temps real, així que no cal tornar a llegir els 6 enllaços a cada
  // càrrega de pàgina.
  res.setHeader("Cache-Control", "public, max-age=1800, stale-while-revalidate=3600");
  res.status(200).json({ blocked, errors, updatedAt: new Date().toISOString() });
}
