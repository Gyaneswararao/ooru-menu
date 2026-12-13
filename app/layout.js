import "./globals.css";

export const metadata = {
  title: "Ooru | Pure South Indian Kitchen - Menu",
  description:
    "Browse the Ooru menu and order delivery on WhatsApp or call 9082125124.",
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
