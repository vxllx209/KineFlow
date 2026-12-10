import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "KineFlow | Gestión integral para consultas de kinesiología",
  description:
    "Una sola plataforma. Toda la gestión de tu consulta. Agenda, pacientes, fichas clínicas, pagos e inventario en un solo lugar.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body className={`${manrope.variable} min-h-screen bg-bg text-text antialiased`}>
        {children}
      </body>
    </html>
  );
}
