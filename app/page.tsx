import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import FlexibleSolutions from "@/components/sections/FlexibleSolutions";
import BackboneStats from "@/components/sections/BackboneStats";
import Enterprise from "@/components/sections/Enterprise";
import Startups from "@/components/sections/Startups";
import Platforms from "@/components/sections/Platforms";
import Infrastructure from "@/components/sections/Infrastructure";
import WhatsHappening from "@/components/sections/WhatsHappening";
import BookOfWeek from "@/components/sections/BookOfWeek";
import FinalCta from "@/components/sections/FinalCta";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <FlexibleSolutions />
        <BackboneStats />
        <Enterprise />
        <Startups />
        <Platforms />
        <Infrastructure />
        <WhatsHappening />
        <BookOfWeek />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
