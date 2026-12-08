/**
 * Google Apps Script — Backend Google Sheets untuk Portal Ujian PKL Dooren'z Percetakan Samarinda
 *
 * Cara Pasang:
 * 1. Buka Google Sheets baru (https://sheets.new) lalu beri nama misal: "Data Ujian PKL Doorenz".
 * 2. Klik menu Extensions (Ekstensi) -> Apps Script.
 * 3. Hapus isi editor bawaan, lalu tempel (paste) seluruh kode ini dan klik Save.
 * 4. Klik Deploy -> New deployment -> pilih Type: Web app.
 *    - Execute as: Me (Saya)
 *    - Who has access: Anyone (Siapa saja)
 * 5. Klik Deploy -> Authorize access (izinkan akses ke Google Sheets), lalu salin Web app URL (/exec).
 * 6. Tempel URL tersebut ke variabel GOOGLE_SCRIPT_URL di file app.js lalu push ke GitHub/Vercel.
 */

const SHEET_RESULTS = "HasilUjian";
const SHEET_ACCOUNTS = "AkunPKL";
const SHEET_PENILAIAN = "PenilaianPKL";

const HEADERS_RESULTS = [
  "id", "username", "name", "school", "correct", "total", "score", "violations", "duration", "status", "finishedAt"
];
const HEADERS_ACCOUNTS = ["username", "password", "name", "school"];
const HEADERS_PENILAIAN = [
  "id", "username", "name", "school",
  "soft_skill", "norma_pos_k3lh", "kompetensi_teknis", "alur_bisnis", "kedisiplinan", "ketelitian",
  "score_ujian", "nilai_akhir", "predikat",
  "sakit", "izin", "alpa", "deskripsi", "updatedAt", "total_hari"
];

function doGet(e) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const resSheet = getOrCreateSheet_(ss, SHEET_RESULTS, HEADERS_RESULTS);
  const accSheet = getOrCreateSheet_(ss, SHEET_ACCOUNTS, HEADERS_ACCOUNTS);
  const penSheet = getOrCreateSheet_(ss, SHEET_PENILAIAN, HEADERS_PENILAIAN);

  return jsonResponse_({
    ok: true,
    results: sheetToObjects_(resSheet, HEADERS_RESULTS).reverse(),
    accounts: sheetToObjects_(accSheet, HEADERS_ACCOUNTS),
    penilaian: sheetToObjects_(penSheet, HEADERS_PENILAIAN)
  });
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const payload = JSON.parse((e.postData && e.postData.contents) || "{}");
    const action = payload.action || "";
    const ss = SpreadsheetApp.getActiveSpreadsheet();

    if (action === "saveResult" && payload.entry) {
      const sheet = getOrCreateSheet_(ss, SHEET_RESULTS, HEADERS_RESULTS);
      const r = payload.entry;
      upsertRowByCol_(sheet, 1, String(r.id || ""), [
        String(r.id || ""),
        String(r.username || ""),
        String(r.name || ""),
        String(r.school || ""),
        Number(r.correct || 0),
        Number(r.total || 0),
        Number(r.score || 0),
        Number(r.violations || 0),
        String(r.duration || "00:00"),
        String(r.status || ""),
        String(r.finishedAt || "")
      ]);
      return jsonResponse_({ ok: true });
    }

    if (action === "deleteResult" && payload.id) {
      const sheet = getOrCreateSheet_(ss, SHEET_RESULTS, HEADERS_RESULTS);
      deleteRowsByCol_(sheet, 1, String(payload.id));
      return jsonResponse_({ ok: true });
    }

    if (action === "clearResults") {
      const sheet = getOrCreateSheet_(ss, SHEET_RESULTS, HEADERS_RESULTS);
      const lastRow = sheet.getLastRow();
      if (lastRow > 1) sheet.deleteRows(2, lastRow - 1);
      return jsonResponse_({ ok: true });
    }

    if (action === "addAccount" && payload.account) {
      const sheet = getOrCreateSheet_(ss, SHEET_ACCOUNTS, HEADERS_ACCOUNTS);
      const a = payload.account;
      upsertRowByCol_(sheet, 1, String(a.username || "").toLowerCase(), [
        String(a.username || "").toLowerCase(),
        String(a.password || ""),
        String(a.name || ""),
        String(a.school || "")
      ]);
      return jsonResponse_({ ok: true });
    }

    if (action === "deleteAccount" && payload.username) {
      const sheet = getOrCreateSheet_(ss, SHEET_ACCOUNTS, HEADERS_ACCOUNTS);
      deleteRowsByCol_(sheet, 1, String(payload.username).toLowerCase());
      return jsonResponse_({ ok: true });
    }

    if (action === "savePenilaian" && (payload.penilaian || payload.username)) {
      const sheet = getOrCreateSheet_(ss, SHEET_PENILAIAN, HEADERS_PENILAIAN);
      const p = payload.penilaian || payload;
      const uname = String(p.username || "").toLowerCase();
      upsertRowByCol_(sheet, 2, uname, [
        String(p.id || Date.now()),
        uname,
        String(p.name || ""),
        String(p.school || ""),
        Number(p.soft_skill || 0),
        Number(p.norma_pos_k3lh || 0),
        Number(p.kompetensi_teknis || 0),
        Number(p.alur_bisnis || 0),
        Number(p.kedisiplinan || 0),
        Number(p.ketelitian || 0),
        Number(p.score_ujian || 0),
        Number(p.nilai_akhir || 0),
        String(p.predikat || ""),
        Number(p.sakit || 0),
        Number(p.izin || 0),
        Number(p.alpa || 0),
        String(p.deskripsi || ""),
        String(p.updatedAt || new Date().toLocaleString("id-ID")),
        Number(p.total_hari || 0)
      ]);
      return jsonResponse_({ ok: true });
    }

    if (action === "deletePenilaian" && payload.username) {
      const sheet = getOrCreateSheet_(ss, SHEET_PENILAIAN, HEADERS_PENILAIAN);
      deleteRowsByCol_(sheet, 2, String(payload.username).toLowerCase());
      return jsonResponse_({ ok: true });
    }

    return jsonResponse_({ ok: false, error: "Unknown action" });
  } finally {
    lock.releaseLock();
  }
}

function getOrCreateSheet_(ss, name, headers) {
  let sheet = ss.getSheetByName(name);
  if (!sheet) {
    sheet = ss.insertSheet(name);
    sheet.appendRow(headers);
    sheet.getRange(1, 1, 1, headers.length).setFontWeight("bold");
  } else if (sheet.getLastRow() === 0) {
    sheet.appendRow(headers);
    sheet.getRange(1, 1, 1, headers.length).setFontWeight("bold");
  } else if (sheet.getLastColumn() < headers.length) {
    sheet.getRange(1, 1, 1, headers.length).setValues([headers]).setFontWeight("bold");
  }
  return sheet;
}

function sheetToObjects_(sheet, headers) {
  const lastRow = sheet.getLastRow();
  if (lastRow <= 1) return [];
  const rows = sheet.getRange(2, 1, lastRow - 1, headers.length).getValues();
  return rows
    .filter((row) => String(row[0]).trim() !== "")
    .map((row) => {
      const obj = {};
      headers.forEach((h, i) => {
        obj[h] = row[i];
      });
      return obj;
    });
}

function upsertRowByCol_(sheet, colIndex, key, values) {
  const lastRow = sheet.getLastRow();
  if (lastRow > 1) {
    const keys = sheet.getRange(2, colIndex, lastRow - 1, 1).getValues();
    for (let i = 0; i < keys.length; i += 1) {
      if (String(keys[i][0]).toLowerCase() === key.toLowerCase()) {
        sheet.getRange(i + 2, 1, 1, values.length).setValues([values]);
        return;
      }
    }
  }
  sheet.appendRow(values);
}

function deleteRowsByCol_(sheet, colIndex, key) {
  const lastRow = sheet.getLastRow();
  if (lastRow <= 1) return;
  const keys = sheet.getRange(2, colIndex, lastRow - 1, 1).getValues();
  for (let i = keys.length - 1; i >= 0; i -= 1) {
    if (String(keys[i][0]).toLowerCase() === key.toLowerCase()) {
      sheet.deleteRow(i + 2);
    }
  }
}

function jsonResponse_(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
