import { Bodoni_Moda, Inter } from "next/font/google";
import SmoothScroll from "@/components/SmoothScroll";
import "./globals.css";

const serif = Bodoni_Moda({
  subsets: ["latin"],
  style: ["normal", "italic"],
  weight: ["400", "500"],
  variable: "--font-serif",
  display: "swap",
});
const sans = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap" });

export const metadata = {
  title: "Raj Interior Buildac Pvt. Ltd. | Construction, Interiors & Development Since 2005",
  description:
    "Construction, interior design & execution, building development, renovation and collaboration projects — Raj Interior Buildac Pvt. Ltd., established 2005.",
};

export const viewport = { themeColor: "#f4f3f0" };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body>
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
