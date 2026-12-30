import Hero from "@/components/Hero";
import PageShell from "@/components/PageShell";
import ProjectGrid from "@/components/ProjectGrid";

export default function Home() {
  return (
    <PageShell>
      <Hero />
      <div id="work" className="scroll-mt-24 px-8 pb-20 md:scroll-mt-8 md:px-12">
        <ProjectGrid />
      </div>
    </PageShell>
  );
}
