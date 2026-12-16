import type { Metadata } from "next";
import PageIntro from "@/components/PageIntro";
import Reel from "@/components/Reel";
import Clips from "@/components/Clips";
import Instagram from "@/components/Instagram";
import { pages } from "@/lib/content";

export const metadata: Metadata = { title: pages.creative.title, description: pages.creative.intro };

export default function CreativePage() {
  return (
    <>
      <PageIntro {...pages.creative} />
      <Clips />
      <Reel />
      <Instagram />
    </>
  );
}
