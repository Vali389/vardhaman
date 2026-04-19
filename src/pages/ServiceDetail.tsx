import { Link, useParams } from "react-router-dom";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Layout } from "@/components/Layout";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { Button } from "@/components/ui/button";
import { getService, services } from "@/data/services";
import { accentMap } from "@/lib/accent";
import NotFound from "./NotFound";

const ServiceDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const service = slug ? getService(slug) : undefined;

  if (!service) return <NotFound />;
  const a = accentMap[service.accent];
  const others = services.filter((s) => s.slug !== service.slug).slice(0, 3);

  return (
    <Layout>
      <PageHero
        image={service.image}
        eyebrow="Service Detail"
        title={service.title}
        subtitle={service.tagline}
        accent={service.accent}
      >
        <Button asChild className={`${a.gradient} text-primary-foreground hover:opacity-90 ${a.shadow}`}>
          <Link to="/contact">Enquire About This Service <ArrowRight className="ml-2 h-4 w-4" /></Link>
        </Button>
      </PageHero>

      <section className="py-24">
        <div className="container-custom grid lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-12">
            <Reveal>
              <div className="flex items-center gap-3 mb-3">
                <span className={`h-[2px] w-10 ${a.bar}`} />
                <span className={`${a.text} uppercase tracking-[0.3em] text-xs font-semibold`}>Overview</span>
              </div>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-primary mb-4">
                About this service
              </h2>
              <p className="text-muted-foreground leading-relaxed text-lg">{service.description}</p>
            </Reveal>

            <Reveal>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-primary mb-6">What We Offer</h2>
              <div className="grid sm:grid-cols-2 gap-3">
                {service.offerings.map((o) => (
                  <div key={o} className={`flex items-start gap-3 p-4 rounded-xl bg-secondary/60 border ${a.ring} transition-colors hover:bg-secondary`}>
                    <CheckCircle2 className={`h-5 w-5 ${a.text} shrink-0 mt-0.5`} />
                    <span className="text-sm text-primary font-medium">{o}</span>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-primary mb-6">Our Process</h2>
              <div className="space-y-4">
                {service.process.map((p, i) => (
                  <div key={p.step} className="flex gap-5 p-6 rounded-2xl border border-border bg-card card-hover">
                    <div className={`h-12 w-12 shrink-0 rounded-xl ${a.gradient} text-primary-foreground font-display font-bold text-xl flex items-center justify-center ${a.shadow}`}>
                      {String(i + 1).padStart(2, "0")}
                    </div>
                    <div>
                      <h3 className="font-display text-xl font-bold text-primary mb-1">{p.step}</h3>
                      <p className="text-muted-foreground text-sm leading-relaxed">{p.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          <aside className="space-y-6 lg:sticky lg:top-28 self-start">
            <Reveal>
              <div className="p-8 rounded-2xl bg-gradient-navy text-primary-foreground shadow-elegant">
                <h3 className="font-display text-2xl font-bold mb-2">Talk to our experts</h3>
                <p className="text-primary-foreground/75 text-sm mb-6">
                  Get a tailored proposal for your {service.title.toLowerCase()} requirement.
                </p>
                <Button asChild className={`w-full ${a.gradient} text-primary-foreground hover:opacity-90`}>
                  <Link to="/contact">Request a Quote</Link>
                </Button>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="p-8 rounded-2xl bg-card border border-border">
                <h3 className="font-display text-xl font-bold text-primary mb-4">Other Services</h3>
                <ul className="space-y-3">
                  {others.map((o) => {
                    const oa = accentMap[o.accent];
                    return (
                      <li key={o.slug}>
                        <Link
                          to={`/services/${o.slug}`}
                          className="flex items-center justify-between gap-3 p-3 rounded-lg hover:bg-secondary transition-colors group"
                        >
                          <span className="flex items-center gap-3">
                            <span className={`h-2 w-2 rounded-full ${oa.bar}`} />
                            <span className="text-sm font-medium text-primary group-hover:text-primary-glow">{o.title}</span>
                          </span>
                          <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:translate-x-1 transition-all" />
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </Reveal>
          </aside>
        </div>
      </section>
    </Layout>
  );
};

export default ServiceDetail;
