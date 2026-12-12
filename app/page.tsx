import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { TrustStrip } from "./components/TrustStrip";
import { Services } from "./components/Services";
import { Decoration } from "./components/Decoration";
import { Gallery } from "./components/Gallery";
import { BeforeAfter } from "./components/BeforeAfter";
import { Method } from "./components/Method";
import { About } from "./components/About";
import { ChantierVideos } from "./components/ChantierVideos";
import { Reviews } from "./components/Reviews";
import { ServiceArea } from "./components/ServiceArea";
import { Faq } from "./components/Faq";
import { FirstVisit } from "./components/FirstVisit";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { WhatsAppButton } from "./components/WhatsAppButton";
import { MobileStickyCta } from "./components/MobileStickyCta";
import { ChatWidget } from "./components/ChatWidget";
import { EstimatorPromo } from "./components/EstimatorPromo";
import { JsonLd } from "./components/JsonLd";
import { Reveal } from "./components/Reveal";
import { BlogTeaser } from "./components/blog/BlogTeaser";
import { getPosts } from "./lib/blog";

export default function Home() {
  const latestPosts = getPosts().slice(0, 3);
  return (
    <>
      <JsonLd />
      <Header />
      <main>
        <Hero />
        <TrustStrip />
        <Reveal>
          <Services
            aside={
              <div className="grid gap-6">
                <EstimatorPromo />
                {latestPosts.length > 0 && <BlogTeaser posts={latestPosts} />}
              </div>
            }
          />
        </Reveal>
        <Reveal><Reviews /></Reveal>
        <Reveal><Method /></Reveal>
        <Reveal><Decoration /></Reveal>
        <Reveal><Gallery /></Reveal>
        <Reveal><BeforeAfter /></Reveal>
        <Reveal><About /></Reveal>
        <Reveal><ChantierVideos /></Reveal>
        <Reveal><ServiceArea /></Reveal>
        <Reveal><Faq /></Reveal>
        <Reveal><FirstVisit /></Reveal>
        <Reveal><Contact /></Reveal>
      </main>
      <Footer />
      <ChatWidget />
      <WhatsAppButton />
      <MobileStickyCta />
    </>
  );
}
