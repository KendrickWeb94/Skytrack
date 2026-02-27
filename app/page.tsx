import AboutUs from "@/components/screens/about";
import Hero from "@/components/screens/hero";
import Innovation from "@/components/screens/innovation";
import OurCompany from "@/components/screens/our-company";
import OurProjects from "@/components/screens/our-projects";
import OurServices from "@/components/screens/our-services";
import Testimonials from "@/components/screens/testimonials";
import WhyChooseUs from "@/components/screens/why-choose-us";
import { Footer } from "@/components/ui/footer";

import React from "react";

export default function Home() {
  return (
    <React.Fragment>
      <main className="space-y-32 relative">
        <Hero />
        <AboutUs />
        <OurProjects />
        <Innovation />
        <OurCompany />
        <WhyChooseUs />
        <OurServices />
        <Testimonials />
        <div className="pt-24"></div>
        <Footer />
      </main>
    </React.Fragment>
  );
}
