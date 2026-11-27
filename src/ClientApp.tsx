"use client";

import dynamic from "next/dynamic";

// Todo el sitio corre en el navegador (three.js, GSAP y WebGL), por eso se carga solo del lado del cliente.
const App = dynamic(() => import("./App"), { ssr: false });

export default function ClientApp() {
  return <App />;
}
