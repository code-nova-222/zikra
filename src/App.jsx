import { useState } from "react";
import config from "./config.js";
import { LangProvider, prefersReducedMotion } from "./lang.jsx";
import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import Templates from "./components/Templates.jsx";
import OrderForm from "./components/OrderForm.jsx";
import PayDialog from "./components/PayDialog.jsx";
import { Features, HowItWorks, Pricing, Faq, Footer } from "./components/Sections.jsx";

export default function App() {
  // The chosen template is shared: the gallery sets it, the order form reads it.
  const [template, setTemplate] = useState(config.templates[0].id);
  const [order, setOrder] = useState(null);

  const pickTemplate = (id) => {
    setTemplate(id);
    document.getElementById("order")?.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth" });
  };

  return (
    <LangProvider>
      <div className="glow" aria-hidden="true"><i className="blob b1" /><i className="blob b2" /><i className="blob b3" /></div>
      <Header />
      <main>
        <Hero />
        <Features />
        <Templates onPick={pickTemplate} />
        <HowItWorks />
        <Pricing />
        <OrderForm template={template} setTemplate={setTemplate} onSubmit={setOrder} />
        <Faq />
      </main>
      <Footer />
      <PayDialog order={order} onClose={() => setOrder(null)} />
    </LangProvider>
  );
}
