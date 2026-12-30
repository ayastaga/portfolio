import BlurIn from "@/components/BlurIn";
import Hero from "@/components/Hero";
import PageShell from "@/components/PageShell";
import Pinned from "@/components/Pinned";
import SelectedWork from "@/components/SelectedWork";
import Sidebar from "@/components/Sidebar";

export default function Home() {
  return (
    <PageShell>
      <Hero />
      <div className="mx-8 grid gap-x-[clamp(2.5rem,4.5vw,5rem)] gap-y-14 border-t pt-6 pb-20 md:mx-12 lg:grid-cols-[clamp(18rem,24vw,22rem)_minmax(0,1fr)]">
        <Pinned>
          <BlurIn>
            <Sidebar />
          </BlurIn>
        </Pinned>
        <div id="work" className="min-w-0 scroll-mt-24 md:scroll-mt-8">
          <SelectedWork />
        </div>
      </div>
    </PageShell>
  );
}
