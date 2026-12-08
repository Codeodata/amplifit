import type { Metadata } from "next";
import { Barlow, Barlow_Condensed, Great_Vibes } from "next/font/google";
import "./globals.css";

// Autoalojadas por next/font (sin pedidos a Google, sin salto de layout).
// Solo los pesos que la app usa de verdad.
const barlow = Barlow({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-barlow",
  display: "swap",
});
// Fuente manuscrita disponible para detalles de marca.
const greatVibes = Great_Vibes({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-great-vibes",
  display: "swap",
});
const barlowCondensed = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-barlow-condensed",
  display: "swap",
});

export const metadata: Metadata = {
  title: "AmpliFit — AI coaching for personal trainers",
  description: "Gestión de entrenamiento con IA: rutinas, planes y seguimiento para entrenadores y alumnos.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" suppressHydrationWarning className={`${barlow.variable} ${barlowCondensed.variable} ${greatVibes.variable}`}>
      <head>
        {/* Prevent flash of wrong theme */}
        <script dangerouslySetInnerHTML={{ __html: `try{var t=localStorage.getItem('theme')||'dark';document.documentElement.setAttribute('data-theme',t);}catch(e){}` }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
