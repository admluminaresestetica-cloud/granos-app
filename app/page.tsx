"use client";

import { useState } from "react";

const SECCIONES = [
  {
    id: "perito",
    titulo: "Perito en Granos",
    src: "/perito-granos.html",
  },
  {
    id: "comercializacion",
    titulo: "Comercialización y Examen",
    src: "/comercializacion-examen.html",
  },
  {
    id: "proteina",
    titulo: "Simulador de Proteína",
    src: "/simulador-proteina.html",
  },
  {
    id: "almacenamiento",
    titulo: "Recibo y Almacenamiento",
    src: "/practica-recibo-almacenamiento.html",
  },
  {
    id: "prod-tp1",
    titulo: "Prod. Granaria TP 1",
    src: "/produccion-granaria.html",
  },
  {
    id: "prod-tp2",
    titulo: "Prod. Granaria TP 2",
    src: "/produccion-granaria-tp2.html",
  },
];

export default function HomePage() {
  const [activa, setActiva] = useState(SECCIONES[0].id);
  const seccionActual =
    SECCIONES.find((s) => s.id === activa) ?? SECCIONES[0];

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        width: "100vw",
        height: "100dvh",
        margin: 0,
        padding: 0,
        overflow: "hidden",
        backgroundColor: "#0a0a0a",
        fontFamily: "system-ui, -apple-system, sans-serif",
      }}
    >
      <header
        style={{
          display: "flex",
          alignItems: "center",
          gap: "8px",
          padding: "10px 14px",
          backgroundColor: "#171717",
          borderBottom: "1px solid #262626",
          flexShrink: 0,
          overflowX: "auto",
        }}
      >
        {SECCIONES.map((sec) => {
          const esActiva = sec.id === activa;
          return (
            <button
              key={sec.id}
              type="button"
              onClick={() => setActiva(sec.id)}
              style={{
                padding: "8px 16px",
                borderRadius: "8px",
                border: esActiva ? "1px solid #10b981" : "1px solid #333333",
                backgroundColor: esActiva ? "#059669" : "#262626",
                color: "#ffffff",
                fontSize: "14px",
                fontWeight: 600,
                cursor: "pointer",
                whiteSpace: "nowrap",
              }}
            >
              {sec.titulo}
            </button>
          );
        })}
      </header>

      <main style={{ flex: 1, width: "100%", height: "100%", minHeight: 0 }}>
        <iframe
          key={seccionActual.id}
          src={seccionActual.src}
          title={seccionActual.titulo}
          style={{
            width: "100%",
            height: "100%",
            border: "none",
            display: "block",
            backgroundColor: "#ffffff",
          }}
        />
      </main>
    </div>
  );
}
