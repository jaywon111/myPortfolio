import Navbar from "@/components/Navbar";
import StickyCTA from "@/components/StickyCTA";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Capabilities from "@/components/Capabilities";
import WorkGrid from "@/components/WorkGrid";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import ScrollRestore from "@/components/ScrollRestore";

export default function Home() {
  return (
    <main className="bg-paper text-ink min-h-screen overflow-x-clip">
      <ScrollRestore />
      <Navbar />
      <StickyCTA />
      {/* Subtle background video runs from hero through FAQ, stopping
          before the burnt-orange contact section (opaque, covers it). */}
      <div className="relative">
        <div className="absolute inset-0 z-0" aria-hidden="true">
          <div className="sticky top-0 h-[100svh] overflow-hidden">
            <video
              src="/hero-video.mp4"
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              className="w-full h-full object-cover opacity-45 transform-gpu"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-paper/90 via-paper/75 to-paper/45" />
            <div className="absolute inset-0 bg-gradient-to-t from-paper/85 via-transparent to-paper/60" />
          </div>
        </div>
        <div className="relative z-10">
          <Hero />
          <About />
          <Capabilities />
          <WorkGrid />
          <FAQ />
        </div>
      </div>
      <Contact />
      <Footer />
    </main>
  );
}
