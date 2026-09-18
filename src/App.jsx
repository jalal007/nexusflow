import { Brands } from "./components/Brands";
import { CtaBanner } from "./components/CtaBanner";
import { Customers } from "./components/Customers";
import { Faq } from "./components/Faq";
import { Features } from "./components/Features";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Pricing } from "./components/Pricing";
import { Solutions } from "./components/Solutions";
import { Stats } from "./components/Stats";

function App() {
  return (
    <>
      <Header />
      <Hero />
      <Brands />
      <Features />
      <Solutions />
      <Stats />
      <Customers />
      <Pricing />
      <Faq />
      <CtaBanner />
      <Footer />
    </>
  );
}

export default App;
