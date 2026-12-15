import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Reel from "@/components/Reel";
import Statement from "@/components/Statement";
import Gallery from "@/components/Gallery";
import Features from "@/components/Features";
import Code from "@/components/Code";
import Work from "@/components/Work";
import Faq from "@/components/Faq";
import Closing from "@/components/Closing";

export default function Home() {
  return (
    <div className="site">
      <Header />
      <main>
        <Hero />
        <Reel />
        <Statement />
        <Gallery />
        <Features />
        <Code />
        <Work />
        <Faq />
      </main>
      <Closing />
    </div>
  );
}
