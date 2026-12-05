LUNU MIRISA WEBSITE (by Shinen)
Pages: index.html, menu.html, reservations.html, branches.html, about.html. No build step.
Host on GitHub Pages: upload everything in this folder. Open index.html locally to preview.

EDIT js/data.js: WA (real WhatsApp number), branches (addresses, phones, hours), MENU (real prices, spice level).
Prices in the file are SAMPLES. Photos are loaded from lunumirisa.lk for the demo; swap in real photos before launch.
Optional: save an AI/real photo as assets/kitchen.jpg and it appears behind the big band on the home page.

RESERVATIONS: the form saves to the same Supabase project as the manager (SB_URL / SB_KEY in js/data.js).
Run supabase-reservations.sql (in the manager zip) once, then bookings show up in the manager under New order > Reservations.
