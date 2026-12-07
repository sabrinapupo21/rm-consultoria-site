import { Helmet } from "react-helmet-async";

const SITE_URL = "https://rmconsultoriaimobiliaria.com.br";
const DEFAULT_IMAGE = `${SITE_URL}/og-image.jpg`;

interface SEOProps {
  title: string;
  description: string;
  canonical: string;
  /** Imagem do link compartilhado (WhatsApp, Instagram, Facebook...) */
  image?: string;
}

export default function SEO({
  title,
  description,
  canonical,
  image = DEFAULT_IMAGE,
}: SEOProps) {
  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonical} />

      {/* Open Graph (previews em redes sociais) */}
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="RM Consultoria Imobiliária" />
      <meta property="og:locale" content="pt_BR" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonical} />
      <meta property="og:image" content={image} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta
        property="og:image:alt"
        content="RM Consultoria Imobiliária — soluções em crédito imobiliário"
      />
      <meta name="twitter:card" content="summary_large_image" />
    </Helmet>
  );
}
