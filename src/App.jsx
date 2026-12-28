import { useEffect } from "react";
import { useRouter } from "./router";
import { useSeo } from "./seo";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Steps from "./components/Steps";
import Why from "./components/Why";
import Formateurs from "./components/Formateurs";
import Packs from "./components/Packs";
import Quiz from "./components/Quiz";
import Blog from "./components/Blog";
import Faq from "./components/Faq";
import Location from "./components/Location";
import ArticlePage from "./components/Article";
import NotFoundPage from "./components/NotFound";
import { Footer, WhatsAppCTA } from "./components/Footer";

function Home() {
  /* Deep link like /#packs or /fr#blog: scroll after the page mounts */
  useEffect(() => {
    if (typeof window === "undefined" || !window.location.hash) return;
    const id = decodeURIComponent(window.location.hash.slice(1));
    const timer = setTimeout(() => document.getElementById(id)?.scrollIntoView({ block: "start" }), 120);
    return () => clearTimeout(timer);
  }, []);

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
        <Blog />
        <Faq />
        <Location />
      </main>
      <Footer />
      <WhatsAppCTA />
    </>
  );
}

export default function App() {
  const { route } = useRouter();
  useSeo(route);

  if (route.name === "article") return <ArticlePage slug={route.slug} />;
  if (route.name === "notFound") return <NotFoundPage />;
  return <Home />;
}
