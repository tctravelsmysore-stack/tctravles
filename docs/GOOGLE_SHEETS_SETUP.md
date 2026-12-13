# Google Sheets & Apps Script Setup Guide – TC Travels

This guide connects your TC Travels website two-step booking forms directly to a Google Sheet named **TC Travels – Customer Leads** (`Leads` tab) with all 24 columns.

---

## Step 1: Create the Google Sheet

1. Sign in to Google Drive with your TC Travels Google account.
2. Create a new Google Sheet and name it:
   **TC Travels – Customer Leads**
3. Leave the sheet blank—the Apps Script automatically creates the `Leads` tab and formats all 24 columns on the first enquiry:
   1. `Enquiry ID`
   2. `Enquiry Date`
   3. `Customer Name`
   4. `Phone Number`
   5. `WhatsApp Number`
   6. `Email`
   7. `Travel Type`
   8. `Vehicle Type`
   9. `Driver Required`
   10. `Pickup Location`
   11. `Destination`
   12. `Start Date`
   13. `Return Date`
   14. `Passengers`
   15. `Package Name`
   16. `Additional Requirements`
   17. `Lead Source`
   18. `Booking Status` (`New Lead`)
   19. `Follow-up Date`
   20. `Landing Page URL`
   21. `UTM Source`
   22. `UTM Medium`
   23. `UTM Campaign`
   24. `Device Category`

---

## Step 2: Add the Google Apps Script

1. Inside **TC Travels – Customer Leads**, open **Extensions → Apps Script**.
2. Replace any starter code in `Code.gs` with the full contents of `google-apps-script/Code.gs`.
3. Optional (Standalone Script Mode): If deploying as a standalone script rather than bound to the sheet, open **Project Settings → Script Properties** and add `SPREADSHEET_ID` with your Google Sheet ID.
4. Click **Save** and name the project **TC Travels Lead Handler**.

---

## Step 3: Deploy as a Web App

1. Click **Deploy → New deployment**.
2. Select type: **Web app**.
3. Configure:
   - **Execute as**: `Me`
   - **Who has access**: `Anyone`
4. Click **Deploy**, authorize access, and copy the **Web app URL** (`https://script.google.com/macros/s/.../exec`).

---

## Step 4: Connect the Live Website (`VITE_GOOGLE_SCRIPT_URL`)

### For GitHub Pages (`tctravelsmysore-stack/tctravles`)
1. Open **GitHub → Settings → Secrets and variables → Actions → Variables**.
2. Add variable:
   - Name: `VITE_GOOGLE_SCRIPT_URL`
   - Value: your copied Apps Script Web App URL
3. Re-run **Actions → Deploy TC Travels to GitHub Pages** (and if using branch deploy, rebuild locally with `VITE_GOOGLE_SCRIPT_URL` set in `.env` and push).

### For Local Development
Copy `.env.example` to `.env` and paste your `VITE_GOOGLE_SCRIPT_URL`.

---

## Step 5: Test & Verify

1. Open your Apps Script Web App URL in a browser tab—confirm it returns `"success": true` and `"columns": 24`.
2. Submit a real test enquiry on the website.
3. Verify a new row appears in **TC Travels – Customer Leads → Leads** with `Booking Status = New Lead` and all 24 columns populated, and verify the website displays your `TCT-...` Enquiry ID before opening WhatsApp.
