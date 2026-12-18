import { Bodoni_Moda, Inter } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import "./globals.css";

const serif = Bodoni_Moda({
  subsets: ["latin"],
  style: ["normal", "italic"],
  weight: ["400", "500"],
  variable: "--font-bodoni",
  display: "swap",
});
const sans = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

export const metadata = {
  title: "RDS Buildtech Pvt. Ltd. | Builders & Contractors in Delhi Since 2005",
  description:
    "Construction, grey structure, interior design, renovation and builder collaboration in Delhi. RDS Buildtech Pvt. Ltd., established 2005. Call +91 88510 52325.",
};

export const viewport = { themeColor: "#f4f3f0" };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
        <Reveal />
      </body>
    </html>
  );
}
