/**
 * Kalkulator HPP Cafe -> Template Closing Cafe Harian
 * Paste ke Extensions > Apps Script, ganti SYNC_TOKEN, deploy Web app
 * (Execute as: Me, Who has access: Anyone), lalu isi URL /exec + token
 * yang sama di kalkulator.
 */
const SYNC_TOKEN = "GANTI_DENGAN_TOKEN_RAHASIA";
const MASTER_SHEET = "Master_Bahan";
const HPP_SHEET = "HPP";
const STOCK_SHEET = "Stok_Harian";
const MAX_ROWS = 1000;
const HPP_HEADERS = ["Bahan", "Quantity", "Unit", "Harga Kemasan", "Budomari", "Harga Aktual Kemasan", "Isi Kemasan", "Biaya Bahan (Budomari)", "Biaya Tanpa Budomari"];

function doGet() { return jsonResponse({ ok: true, service: "kalkulator-hpp-cafe-sync" }); }

function doPost(e) {
  try {
    const payload = JSON.parse((e && e.postData && e.postData.contents) || "{}");
    if (!payload.token || payload.token !== SYNC_TOKEN) return jsonResponse({ ok: false, error: "Token sinkron salah." });
    if (payload.action === "pullPrices") return pullPrices();
    if (payload.action === "syncMasterIngredients") return syncMasterIngredients(payload);
    if (payload.action === "syncStockOpname") return syncStockOpname(payload);
    if (payload.action === "syncMenuIngredients") return syncCalculator(payload);
    if (payload.action !== "sync") return jsonResponse({ ok: false, error: "Action tidak dikenal." });
    return syncCalculator(payload);
  } catch (error) {
    return jsonResponse({ ok: false, error: String(error && error.message ? error.message : error) });
  }
}

function syncCalculator(payload) {
  const lock = LockService.getScriptLock(); lock.waitLock(30000);
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const masterSheet = ss.getSheetByName(MASTER_SHEET);
    const hppSheet = ss.getSheetByName(HPP_SHEET) || ss.insertSheet(HPP_SHEET, 2);
    if (!masterSheet) throw new Error("Tab Master_Bahan tidak ditemukan.");
    const incomingMasters = Array.isArray(payload.masterIngredients) ? payload.masterIngredients : [];
    const menus = Array.isArray(payload.menus) ? payload.menus : [];
    const masterRows = writeMasterIngredients(masterSheet, incomingMasters);

    const masterByName = {};
    incomingMasters.forEach(function(m) { masterByName[normalizeName(m.name)] = m; });
    const blocks = parseHppBlocks(hppSheet);
    const index = {};
    blocks.forEach(function(b, i) { index[normalizeName(b.name)] = i; });
    menus.forEach(function(menu) {
      if (!menu.name) return;
      const key = normalizeName(menu.name);
      const old = Object.prototype.hasOwnProperty.call(index, key) ? blocks[index[key]] : null;
      const hasPrice = menu.sellingPrice !== null && menu.sellingPrice !== undefined && menu.sellingPrice !== "";
      const block = {
        name: menu.name,
        date: old ? old.date : new Date(),
        portionYield: Number(menu.portionYield || (old && old.portionYield) || 1),
        foodCostPercent: Number(menu.foodCostPercent || (old && old.foodCostPercent) || 45),
        currentSellingPrice: hasPrice ? Number(menu.sellingPrice || 0) : (old ? old.currentSellingPrice : 0),
        ingredients: (menu.ingredients || []).map(function(ing) {
          const master = masterByName[normalizeName(ing.name)] || {};
          return {
            name: ing.name, quantity: Number(ing.used || 0), unit: ing.unit || master.unit || "gr",
            packPrice: Number(ing.packPrice !== undefined ? ing.packPrice : master.packPrice || 0),
            budomari: Number(ing.budomari !== undefined ? ing.budomari : (master.useBudomari ? Number(master.budomari || 100) / 100 : 1)),
            packSize: Number(ing.packSize !== undefined ? ing.packSize : master.packSize || 0)
          };
        })
      };
      if (old) blocks[index[key]] = block;
      else { index[key] = blocks.length; blocks.push(block); }
    });
    writeHppSheet(hppSheet, blocks);
    SpreadsheetApp.flush();
    return jsonResponse({ ok: true, masterCount: masterRows.length,
      ingredientCount: menus.reduce(function(n, m) { return n + ((m.ingredients || []).length); }, 0),
      recipeCount: blocks.reduce(function(n, b) { return n + b.ingredients.length; }, 0),
      menuCount: blocks.length, syncedAt: new Date().toISOString() });
  } finally { lock.releaseLock(); }
}

function syncMasterIngredients(payload) {
  const lock = LockService.getScriptLock(); lock.waitLock(30000);
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const masterSheet = ss.getSheetByName(MASTER_SHEET);
    if (!masterSheet) throw new Error("Tab Master_Bahan tidak ditemukan.");
    const incomingMasters = (Array.isArray(payload.masterIngredients) ? payload.masterIngredients : [])
      .filter(function(m) { return m && String(m.name || "").trim(); });
    const masterRows = writeMasterIngredients(masterSheet, incomingMasters);
    SpreadsheetApp.flush();
    return jsonResponse({ ok: true, masterCount: incomingMasters.length,
      totalMasterCount: masterRows.length, syncedAt: new Date().toISOString() });
  } finally { lock.releaseLock(); }
}

// Upsert master bahan saja: bahan lama yang tidak dikirim tetap dipertahankan,
// kode/stok minimum/supplier/catatan manual bahan yang sama juga dipertahankan.
function writeMasterIngredients(masterSheet, incomingMasters) {
  const existingMasters = readExistingMasters(masterSheet);
  const incomingKeys = {};
  incomingMasters.forEach(function(m) { incomingKeys[normalizeName(m.name)] = true; });
  let nextCode = existingMasters.nextCode;
  const masterRows = incomingMasters.map(function(master) {
    const existing = existingMasters.byName[normalizeName(master.name)] || {};
    const packNote = "Kemasan " + master.packSize + " " + master.unit + " = Rp" +
      Math.round(Number(master.packPrice || 0)).toLocaleString("id-ID") +
      (master.useBudomari ? "; budomari " + master.budomari + "%" : "; non-budomari");
    return [existing.code || ("B" + String(nextCode++).padStart(3, "0")), master.name, master.unit,
      Number(master.unitPrice || 0), existing.stockMinimum || defaultStockMinimum(master.unit),
      existing.supplier || "", existing.note && existing.note.indexOf("Kemasan ") !== 0 ? existing.note : packNote];
  });
  existingMasters.rows.forEach(function(row) {
    if (!incomingKeys[normalizeName(row[1])] && String(row[1]).indexOf("CONTOH -") !== 0) masterRows.push(row);
  });
  masterSheet.getRange(2, 1, MAX_ROWS, 7).clearContent();
  if (masterRows.length) masterSheet.getRange(2, 1, masterRows.length, 7).setValues(masterRows);
  return masterRows;
}

function parseHppBlocks(sheet) {
  const values = sheet.getDataRange().getValues();
  const blocks = []; let current = null;
  values.forEach(function(row) {
    const a = String(row[0] || "");
    if (a.indexOf("Modal Bahan Baku - ") === 0) {
      current = { name: a.replace("Modal Bahan Baku - ", ""), date: row[2] || new Date(),
        ingredients: [], portionYield: 1, foodCostPercent: 45, currentSellingPrice: 0 };
      blocks.push(current); return;
    }
    if (!current) return;
    if (a === "Total") return;
    if (a === "Recipe Portion Yield") { current.portionYield = Number(row[7] || 1); return; }
    if (a === "Theoretical Food Cost %") { current.foodCostPercent = Number(row[7] || 0) * 100; return; }
    if (a === "Current Selling Price") { current.currentSellingPrice = Number(row[7] || 0); current = null; return; }
    if (a && a !== "Bahan" && a !== "Portion Cost" && a !== "Theoretical Selling Price" && row[1] !== "") {
      current.ingredients.push({ name: a, quantity: Number(row[1] || 0), unit: row[2] || "gr",
        packPrice: Number(row[3] || 0), budomari: Number(row[4] || 1), packSize: Number(row[6] || 0) });
    }
  });
  return blocks.filter(function(b) { return b.name && String(b.name).indexOf("CONTOH -") !== 0; });
}

function writeHppSheet(sheet, blocks) {
  sheet.clear();
  const rows = [["HPP - Modal Bahan Baku per Menu", "", "", "", "", "", "", "", ""]];
  const summaryRows = [];
  blocks.forEach(function(block) {
    const titleRow = rows.length + 1;
    rows.push(["Modal Bahan Baku - " + block.name, "Date costed:", block.date, "", "", "", "", "", ""]);
    rows.push(HPP_HEADERS.slice());
    const first = rows.length + 1;
    block.ingredients.forEach(function(ing) {
      const r = rows.length + 1;
      rows.push([ing.name, ing.quantity, ing.unit, ing.packPrice, ing.budomari || 1,
        "=IF(E" + r + "=0;D" + r + ";D" + r + "/E" + r + ")", ing.packSize,
        "=IF(OR(G" + r + "=0;E" + r + "=0);0;B" + r + "/G" + r + "*F" + r + ")",
        "=IF(G" + r + "=0;0;B" + r + "/G" + r + "*D" + r + ")"]);
    });
    const last = rows.length;
    const totalRow = rows.length + 1;
    rows.push(["Total", "", "", "", "", "", "", "=SUM(H" + first + ":H" + last + ")", "=SUM(I" + first + ":I" + last + ")"]);
    const yieldRow = rows.length + 1;
    rows.push(["Recipe Portion Yield", "", "", "", "", "", "", block.portionYield || 1, "=H" + yieldRow]);
    const portionRow = rows.length + 1;
    rows.push(["Portion Cost", "", "", "", "", "", "",
      "=IF(H" + yieldRow + "=0;0;H" + totalRow + "/H" + yieldRow + ")",
      "=IF(I" + yieldRow + "=0;0;I" + totalRow + "/I" + yieldRow + ")"]);
    const foodRow = rows.length + 1;
    rows.push(["Theoretical Food Cost %", "", "", "", "", "", "", (block.foodCostPercent || 45) / 100, "=H" + foodRow]);
    const theoRow = rows.length + 1;
    rows.push(["Theoretical Selling Price", "", "", "", "", "", "",
      "=IF(H" + foodRow + "=0;0;H" + portionRow + "/H" + foodRow + ")",
      "=IF(I" + foodRow + "=0;0;I" + portionRow + "/I" + foodRow + ")"]);
    const currentRow = rows.length + 1;
    rows.push(["Current Selling Price", "", "", "", "", "", "", block.currentSellingPrice || 0, "=H" + currentRow]);
    rows.push(["", "", "", "", "", "", "", "", ""]);
    const summaryRow = summaryRows.length + 2;
    summaryRows.push([block.name, "=H" + currentRow, "=H" + portionRow,
      "=IF(K" + summaryRow + "=\"\";\"\";L" + summaryRow + "-M" + summaryRow + ")",
      "=IF(OR(K" + summaryRow + "=\"\";L" + summaryRow + "=0);\"\";N" + summaryRow + "/L" + summaryRow + ")"]);
  });
  sheet.getRange(1, 1, rows.length, 9).setValues(rows);
  if (sheet.getMaxColumns() < 15) sheet.insertColumnsAfter(sheet.getMaxColumns(), 15 - sheet.getMaxColumns());
  sheet.getRange(1, 11, 1, 5).setValues([["Menu", "Current Selling Price", "Portion Cost", "Untung per Porsi", "Margin %"]]);
  if (summaryRows.length) sheet.getRange(2, 11, summaryRows.length, 5).setValues(summaryRows);
  formatHppSheet(sheet, rows.length, blocks);
}

function formatHppSheet(sheet, rowCount, blocks) {
  const blue = "#2f5597", lightBlue = "#dbeafe", yellow = "#fff8cc";
  sheet.setFrozenRows(1);
  sheet.getRange(1, 1, 1, 15).setBackground(blue).setFontColor("#ffffff").setFontWeight("bold");
  const widths = [220, 90, 60, 120, 85, 140, 95, 150, 150, 24, 190, 150, 120, 150, 110];
  widths.forEach(function(w, i) { sheet.setColumnWidth(i + 1, w); });
  let r = 2;
  blocks.forEach(function(block) {
    sheet.getRange(r, 1, 1, 9).setBackground("#d9e2f3").setFontWeight("bold");
    sheet.getRange(r + 1, 1, 1, 9).setBackground(blue).setFontColor("#ffffff").setFontWeight("bold").setWrap(true);
    const n = block.ingredients.length;
    if (n) {
      sheet.getRange(r + 2, 1, n, 5).setBackground(yellow);
      sheet.getRange(r + 2, 7, n, 1).setBackground(yellow);
      sheet.getRange(r + 2, 6, n, 1).setBackground(lightBlue);
      sheet.getRange(r + 2, 8, n, 2).setBackground(lightBlue);
    }
    const summaryStart = r + 2 + n;
    sheet.getRange(summaryStart, 1, 6, 7).setFontWeight("bold");
    sheet.getRange(summaryStart, 8, 6, 2).setBackground(lightBlue).setFontWeight("bold");
    sheet.getRange(summaryStart + 1, 8, 1, 1).setBackground(yellow);
    sheet.getRange(summaryStart + 3, 8, 1, 1).setBackground(yellow);
    sheet.getRange(summaryStart + 5, 8, 1, 1).setBackground(yellow);
    r = summaryStart + 7;
  });
  sheet.getRange(1, 1, Math.max(rowCount, 1), 15).setBorder(true, true, true, true, true, true);
  sheet.getRange(2, 4, Math.max(rowCount - 1, 1), 3).setNumberFormat('#,##0');
  sheet.getRange(2, 8, Math.max(rowCount - 1, 1), 2).setNumberFormat('#,##0');
  sheet.getRange(2, 12, Math.max(rowCount - 1, 1), 3).setNumberFormat('#,##0');
  if (blocks.length) sheet.getRange(2, 14, blocks.length, 2).setBackground(lightBlue);
  if (blocks.length) sheet.getRange(2, 15, blocks.length, 1).setNumberFormat('0.0%');
  // Theoretical Food Cost % disimpan sebagai desimal (0,37 = 37%),
  // jadi formatnya harus persen, bukan #,##0 yang menampilkannya sebagai 0.
  let fr = 2;
  blocks.forEach(function(block) {
    const foodRow = fr + 2 + block.ingredients.length + 3;
    sheet.getRange(foodRow, 8, 1, 2).setNumberFormat('0.0%');
    fr = fr + 2 + block.ingredients.length + 7;
  });
}

function syncStockOpname(payload) {
  const lock = LockService.getScriptLock(); lock.waitLock(30000);
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = ss.getSheetByName(STOCK_SHEET);
    if (!sheet) throw new Error("Tab Stok_Harian tidak ditemukan.");
    const date = String(payload.date || "");
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) throw new Error("Tanggal stock opname tidak valid.");
    const rows = Array.isArray(payload.rows) ? payload.rows.filter(function(r) { return r && r.name; }) : [];
    const values = sheet.getDataRange().getValues();
    const rowIndex = {};
    for (let i = 1; i < values.length; i++) {
      const d = values[i][0] instanceof Date ? Utilities.formatDate(values[i][0], ss.getSpreadsheetTimeZone(), "yyyy-MM-dd") : String(values[i][0] || "").slice(0, 10);
      if (d && values[i][1]) rowIndex[d + "|" + normalizeName(values[i][1])] = i + 1;
    }
    let nextRow = Math.max(sheet.getLastRow() + 1, 2);
    rows.forEach(function(item) {
      const key = date + "|" + normalizeName(item.name);
      const r = rowIndex[key] || nextRow++;
      const unitPrice = Number(item.unitPrice || 0);
      // A-G input, H-M rumus turunan, N catatan. Upsert per tanggal+bahan.
      sheet.getRange(r, 1, 1, 14).setValues([[
        new Date(date + "T00:00:00"), item.name, item.unit || "gr",
        Number(item.openingStock || 0), Number(item.incomingStock || 0),
        Number(item.usedStock || 0), Number(item.wasteStock || 0),
        "=IF(B" + r + "=\"\";\"\";D" + r + "+E" + r + "-F" + r + "-G" + r + ")",
        Number(item.physicalStock || 0),
        "=IF(OR(B" + r + "=\"\";I" + r + "=\"\");\"\";I" + r + "-H" + r + ")",
        "=IF(J" + r + "=\"\";\"\";J" + r + "*IFERROR(VLOOKUP(B" + r + ";Master_Bahan!$B:$D;3;FALSE);" + unitPrice + "))",
        "=IF(J" + r + "=\"\";\"\";IF(J" + r + "=0;\"OK\";IF(J" + r + "<0;\"Kurang\";\"Lebih\")))",
        "=IF(OR(B" + r + "=\"\";I" + r + "=\"\");\"\";IF(I" + r + "<=IFERROR(VLOOKUP(B" + r + ";Master_Bahan!$B:$E;4;FALSE);0);\"Ya\";\"Tidak\"))",
        item.note || ""
      ]]);
      rowIndex[key] = r;
    });
    SpreadsheetApp.flush();
    return jsonResponse({ ok: true, stockCount: rows.length, date: date, syncedAt: new Date().toISOString() });
  } finally { lock.releaseLock(); }
}

function pullPrices() {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(MASTER_SHEET);
  const values = sheet.getDataRange().getValues();
  return jsonResponse({ ok: true, masterIngredients: values.slice(1).filter(function(r) { return r[1]; })
    .map(function(r) { return { name: r[1], unit: r[2], unitPrice: Number(r[3] || 0) }; }) });
}

function readExistingMasters(sheet) {
  const values = sheet.getDataRange().getValues(); const byName = {}; let maxCode = 0;
  const rows = values.slice(1).filter(function(r) { return r[1]; }).map(function(row) {
    byName[normalizeName(row[1])] = { code: row[0], stockMinimum: row[4], supplier: row[5] || "", note: row[6] || "" };
    const m = String(row[0] || "").match(/^B(\d+)$/); if (m) maxCode = Math.max(maxCode, Number(m[1]));
    return [row[0], row[1], row[2], Number(row[3] || 0), row[4], row[5] || "", row[6] || ""];
  });
  return { rows: rows, byName: byName, nextCode: maxCode + 1 };
}
function defaultStockMinimum(unit) { return unit === "gr" || unit === "ml" ? 1000 : unit === "pcs" ? 50 : 10; }
function normalizeName(v) { return String(v || "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim(); }
function jsonResponse(data) { return ContentService.createTextOutput(JSON.stringify(data)).setMimeType(ContentService.MimeType.JSON); }
