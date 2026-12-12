import "./globals.css";

export const metadata = {
  title: "Mohammad Rehan | German Language Trainer",
  description:
    "Mohammad Rehan — German Language Trainer. Explore German language skills, teaching approach and professional experience.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
