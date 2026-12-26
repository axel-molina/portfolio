import { notFound } from "next/navigation";
import { About } from "@/components/about";
import { AiWorkflow } from "@/components/ai-workflow";
import { Contact } from "@/components/contact";
import { Experience } from "@/components/experience";
import { Formation } from "@/components/formation";
import { Hero } from "@/components/hero";
import { Projects } from "@/components/projects";
import { Skills } from "@/components/skills";
import { hasLocale } from "@/lib/i18n";

export default async function HomePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  return (
    <main id="top">
      <Hero />
      <About />
      <Projects />
      <Skills />
      <Experience />
      <AiWorkflow />
      <Formation />
      <Contact />
    </main>
  );
}
