import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  TrendingUp,
  PieChart,
  BarChart3,
  Search,
  Briefcase,
  FileText,
} from "lucide-react";

const services = [
  {
    icon: TrendingUp,
    title: "Stock Market Advisory",
    description:
      "Personalized buy/sell recommendations on NEPSE-listed securities backed by thorough research and real-time market analysis.",
  },
  {
    icon: PieChart,
    title: "Portfolio Management",
    description:
      "Structured portfolio construction and rebalancing strategies designed to optimize risk-adjusted returns for your investment goals.",
  },
  {
    icon: BarChart3,
    title: "Technical Analysis",
    description:
      "Chart pattern recognition, trend analysis, and momentum indicators to identify optimal entry and exit points in the market.",
  },
  {
    icon: Search,
    title: "Fundamental Analysis",
    description:
      "In-depth company financials evaluation including earnings, balance sheets, and industry positioning for long-term value investing.",
  },
  {
    icon: Briefcase,
    title: "Investment Planning",
    description:
      "Comprehensive financial goal mapping and investment roadmaps tailored for wealth accumulation, retirement, and capital preservation.",
  },
  {
    icon: FileText,
    title: "Market Research Reports",
    description:
      "Regular sector reports, IPO analysis, and macro-economic assessments to keep you informed about market-moving developments.",
  },
];

const ServicesSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="services" className="section-padding bg-muted/50" ref={ref}>
      <div className="container-narrow mx-auto">
        <div className="text-center mb-16">
          <span className="text-gold text-sm font-semibold tracking-wider uppercase">Services</span>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mt-2">
            Advisory Services
          </h2>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
            Comprehensive financial advisory solutions tailored to help you navigate 
            Nepal's dynamic capital market with confidence.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              ref={ref}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass-card rounded-xl p-6 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group"
            >
              <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center mb-4 group-hover:bg-gold/20 transition-colors">
                <service.icon className="w-6 h-6 text-gold" />
              </div>
              <h3 className="text-lg font-serif font-semibold text-foreground mb-2">
                {service.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
