/**
 * TC Travels – Customer Leads (Google Apps Script Web App)
 *
 * Install this inside the Google account that should OWN the leads. The website
 * only needs the deployed Web App URL; it never gets access to that account.
 * The spreadsheet can have any name. Leads go to a tab named: Leads
 *
 * Supports:
 *   1. Bound spreadsheet (Extensions -> Apps Script inside your Google Sheet) OR
 *   2. Explicit SPREADSHEET_ID stored in Script Properties (Project Settings -> Script Properties)
 *
 * Deploy as Web App:
 *   Execute as: Me
 *   Who has access: Anyone
 */

var SHEET_TAB_NAME = 'Leads';
var TIME_ZONE = 'Asia/Kolkata';
var DATE_FORMAT = 'dd-mmm-yyyy hh:mm am/pm';

var HEADERS = [
  'Enquiry ID',
  'Enquiry Date',
  'Customer Name',
  'Phone Number',
  'WhatsApp Number',
  'Email',
  'Travel Type',
  'Vehicle Type',
  'Driver Required',
  'Pickup Location',
  'Destination',
  'Start Date',
  'Return Date',
  'Passengers',
  'Package Name',
  'Additional Requirements',
  'Lead Source',
  'Booking Status',
  'Follow-up Date',
  'Landing Page URL',
  'UTM Source',
  'UTM Medium',
  'UTM Campaign',
  'Device Category',
];

/**
 * Run this once from the Apps Script editor (select it, then click Run).
 * It asks for permission and creates the Leads tab with its header row.
 * Safe to run again: it turns old text dates into real dates and puts the newest lead first.
 */
function setupLeadsSheet() {
  var sheet = getOrCreateLeadsSheet();
  sheet.getParent().setSpreadsheetTimeZone(TIME_ZONE);

  var rows = sheet.getLastRow() - 1;
  if (rows > 0) {
    var dateCells = sheet.getRange(2, 2, rows, 1);
    var dates = dateCells.getValues().map(function (cell) {
      var ms = parseEnquiryDateMs(cell[0]);
      return [isNaN(ms) ? cell[0] : new Date(ms)];
    });
    dateCells.setValues(dates).setNumberFormat(DATE_FORMAT);
    sheet.getRange(2, 1, rows, sheet.getLastColumn()).sort({ column: 2, ascending: false });
  }
  Logger.log('Ready. Leads will be saved to the "' + sheet.getName() + '" tab.');
}

function doGet() {
  return jsonResponse({
    success: true,
    service: 'TC Travels Lead Capture Endpoint',
    version: 3,
    columns: HEADERS.length,
    timestamp: new Date().toISOString(),
  });
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(15000);
  } catch (lockErr) {
    return jsonResponse({
      success: false,
      message: 'Server busy saving another enquiry. Please retry in a few seconds.',
    });
  }

  try {
    if (!e || !e.postData || !e.postData.contents) {
      return jsonResponse({ success: false, message: 'Empty request payload.' });
    }

    var payload = JSON.parse(e.postData.contents);

    // 1. Honeypot spam protection
    if (payload.websiteTrap && String(payload.websiteTrap).trim() !== '') {
      return jsonResponse({ success: false, message: 'Spam submission rejected.' });
    }

    // 2. Validate required fields & enforce No Self-Drive policy
    var customerName = sanitizeCell(payload.customerName);
    var phone = normalizePhone(payload.phoneNumber);
    var whatsapp = normalizePhone(payload.whatsappNumber) || phone;
    var pickup = sanitizeCell(payload.pickupLocation);
    var destination = sanitizeCell(payload.destination);
    var startDate = sanitizeCell(payload.journeyStartDate);
    var returnDate = sanitizeCell(payload.returnDate);
    var driverPolicy = sanitizeCell(payload.driverRequired);

    if (customerName.length < 2) {
      return jsonResponse({ success: false, message: 'Valid customer name is required.' });
    }
    if (!isValidPhone(phone) || !isValidPhone(whatsapp)) {
      return jsonResponse({ success: false, message: 'Valid phone and WhatsApp numbers are required.' });
    }
    // Trip details are optional: the website popup only asks for a name and number.
    if (returnDate && startDate && returnDate < startDate) {
      return jsonResponse({
        success: false,
        message: 'Return date cannot be earlier than the starting date.',
      });
    }
    if (driverPolicy.toLowerCase() === 'no') {
      return jsonResponse({
        success: false,
        message: 'TC Travels does not offer self-drive rentals. All vehicles include a driver.',
      });
    }

    // 3. Per-phone rate limiting (max 3 submissions per 5 minutes)
    var cache = CacheService.getScriptCache();
    var rateKey = 'rate_' + phone;
    var recentHits = Number(cache.get(rateKey) || '0');
    if (recentHits >= 3) {
      return jsonResponse({
        success: false,
        message: 'Too many enquiries submitted briefly. Please wait a few minutes or message us on WhatsApp.',
      });
    }

    var sheet = getOrCreateLeadsSheet();

    // 4. Duplicate submission check within 10 minutes
    var duplicateInfo = findRecentDuplicate(sheet, phone, destination, startDate);
    if (duplicateInfo) {
      return jsonResponse({
        success: false,
        isDuplicate: true,
        enquiryId: duplicateInfo.enquiryId,
        message:
          'Duplicate enquiry detected (Ref: ' +
          duplicateInfo.enquiryId +
          '). Please continue on WhatsApp or update your dates.',
      });
    }

    var enquiryId = sanitizeCell(payload.enquiryId) || generateServerEnquiryId();
    var now = new Date();
    var enquiryDate = Utilities.formatDate(now, TIME_ZONE, 'dd-MMM-yyyy hh:mm:ss a') + ' IST';

    var row = [
      enquiryId,
      now,
      customerName,
      phone,
      whatsapp,
      sanitizeCell(payload.email),
      sanitizeCell(payload.travelType),
      sanitizeCell(payload.vehicleType),
      driverPolicy || 'Yes (Chauffeur-Driven — No Self-Drive)',
      pickup,
      destination,
      startDate,
      returnDate,
      sanitizeCell(payload.passengers),
      sanitizeCell(payload.packageName),
      sanitizeCell(payload.additionalRequirements),
      sanitizeCell(payload.leadSource) || 'Website',
      'New Lead',
      '',
      sanitizeCell(payload.landingPageUrl),
      sanitizeCell(payload.utmSource),
      sanitizeCell(payload.utmMedium),
      sanitizeCell(payload.utmCampaign),
      sanitizeCell(payload.deviceCategory),
    ];

    // Newest lead goes to the top, just under the headings.
    sheet.insertRowBefore(2);
    sheet.getRange(2, 1, 1, row.length).setValues([row]);
    sheet.getRange(2, 2).setNumberFormat(DATE_FORMAT);
    SpreadsheetApp.flush();
    cache.put(rateKey, String(recentHits + 1), 300);

    return jsonResponse({
      success: true,
      enquiryId: enquiryId,
      enquiryDate: enquiryDate,
      message: 'Lead saved to Google Sheets.',
    });
  } catch (err) {
    return jsonResponse({
      success: false,
      message: 'Failed to process enquiry: ' + err.message,
    });
  } finally {
    lock.releaseLock();
  }
}

function getTargetSpreadsheet() {
  var scriptProps = PropertiesService.getScriptProperties();
  var configuredId = scriptProps.getProperty('SPREADSHEET_ID');
  if (configuredId && configuredId.trim() !== '') {
    return SpreadsheetApp.openById(configuredId.trim());
  }
  return SpreadsheetApp.getActiveSpreadsheet();
}

function getOrCreateLeadsSheet() {
  var ss = getTargetSpreadsheet();
  if (!ss) {
    throw new Error('No bound spreadsheet found and SPREADSHEET_ID Script Property is not set.');
  }

  var sheet = ss.getSheetByName(SHEET_TAB_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_TAB_NAME);
  }

  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    styleHeaderRow(sheet);
  } else if (sheet.getLastColumn() < HEADERS.length) {
    // Safely append any newly added attribution header columns (20–24) without touching existing rows
    var startCol = sheet.getLastColumn() + 1;
    var extraHeaders = HEADERS.slice(startCol - 1);
    sheet.getRange(1, startCol, 1, extraHeaders.length).setValues([extraHeaders]);
    styleHeaderRow(sheet);
  }

  return sheet;
}

function styleHeaderRow(sheet) {
  var headerRange = sheet.getRange(1, 1, 1, HEADERS.length);
  headerRange
    .setBackground('#32135B')
    .setFontColor('#FFFFFF')
    .setFontWeight('bold')
    .setVerticalAlignment('middle');
  sheet.setFrozenRows(1);
  if (!sheet.getFilter()) {
    sheet.getRange(1, 1, sheet.getMaxRows(), HEADERS.length).createFilter();
  }
}

function findRecentDuplicate(sheet, phone, destination, startDate) {
  var lastRow = sheet.getLastRow();
  if (lastRow <= 1) return null;

  // The newest leads are at the top, so the first 50 rows are enough.
  var values = sheet.getRange(2, 1, Math.min(50, lastRow - 1), 12).getValues();
  var nowMs = new Date().getTime();
  var tenMinMs = 10 * 60 * 1000;

  for (var i = 0; i < values.length; i++) {
    var row = values[i];
    var rowId = String(row[0] || '');
    var rowPhone = normalizePhone(String(row[3] || ''));
    var rowDest = String(row[10] || '').trim().toLowerCase();
    var rowStart = toIsoDate(row[11], sheet);

    if (
      rowPhone === phone &&
      rowDest === destination.toLowerCase() &&
      rowStart === startDate
    ) {
      var savedMs = parseEnquiryDateMs(row[1]);
      if (!isNaN(savedMs) && nowMs - savedMs < tenMinMs) {
        return { enquiryId: rowId };
      }
    }
  }
  return null;
}

/** Sheets converts 'yyyy-MM-dd' text into a Date cell, so convert it back before comparing. */
function toIsoDate(val, sheet) {
  if (val && typeof val.getTime === 'function') {
    var tz = sheet.getParent().getSpreadsheetTimeZone();
    return Utilities.formatDate(val, tz, 'yyyy-MM-dd');
  }
  return String(val || '').trim();
}

/** Reads a real date, or the IST text that older rows used. */
function parseEnquiryDateMs(val) {
  if (val && typeof val.getTime === 'function') return val.getTime();
  try {
    return Utilities.parseDate(
      String(val || '').replace(' IST', ''),
      'Asia/Kolkata',
      'dd-MMM-yyyy hh:mm:ss a',
    ).getTime();
  } catch (err) {
    return NaN;
  }
}

function normalizePhone(val) {
  var digits = String(val || '').replace(/[^\d]/g, '');
  if (digits.length === 12 && digits.indexOf('91') === 0) return digits.slice(2);
  if (digits.length === 11 && digits.indexOf('0') === 0) return digits.slice(1);
  return digits;
}

function isValidPhone(digits) {
  if (!digits || digits.length < 10 || digits.length > 15) return false;
  if (/^(\d)\1{9,}$/.test(digits) || digits === '1234567890') return false;
  if (digits.length === 10) return /^[6-9]\d{9}$/.test(digits);
  return true;
}

function sanitizeCell(val) {
  var s = String(val || '').trim();
  if (/^[=+\-@\t\r]/.test(s)) {
    return "'" + s;
  }
  return s;
}

function generateServerEnquiryId() {
  var d = Utilities.formatDate(new Date(), 'Asia/Kolkata', 'yyMMdd');
  var rand = Math.random().toString(36).substring(2, 6).toUpperCase();
  return 'TCT-' + d + '-' + rand;
}

function jsonResponse(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON,
  );
}
