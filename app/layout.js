import "./globals.css";

export const metadata = {
  title: "Travora | Compare more. Travel better.",
  description:
    "Discover and compare holiday packages from travel operators. Find a trip that fits your budget with Travora.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
