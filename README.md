# Ooru digital menu (Next.js)

Mobile-first menu with cart, WhatsApp ordering and call button (9082125124).

## Deploy (free, permanent) on Vercel
1. Create a free account at https://vercel.com and a free GitHub account.
2. Upload this folder to a new GitHub repository (drag and drop works on github.com).
3. In Vercel: Add New > Project > import that repository > Deploy (no settings needed).
4. You get a permanent URL like https://ooru-menu.vercel.app
   (Project Settings > Domains lets you rename it or attach your own domain, e.g. menu.ooru.in).

## Make the QR code
After deploying, run on any computer with Node installed:

    npm install
    npm run qr -- https://YOUR-DEPLOYED-URL

This creates `qr/ooru-menu-qr.png` and `qr/ooru-menu-qr.svg` (use the SVG for large prints).
The QR only encodes the URL, so you can change prices later without reprinting it.

## Change menu / prices / phone number
Edit `lib/menu.js`, commit, and Vercel redeploys automatically.
