// The used-machinery list is a small CSV file (content/equipment/used.csv) that can be edited in Excel.
// This reads it: separator ";" or ",", quoted cells, UTF-8 or the Windows encoding Excel sometimes saves.

export function decodeCsv(buffer) {
  const utf8 = new TextDecoder("utf-8").decode(buffer);
  return utf8.includes("\uFFFD") ? new TextDecoder("windows-1252").decode(buffer) : utf8;
}

const key = (s) => String(s).trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, "_");

export function parseCsv(text) {
  const s = String(text).replace(/^\uFEFF/, "");
  const first = s.split(/\r?\n/, 1)[0] || "";
  const sep = first.split(";").length >= first.split(",").length ? ";" : ",";
  const rows = [];
  let row = [], cell = "", quoted = false;
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (quoted) {
      if (c !== '"') cell += c;
      else if (s[i + 1] === '"') { cell += '"'; i++; }
      else quoted = false;
    } else if (c === '"' && cell === "") quoted = true;
    else if (c === sep) { row.push(cell); cell = ""; }
    else if (c === "\n" || c === "\r") {
      if (c === "\r" && s[i + 1] === "\n") i++;
      row.push(cell); rows.push(row); row = []; cell = "";
    } else cell += c;
  }
  if (cell !== "" || row.length) { row.push(cell); rows.push(row); }
  const head = (rows.shift() || []).map(key);
  return rows.filter((r) => r.some((x) => x.trim())).map((r) => Object.fromEntries(head.map((h, i) => [h, (r[i] || "").trim()])));
}

const STATUS = { disponible: "available", available: "available", reservada: "reserved", reservado: "reserved", reserved: "reserved", vendida: "sold", vendido: "sold", sold: "sold", oculta: "hidden", oculto: "hidden", hidden: "hidden" };

// -> [{ status, category, maker, model, year, hours, kelly, weight, power, note: { es, en }, photo }]
// An unknown status hides the row (and is reported), so a typo never advertises a machine by accident.
export function readEquipment(text, warn = () => {}) {
  return parseCsv(text).map((r, i) => {
    const status = STATUS[key(r.estado || r.status || "")];
    if (!status) warn(`row ${i + 2}: unknown "estado" value "${r.estado || r.status || ""}" (use disponible, reservada, vendida or oculta); row hidden`);
    return {
      status: status || "hidden",
      category: key(r.categoria || ""),
      maker: r.fabricante || "",
      model: r.modelo || "",
      year: r.ano || r.year || "",
      hours: r.horas || "",
      kelly: r.barra_kelly || "",
      weight: r.peso || "",
      power: r.potencia || "",
      note: { es: r.nota_es || "", en: r.nota_en || "" },
      photo: r.foto || ""
    };
  }).filter((m) => m.maker || m.model);
}
