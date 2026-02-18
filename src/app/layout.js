import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "vrt | screening form",
  description: "VRT screening form",
  icons: [
    { rel: "icon", url: "/tabicon.svg" },
    { rel: "apple-touch-icon", url: "/tabicon.svg" },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/tabicon.svg" />
        <link rel="apple-touch-icon" href="/tabicon.svg" />
        <link rel="shortcut icon" href="/tabicon.svg" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
