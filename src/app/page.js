import Header from "@/components/Header";
import ScrollReveal from "@/components/ScrollerMotion";
import FAQSection from "@/sections/FaqSection";
import Hero from "@/sections/Hero";
import Intro from "@/sections/IntroSection";
import LastSection from "@/sections/LastSection";
import LifeSection from "@/sections/LifeSection";
import OurOffice from "@/sections/OurOffice";
import ProfessionalBackground from "@/sections/ProfessionalBackground";
import Specialties from "@/sections/Speciality";
import SupportSection from "@/sections/SupportSection";


export default function Home() {
  return (
    <div className="bg-linear-to-br from-white via-amber-50 to-white overflow-hidden">
      <Header />
      <Hero />
      
      <ScrollReveal>
        <LifeSection />
      </ScrollReveal>

      <ScrollReveal>
        <Specialties />
      </ScrollReveal>

      <ScrollReveal>
        <SupportSection />
      </ScrollReveal>

      <ScrollReveal>
        <Intro />
      </ScrollReveal>

      <ScrollReveal>
        <OurOffice />
      </ScrollReveal>

      <ScrollReveal>
        <FAQSection />
      </ScrollReveal>

      <ScrollReveal>
        <ProfessionalBackground />
      </ScrollReveal>

      <ScrollReveal>
        <LastSection />
      </ScrollReveal>
    </div>
  );
}