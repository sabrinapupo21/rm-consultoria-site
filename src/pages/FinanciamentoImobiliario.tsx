import React, { useState } from "react";
import { Link } from "react-router-dom";
import SEO from "../components/SEO";
import { SIMULADOR_PAGINA } from "../config/links";
const WHATSAPP = "https://wa.me/5518996836060";

export default function FinanciamentoImobiliario() {
  return (
    <>
      <SEO
        title="Financiamento Imobiliário | RM Consultoria"
        description="Entenda as condições de financiamento imobiliário e como conseguir as melhores taxas para comprar seu imóvel."
        canonical="https://rmconsultoriaimobiliaria.com.br/financiamento-imobiliario"
      />
      {/* ── HERO ── */}
      <section
        style={{
          backgroundColor: "#0F1B33",
          backgroundImage:
            "radial-gradient(ellipse 70% 80% at 90% 40%, rgba(13,100,200,0.25) 0%, transparent 60%)",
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
          <div style={{ maxWidth: 680 }}>
            <h1
              style={{
                fontFamily: '"DM Serif Display", serif',
                fontWeight: 400,
                fontSize: "clamp(30px, 4.5vw, 52px)",
                color: "#ffffff",
                lineHeight: 1.1,
                letterSpacing: "-1px",
                marginBottom: 20,
              }}
            >
              Financiamento Imobiliário com orientação de uma{" "}
              <em style={{ color: "#C9974B", fontStyle: "italic" }}>
                correspondente CAIXA
              </em>
            </h1>

            <p
              style={{
                fontFamily: "Inter, sans-serif",
                fontSize: 18,
                color: "rgba(255,255,255,0.75)",
                lineHeight: 1.7,
                marginBottom: 40,
              }}
            >
              Renata Maia ajuda você a entender as linhas de crédito disponíveis
              e encontrar a condição mais adequada ao seu momento — com
              acompanhamento em todas as etapas até a aprovação.
            </p>

            <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
              <a
                href={WHATSAPP}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-lift"
                style={btnPrimary}
              >
                <svg
                  width="28"
                  height="28"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  {/* Balão externo - só contorno, sem preenchimento */}
                  <path
                    d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91C21.96 6.45 17.5 2 12.04 2z"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  {/* Telefone interno - preenchido */}
                  <path
                    d="M17.87 16.09c-.24.68-1.4 1.3-1.93 1.38-.5.08-1.13.11-1.82-.11-.42-.13-.96-.31-1.65-.6-2.9-1.25-4.79-4.17-4.94-4.36-.14-.19-1.18-1.57-1.18-3 0-1.42.75-2.13 1.02-2.42.27-.29.58-.36.78-.36.19 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.82 2 .89 2.14.07.14.12.31.02.5-.1.19-.15.3-.29.46-.15.17-.31.37-.44.5-.14.14-.29.29-.13.58.16.29.72 1.19 1.55 1.93 1.06.95 1.96 1.24 2.25 1.38.29.14.46.12.63-.07.17-.19.72-.84.91-1.13.19-.29.38-.24.63-.14.26.1 1.65.78 1.93.92.29.14.48.21.55.33.07.12.07.68-.17 1.36z"
                    fill="currentColor"
                  />
                </svg>
                Simular financiamento →
              </a>
              <Link
                to={SIMULADOR_PAGINA}
                className="btn-lift"
                style={btnSimularHero}
              >
                Simular meu financiamento
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── O QUE A RM FAZ ── */}
      <section style={{ backgroundColor: "#ffffff", padding: "96px 24px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "48px 80px",
              alignItems: "center",
            }}
            className="split-grid"
          >
            <div>
              <SectionLabel>Seu orientador de crédito</SectionLabel>
              <h2 style={sectionH2}>O que a RM faz por você</h2>
              <p
                style={{
                  fontFamily: "Inter, sans-serif",
                  fontSize: 17,
                  color: "#4b5563",
                  lineHeight: 1.7,
                  marginBottom: 32,
                }}
              >
                Como correspondente bancária CAIXA, a RM realiza a análise do
                seu perfil de crédito, compara as linhas e condições
                disponíveis, e te acompanha em todas as etapas até a aprovação.
              </p>

              <div
                style={{ display: "flex", flexDirection: "column", gap: 16 }}
              >
                {[
                  "Análise do seu perfil de crédito",
                  "Comparação de linhas (ex: SAC, Price, Pró-Cotista)",
                  "Orientação sobre uso do FGTS",
                  "Acompanhamento da documentação",
                  "Suporte até a assinatura do contrato",
                ].map((item) => (
                  <div
                    key={item}
                    style={{ display: "flex", alignItems: "center", gap: 12 }}
                  >
                    <span
                      style={{
                        width: 22,
                        height: 22,
                        borderRadius: "50%",
                        backgroundColor: "#0F1B33",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                      }}
                    >
                      <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                        <path
                          d="M1 4L3.5 6.5L9 1"
                          stroke="white"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                    <span
                      style={{
                        fontFamily: "Inter, sans-serif",
                        fontSize: 16,
                        color: "#374151",
                      }}
                    >
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div
              style={{
                borderRadius: 20,
                overflow: "hidden",
                backgroundColor: "#e8f0fa",
                aspectRatio: "4/3",
              }}
            >
              <img
                src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=700&h=520&fit=crop&auto=format"
                alt="Correspondente bancária CAIXA orientando cliente sobre financiamento imobiliário"
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            </div>
          </div>

          <style>{`
            .split-grid { grid-template-columns: 1fr 1fr !important; }
            @media (max-width: 900px) {
              .split-grid { grid-template-columns: 1fr !important; }
            }
          `}</style>
        </div>
      </section>

      {/* ── LINHAS DISPONÍVEIS ── */}
      <section style={{ backgroundColor: "#f8f7f4", padding: "96px 24px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 56 }}>
            <SectionLabel>Modalidades</SectionLabel>
            <h2 style={sectionH2}>Linhas de crédito disponíveis</h2>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: 28,
            }}
          >
            {[
              {
                icon: "🏦",
                title: "SBPE",
                desc: "Fundo vindo da poupança. Ideal pra quem quer financiar imóveis de valor mais alto, sem limite de renda ou preço do imóvel. Mais flexibilidade, taxas competitivas no mercado.",
                tags: ["SBPE", "FGTS", "SFH"],
              },
              {
                icon: "⭐",
                title: "Pró-Cotista CAIXA",
                desc: "Condições especiais para quem é cotista do FGTS há 3 anos ou mais. Taxas diferenciadas e possibilidade de usar o saldo do FGTS como parte do pagamento.",
                tags: ["FGTS", "Cotista", "Taxas especiais"],
              },
              {
                icon: "📊",
                title: "Minha Casa Minha Vida",
                desc: "taxas reduzidas e condições facilitadas. Disponível para quem se enquadra nas regras do programa, com parcelas que cabem no seu bolso.",
                tags: ["Taxas especiais", "MCMV"],
              },
            ].map((card) => (
              <div
                key={card.title}
                style={{
                  backgroundColor: "#ffffff",
                  border: "1px solid rgba(15,27,51,0.1)",
                  borderRadius: 16,
                  padding: 32,
                }}
                className="card-hover"
              >
                <div
                  className="icon-badge"
                  style={{ fontSize: 32, marginBottom: 20 }}
                >
                  {card.icon}
                </div>
                <h3
                  style={{
                    fontFamily: "Fraunces, serif",
                    fontWeight: 700,
                    fontSize: 20,
                    color: "#111827",
                    marginBottom: 12,
                  }}
                >
                  {card.title}
                </h3>
                <p
                  style={{
                    fontFamily: "Inter, sans-serif",
                    fontSize: 15,
                    color: "#4b5563",
                    lineHeight: 1.7,
                    marginBottom: 20,
                  }}
                >
                  {card.desc}
                </p>
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                  {card.tags.map((tag) => (
                    <span
                      key={tag}
                      style={{
                        backgroundColor: "#e8f0fa",
                        color: "#0F1B33",
                        fontFamily: "Inter, sans-serif",
                        fontWeight: 500,
                        fontSize: 12,
                        padding: "4px 10px",
                        borderRadius: 100,
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section style={{ backgroundColor: "#ffffff", padding: "96px 24px" }}>
        <div style={{ maxWidth: 800, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 56 }}>
            <SectionLabel>Dúvidas sobre financiamento</SectionLabel>
            <h2 style={sectionH2}>Perguntas frequentes</h2>
          </div>

          <FaqList
            items={[
              {
                q: "Preciso de entrada para financiar?",
                a: "Geralmente sim, mas as condições variam por linha e perfil de crédito. A RM te mostra as opções disponíveis para o seu caso.",
              },
              {
                q: "Posso usar o FGTS no financiamento?",
                a: "Sim, dentro das regras vigentes do FGTS. O saldo pode ser usado como entrada, amortização ou quitação do saldo devedor.",
              },
              {
                q: "O que é o Pró-Cotista?",
                a: "É uma linha especial da CAIXA com condições diferenciadas para quem tem FGTS. Consulte a Renata para verificar se você se enquadra e conhecer as condições atuais.",
              },
              {
                q: "Quanto tempo leva a aprovação?",
                a: "Varia conforme documentação e instituição. A RM agiliza o processo orientando você desde o início, evitando erros comuns que atrasam a análise.",
              },
              {
                q: "Qual a diferença entre financiamento e consórcio?",
                a: "No financiamento, você recebe o crédito imediatamente após aprovação, mas paga juros. No consórcio, não há juros, mas você aguarda a contemplação. A RM te ajuda a decidir o melhor para o seu momento.",
              },
            ]}
          />
        </div>
      </section>

      {/* ── CTA ── */}
      <section
        style={{
          backgroundColor: "#0F1B33",
          padding: "96px 24px",
          textAlign: "center",
        }}
      >
        <div style={{ maxWidth: 560, margin: "0 auto" }}>
          <h2
            style={{
              fontFamily: "Fraunces, serif",
              fontWeight: 700,
              fontSize: "clamp(24px, 4vw, 38px)",
              color: "#ffffff",
              lineHeight: 1.15,
              marginBottom: 16,
            }}
          >
            Pronto para dar o próximo passo?
          </h2>
          <p
            style={{
              fontFamily: "Inter, sans-serif",
              fontSize: 17,
              color: "rgba(255,255,255,0.72)",
              marginBottom: 36,
            }}
          >
            Fale com a RM sobre financiamento imobiliário e receba orientação
            personalizada.
          </p>
          <a
            href={WHATSAPP}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-lift"
            style={btnPrimary}
          >
            <svg width="28" height="28" viewBox="0 0 24 24" aria-hidden="true">
              {/* Balão externo - só contorno, sem preenchimento */}
              <path
                d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91C21.96 6.45 17.5 2 12.04 2z"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {/* Telefone interno - preenchido */}
              <path
                d="M17.87 16.09c-.24.68-1.4 1.3-1.93 1.38-.5.08-1.13.11-1.82-.11-.42-.13-.96-.31-1.65-.6-2.9-1.25-4.79-4.17-4.94-4.36-.14-.19-1.18-1.57-1.18-3 0-1.42.75-2.13 1.02-2.42.27-.29.58-.36.78-.36.19 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.82 2 .89 2.14.07.14.12.31.02.5-.1.19-.15.3-.29.46-.15.17-.31.37-.44.5-.14.14-.29.29-.13.58.16.29.72 1.19 1.55 1.93 1.06.95 1.96 1.24 2.25 1.38.29.14.46.12.63-.07.17-.19.72-.84.91-1.13.19-.29.38-.24.63-.14.26.1 1.65.78 1.93.92.29.14.48.21.55.33.07.12.07.68-.17 1.36z"
                fill="currentColor"
              />
            </svg>
            Falar com a RM sobre financiamento →
          </a>
        </div>
      </section>
    </>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div
      style={{
        fontFamily: "Inter, sans-serif",
        fontWeight: 600,
        fontSize: 12,
        letterSpacing: "2px",
        textTransform: "uppercase",
        color: "#C9974B",
        marginBottom: 16,
      }}
    >
      {children}
    </div>
  );
}

function FaqList({ items }: { items: { q: string; a: string }[] }) {
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  return (
    <div>
      {items.map((item, i) => (
        <div key={i} style={{ borderBottom: "1px solid rgba(15,27,51,0.1)" }}>
          <button
            className="faq-q"
            onClick={() => setOpenIdx(openIdx === i ? null : i)}
            style={{
              width: "100%",
              background: "none",
              border: "none",
              cursor: "pointer",
              padding: "22px 0",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: 16,
              textAlign: "left",
            }}
          >
            <span
              style={{
                fontFamily: "Fraunces, serif",
                fontWeight: 600,
                fontSize: 17,
                color: "#111827",
                lineHeight: 1.35,
              }}
            >
              {item.q}
            </span>
            <span
              style={{
                width: 28,
                height: 28,
                borderRadius: "50%",
                backgroundColor: openIdx === i ? "#0F1B33" : "#f1f0ec",
                color: openIdx === i ? "#ffffff" : "#0F1B33",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
                fontSize: 18,
                fontWeight: 300,
                lineHeight: 1,
                transition: "background-color 0.2s",
              }}
            >
              {openIdx === i ? "−" : "+"}
            </span>
          </button>
          {openIdx === i && (
            <p
              className="faq-a"
              style={{
                fontFamily: "Inter, sans-serif",
                fontSize: 16,
                color: "#4b5563",
                lineHeight: 1.7,
                paddingBottom: 22,
              }}
            >
              {item.a}
            </p>
          )}
        </div>
      ))}
    </div>
  );
}

const sectionH2: React.CSSProperties = {
  fontFamily: "Fraunces, serif",
  fontWeight: 700,
  fontSize: "clamp(26px, 4vw, 40px)",
  color: "#111827",
  lineHeight: 1.15,
  letterSpacing: "-0.5px",
};

const btnPrimary: React.CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  gap: 8,
  backgroundColor: "#25D366", // verde oficial do WhatsApp
  color: "#FFFFFF",
  fontFamily: "Inter, sans-serif",
  fontWeight: 500,
  fontSize: 16,
  textDecoration: "none",
  padding: "14px 28px",
  borderRadius: 8,
  border: "none",
  cursor: "pointer",
  boxShadow: "0 2px 5px rgba(0, 0, 0, 0.2)",
  transition: "background-color 0.2s ease, transform 0.1s ease",
  whiteSpace: "nowrap",
  maxWidth: "100%",
};

const btnSimularHero: React.CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  backgroundColor: "transparent",
  color: "#ffffff",
  fontFamily: "Inter, sans-serif",
  fontWeight: 500,
  fontSize: 16,
  textDecoration: "none",
  padding: "13px 26px",
  borderRadius: 8,
  border: "1.5px solid rgba(255,255,255,0.45)",
  whiteSpace: "nowrap",
  maxWidth: "100%",
};
