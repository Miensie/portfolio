import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { Hero } from "@/components/home/Hero";
import { MethodFlow } from "@/components/home/MethodFlow";
import { Position } from "@/components/home/Position";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { Reveal } from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Section, SectionHeader } from "@/components/ui/Section";
import { projects } from "@/content/projects";
import { site } from "@/content/site";
import { cvAvailable } from "@/lib/cv";

export const metadata: Metadata = {
  title: "Accueil",
  description: site.description,
  alternates: { canonical: "/" },
};

export default function HomePage() {
  const featuredProjects = projects.filter((project) => project.featured).slice(0, 4);

  return (
    <>
      <Hero hasCv={cvAvailable()} />

      <Section labelledBy="position-titre">
        <SectionHeader
          eyebrow="Mon positionnement"
          id="position-titre"
          title="Un socle solide, une ingénierie qui relie"
          intro="Je pars de la chimie et du génie des procédés, et mobilise les outils adaptés pour comprendre et résoudre des problèmes concrets."
        />
        <Position />
      </Section>

      <Section tone="white" labelledBy="demarche-titre">
        <SectionHeader
          eyebrow="Ma démarche"
          id="demarche-titre"
          title="Du besoin à une solution utilisable"
          intro="Chaque projet suit une démarche structurée : comprendre le contexte, s'appuyer sur les connaissances utiles, puis vérifier ce que la solution apporte."
        />
        <MethodFlow />
      </Section>

      <Section labelledBy="projets-titre">
        <SectionHeader
          eyebrow="Réalisations"
          id="projets-titre"
          title="Des projets, des résultats concrets"
          intro="Des études de cas qui détaillent le problème, la démarche suivie, les résultats obtenus et les limites."
        />
        <div className="grid gap-6 md:grid-cols-2">
          {featuredProjects.map((project, index) => (
            <Reveal key={project.slug} delay={index * 100} className="h-full">
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
        <div className="mt-10 flex justify-center">
          <ButtonLink href="/projets/" variant="outline-light">
            Tous les projets <ArrowRight aria-hidden="true" size={18} />
          </ButtonLink>
        </div>
      </Section>

      <Section tone="dark">
        <Reveal className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <p className="font-mono text-[13px] uppercase tracking-[0.08em] text-electric-soft">Et maintenant ?</p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
              Échangeons autour de votre besoin.
            </h2>
            <p className="mt-3 max-w-2xl text-mist-light">{site.opportunities}</p>
          </div>
          <ButtonLink href="/contact/">
            Me contacter <ArrowRight aria-hidden="true" size={18} />
          </ButtonLink>
        </Reveal>
      </Section>
    </>
  );
}
