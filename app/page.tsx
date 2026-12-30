import BlurIn from "@/components/BlurIn";
import Hero from "@/components/Hero";
import PageShell from "@/components/PageShell";
import Pinned from "@/components/Pinned";
import SelectedWork from "@/components/SelectedWork";
import Sidebar, { AboutMe } from "@/components/Sidebar";

export default function Home() {
  return (
    <PageShell>
      <Hero />
      <div className="grid gap-x-12 gap-y-14 px-8 pb-20 md:px-12 lg:grid-cols-[minmax(0,33fr)_minmax(0,67fr)]">
        <Pinned>
          <BlurIn>
            <Sidebar />
          </BlurIn>
        </Pinned>
        <div id="work" className="min-w-0 scroll-mt-24 md:scroll-mt-8">
          <SelectedWork />
        </div>
        <AboutMe className="lg:hidden" />
      </div>
    </PageShell>
  );
}
