import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";
import ScrollReveal from "./components/ScrollReveal";
import Home from "./pages/Home";
import SobreNos from "./pages/SobreNos";
import Consorcio from "./pages/Consorcio";
import FinanciamentoImobiliario from "./pages/FinanciamentoImobiliario";
import FinanciamentoConstrucao from "./pages/FinanciamentoConstrucao";
import SimuladorFinanciamento from "./pages/SimuladorFinanciamento";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <ScrollReveal />
      <Header />
      <main className="page-enter">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/sobre-a-rm" element={<SobreNos />} />
          <Route
            path="/sobre-nos"
            element={<Navigate to="/sobre-a-rm" replace />}
          />
          <Route path="/consorcio-imobiliario" element={<Consorcio />} />
          <Route
            path="/financiamento-imobiliario"
            element={<FinanciamentoImobiliario />}
          />
          <Route
            path="/financiamento-construcao"
            element={<FinanciamentoConstrucao />}
          />
          <Route
            path="/simulador-financiamento"
            element={<SimuladorFinanciamento />}
          />
        </Routes>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
