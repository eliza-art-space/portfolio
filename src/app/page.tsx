import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Gallery } from "@/components/Gallery";
import { Footer } from "@/components/Footer";
import { LightboxProvider } from "@/components/LightboxContext";

export default function Home() {
  return (
    <LightboxProvider>
      <Header />
      <main>
        <Hero />
        <Gallery />
      </main>
      <Footer />
    </LightboxProvider>
  );
}
