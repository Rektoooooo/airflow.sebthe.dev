import { Hero } from "./sections/Hero";
import { Features } from "./sections/Features";
import { Safety } from "./sections/Safety";
import { Pricing } from "./sections/Pricing";
import { Privacy } from "./sections/Privacy";
import { Footer } from "./sections/Footer";

export default function App() {
  return (
    <>
      <main>
        <Hero />
        <Features />
        <Safety />
        <Pricing />
        <Privacy />
      </main>
      <Footer />
    </>
  );
}
