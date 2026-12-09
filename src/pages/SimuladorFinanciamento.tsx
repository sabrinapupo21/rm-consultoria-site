import React from "react";
import SEO from "../components/SEO";
import { SIMULADOR_FORM_URL } from "../config/links";

// Página de entrada para quem procura "simulador de financiamento"
// (busca no Google e tráfego pago). Explica como funciona a simulação.

const garantias = [
  {
    icone: "🏦",
    titulo: "Condições reais do banco",
    texto:
      "Não é um cálculo genérico: uma especialista faz a simulação com base nas suas informações e nas condições do banco.",
  },
  {
    icone: "💬",
    titulo: "Resposta pelo WhatsApp",
    texto:
      "Você responde pelo celular, sem criar conta, e recebe a simulação na conversa.",
  },
  {
    icone: "🧭",
    titulo: "Orientação de quem entende",
    texto:
      "Como correspondentes bancários, nosso papel é orientar você no crédito. Depois da simulação, você decide os próximos passos.",
  },
];

const passos = [
  {
    titulo: "Responda o formulário",
    texto:
      "Algumas perguntas sobre o imóvel, a sua renda, a entrada e o FGTS. Leva cerca de 3 minutos.",
  },
  {
    titulo: "Envie pelo WhatsApp",
    texto:
      "O próprio formulário monta a mensagem com as suas respostas. É só tocar em enviar.",
  },
  {
    titulo: "Receba a sua simulação",
    texto:
      "A RM analisa as condições junto ao banco e responde você pelo WhatsApp.",
  },
];

const perguntasFrequentes = [
  {
    q: "É um simulador automático?",
    a: "Não. Em vez de um cálculo genérico, uma especialista faz a simulação com base nas suas informações e nas condições reais do banco. Por isso a resposta vem pelo WhatsApp.",
  },
  {
    q: "Por que o formulário pede CPF e data de nascimento?",
    a: "O banco usa esses dados para calcular as condições do financiamento, como prazo e valor da parcela. Eles são enviados direto para a RM, pelo seu WhatsApp, e usados só para a simulação.",
  },
  {
    q: "Serve para imóvel novo, usado, construção e terreno?",
    a: "Sim. O formulário pergunta o tipo de financiamento e mostra só as perguntas que fazem sentido para o seu caso.",
  },
];

export default function SimuladorFinanciamento() {
  return (
    <>
      <SEO
        title="Simulador de Financiamento Imobiliário | RM Consultoria"
        description="Simule seu financiamento imobiliário com uma correspondente bancária CAIXA. Responda algumas perguntas e receba sua simulação pelo WhatsApp."
        canonical="https://rmconsultoriaimobiliaria.com.br/simulador-financiamento"
      />

      {/* ── HERO ── */}
      <section
        style={{
          backgroundColor: "#0F1B33",
          backgroundImage:
            "radial-gradient(ellipse 70% 80% at 90% 40%, rgba(201,151,75,0.18) 0%, transparent 60%)",
          paddingTop: 68,
          minHeight: "70vh",
          display: "flex",
          alignItems: "center",
        }}
      >
        <div
          style={{
            maxWidth: 1100,
            margin: "0 auto",
            padding: "72px 24px",
            width: "100%",
          }}
        >
          <div style={{ maxWidth: 700 }}>
            <div style={selo}>Correspondente bancária CAIXA</div>

            <h1
              style={{
                fontFamily: '"DM Serif Display", serif',
                fontWeight: 400,
                fontSize: "clamp(32px, 4.8vw, 56px)",
                color: "#ffffff",
                lineHeight: 1.1,
                letterSpacing: "-1px",
                marginBottom: 20,
              }}
            >
              Simule seu{" "}
              <em style={{ color: "#C9974B", fontStyle: "italic" }}>
                financiamento imobiliário
              </em>
            </h1>

            <p
              style={{
                fontFamily: "Inter, sans-serif",
                fontSize: 18,
                color: "rgba(255,255,255,0.78)",
                lineHeight: 1.7,
                marginBottom: 36,
              }}
            >
              Responda algumas perguntas sobre o imóvel e a sua renda e receba
              a sua simulação pelo WhatsApp, feita por uma especialista com as
              condições do banco.
            </p>

            <a href={SIMULADOR_FORM_URL} target="_blank" rel="noopener noreferrer" className="btn-lift" style={btnSimular}>
              Fazer minha simulação →
            </a>

            <p
              style={{
                fontFamily: "Inter, sans-serif",
                fontSize: 14,
                color: "rgba(255,255,255,0.6)",
                marginTop: 16,
              }}
            >
              Leva cerca de 3 minutos · Gratuito
            </p>
          </div>
        </div>
      </section>

      {/* ── GARANTIAS ── */}
      <section style={{ backgroundColor: "#f8f7f4", padding: "88px 24px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={rotulo}>Por que simular com a RM</div>
          <h2 style={titulo}>Uma simulação feita para o seu caso</h2>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
              gap: 24,
              marginTop: 48,
            }}
          >
            {garantias.map((item) => (
              <div key={item.titulo} style={cartao}>
                <div className="icon-badge" style={{ marginBottom: 18 }}>
                  {item.icone}
                </div>
                <h3 style={tituloCartao}>{item.titulo}</h3>
                <p style={textoCartao}>{item.texto}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── COMO FUNCIONA ── */}
      <section style={{ backgroundColor: "#ffffff", padding: "88px 24px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={rotulo}>Como funciona</div>
          <h2 style={titulo}>Três passos simples</h2>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
              gap: 24,
              marginTop: 48,
            }}
          >
            {passos.map((passo, i) => (
              <div key={passo.titulo} style={{ ...cartao, background: "#f8f7f4" }}>
                <div style={numeroPasso}>{i + 1}</div>
                <h3 style={tituloCartao}>{passo.titulo}</h3>
                <p style={textoCartao}>{passo.texto}</p>
              </div>
            ))}
          </div>

          <div style={{ textAlign: "center", marginTop: 48 }}>
            <a href={SIMULADOR_FORM_URL} target="_blank" rel="noopener noreferrer" className="btn-lift" style={btnSimular}>
              Fazer minha simulação →
            </a>
          </div>
        </div>
      </section>

      {/* ── DÚVIDAS ── */}
      <section style={{ backgroundColor: "#f8f7f4", padding: "88px 24px" }}>
        <div style={{ maxWidth: 760, margin: "0 auto" }}>
          <div style={rotulo}>Dúvidas</div>
          <h2 style={titulo}>Antes de simular</h2>

          <div style={{ display: "grid", gap: 12, marginTop: 40 }}>
            {perguntasFrequentes.map((item) => (
              <details key={item.q} style={duvida}>
                <summary style={perguntaDuvida}>{item.q}</summary>
                <p style={{ ...textoCartao, padding: "0 22px 20px" }}>
                  {item.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA FINAL ── */}
      <section
        style={{
          backgroundColor: "#0F1B33",
          padding: "80px 24px",
          textAlign: "center",
        }}
      >
        <div style={{ maxWidth: 640, margin: "0 auto" }}>
          <h2 style={{ ...titulo, color: "#ffffff" }}>
            Descubra quanto você pode financiar
          </h2>
          <p
            style={{
              fontFamily: "Inter, sans-serif",
              fontSize: 17,
              color: "rgba(255,255,255,0.75)",
              lineHeight: 1.7,
              margin: "16px 0 32px",
            }}
          >
            A simulação é gratuita e leva poucos minutos.
          </p>
          <a href={SIMULADOR_FORM_URL} target="_blank" rel="noopener noreferrer" className="btn-lift" style={btnSimular}>
            Fazer minha simulação →
          </a>
        </div>
      </section>
    </>
  );
}

// ── Estilos ──

const btnSimular: React.CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  backgroundColor: "#C9974B",
  color: "#0F1B33",
  fontFamily: "Inter, sans-serif",
  fontWeight: 700,
  fontSize: 17,
  textDecoration: "none",
  padding: "16px 32px",
  borderRadius: 8,
  boxShadow: "0 8px 24px rgba(201,151,75,0.3)",
  maxWidth: "100%",
};

const selo: React.CSSProperties = {
  display: "inline-block",
  marginBottom: 24,
  padding: "6px 14px",
  color: "#C9974B",
  backgroundColor: "rgba(201,151,75,0.15)",
  border: "1px solid rgba(201,151,75,0.35)",
  borderRadius: 100,
  fontFamily: "Inter, sans-serif",
  fontWeight: 500,
  fontSize: 13,
};

const rotulo: React.CSSProperties = {
  fontFamily: "Inter, sans-serif",
  fontWeight: 600,
  fontSize: 12,
  letterSpacing: "2px",
  textTransform: "uppercase",
  color: "#C9974B",
  marginBottom: 14,
  textAlign: "center",
};

const titulo: React.CSSProperties = {
  fontFamily: "Fraunces, serif",
  fontWeight: 700,
  fontSize: "clamp(26px, 3.6vw, 40px)",
  color: "#111827",
  lineHeight: 1.15,
  letterSpacing: "-0.5px",
  textAlign: "center",
};

const cartao: React.CSSProperties = {
  backgroundColor: "#ffffff",
  borderRadius: 16,
  padding: 28,
  boxShadow: "0 4px 20px rgba(15,27,51,0.06)",
};

const tituloCartao: React.CSSProperties = {
  fontFamily: "Fraunces, serif",
  fontWeight: 700,
  fontSize: 20,
  color: "#0F1B33",
  marginBottom: 8,
};

const textoCartao: React.CSSProperties = {
  fontFamily: "Inter, sans-serif",
  fontSize: 15.5,
  color: "#4b5563",
  lineHeight: 1.65,
};

const numeroPasso: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  width: 44,
  height: 44,
  marginBottom: 16,
  borderRadius: "50%",
  backgroundColor: "#0F1B33",
  color: "#C9974B",
  fontFamily: "Fraunces, serif",
  fontWeight: 700,
  fontSize: 20,
};

const duvida: React.CSSProperties = {
  backgroundColor: "#ffffff",
  borderRadius: 12,
  border: "1px solid rgba(15,27,51,0.08)",
};

const perguntaDuvida: React.CSSProperties = {
  padding: "18px 22px",
  fontFamily: "Inter, sans-serif",
  fontWeight: 600,
  fontSize: 16,
  color: "#0F1B33",
  cursor: "pointer",
};
