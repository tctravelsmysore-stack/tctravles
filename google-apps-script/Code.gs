/**
 * TC Travels – Customer Leads (Google Apps Script Web App)
 *
 * Spreadsheet Name: TC Travels – Customer Leads
 * Sheet Tab Name: Leads
 *
 * Deploy as Web App:
 *   Execute as: Me
 *   Who has access: Anyone
 */

var SHEET_TAB_NAME = 'Leads';
var SPREADSHEET_TITLE = 'TC Travels – Customer Leads';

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
  'Journey Start Date',
  'Return Date',
  'Number of Passengers',
  'Package Name',
  'Additional Requirements',
  'Lead Source',
  'Booking Status',
  'Follow-up Date',
];

function doGet() {
  return jsonResponse({
    success: true,
    service: 'TC Travels Lead Capture Endpoint',
    spreadsheet: SPREADSHEET_TITLE,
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

    // Basic spam protection (honeypot must remain blank)
    if (payload.websiteTrap && String(payload.websiteTrap).trim() !== '') {
      return jsonResponse({ success: false, message: 'Spam submission rejected.' });
    }

    // Validate required fields
    var customerName = sanitizeCell(payload.customerName);
    var phone = normalizePhone(payload.phoneNumber);
    var whatsapp = normalizePhone(payload.whatsappNumber);
    var pickup = sanitizeCell(payload.pickupLocation);
    var destination = sanitizeCell(payload.destination);
    var startDate = sanitizeCell(payload.journeyStartDate);

    if (customerName.length < 2) {
      return jsonResponse({ success: false, message: 'Valid customer name is required.' });
    }
    if (!isValidPhone(phone) || !isValidPhone(whatsapp)) {
      return jsonResponse({ success: false, message: 'Valid phone and WhatsApp numbers are required.' });
    }
    if (!pickup || !destination || !startDate) {
      return jsonResponse({
        success: false,
        message: 'Pickup location, destination, and journey start date are required.',
      });
    }

    var sheet = getOrCreateLeadsSheet();

    // Prevent accidental duplicate submissions within 10 minutes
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
    var enquiryDate =
      Utilities.formatDate(new Date(), 'Asia/Kolkata', 'dd-MMM-yyyy hh:mm:ss a') + ' IST';

    var row = [
      enquiryId,
      enquiryDate,
      customerName,
      phone,
      whatsapp,
      sanitizeCell(payload.email),
      sanitizeCell(payload.travelType),
      sanitizeCell(payload.vehicleType),
      sanitizeCell(payload.driverRequired) || 'Yes',
      pickup,
      destination,
      startDate,
      sanitizeCell(payload.returnDate),
      sanitizeCell(payload.passengers),
      sanitizeCell(payload.packageName),
      sanitizeCell(payload.additionalRequirements),
      sanitizeCell(payload.leadSource) || 'Website',
      'New Lead',
      '',
    ];

    sheet.appendRow(row);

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

function getOrCreateLeadsSheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  if (ss.getName() !== SPREADSHEET_TITLE) {
    ss.rename(SPREADSHEET_TITLE);
  }

  var sheet = ss.getSheetByName(SHEET_TAB_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_TAB_NAME);
  }

  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    var headerRange = sheet.getRange(1, 1, 1, HEADERS.length);
    headerRange
      .setBackground('#0F3D3E')
      .setFontColor('#FFFFFF')
      .setFontWeight('bold')
      .setVerticalAlignment('middle');
    sheet.setFrozenRows(1);
    sheet.getRange(1, 1, 1, HEADERS.length).createFilter();
    sheet.autoResizeColumns(1, HEADERS.length);
  }

  return sheet;
}

function findRecentDuplicate(sheet, phone, destination, startDate) {
  var lastRow = sheet.getLastRow();
  if (lastRow <= 1) return null;

  var startRow = Math.max(2, lastRow - 49);
  var numRows = lastRow - startRow + 1;
  var values = sheet.getRange(startRow, 1, numRows, 12).getValues();
  var nowMs = new Date().getTime();
  var tenMinMs = 10 * 60 * 1000;

  for (var i = values.length - 1; i >= 0; i--) {
    var row = values[i];
    var rowId = String(row[0] || '');
    var rowPhone = normalizePhone(String(row[3] || ''));
    var rowDest = String(row[10] || '').trim().toLowerCase();
    var rowStart = String(row[11] || '').trim();

    if (
      rowPhone === phone &&
      rowDest === destination.toLowerCase() &&
      rowStart === startDate
    ) {
      // Check timestamp proximity if parseable
      var rawDate = String(row[1] || '').replace(' IST', '');
      var parsedMs = Date.parse(rawDate);
      if (!isNaN(parsedMs) && nowMs - parsedMs < tenMinMs) {
        return { enquiryId: rowId };
      }
    }
  }
  return null;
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
  // Prevent formula injection in spreadsheets
  if (/^[=+\-@]/.test(s)) {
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

