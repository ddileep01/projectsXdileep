import type { Metadata } from "next";
import PageIntro from "@/components/PageIntro";
import DayJob from "@/components/DayJob";
import Code from "@/components/Code";
import { pages } from "@/lib/content";

export const metadata: Metadata = { title: pages.work.title, description: pages.work.intro };

export default function WorkPage() {
  return (
    <>
      <PageIntro {...pages.work} />
      <DayJob />
      <Code />
    </>
  );
}
