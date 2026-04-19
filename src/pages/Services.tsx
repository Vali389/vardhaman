import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Layout } from "@/components/Layout";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { ServiceCard } from "@/components/ServiceCard";
import { Reveal } from "@/components/Reveal";
import { Button } from "@/components/ui/button";
import { services } from "@/data/services";
import { accentMap } from "@/lib/accent";
import heroServices from "@/assets/hero-services.jpg";

const Services = () => (
  <Layout>
    <PageHero
      image={heroServices}
      eyebrow="Our Services"
      title={<>Multidisciplinary <span className="text-gradient-gold">consultancy.</span></>}
      subtitle="Engineering, valuation, NABL-accredited laboratory and project management — all under one roof."
    />

    {/* Quick category jumps */}
    <section className="border-b border-border bg-secondary/40">
      <div className="container-custom py-8 flex flex-wrap items-center justify-center gap-3">
        {services.map((s) => {
          const a = accentMap[s.accent];
          return (
            <a
              key={s.slug}
              href={`#${s.slug}`}
              className={`group inline-flex items-center gap-2 rounded-full border ${a.ring} bg-card px-5 py-2 text-sm font-medium text-primary hover:bg-primary hover:text-primary-foreground transition-all`}
            >
              <span className={`h-2 w-2 rounded-full ${a.bar}`} />
              {s.title}
            </a>
          );
        })}
      </div>
    </section>

    <section className="py-24">
      <div className="container-custom">
        <SectionHeading
          eyebrow="What We Offer"
          title="Every Service We Provide"
          subtitle="Click on any service to explore detailed offerings, our process and how we deliver."
        />
        <div className="grid md:grid-cols-2 gap-8">
          {services.map((s, i) => (
            <div key={s.slug} id={s.slug} className="scroll-mt-28">
              <ServiceCard service={s} index={i} />
            </div>
          ))}
        </div>

        <Reveal className="mt-20">
          <div className="rounded-3xl bg-gradient-navy text-primary-foreground p-10 md:p-14 text-center">
            <h3 className="font-display text-2xl md:text-4xl font-bold mb-3">
              Not sure which service fits? <span className="text-gradient-gold">Let's talk.</span>
            </h3>
            <p className="text-primary-foreground/75 max-w-xl mx-auto mb-7">
              Share your project brief — our team will recommend the right blend of services for you.
            </p>
            <Button asChild size="lg" className="bg-gradient-gold text-primary hover:opacity-90 shadow-gold">
              <Link to="/contact">Request a Consultation <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  </Layout>
);

export default Services;
