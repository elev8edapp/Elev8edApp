/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  WAITLIST CONFIGURATION  —  this is the only file you need to edit.
 * ─────────────────────────────────────────────────────────────────────────────
 *
 *  Signups are stored in a Google Form (free, unlimited) whose responses land
 *  in a Google Sheet you own. Visitors never see Google — the form on the site
 *  is fully custom and posts to Google in the background.
 *
 *  SETUP (about 3 minutes):
 *
 *  1. Go to https://forms.new and create a form called "Elev8ed Waitlist".
 *
 *  2. Add exactly two questions, both of type "Short answer":
 *       Question 1 → "Email"
 *       Question 2 → "Device"
 *     Use "Short answer" for BOTH. (A multiple-choice question silently rejects
 *     any answer that doesn't exactly match one of its options.)
 *
 *  3. Click "Responses" → the green Sheets icon to link a spreadsheet.
 *     Every signup will appear there as a row, with a timestamp.
 *
 *  4. Get the FORM_ID: click "Send" → the link (chain) icon → copy the URL.
 *     It looks like:
 *       https://docs.google.com/forms/d/e/1FAIpQLSd.....xyz/viewform
 *                                          ^^^^^^^^^^^^^^^^ this is FORM_ID
 *
 *  5. Get the ENTRY IDs: click the ⋮ menu (top right) → "Get pre-filled link".
 *     Type "test@test.com" in Email and "iOS" in Device, click "Get link",
 *     then "Copy link". The copied URL contains:
 *       ...?usp=pp_url&entry.123456789=test%40test.com&entry.987654321=iOS
 *                      ^^^^^^^^^^^^^^^ email          ^^^^^^^^^^^^^^^ device
 *
 *  6. Paste all three values below and deploy.
 */

export const WAITLIST = {
  /** The long ID from the form's share URL (step 4). */
  formId: '1FAIpQLSek8d2ODJVB3o0UFk73et0egdifPCajnKJPFRiDweF_jA_5ng',

  /** The `entry.NNNNNNN` field names from the pre-filled link (step 5). */
  entries: {
    email: 'entry.747072356',
    device: 'entry.236146705'
  }
};

/** The public iPhone beta. iPhone sign-ups get this link straight after giving their email. */
export const TESTFLIGHT_URL = 'https://testflight.apple.com/join/qNGEcJa9';

/** The two platform choices offered on the site. */
export const DEVICES = ['iOS', 'Android'];

/**
 * True once real values have been pasted in above. Until then the form still
 * works end-to-end in the browser, but nothing is sent anywhere.
 */
export const isWaitlistConfigured =
  !WAITLIST.formId.includes('PASTE') &&
  !WAITLIST.entries.email.includes('PASTE') &&
  !WAITLIST.entries.device.includes('PASTE');
