import { Manrope } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

export const metadata = {
  title: "VRT Careers | Job Application",
  description: "Apply to join VRT Management Group — complete the screening form to start your application.",
  icons: [
    { rel: "icon", url: "/vrt-logo.png" },
    { rel: "apple-touch-icon", url: "/vrt-logo.png" },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/vrt-logo.png" />
        <link rel="apple-touch-icon" href="/vrt-logo.png" />
        <link rel="shortcut icon" href="/vrt-logo.png" />
      </head>
      <body className={`${manrope.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
