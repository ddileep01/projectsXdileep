import Hero from "@/components/Hero";
import Build from "@/components/Build";
import Predict from "@/components/Predict";
import Animate from "@/components/Animate";
import Vlogs from "@/components/Vlogs";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <main>
        <Build />
        <Predict />
        <Animate />
        <Vlogs />
        <Contact />
      </main>
    </>
  );
}
