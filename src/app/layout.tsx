import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Melbourne Live-Traffic Commute Optimiser",
  description:
    "Demo-mode commute route, departure, toll, fuel, cost and reliability comparison for Melbourne."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-AU">
      <body>{children}</body>
    </html>
  );
}
