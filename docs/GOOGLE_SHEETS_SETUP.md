# Save website leads to your Google Sheet

Do steps 1–3 signed in to the **Gmail account that should own the leads** (tctravelsmysore@gmail.com). It does not
need to be the account that owns the website or GitHub. The website only receives the
link from step 3; it never gets that account's password or access to its files.

Tip: if several Google accounts are signed in to your browser, use an Incognito window
with only the leads account. Apps Script often fails when accounts are mixed.

## 1. Create the sheet

1. Open <https://sheets.new> and give the sheet any name, e.g. `TC Travels Leads`.
2. Open **Extensions → Apps Script**.

## 2. Add the script

1. Delete the code shown there, paste all of [`google-apps-script/Code.gs`](../google-apps-script/Code.gs), and click **Save**.
2. In the toolbar, choose the function **setupLeadsSheet** and click **Run**.
3. Google asks for permission. Choose the leads account and allow it. Because this is your own
   private script, Google may say it is not verified: choose **Advanced → Go to (project name)**.
4. Go back to the sheet. There is now a **Leads** tab with 24 column headings.

## 3. Publish it and copy the link

1. Click **Deploy → New deployment**, then the gear icon → **Web app**.
2. Set **Execute as** to `Me` and **Who has access** to `Anyone`.
   (`Anyone with a Google account` will not work: customers are not signed in.)
3. Click **Deploy** and copy the **Web app URL**. It ends in `/exec`.
4. Open that URL in a new tab. It should show `"success":true`.

`Anyone` only lets the website **add** leads. Nobody can read your sheet with this link.

## 4. Connect the website

1. Paste the URL into `DEFAULT_GOOGLE_SCRIPT_URL` in `src/config/siteConfig.ts`.
2. Build and publish (PowerShell):

   ```powershell
   $env:VITE_BASE_PATH='/tctravles/'; npm run build; node scripts/sync-gh-pages-root.mjs
   ```

3. Commit and push to `main`.

## 5. Test

Submit one enquiry on the live website. It should show a `TCT-...` reference, and the same
reference should appear as the top row in the **Leads** tab (newest lead first). Delete the test row afterwards.

## Changing the script later

Saving is not enough. Use **Deploy → Manage deployments → Edit (pencil) → Version: New version → Deploy**.
This keeps the same URL. A *new deployment* creates a different URL and the website must be updated.

## What gets saved

Enquiry ID, Enquiry Date, Customer Name, Phone Number, WhatsApp Number, Email, Travel Type,
Vehicle Type, Driver Required, Pickup Location, Destination, Start Date, Return Date, Passengers,
Package Name, Additional Requirements, Lead Source, Booking Status, Follow-up Date,
Landing Page URL, UTM Source, UTM Medium, UTM Campaign, Device Category.

Only the enquiry form saves leads. People who tap a WhatsApp or Call button directly are not recorded.
Do not reorder or delete columns; add your own columns after the last one.
