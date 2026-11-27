import "../src/index.css";
import type { Metadata, Viewport } from "next";

export const metadata: Metadata = {
  title: "Marlon Palacios Moreno - Portafolio",
  description:
    "Portafolio de Marlon Palacios Moreno, aprendiz de desarrollo de software (ADSO) del SENA en Colombia.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
