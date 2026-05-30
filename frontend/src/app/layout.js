import { Mona_Sans } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import { CartProvider } from "@/Context/CartContext";
import { UserProvider } from "@/Context/UserContext";

// 1. Set up Mona Sans (Universal)
const monaSans = Mona_Sans({
  subsets: ["latin"],
  variable: "--font-mona-sans",
  weight: ["200", "300", "400", "500", "600", "700", "800", "900"],
});

// 2. Set up GT Super Display (Local)
const gtSuper = localFont({
  src: "../../public/fonts/GT Super Display Regular.otf",
  variable: "--font-gt-super",
  weight: "400",
  style: "normal",
});

export const metadata = {
  title: "Passione",
  description: "Jewelry",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${monaSans.variable} ${gtSuper.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans">
        <UserProvider>
          <CartProvider>{children}</CartProvider>
        </UserProvider>
      </body>
    </html>
  );
}