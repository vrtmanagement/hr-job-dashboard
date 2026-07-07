import { Manrope } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

export const metadata = {
  title: "VRT | Careers — Job Application",
  description: "Apply to join VRT — complete the screening form to start your application.",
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
        className={`${manrope.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
