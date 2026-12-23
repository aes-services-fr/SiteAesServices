import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { OffreFetes, OffreLigne } from "./components/OffreFetes";
import { offreEnCours } from "./lib/offre";
import { Services } from "./components/Services";
import { BeforeAfter } from "./components/BeforeAfter";
import { About } from "./components/About";
import { ChantierVideos } from "./components/ChantierVideos";
import { InstagramFeed } from "./components/InstagramFeed";
import { UnSeulInterlocuteur } from "./components/UnSeulInterlocuteur";
import { Reviews } from "./components/Reviews";
import { ServiceArea } from "./components/ServiceArea";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { WhatsAppButton } from "./components/WhatsAppButton";
import { MobileStickyCta } from "./components/MobileStickyCta";
import { ChatWidget } from "./components/ChatWidget";
import { JsonLd } from "./components/JsonLd";
import { Reveal } from "./components/Reveal";

export default function Home() {
  return (
    <>
      <JsonLd />
      {offreEnCours() && <OffreLigne />}
      <Header />
      <main>
        <Hero />
        <Reveal><Services /></Reveal>
        <Reveal><UnSeulInterlocuteur /></Reveal>
        <Reveal><BeforeAfter /></Reveal>
        <Reveal><About /></Reveal>
        <Reveal><Reviews /></Reveal>
        <Reveal><ServiceArea /></Reveal>
        <Reveal><ChantierVideos /></Reveal>
        <Reveal><InstagramFeed /></Reveal>
        {offreEnCours() && <OffreFetes />}
        <Contact />
      </main>
      <Footer />
      <ChatWidget />
      <WhatsAppButton />
      <MobileStickyCta assistant />
    </>
  );
}
