import "./globals.css";

export const metadata = { title: "Funding alerts", description: "New private raises from SEC Form D filings, from FoxAPIs." };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
