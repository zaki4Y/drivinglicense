import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Steps from "./components/Steps";
import Why from "./components/Why";
import Formateurs from "./components/Formateurs";
import Packs from "./components/Packs";
import Quiz from "./components/Quiz";
import Faq from "./components/Faq";
import Location from "./components/Location";
import { Footer, WhatsAppCTA } from "./components/Footer";

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Steps />
        <Why />
        <Formateurs />
        <Packs />
        <Quiz />
        <Faq />
        <Location />
      </main>
      <Footer />
      <WhatsAppCTA />
    </>
  );
}
