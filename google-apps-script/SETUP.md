# Connect the enquiry form to Google Sheets (free, about 15 minutes)

1. Go to sheets.google.com and create a blank sheet named **Pulse Trip Enquiries**. Keep it private.
2. Click **Extensions > Apps Script**.
3. Delete the sample code, paste in everything from `Code.gs`, and click **Save**.
4. Click **Deploy > New deployment**. Click the gear icon, choose **Web app**.
   - Execute as: **Me**
   - Who has access: **Anyone**
5. Click **Deploy**. Approve the permission prompts (Advanced > Go to project > Allow).
6. Copy the **Web app URL** (it starts with `https://script.google.com/macros/s/`).
7. In your GitHub repository, open `js/script.js`, click the pencil (edit), and paste the URL between the quotes after `sheetEndpoint:`. Commit the change.
8. Wait 1 to 2 minutes. Reload the contact page: the button now says **Submit enquiry**. Send a test and check that a row appears in the sheet's **Enquiries** tab.

Notes
- If you edit `Code.gs` later, use **Deploy > Manage deployments > Edit > New version** or the website keeps running the old code.
- "Anyone" access only lets people send enquiries to the script. They cannot read your sheet.
- Do not share the sheet publicly. It holds personal data. Before turning this on, update and legally review the privacy policy.
- Use the **Status** column to track: New, Contacted, Records requested, Hospital review, Quotation, Closed.
- Free Google accounts have daily limits on script runs. This is fine for early volumes, and you can move to a proper form service later.
