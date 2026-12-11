import type { CSSProperties } from "react";

// Base comum a todos os botões do site: mesma altura, fonte e cantos.
const base: CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  gap: 10,
  minHeight: 56,
  padding: "14px 28px",
  borderRadius: 8,
  border: "none",
  fontFamily: "Inter, sans-serif",
  fontSize: 16,
  fontWeight: 600,
  lineHeight: 1.3,
  textAlign: "center",
  textDecoration: "none",
  boxSizing: "border-box",
  maxWidth: "100%",
  cursor: "pointer",
  boxShadow: "0 2px 5px rgba(0, 0, 0, 0.2)",
  transition: "background-color 0.2s ease, transform 0.1s ease",
};

// Botão verde do WhatsApp
export const btnWhatsApp: CSSProperties = {
  ...base,
  backgroundColor: "#25D366",
  color: "#FFFFFF",
};

// Botão amber (simulação e links para outras páginas)
export const btnAmber: CSSProperties = {
  ...base,
  backgroundColor: "#C9974B",
  color: "#0F1B33",
};

// Linha com dois botões lado a lado (um embaixo do outro no celular)
export const linhaBotoes: CSSProperties = {
  display: "flex",
  flexWrap: "wrap",
  gap: 14,
};

// Cada botão dentro da linhaBotoes fica com a mesma largura
export const botaoNaLinha: CSSProperties = { flex: "1 1 240px" };
