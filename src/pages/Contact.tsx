import { useState } from "react";
import { Mail, MapPin, Phone, Globe, Send } from "lucide-react";
import { Layout } from "@/components/Layout";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import heroContact from "@/assets/hero-contact.jpg";

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", phone: "", subject: "", message: "" });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error("Please fill in name, email and message.");
      return;
    }
    toast.success("Thank you! We'll get back to you within 24 hours.");
    setForm({ name: "", email: "", phone: "", subject: "", message: "" });
  };

  return (
    <Layout>
      <PageHero
        image={heroContact}
        eyebrow="Get in Touch"
        title={<>Let's build <span className="text-gradient-gold">together.</span></>}
        subtitle="Reach out for consultations, quotations or partnerships. Our team responds within 24 hours."
      />

      <section className="py-24">
        <div className="container-custom grid lg:grid-cols-5 gap-12">
          {/* Form */}
          <Reveal className="lg:col-span-3">
            <div className="bg-card border border-border rounded-2xl p-8 md:p-10 shadow-card">
              <h2 className="font-display text-3xl font-bold text-primary mb-2">Send us a message</h2>
              <p className="text-muted-foreground mb-8 text-sm">We typically respond within one business day.</p>
              <form onSubmit={submit} className="space-y-5">
                <div className="grid md:grid-cols-2 gap-5">
                  <div>
                    <label className="text-xs font-semibold uppercase tracking-wider text-primary mb-2 block">Name *</label>
                    <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Your full name" />
                  </div>
                  <div>
                    <label className="text-xs font-semibold uppercase tracking-wider text-primary mb-2 block">Email *</label>
                    <Input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@example.com" />
                  </div>
                </div>
                <div className="grid md:grid-cols-2 gap-5">
                  <div>
                    <label className="text-xs font-semibold uppercase tracking-wider text-primary mb-2 block">Phone</label>
                    <Input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="+91" />
                  </div>
                  <div>
                    <label className="text-xs font-semibold uppercase tracking-wider text-primary mb-2 block">Subject</label>
                    <Input value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} placeholder="How can we help?" />
                  </div>
                </div>
                <div>
                  <label className="text-xs font-semibold uppercase tracking-wider text-primary mb-2 block">Message *</label>
                  <Textarea rows={6} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Tell us about your project..." />
                </div>
                <Button type="submit" size="lg" className="bg-gradient-gold text-primary hover:opacity-90 shadow-gold w-full md:w-auto">
                  Send Message <Send className="ml-2 h-4 w-4" />
                </Button>
              </form>
            </div>
          </Reveal>

          {/* Info */}
          <Reveal delay={0.15} className="lg:col-span-2 space-y-6">
            <div className="bg-gradient-navy text-primary-foreground rounded-2xl p-8 shadow-elegant">
              <h3 className="font-display text-2xl font-bold mb-6">Contact Information</h3>
              <ul className="space-y-5 text-sm">
                <li className="flex gap-4">
                  <div className="h-10 w-10 rounded-lg bg-gradient-gold text-primary flex items-center justify-center shrink-0">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-accent uppercase tracking-wider text-xs font-semibold mb-1">Phone</div>
                    <div>+91 97427 74427</div>
                    <div>+91 96326 17717</div>
                  </div>
                </li>
                <li className="flex gap-4">
                  <div className="h-10 w-10 rounded-lg bg-gradient-gold text-primary flex items-center justify-center shrink-0">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-accent uppercase tracking-wider text-xs font-semibold mb-1">Email</div>
                    <div>vardhamanalliance@gmail.com</div>
                  </div>
                </li>
                <li className="flex gap-4">
                  <div className="h-10 w-10 rounded-lg bg-gradient-gold text-primary flex items-center justify-center shrink-0">
                    <Globe className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-accent uppercase tracking-wider text-xs font-semibold mb-1">Website</div>
                    <div>www.vardhamanalliance.com</div>
                  </div>
                </li>
              </ul>
            </div>

            <div className="bg-card border border-border rounded-2xl p-8">
              <h3 className="font-display text-xl font-bold text-primary mb-4">Our Offices</h3>
              <div className="space-y-5 text-sm">
                <div className="flex gap-3">
                  <MapPin className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-primary">Head Office</div>
                    <div className="text-muted-foreground">836/008, ALUR, BDA Phase-1, Bengaluru — 562103</div>
                  </div>
                </div>
                <div className="flex gap-3">
                  <MapPin className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-primary">Branch Office</div>
                    <div className="text-muted-foreground">P No. 70, Sahara Hills, Kalaburagi — 585103</div>
                  </div>
                </div>
                <div className="pt-3 border-t border-border">
                  <div className="text-xs uppercase tracking-widest text-accent font-semibold mb-2">Regional Operations</div>
                  <div className="text-sm text-muted-foreground">Hubli • Mysore • Bailari</div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
