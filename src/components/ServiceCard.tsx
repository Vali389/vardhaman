import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import { Service } from "@/data/services";
import { accentMap } from "@/lib/accent";

export const ServiceCard = ({ service, index = 0 }: { service: Service; index?: number }) => {
  const a = accentMap[service.accent];
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.7, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
    >
      <Link
        to={`/services/${service.slug}`}
        className="group block relative overflow-hidden rounded-2xl bg-card shadow-card card-hover h-full"
      >
        <div className="relative h-64 overflow-hidden">
          <img
            src={service.image}
            alt={service.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-[1.2s] group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/95 via-primary/30 to-transparent" />
          {service.popular && (
            <span className={`absolute top-4 right-4 ${a.gradient} text-primary-foreground text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full ${a.shadow}`}>
              Popular
            </span>
          )}
          <div className="absolute bottom-4 left-5 right-5">
            <h3 className="font-display text-2xl font-bold text-primary-foreground leading-tight">
              {service.title}
            </h3>
          </div>
        </div>

        <div className="p-6">
          <p className={`text-sm ${a.text} font-medium mb-2 uppercase tracking-wider`}>{service.tagline}</p>
          <p className="text-muted-foreground text-sm leading-relaxed mb-5">{service.short}</p>
          <div className={`flex items-center gap-2 text-primary font-medium text-sm group-hover:${a.text} transition-colors`}>
            Explore Service
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
          </div>
        </div>

        <div className={`absolute inset-x-0 bottom-0 h-1 ${a.gradient} scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500`} />
      </Link>
    </motion.div>
  );
};
