import type { Metadata } from "next";
import { Orbitron, Space_Grotesk } from "next/font/google";
import "@/app/globals.css";
import Navbar from "@/components/Navbar/Navbar";


const orbitron = Orbitron({ 
  subsets: ["latin"], 
  variable: "--fonte-titulo", 
});
const spaceGrotesk = Space_Grotesk({ 
  subsets: ["latin"], 
  variable: "--fonte-texto" ,
});

export const metadata: Metadata = {
  title: "JOHN",
  description: "portfolio-john-fideles",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-br" className={`${spaceGrotesk.variable} ${orbitron.variable}`}>
      <body>
        <main>

        {children}
        </main>
        <Navbar />
      </body>
    </html>
  );
}
