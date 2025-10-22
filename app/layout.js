import "./globals.css";

export const metadata = {
  title: "CineStar — Film Reviews",
  description: "Website untuk menilai dan mereview film favoritmu.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
