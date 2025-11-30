// app/pitch/page.tsx
import HorizontalSections from "@/components/HorizontalSections";
import SectionPanel from "@/components/SectionPanel";

import SectionHero from "@/components/SectionHero";
import SectionWhy from "@/components/SectionWhy";
import SectionProblem from "@/components/SectionProblem";
import SectionProduct from "@/components/SectionProduct";
import SectionCompetitors from "@/components/SectionCompetitors";
import SectionTraction from "@/components/SectionTraction";
import SectionBusiness from "@/components/SectionBusiness";
import SectionPartnership from "@/components/SectionPartnership";
import SectionVision from "@/components/SectionVision";

export default function PitchPage() {
  return (
    <main>
      <HorizontalSections>
        <SectionPanel>
          <SectionHero />
        </SectionPanel>

        <SectionPanel>
          <SectionWhy />
        </SectionPanel>

        <SectionPanel>
          <SectionProblem />
        </SectionPanel>

        <SectionPanel>
          <SectionProduct />
        </SectionPanel>

        <SectionPanel>
          <SectionCompetitors />
        </SectionPanel>

        <SectionPanel>
          <SectionTraction />
        </SectionPanel>

        <SectionPanel>
          <SectionBusiness />
        </SectionPanel>

        <SectionPanel>
          <SectionPartnership />
        </SectionPanel>

        <SectionPanel>
          <SectionVision />
        </SectionPanel>
      </HorizontalSections>
    </main>
  );
}
