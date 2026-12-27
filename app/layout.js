import "./globals.css";

export const metadata = {
  title: "Ooru — Pure South Indian Kitchen",
  description:
    "A little taste of home, wherever you are. Explore Ooru's South Indian menu and order on WhatsApp or call 9082125124.",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#5a1a0d",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
