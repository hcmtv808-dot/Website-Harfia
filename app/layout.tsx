import type { Metadata } from "next";
import "./globals.css";
import HarfiaAudioProvider from "./harfia-audio";
export const metadata: Metadata = {
 title: "Harfia Machinery | Pertanian & Perkebunan Indonesia",
 description: "Harfia, merek Indonesia untuk mekanisasi pertanian dan perkebunan yang andal dan ekonomis. Kenali mesin, dukungan purnajual, visi-misi, dan Harfia Sahabat Petani.",
 icons: { icon: "/favicon.svg", shortcut: "/favicon.svg" },
};
export default function RootLayout({children}:Readonly<{children:React.ReactNode}>){return <html lang="id"><body><HarfiaAudioProvider>{children}</HarfiaAudioProvider></body></html>}
