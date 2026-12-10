/**
 * Kalkulator HPP Cafe -> Template Closing Cafe Harian
 *
 * Cara pasang:
 * 1. Buka spreadsheet Template Closing Cafe Harian.
 * 2. Extensions > Apps Script.
 * 3. Hapus isi Code.gs, paste seluruh file ini.
 * 4. Ganti SYNC_TOKEN dengan token rahasia buatanmu.
 * 5. Deploy > New deployment > Web app.
 *    Execute as: Me
 *    Who has access: Anyone
 * 6. Copy URL /exec ke kalkulator, lalu isi token yang sama.
 */

const SYNC_TOKEN = "GANTI_DENGAN_TOKEN_RAHASIA";
const MASTER_SHEET = "Master_Bahan";
const RECIPE_SHEET = "Resep_Detail";
const MENU_SHEET = "Menu_HPP";
const MAX_ROWS = 1000;

function doGet() {
  return jsonResponse({ ok: true, service: "kalkulator-hpp-cafe-sync" });
}

function doPost(e) {
  try {
    const payload = JSON.parse((e && e.postData && e.postData.contents) || "{}");
    if (!payload.token || payload.token !== SYNC_TOKEN) {
      return jsonResponse({ ok: false, error: "Token sinkron salah." });
    }
    if (payload.action === "pullPrices") return pullPrices();
    if (payload.action !== "sync") return jsonResponse({ ok: false, error: "Action tidak dikenal." });
    return syncCalculator(payload);
  } catch (error) {
    return jsonResponse({ ok: false, error: String(error && error.message ? error.message : error) });
  }
}

function syncCalculator(payload) {
  const lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
    const masterSheet = spreadsheet.getSheetByName(MASTER_SHEET);
    const recipeSheet = spreadsheet.getSheetByName(RECIPE_SHEET);
    const menuSheet = spreadsheet.getSheetByName(MENU_SHEET);
    if (!masterSheet || !recipeSheet || !menuSheet) {
      throw new Error("Tab Master_Bahan, Resep_Detail, atau Menu_HPP tidak ditemukan.");
    }

    const incomingMasters = Array.isArray(payload.masterIngredients) ? payload.masterIngredients : [];
    const menus = Array.isArray(payload.menus) ? payload.menus : [];
    const existingMasters = readExistingMasters(masterSheet);
    const incomingKeys = {};
    incomingMasters.forEach(function(master) { incomingKeys[normalizeName(master.name)] = true; });

    let nextCode = existingMasters.nextCode;
    const masterRows = incomingMasters.map(function(master) {
      const existing = existingMasters.byName[normalizeName(master.name)] || {};
      const code = existing.code || ("B" + String(nextCode++).padStart(3, "0"));
      const packNote = "Kemasan " + master.packSize + " " + master.unit + " = Rp" + Math.round(Number(master.packPrice || 0)).toLocaleString("id-ID") +
        (master.useBudomari ? "; budomari " + master.budomari + "%" : "; non-budomari");
      return [
        code,
        master.name,
        master.unit,
        Number(master.unitPrice || 0),
        existing.stockMinimum || defaultStockMinimum(master.unit),
        existing.supplier || "",
        existing.note && existing.note.indexOf("Kemasan ") !== 0 ? existing.note : packNote
      ];
    });

    // Preserve manually added master ingredients that are not example rows and not sent by calculator.
    existingMasters.rows.forEach(function(row) {
      const key = normalizeName(row[1]);
      if (!incomingKeys[key] && String(row[1]).indexOf("CONTOH -") !== 0) masterRows.push(row);
    });

    masterSheet.getRange(2, 1, MAX_ROWS, 7).clearContent();
    if (masterRows.length) masterSheet.getRange(2, 1, masterRows.length, 7).setValues(masterRows);

    const incomingMenuKeys = {};
    menus.forEach(function(menu) { incomingMenuKeys[normalizeName(menu.name)] = true; });

    // Preserve menus/recipes already in the spreadsheet when they are not sent
    // by the calculator. Incoming menus update the row with the same name;
    // new menu names are appended instead of replacing older menus.
    const existingMenuRows = menuSheet.getDataRange().getValues().slice(1)
      .filter(function(row) { return row[0] && String(row[0]).indexOf("CONTOH -") !== 0; })
      .map(function(row) { return { name: row[0], sellingPrice: Number(row[1] || 0) }; });
    const finalMenus = [];
    const finalMenuIndex = {};
    existingMenuRows.forEach(function(menu) {
      finalMenuIndex[normalizeName(menu.name)] = finalMenus.length;
      finalMenus.push(menu);
    });
    menus.forEach(function(menu) {
      const key = normalizeName(menu.name);
      // sellingPrice null/kosong dari kalkulator = pertahankan harga jual
      // yang sudah ada di spreadsheet; menu baru mulai dari 0.
      const hasPrice = menu.sellingPrice !== null && menu.sellingPrice !== undefined && menu.sellingPrice !== "";
      const existingIndex = Object.prototype.hasOwnProperty.call(finalMenuIndex, key) ? finalMenuIndex[key] : -1;
      const incoming = {
        name: menu.name,
        sellingPrice: hasPrice ? Number(menu.sellingPrice || 0) : (existingIndex >= 0 ? finalMenus[existingIndex].sellingPrice : 0)
      };
      if (existingIndex >= 0) {
        finalMenus[existingIndex] = incoming;
      } else {
        finalMenuIndex[key] = finalMenus.length;
        finalMenus.push(incoming);
      }
    });

    const preservedRecipeRows = recipeSheet.getDataRange().getValues().slice(1)
      .filter(function(row) {
        return row[0] && row[1] && String(row[0]).indexOf("CONTOH -") !== 0 && !incomingMenuKeys[normalizeName(row[0])];
      })
      .map(function(row) { return [row[0], row[1], Number(row[2] || 0), row[3]]; });

    const recipeRows = preservedRecipeRows.slice();
    menus.forEach(function(menu) {
      (menu.ingredients || []).forEach(function(ingredient) {
        recipeRows.push([menu.name, ingredient.name, Number(ingredient.used || 0), ingredient.unit]);
      });
    });
    recipeSheet.getRange(2, 1, MAX_ROWS, 6).clearContent();
    if (recipeRows.length) {
      recipeSheet.getRange(2, 1, recipeRows.length, 4).setValues(recipeRows);
      const formulas = recipeRows.map(function(_, index) {
        const row = index + 2;
        return [
          '=IF(B' + row + '="";"";IFERROR(VLOOKUP(B' + row + ';Master_Bahan!$B:$D;3;FALSE);""))',
          '=IF(OR(C' + row + '="";E' + row + '="");"";C' + row + '*E' + row + ')'
        ];
      });
      recipeSheet.getRange(2, 5, formulas.length, 2).setFormulas(formulas);
    }

    menuSheet.getRange(2, 1, MAX_ROWS, 5).clearContent();
    if (finalMenus.length) {
      menuSheet.getRange(2, 1, finalMenus.length, 2).setValues(finalMenus.map(function(menu) {
        return [menu.name, Number(menu.sellingPrice || 0)];
      }));
      const menuFormulas = finalMenus.map(function(_, index) {
        const row = index + 2;
        return [
          '=IF(A' + row + '="";"";SUMIF(Resep_Detail!$A:$A;A' + row + ';Resep_Detail!$F:$F))',
          '=IF(A' + row + '="";"";B' + row + '-C' + row + ')',
          '=IF(OR(A' + row + '="";B' + row + '=0);"";D' + row + '/B' + row + ')'
        ];
      });
      menuSheet.getRange(2, 3, menuFormulas.length, 3).setFormulas(menuFormulas);
    }

    SpreadsheetApp.flush();
    return jsonResponse({
      ok: true,
      masterCount: masterRows.length,
      recipeCount: recipeRows.length,
      menuCount: finalMenus.length,
      syncedAt: new Date().toISOString()
    });
  } finally {
    lock.releaseLock();
  }
}

function pullPrices() {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(MASTER_SHEET);
  const values = sheet.getDataRange().getValues();
  const masterIngredients = values.slice(1)
    .filter(function(row) { return row[1]; })
    .map(function(row) {
      return { name: row[1], unit: row[2], unitPrice: Number(row[3] || 0) };
    });
  return jsonResponse({ ok: true, masterIngredients: masterIngredients });
}

function readExistingMasters(sheet) {
  const values = sheet.getDataRange().getValues();
  const byName = {};
  let maxCode = 0;
  const rows = values.slice(1).filter(function(row) { return row[1]; }).map(function(row) {
    const normalized = [row[0], row[1], row[2], Number(row[3] || 0), row[4], row[5] || "", row[6] || ""];
    byName[normalizeName(row[1])] = {
      code: row[0],
      stockMinimum: row[4],
      supplier: row[5] || "",
      note: row[6] || ""
    };
    const match = String(row[0] || "").match(/^B(\d+)$/);
    if (match) maxCode = Math.max(maxCode, Number(match[1]));
    return normalized;
  });
  return { rows: rows, byName: byName, nextCode: maxCode + 1 };
}

function defaultStockMinimum(unit) {
  if (unit === "gram" || unit === "ml") return 1000;
  if (unit === "pcs" || unit === "lembar" || unit === "botol") return 50;
  return 10;
}

function normalizeName(value) {
  return String(value || "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

function jsonResponse(data) {
  return ContentService
    .createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}
