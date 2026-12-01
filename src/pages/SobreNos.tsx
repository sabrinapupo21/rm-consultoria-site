import React from "react";
import SEO from "../components/SEO";

/* ── DADOS: troque o que estiver em [COLCHETES] pelos dados reais ── */
const WHATSAPP_NUMBER = "5518996836060";
const WHATSAPP_MSG = encodeURIComponent(
  "Olá, vim pelo site da RM e gostaria de conversar sobre meu projeto.",
);
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MSG}`;

const CONTATO = {
  endereco: "Rua Quintino Bocaiúva, 58A, Jd. Nova Yorque",
  cidade: "Araçatuba — SP · CEP 16.018-307",
  telefoneLabel: "(18) 99683-6060",
  telefoneHref: "tel:+5518996836060",
  email: "renatamaiafinanciamentos@gmail.com",
  horario: "Segunda a sexta, 9:00 às 12:00 e 14:00 às 18:00",
};

const ANO_INICIO = "2008";

// Para o pino exato: Google Maps > pesquise o endereço > Compartilhar >
// Incorporar um mapa > copie o src do iframe e substitua abaixo.
const MAPA_SRC =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3719.184172307358!2d-50.43534242511815!3d-21.224544180474222!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9496434b34ee7c4b%3A0xf3a7550b76f4de57!2sRM%20Consultoria%20Imobili%C3%A1ria!5e0!3m2!1spt-BR!2sbr!4v1792099492850!5m2!1spt-BR!2sbr";

export default function SobreRM() {
  return (
    <>
      <SEO
        title="Sobre a RM | RM Consultoria Imobiliária"
        description="Conheça a RM Consultoria Imobiliária: correspondente bancária CAIXA com sede em Araçatuba (SP), liderada por Renata Maia. Orientação em consórcio, financiamento e construção para todo o Brasil."
        canonical="https://rmconsultoriaimobiliaria.com.br/sobre-a-rm"
      />
      <section
        id="sobre-a-rm"
        aria-labelledby="rm-sobre-titulo"
        style={{
          backgroundColor: "#0F1B33",
          backgroundImage:
            "radial-gradient(ellipse 70% 80% at 90% 40%, rgba(13,100,200,0.2) 0%, transparent 60%)",
          padding: "96px 24px",
        }}
      >
        <style>{`
        .rm-intro { grid-template-columns: 1.1fr 0.9fr; }
        .rm-contato { grid-template-columns: 0.8fr 1.2fr; }
        .rm-link { color: #ffffff; text-decoration: none; }
        .rm-link:hover { text-decoration: underline; }
        .rm-link:focus-visible,
        .rm-cta:focus-visible { outline: 3px solid #C9974B; outline-offset: 3px; }
        .rm-cta:hover { background-color: #1ebe5b !important; }
        .rm-cta:active { transform: scale(0.98); }
        @media (max-width: 900px) {
          .rm-intro, .rm-contato { grid-template-columns: 1fr !important; }
          .rm-linha { gap: 20px !important; }
        }
        @media (max-width: 600px) {
          .rm-pad { padding: 64px 20px !important; }
        }
      `}</style>

        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          {/* ── INTRO + LINHA DO TEMPO ── */}
          <div
            className="rm-intro"
            style={{
              display: "grid",
              gap: "48px 72px",
              alignItems: "start",
            }}
          >
            <div>
              <SectionLabel>Sobre a RM</SectionLabel>
              <h2
                id="rm-sobre-titulo"
                style={{
                  fontFamily: '"DM Serif Display", serif',
                  fontWeight: 400,
                  fontSize: "clamp(30px, 4.5vw, 46px)",
                  color: "#ffffff",
                  lineHeight: 1.12,
                  letterSpacing: "-0.5px",
                  marginBottom: 28,
                }}
              >
                Crédito imobiliário com{" "}
                <em style={{ color: "#C9974B", fontStyle: "italic" }}>
                  gente de verdade
                </em>{" "}
                do outro lado
              </h2>

              <p style={paragraph}>
                A RM Consultoria Imobiliária nasceu em Araçatuba (SP) da
                experiência de Renata Maia no mercado de crédito imobiliário. Ao
                longo dos anos, Renata viu de perto como o excesso de jargão e a
                falta de orientação fazem muita gente adiar ou desistir do
                imóvel próprio.
              </p>
              <p style={paragraph}>
                Por isso a RM trabalha de outro jeito: entende o projeto de cada
                cliente, mapeia as opções de consórcio, financiamento e crédito
                para construção, e apresenta simulações claras para comparar.
                Como correspondente bancária CAIXA, a RM acompanha cada etapa,
                da primeira conversa à assinatura.
              </p>
              <p style={{ ...paragraph, marginBottom: 0 }}>
                Hoje, a partir de Araçatuba, a RM atende clientes em todo o
                Brasil, sempre com atendimento humano e sem compromisso.
              </p>
            </div>

            <div
              className="rm-linha"
              style={{
                borderLeft: "2px solid #C9974B",
                paddingLeft: 28,
                display: "grid",
                gap: 32,
                marginTop: 8,
              }}
            >
              <Marco
                valor={ANO_INICIO}
                legenda="Início da atuação em crédito imobiliário"
              />
              <Marco valor="+500" legenda="Clientes orientados" />
              <Marco
                valor="Brasil"
                legenda="Atendimento online para todo o país"
              />
            </div>
          </div>

          {/* ── CONTATO + MAPA ── */}
          <div
            className="rm-contato"
            style={{
              marginTop: 72,
              display: "grid",
              gap: 28,
              alignItems: "stretch",
            }}
          >
            <div
              style={{
                backgroundColor: "#ffffff",
                border: "1px solid rgba(15,27,51,0.1)",
                borderRadius: 16,
                padding: 32,
                display: "flex",
                flexDirection: "column",
                gap: 22,
              }}
            >
              <h3
                style={{
                  fontFamily: "Fraunces, serif",
                  fontWeight: 700,
                  fontSize: 22,
                  color: "#111827",
                  margin: 0,
                }}
              >
                Fale com a RM
              </h3>

              <ContatoItem
                icon={
                  <>
                    <path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z" />
                    <circle cx="12" cy="9.5" r="2.5" />
                  </>
                }
                legenda={CONTATO.cidade}
              >
                {CONTATO.endereco}
              </ContatoItem>

              <ContatoItem
                icon={
                  <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
                }
                legenda="Telefone e WhatsApp"
              >
                <a
                  className="rm-link-dark"
                  href={CONTATO.telefoneHref}
                  style={linkDark}
                >
                  {CONTATO.telefoneLabel}
                </a>
              </ContatoItem>

              <ContatoItem
                icon={
                  <>
                    <rect x="3" y="5" width="18" height="14" rx="2" />
                    <path d="m3 7 9 6 9-6" />
                  </>
                }
                legenda="E-mail"
              >
                <a href={`mailto:${CONTATO.email}`} style={linkDark}>
                  {CONTATO.email}
                </a>
              </ContatoItem>

              <ContatoItem
                icon={
                  <>
                    <circle cx="12" cy="12" r="9" />
                    <path d="M12 7v5l3 2" />
                  </>
                }
                legenda="Atendimento online em todo o Brasil"
              >
                {CONTATO.horario}
              </ContatoItem>

              <a
                className="rm-cta btn-lift"
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                style={{ ...btnPrimary, marginTop: "auto" }}
              >
                <svg
                  width="28"
                  height="28"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91C21.96 6.45 17.5 2 12.04 2z"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M17.87 16.09c-.24.68-1.4 1.3-1.93 1.38-.5.08-1.13.11-1.82-.11-.42-.13-.96-.31-1.65-.6-2.9-1.25-4.79-4.17-4.94-4.36-.14-.19-1.18-1.57-1.18-3 0-1.42.75-2.13 1.02-2.42.27-.29.58-.36.78-.36.19 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.82 2 .89 2.14.07.14.12.31.02.5-.1.19-.15.3-.29.46-.15.17-.31.37-.44.5-.14.14-.29.29-.13.58.16.29.72 1.19 1.55 1.93 1.06.95 1.96 1.24 2.25 1.38.29.14.46.12.63-.07.17-.19.72-.84.91-1.13.19-.29.38-.24.63-.14.26.1 1.65.78 1.93.92.29.14.48.21.55.33.07.12.07.68-.17 1.36z"
                    fill="currentColor"
                  />
                </svg>
                Falar com a RM no WhatsApp
              </a>
            </div>

            <div
              style={{
                borderRadius: 16,
                overflow: "hidden",
                minHeight: 380,
                backgroundColor: "#e8f0fa",
              }}
            >
              <iframe
                title="Localização da RM Consultoria Imobiliária em Araçatuba, SP"
                src={MAPA_SRC}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                style={{
                  width: "100%",
                  height: "100%",
                  minHeight: 380,
                  border: 0,
                  display: "block",
                }}
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

/* ── Subcomponentes ── */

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

function Marco({ valor, legenda }: { valor: string; legenda: string }) {
  return (
    <div>
      <strong
        style={{
          display: "block",
          fontFamily: '"DM Serif Display", serif',
          fontWeight: 400,
          fontSize: 34,
          color: "#C9974B",
          lineHeight: 1.1,
          marginBottom: 4,
        }}
      >
        {valor}
      </strong>
      <span
        style={{
          fontFamily: "Inter, sans-serif",
          fontSize: 15,
          color: "rgba(255,255,255,0.65)",
        }}
      >
        {legenda}
      </span>
    </div>
  );
}

function ContatoItem({
  icon,
  legenda,
  children,
}: {
  icon: React.ReactNode;
  legenda: string;
  children: React.ReactNode;
}) {
  return (
    <div style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
      <span
        style={{
          width: 36,
          height: 36,
          borderRadius: "50%",
          backgroundColor: "#e8f0fa",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
        }}
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          aria-hidden="true"
          fill="none"
          stroke="#0F1B33"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {icon}
        </svg>
      </span>
      <div
        style={{
          fontFamily: "Inter, sans-serif",
          fontSize: 16,
          color: "#111827",
          lineHeight: 1.45,
          wordBreak: "break-word",
        }}
      >
        {children}
        <small
          style={{
            display: "block",
            fontSize: 13,
            color: "#6b7280",
            marginTop: 2,
          }}
        >
          {legenda}
        </small>
      </div>
    </div>
  );
}

/* ── Estilos compartilhados (mesmos da página de financiamento) ── */

const paragraph: React.CSSProperties = {
  fontFamily: "Inter, sans-serif",
  fontSize: 17,
  color: "rgba(255,255,255,0.75)",
  lineHeight: 1.75,
  marginBottom: 16,
  maxWidth: "62ch",
};

const linkDark: React.CSSProperties = {
  color: "#111827",
  textDecoration: "none",
  fontWeight: 500,
};

const btnPrimary: React.CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  gap: 8,
  backgroundColor: "#25D366",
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
  maxWidth: "100%",
};
