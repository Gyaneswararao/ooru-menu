// Generates QR codes (PNG + SVG) for your deployed menu URL.
// Usage:  npm run qr -- https://your-menu-url.vercel.app
import QRCode from "qrcode";
import { mkdirSync } from "node:fs";

const url = process.argv[2];
if (!url || !/^https?:\/\//.test(url)) {
  console.error("Usage: npm run qr -- https://your-deployed-menu-url");
  process.exit(1);
}

mkdirSync("qr", { recursive: true });
const opts = { errorCorrectionLevel: "H", margin: 2, color: { dark: "#5a1a0d", light: "#fbeed4" } };

await QRCode.toFile("qr/ooru-menu-qr.png", url, { ...opts, width: 1200 });
await QRCode.toFile("qr/ooru-menu-qr.svg", url, { ...opts, type: "svg" });
console.log("Done. Print-ready files:\n  qr/ooru-menu-qr.png (1200px)\n  qr/ooru-menu-qr.svg (vector, for large prints)\nPoints to:", url);
