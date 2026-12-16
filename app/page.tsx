import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Reel from "@/components/Reel";
import Statement from "@/components/Statement";
import Clips from "@/components/Clips";
import Origin from "@/components/Origin";
import Features from "@/components/Features";
import DayJob from "@/components/DayJob";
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
        <Clips />
        <Features />
        <DayJob />
        <Code />
        <Origin />
        <Work />
        <Faq />
      </main>
      <Closing />
    </div>
  );
}
