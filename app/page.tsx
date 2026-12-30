import BlurIn from "@/components/BlurIn";
import Hero from "@/components/Hero";
import PageShell from "@/components/PageShell";
import Pinned from "@/components/Pinned";
import SelectedWork from "@/components/SelectedWork";
import Sidebar from "@/components/Sidebar";

export default function Home() {
  return (
    <PageShell>
      <div className="grid gap-x-10 gap-y-14 px-8 pt-2 pb-6 md:px-9 md:pt-0 lg:grid-cols-[minmax(0,38.5fr)_minmax(0,61.5fr)] xl:grid-cols-[minmax(0,35.5fr)_minmax(0,64.5fr)]">
        <Pinned>
          <div className="@container lg:flex lg:flex-1 lg:flex-col">
            {/* As wide as the name, which the text below spans end to end */}
            <div className="lg:mx-auto lg:flex lg:w-fit lg:flex-1 lg:flex-col">
              <Hero />
              <BlurIn className="@container mt-7 lg:mt-[2svh] lg:flex lg:flex-1 lg:flex-col">
                <Sidebar />
              </BlurIn>
            </div>
          </div>
        </Pinned>
        <div id="work" className="min-w-0 scroll-mt-24 md:scroll-mt-8">
          <SelectedWork />
        </div>
      </div>
    </PageShell>
  );
}
