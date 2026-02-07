import { Signika } from "next/font/google";
import "./globals.css";

const signika = Signika({
  subsets: ["latin"],
  weight: ["300", "500", "700"],
  display: "swap",
});

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${signika.className} antialiased`}>
        {children}
      </body>
    </html>
  );
}
