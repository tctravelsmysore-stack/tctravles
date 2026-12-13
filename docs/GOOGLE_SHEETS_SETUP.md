# Google Sheets & Apps Script Setup Guide – TC Travels

This guide connects your TC Travels website booking forms directly to a Google Sheet named **TC Travels – Customer Leads** without exposing any Google credentials or API keys in the frontend.

---

## Step 1: Create the Google Sheet

1. Sign in to Google Drive with your TC Travels Google account.
2. Create a new Google Sheet and name it:
   **TC Travels – Customer Leads**
3. You do **not** need to type headers manually—the Apps Script will automatically create a styled, frozen, filter-enabled `Leads` tab with all 19 columns on the first enquiry:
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
   12. `Journey Start Date`
   13. `Return Date`
   14. `Number of Passengers`
   15. `Package Name`
   16. `Additional Requirements`
   17. `Lead Source`
   18. `Booking Status` (initialized to `"New Lead"`)
   19. `Follow-up Date`

---

## Step 2: Add the Google Apps Script

1. Inside your **TC Travels – Customer Leads** spreadsheet, click **Extensions → Apps Script**.
2. Delete any default `myFunction()` code in `Code.gs`.
3. Copy the entire contents of `google-apps-script/Code.gs` from this project and paste it into the Apps Script editor.
4. Click **Save** (Ctrl+S) and name the Apps Script project **TC Travels Lead Handler**.

---

## Step 3: Deploy as a Web App

1. In the Apps Script editor, click **Deploy → New deployment**.
2. Click the gear icon next to **Select type** and choose **Web app**.
3. Fill in:
   - **Description**: `TC Travels Website Lead Collector v1`
   - **Execute as**: `Me` (your Google account)
   - **Who has access**: `Anyone` *(required so website visitors can submit enquiries without logging into Google)*
4. Click **Deploy**.
5. Google will ask you to authorize the script:
   - Click **Authorize access** → choose your Google account.
   - If you see *"Google hasn't verified this app"*, click **Advanced → Go to TC Travels Lead Handler (unsafe)** → **Allow**.
6. Copy the generated **Web app URL** (looks like `https://script.google.com/macros/s/.../exec`).

---

## Step 4: Connect the Website

1. In the project root, copy `.env.example` to `.env`:
   ```env
   VITE_SITE_URL=https://your-domain.com
   VITE_GOOGLE_SCRIPT_URL=https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec
   ```
2. If deploying on Vercel, Netlify, or Cloudflare Pages, add `VITE_GOOGLE_SCRIPT_URL` and `VITE_SITE_URL` in your hosting dashboard's **Environment Variables** and redeploy.

---

## Step 5: Verify the Connection

1. Open your Web App URL directly in a browser tab. You should see JSON output:
   `{"success":true,"service":"TC Travels Lead Capture Endpoint",...}`
2. Submit a test enquiry on your live website's Booking Enquiry form.
3. Confirm:
   - A new `Leads` tab appears in **TC Travels – Customer Leads** with a new row and `Booking Status = New Lead`.
   - The website displays your `TCT-...` Enquiry ID and opens WhatsApp with pre-filled details.

---

## Security & Maintenance Notes

- Never commit `.env` with private keys; the Web App URL only accepts `POST` lead rows and never exposes existing customer rows (`doGet` only returns a status message).
- Built-in safeguards: `LockService` prevents concurrent row corruption, formula characters (`=`, `+`, `-`, `@`) are neutralized, honeypot bots are rejected, and duplicate submissions from the same phone/destination/date within 10 minutes are blocked.
- Whenever you edit `Code.gs` in the future, always click **Deploy → Manage deployments → Edit (pencil) → New version → Deploy** so changes go live.

