import { useState } from "react";
import { LangProvider, prefersReducedMotion } from "./lang.jsx";
import Header from "./components/Header.jsx";
import IdeaRibbon from "./components/IdeaRibbon.jsx";
import Hero from "./components/Hero.jsx";
import Templates from "./components/Templates.jsx";
import OrderForm from "./components/OrderForm.jsx";
import PayDialog from "./components/PayDialog.jsx";
import { Features, HowItWorks, Pricing, Faq, Footer } from "./components/Sections.jsx";

export default function App() {
  // Where the order starts from is shared: the examples gallery sets it, the order form reads it.
  // "idea" (their own idea), "create" (we create one) or a template id ("something like this example").
  const [template, setTemplate] = useState("idea");
  const [order, setOrder] = useState(null);

  const pickTemplate = (id) => {
    setTemplate(id);
    document.getElementById("order")?.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth" });
  };

  return (
    <LangProvider>
      <div className="glow" aria-hidden="true"><i className="blob b1" /><i className="blob b2" /><i className="blob b3" /></div>
      <div className="topbar"><Header /><IdeaRibbon /></div>
      <main>
        <Hero />
        <Features />
        <Templates onPick={pickTemplate} onIdea={() => pickTemplate("idea")} />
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
