import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { GraduationCap, Building2, MapPin, Target } from "lucide-react";

const expertise = [
  "Equity Market Analysis",
  "Portfolio Management",
  "Risk Assessment",
  "Investment Strategy",
  "Technical Analysis",
  "Fundamental Research",
];

const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="section-padding bg-background" ref={ref}>
      <div className="container-narrow mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="text-center mb-16">
            <span className="text-gold text-sm font-semibold tracking-wider uppercase">About</span>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mt-2">
              Professional Background
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-start">
            {/* Bio */}
            <div className="space-y-6">
              <p className="text-muted-foreground leading-relaxed">
                I'm Nitesh Dhungana, a dedicated stock market advisor based in Kathmandu, Nepal. 
                Originally from Butwal, I pursued my Bachelor's degree with a focus on finance 
                and capital markets, which laid the foundation for my career in the securities industry.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Currently serving at <strong className="text-foreground">Global IME Capital Ltd.</strong>, 
                one of Nepal's premier merchant banking and stockbroking firms, I provide 
                comprehensive equity advisory services to individual and institutional investors. 
                My approach combines rigorous fundamental analysis with technical market insights 
                to deliver actionable investment recommendations.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                With a passion for Nepal's evolving capital market, I help clients navigate 
                market complexities, build diversified portfolios, and achieve their long-term 
                financial objectives through disciplined investment strategies.
              </p>

              {/* Info cards */}
              <div className="grid grid-cols-2 gap-4 pt-4">
                {[
                  { icon: Building2, label: "Organization", value: "Global IME Capital Ltd." },
                  { icon: GraduationCap, label: "Education", value: "Bachelor's Completed" },
                  { icon: MapPin, label: "Location", value: "Kathmandu, Nepal" },
                  { icon: Target, label: "Focus", value: "NEPSE Equity Markets" },
                ].map((item) => (
                  <div key={item.label} className="glass-card rounded-xl p-4">
                    <item.icon className="w-5 h-5 text-gold mb-2" />
                    <div className="text-xs text-muted-foreground">{item.label}</div>
                    <div className="text-sm font-semibold text-foreground mt-0.5">{item.value}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Expertise */}
            <div>
              <h3 className="text-xl font-serif font-semibold text-foreground mb-6">
                Core Expertise
              </h3>
              <div className="space-y-4">
                {expertise.map((skill, i) => (
                  <motion.div
                    key={skill}
                    initial={{ opacity: 0, x: 20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.4, delay: i * 0.1 }}
                    className="flex items-center gap-4 group"
                  >
                    <div className="w-10 h-10 rounded-lg bg-gold/10 flex items-center justify-center group-hover:bg-gold/20 transition-colors">
                      <span className="text-gold font-semibold text-sm">{String(i + 1).padStart(2, "0")}</span>
                    </div>
                    <span className="text-foreground font-medium">{skill}</span>
                  </motion.div>
                ))}
              </div>

              {/* CTA */}
              <div className="mt-10 p-6 rounded-xl navy-gradient">
                <p className="text-sm mb-3" style={{ color: "hsl(220, 15%, 70%)" }}>
                  Interested in working together?
                </p>
                <a
                  href="#contact"
                  className="gold-gradient text-primary font-semibold px-6 py-2.5 rounded-lg text-sm inline-block hover:opacity-90 transition-opacity"
                >
                  Get In Touch
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
