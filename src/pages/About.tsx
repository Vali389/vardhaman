import { Link } from "react-router-dom";
import { ArrowRight, Eye, Target, Heart, Shield } from "lucide-react";
import { Layout } from "@/components/Layout";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { ServiceCard } from "@/components/ServiceCard";
import { Reveal } from "@/components/Reveal";
import { Button } from "@/components/ui/button";
import { services } from "@/data/services";
import heroAbout from "@/assets/hero-about.jpg";
import valuationImg from "@/assets/service-valuation.jpg";
import storyImg from "@/assets/about-story.jpg";

const values = [
  { icon: Target, title: "Precision", desc: "Methodology-driven outputs at every stage." },
  { icon: Shield, title: "Integrity", desc: "Defensible reports, transparent processes." },
  { icon: Eye, title: "Vision", desc: "Future-ready engineering for evolving clients." },
  { icon: Heart, title: "Commitment", desc: "Long-term partnerships over transactions." },
];

const About = () => {
  const popular = services.filter((s) => s.popular);

  return (
    <Layout>
      <PageHero
        image={heroAbout}
        eyebrow="About Vardhaman Alliance"
        title={<>Built on rigour. <span className="text-gradient-gold">Driven by trust.</span></>}
        subtitle="A multidisciplinary consultancy supporting government and private clients across Karnataka and beyond."
      />

      {/* Story */}
      <section className="py-24">
        <div className="container-custom grid lg:grid-cols-2 gap-16 items-center">
          <Reveal>
            <div className="grid grid-cols-2 gap-4">
              <img src={storyImg} alt="Architectural model and blueprints" loading="lazy" className="rounded-2xl shadow-card aspect-[3/4] object-cover" />
              <img src={valuationImg} alt="Modern commercial building exterior" loading="lazy" className="rounded-2xl shadow-card aspect-[3/4] object-cover mt-12" />
            </div>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="flex items-center gap-3 mb-4">
              <span className="h-[2px] w-10 bg-accent" />
              <span className="text-accent uppercase tracking-[0.3em] text-xs font-semibold">Our Story</span>
            </div>
            <h2 className="font-display text-3xl md:text-5xl font-bold text-primary leading-tight mb-6">
              A decade of <span className="text-gradient-gold">engineering excellence.</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Vardhaman Alliance Pvt Ltd was founded with a singular vision — to deliver multidisciplinary
              consultancy services that combine engineering precision, statutory compliance and laboratory
              science under one roof.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8">
              Today, we partner with infrastructure developers, government bodies, banks, and real estate
              clients across Karnataka and beyond — bringing rigour to every assignment, from valuation
              reports to construction supervision.
            </p>
            <Button asChild className="bg-primary hover:bg-primary-glow">
              <Link to="/contact">Work With Us <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          </Reveal>
        </div>
      </section>

      {/* Mission / Vision */}
      <section className="py-24 bg-primary text-primary-foreground">
        <div className="container-custom grid md:grid-cols-2 gap-10">
          <Reveal>
            <div className="p-10 rounded-2xl border border-primary-foreground/15 bg-primary-glow/30 backdrop-blur">
              <div className="text-accent uppercase tracking-[0.3em] text-xs font-semibold mb-3">Our Mission</div>
              <h3 className="font-display text-3xl font-bold mb-4">Reliable engineering, every single time.</h3>
              <p className="text-primary-foreground/80 leading-relaxed">
                To deliver quality-driven engineering and laboratory services that empower our clients to
                build with confidence — backed by certified processes, transparent methodologies and an
                unwavering commitment to integrity.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="p-10 rounded-2xl border border-primary-foreground/15 bg-primary-glow/30 backdrop-blur">
              <div className="text-accent uppercase tracking-[0.3em] text-xs font-semibold mb-3">Our Vision</div>
              <h3 className="font-display text-3xl font-bold mb-4">India's most trusted consultancy partner.</h3>
              <p className="text-primary-foreground/80 leading-relaxed">
                To be recognised as the country's most reliable multidisciplinary consultancy — known for
                technical excellence, ethical practice and the long-term success of every client we serve.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Values */}
      <section className="py-24">
        <div className="container-custom">
          <SectionHeading
            eyebrow="Our Values"
            title="What we stand for"
            subtitle="Four principles that guide every report, drawing and site visit."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.1}>
                <div className="p-8 rounded-2xl bg-card border border-border text-center card-hover h-full">
                  <div className="h-16 w-16 rounded-2xl bg-gradient-gold text-primary mx-auto flex items-center justify-center mb-5 shadow-gold">
                    <v.icon className="h-8 w-8" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-primary mb-2">{v.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{v.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Services on About */}
      <section className="py-24 bg-secondary/50">
        <div className="container-custom">
          <SectionHeading
            eyebrow="Capabilities"
            title="Popular Services"
            subtitle="A glimpse of the disciplines we cover. Tap any to read more."
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {popular.map((s, i) => (
              <ServiceCard key={s.slug} service={s} index={i} />
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default About;
