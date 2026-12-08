import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Granos App",
  description: "Perito en Granos, Comercialización y Simulador de Proteína",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className="h-full">
      <body className="h-full overflow-hidden bg-neutral-950 text-neutral-100">
        {children}
      </body>
    </html>
  );
}