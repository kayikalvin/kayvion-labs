// src/pages/Home.jsx
import Hero from "../components/Hero"; // you'll need to extract these as well
import Services from "../components/Services.jsx";
import About from "../components/About.jsx";
import Pricing from "../components/Pricing";
import Testimonials from "../components/Testimonials";
import FAQ from "../components/FAQ";
import Contact from "../components/Contact";
import SEO from "../components/SEO";
import {
  organizationSchema,
  serviceListSchema,
  faqSchema,
} from "../components/schema";
import { SERVICES } from "../utils/servicesdata";
import { FAQS } from "../utils/faqdata";

export default function Home() {
  return (
    <>
      <SEO
        title="Software Engineering, AI & Cloud Solutions"
        description="Kayvion Labs designs and builds enterprise software, AI systems, cloud infrastructure, APIs, and data platforms for organisations across Africa and worldwide."
        path="/"
        jsonLd={[
          organizationSchema(),
          serviceListSchema(SERVICES),
          faqSchema(FAQS),
        ]}
      />

      <Hero />
      <Services />
      <About />
      <Pricing />
      <Testimonials />
      <FAQ />
      <Contact />
    </>
  );
}
