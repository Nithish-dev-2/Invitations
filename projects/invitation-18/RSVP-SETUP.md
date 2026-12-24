# Saving RSVPs and wedding wishes to a Google Sheet

Takes about 5 minutes. Once done, every RSVP and every guestbook wish is saved to your sheet, and the wishes show on the site for all guests.

1. Create a new Google Sheet (for example "Clint & Cynthy – Wedding"). Add two tabs:
   - **RSVP**, with row 1: `Submitted At | Name | Attending | Guests`
   - **Wishes**, with row 1: `Submitted At | Name | Message`
2. In the sheet, open **Extensions → Apps Script**, delete what is there, and paste:

   ```js
   function doPost(e) {
     const ss = SpreadsheetApp.getActiveSpreadsheet();
     const d = JSON.parse(e.postData.contents);
     const at = new Date(d.submittedAt);
     if (d.type === 'wish') {
       ss.getSheetByName('Wishes').appendRow([at, d.name, d.message]);
     } else {
       ss.getSheetByName('RSVP').appendRow([at, d.name, d.attending, d.guests]);
     }
     return ContentService.createTextOutput('ok');
   }

   // The site reads the guestbook back from here
   function doGet(e) {
     const rows = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Wishes').getDataRange().getValues().slice(1);
     const wishes = rows
       .filter((r) => r[1] && r[2])
       .map((r) => ({ submittedAt: new Date(r[0]).toISOString(), name: String(r[1]), message: String(r[2]) }))
       .reverse();
     return ContentService.createTextOutput(JSON.stringify(wishes)).setMimeType(ContentService.MimeType.JSON);
   }
   ```

   To hide a wish from the site, delete its row in the **Wishes** tab.

3. Click **Deploy → New deployment**, choose type **Web app**, set
   **Execute as: Me** and **Who has access: Anyone**, then **Deploy** and allow the permissions.
4. Copy the **Web app URL** (it ends in `/exec`).
5. Paste it into `src/weddingDetails.ts`:

   ```ts
   export const RSVP = { endpoint: 'https://script.google.com/macros/s/…/exec' };
   ```

6. Rebuild (`npm run build`), then send yourself a test RSVP and a test wish. Both should appear in the sheet, and the wish should appear on the site after a refresh.
