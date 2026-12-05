RESERVATIONS ADDED (Shinen)
New page: reservations.html (4-step booking, live status, saves to Supabase table "reservations").
A "Reserve" link was added to the menu bar, mobile menu, footer and header button on every page.

Edit at the top of the <script> in reservations.html:
  SB_URL / SB_KEY  Supabase project (same one the manager uses)
  WA               WhatsApp number used only if the booking system can't be reached
  OPEN / CLOSE     first and last booking slot (11:00 and 21:30 are assumptions, change to the real hours)
  BR               branch names, addresses, photos

Run supabase-reservations.sql (in the manager zip) once in Supabase before testing.
Upload everything in this folder to GitHub Pages as before.
