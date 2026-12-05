LUNU MIRISA – demo website (by Shinen)
Open index.html in a browser. No build step. Needs internet only for Google Fonts.

Edit these in the <script> near the bottom of index.html:
  WA    – the restaurant's real WhatsApp number (94XXXXXXXXX)
  BR    – branch addresses, phones, opening hours (Karapitiya has none yet)
  MENU  – dishes, REAL prices and spice level (current prices are samples)
Food photos are hotlinked from lunumirisa.lk for this demo; swap in real photography (put files in assets/ and update the img src values) before launch.
Host free on Netlify / Vercel / GitHub Pages: drag the folder in.

AI-GENERATED PHOTOS (made with Canva in the chat)
Save the three generated images into the assets/ folder with these exact names and the site picks them up automatically:
  assets/spread.jpg   – rice & curry spread (behind the spice picker)
  assets/spices.jpg   – spice flat-lay (behind "From mortar to plate")
  assets/kitchen.jpg  – village kitchen at dusk (the big "Authenticity in every bite" band)
If a file is missing the site falls back to the restaurant's own photos.
