import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Award, Building2, ClipboardCheck, Quote, ShieldCheck, Sparkles, Users } from "lucide-react";
import { Layout } from "@/components/Layout";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { ServiceCard } from "@/components/ServiceCard";
import { Reveal } from "@/components/Reveal";
import { Button } from "@/components/ui/button";
import { services } from "@/data/services";
import { accentMap } from "@/lib/accent";
import heroImg from "@/assets/hero-home.jpg";
import projectsImg from "@/assets/projects-showcase.jpg";

const stats = [
  { value: "12+", label: "Years of Excellence" },
  { value: "450+", label: "Projects Delivered" },
  { value: "NABL", label: "Accredited Lab" },
  { value: "120+", label: "Happy Clients" },
];

const whyUs = [
  { icon: Users, title: "Expert Team", desc: "Qualified, certified professionals across disciplines." },
  { icon: ShieldCheck, title: "Certified Quality", desc: "NABL-Accredited Lab & full IS Code compliance." },
  { icon: Sparkles, title: "Transparent", desc: "Ethical, methodology-driven, professional approach." },
  { icon: Award, title: "One-Stop Solution", desc: "End-to-end engineering & consultancy services." },
];

const process = [
  { icon: ClipboardCheck, step: "01", title: "Brief & Discover", desc: "We listen, study the brief and assess constraints." },
  { icon: Building2, step: "02", title: "Design & Plan", desc: "Concept to GFC drawings backed by methodology." },
  { icon: ShieldCheck, step: "03", title: "Test & Validate", desc: "NABL-accredited testing and quality assurance." },
  { icon: Award, step: "04", title: "Deliver & Support", desc: "Handover with documentation and post-handover care." },
];

const sectors = [
  "Residential",
  "Commercial",
  "Industrial",
  "Institutional",
  "Infrastructure",
  "Healthcare",
  "Hospitality",
  "Government",
];

const testimonials = [
  {
    quote:
      "Vardhaman Alliance delivered our valuation report ahead of schedule with impeccable methodology. Truly professional.",
    name: "R. Krishnamurthy",
    role: "CFO, Stellar Industries",
  },
  {
    quote:
      "Their NABL lab and PMC team gave us complete confidence on quality. Best engineering partner we've worked with.",
    name: "Anita Rao",
    role: "Project Director, Skyline Builders",
  },
  {
    quote:
      "From design to handover, every milestone was met with precision. Highly recommend for serious projects.",
    name: "Vikram Shetty",
    role: "Director, Coastal Realty",
  },
];

const Home = () => {
  const popular = services.filter((s) => s.popular);

  return (
    <Layout>
      <PageHero
        height="screen"
        image={heroImg}
        eyebrow="Engineering • Valuation • Laboratory • PMC"
        title={
          <>
            Building Confidence,<br />
            <span className="text-gradient-gold">Delivering Excellence.</span>
          </>
        }
        subtitle="Vardhaman Alliance is a premier multidisciplinary consultancy delivering reliable engineering and NABL-accredited laboratory solutions across India."
      >
        <div className="flex flex-wrap gap-4">
          <Button asChild size="lg" className="bg-gradient-gold text-primary hover:opacity-90 shadow-gold">
            <Link to="/services">Explore Services <ArrowRight className="ml-2 h-4 w-4" /></Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="bg-transparent border-primary-foreground/40 text-primary-foreground hover:bg-primary-foreground hover:text-primary">
            <Link to="/contact">Talk to an Expert</Link>
          </Button>
        </div>
      </PageHero>

      {/* Stats */}
      <section className="bg-primary text-primary-foreground py-14">
        <div className="container-custom grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.1}>
              <div className="font-display text-4xl md:text-5xl font-bold text-gradient-gold">{s.value}</div>
              <div className="mt-2 text-sm uppercase tracking-[0.2em] text-primary-foreground/70">{s.label}</div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Popular Services */}
      <section className="py-24 bg-secondary/40">
        <div className="container-custom">
          <SectionHeading
            eyebrow="What We Do"
            title="Popular Services"
            subtitle="Trusted, methodology-driven solutions across engineering, valuation, laboratory and project management."
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {popular.map((s, i) => (
              <ServiceCard key={s.slug} service={s} index={i} />
            ))}
          </div>
          <Reveal className="text-center mt-12">
            <Button asChild size="lg" variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
              <Link to="/services">View All Services <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          </Reveal>
        </div>
      </section>

      {/* Process */}
      <section className="py-24">
        <div className="container-custom">
          <SectionHeading
            eyebrow="Our Process"
            title="How We Deliver"
            subtitle="A disciplined, transparent four-step methodology applied to every engagement."
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {process.map((p, i) => (
              <motion.div
                key={p.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="relative p-8 rounded-2xl border border-border bg-card card-hover"
              >
                <span className="absolute top-4 right-5 font-display text-5xl font-bold text-secondary">
                  {p.step}
                </span>
                <div className="h-12 w-12 rounded-xl bg-gradient-gold text-primary flex items-center justify-center mb-5 shadow-gold">
                  <p.icon className="h-6 w-6" />
                </div>
                <h3 className="font-display text-xl font-bold text-primary mb-2">{p.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{p.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Us */}
      <section className="py-24 bg-secondary/40">
        <div className="container-custom">
          <SectionHeading
            eyebrow="Why Choose Us"
            title="The Vardhaman Advantage"
            subtitle="From the first sketch to final handover — quality, transparency and accountability are non-negotiable."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyUs.map((w, i) => {
              const accents = ["gold", "teal", "emerald", "terracotta"] as const;
              const a = accentMap[accents[i]];
              return (
                <motion.div
                  key={w.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  className="group relative p-8 rounded-2xl border border-border bg-card hover:bg-primary hover:border-primary transition-all duration-500"
                >
                  <div className={`h-14 w-14 rounded-xl ${a.gradient} text-primary-foreground flex items-center justify-center mb-5 ${a.shadow}`}>
                    <w.icon className="h-7 w-7" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-primary group-hover:text-primary-foreground transition-colors mb-2">
                    {w.title}
                  </h3>
                  <p className="text-sm text-muted-foreground group-hover:text-primary-foreground/80 transition-colors leading-relaxed">
                    {w.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Sectors / Projects */}
      <section className="py-24">
        <div className="container-custom grid lg:grid-cols-2 gap-16 items-center">
          <Reveal>
            <div className="relative">
              <img
                src={projectsImg}
                alt="Aerial view of completed residential township"
                loading="lazy"
                className="rounded-2xl shadow-elegant"
              />
              <div className="absolute -bottom-6 -left-6 bg-gradient-gold text-primary p-6 rounded-xl shadow-gold hidden md:block">
                <div className="font-display text-3xl font-bold">450+</div>
                <div className="text-xs uppercase tracking-widest">Projects Delivered</div>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="flex items-center gap-3 mb-4">
              <span className="h-[2px] w-10 bg-accent" />
              <span className="text-accent uppercase tracking-[0.3em] text-xs font-semibold">Sectors We Serve</span>
            </div>
            <h2 className="font-display text-3xl md:text-5xl font-bold text-primary leading-tight mb-6">
              Trusted across <span className="text-gradient-gold">every sector.</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-8">
              From large infrastructure projects to boutique commercial developments, our cross-disciplinary
              team brings rigour and reliability to every engagement.
            </p>
            <div className="flex flex-wrap gap-3">
              {sectors.map((s) => (
                <span
                  key={s}
                  className="px-4 py-2 rounded-full bg-secondary text-primary text-sm font-medium border border-border hover:border-accent hover:text-accent transition-colors"
                >
                  {s}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-gradient-navy text-primary-foreground">
        <div className="container-custom">
          <div className="text-center mb-14">
            <div className="flex items-center gap-3 justify-center mb-4">
              <span className="h-[2px] w-10 bg-accent" />
              <span className="text-accent uppercase tracking-[0.3em] text-xs font-semibold">Testimonials</span>
              <span className="h-[2px] w-10 bg-accent" />
            </div>
            <h2 className="font-display text-3xl md:text-5xl font-bold">
              Words from <span className="text-gradient-gold">our clients.</span>
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="relative p-8 rounded-2xl bg-primary-foreground/5 backdrop-blur border border-primary-foreground/10 hover:border-accent/50 transition-colors"
              >
                <Quote className="absolute top-5 right-5 h-8 w-8 text-accent/30" />
                <p className="text-primary-foreground/90 leading-relaxed mb-6 text-sm">"{t.quote}"</p>
                <div>
                  <div className="font-display text-lg font-bold">{t.name}</div>
                  <div className="text-xs text-primary-foreground/60 uppercase tracking-wider">{t.role}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="container-custom">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl bg-gradient-navy p-12 md:p-20 text-center text-primary-foreground">
              <div className="absolute inset-0 opacity-20" style={{ backgroundImage: `url(${heroImg})`, backgroundSize: "cover" }} />
              <div className="relative">
                <h2 className="font-display text-3xl md:text-5xl font-bold mb-4">
                  Ready to start your <span className="text-gradient-gold">next project?</span>
                </h2>
                <p className="text-primary-foreground/80 max-w-xl mx-auto mb-8">
                  From feasibility to handover — partner with a consultancy that brings precision and accountability.
                </p>
                <Button asChild size="lg" className="bg-gradient-gold text-primary hover:opacity-90 shadow-gold">
                  <Link to="/contact">Request a Consultation <ArrowRight className="ml-2 h-4 w-4" /></Link>
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </Layout>
  );
};

export default Home;
