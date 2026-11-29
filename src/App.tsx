import { Nav } from "./components/Nav";
import { Hero } from "./sections/Hero";
import { Intro } from "./sections/Intro";
import { Features } from "./sections/Features";
import { Safety } from "./sections/Safety";
import { Pricing } from "./sections/Pricing";
import { FactsSection } from "./sections/Facts";
import { Closing, Footer } from "./sections/Closing";

export default function App() {
  return (
    <>
      <a
        href="#main"
        className="sr-only rounded-full bg-ink px-4 py-2.5 text-sm font-semibold text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60]"
      >
        Skip to content
      </a>
      <Nav />
      <main id="main">
        <Hero />
        <Intro />
        <Features />
        <Safety />
        <Pricing />
        <FactsSection />
        <Closing />
      </main>
      <Footer />
    </>
  );
}
