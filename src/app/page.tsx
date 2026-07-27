import { Hero } from "@/components/sections/Hero";
import { Manifesto } from "@/components/sections/Manifesto";
import { BrandStory } from "@/components/sections/BrandStory";
import { SignatureChip } from "@/components/sections/SignatureChip";
import { Experience } from "@/components/sections/Experience";
import { Events } from "@/components/sections/Events";
import { Pricing } from "@/components/sections/Pricing";
import { Corporate } from "@/components/sections/Corporate";
import { PrivateEvents } from "@/components/sections/PrivateEvents";
import { SocialProof } from "@/components/sections/SocialProof";
import { Gallery } from "@/components/sections/Gallery";
import { InstagramSection } from "@/components/sections/InstagramSection";
import { Booking } from "@/components/sections/Booking";
import { FinalCta } from "@/components/sections/FinalCta";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main className="pb-16 md:pb-0">
      <Hero />
      <Manifesto />
      <BrandStory />
      <SignatureChip />
      <Experience />
      <Events />
      <Pricing />
      <Corporate />
      <PrivateEvents />
      <SocialProof />
      <Gallery />
      <InstagramSection />
      <Booking />
      <FinalCta />
      <Footer />
    </main>
  );
}
