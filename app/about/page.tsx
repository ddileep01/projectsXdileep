import type { Metadata } from "next";
import PageIntro from "@/components/PageIntro";
import Journey from "@/components/Journey";
import Origin from "@/components/Origin";
import Faq from "@/components/Faq";
import { pages } from "@/lib/content";

export const metadata: Metadata = { title: pages.about.title, description: pages.about.intro };

export default function AboutPage() {
  return (
    <>
      <PageIntro {...pages.about} />
      <Journey />
      <Origin />
      <Faq />
    </>
  );
}
