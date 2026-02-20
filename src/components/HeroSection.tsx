import { motion } from "framer-motion";
import { ArrowRight, BarChart3 } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";
import profilePhoto from "@/assets/profile-photo.jpg";

const HeroSection = () => {
  return (
    <section
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{
        backgroundImage: `url(${heroBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 navy-gradient opacity-90" />

      <div className="relative z-10 container-narrow mx-auto px-4 md:px-8 py-32 md:py-0">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="inline-flex items-center gap-2 bg-gold/10 border border-gold/20 rounded-full px-4 py-1.5 mb-6">
              <span className="w-2 h-2 rounded-full bg-gold animate-pulse" />
              <span className="text-gold-light text-xs font-medium tracking-wider uppercase">
                SEBON Licensed Advisor
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold leading-tight mb-6" style={{ color: "hsl(45, 60%, 94%)" }}>
              Strategic Stock
              <br />
              Market Advisory
              <span className="text-gold-gradient block mt-1">&amp; Investment Consulting</span>
            </h1>

            <p className="text-lg leading-relaxed mb-8 max-w-lg" style={{ color: "hsl(220, 15%, 70%)" }}>
              Empowering investors with data-driven equity analysis, portfolio management, 
              and strategic investment guidance in Nepal's growing capital market.
            </p>

            <div className="flex flex-wrap gap-4">
              <a
                href="#contact"
                className="gold-gradient text-primary font-semibold px-7 py-3.5 rounded-lg inline-flex items-center gap-2 hover:opacity-90 transition-opacity"
              >
                Book Consultation <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#insights"
                className="border border-gold/30 font-semibold px-7 py-3.5 rounded-lg inline-flex items-center gap-2 hover:bg-gold/10 transition-colors"
                style={{ color: "hsl(40, 60%, 70%)" }}
              >
                <BarChart3 className="w-4 h-4" /> View Market Insights
              </a>
            </div>

            {/* Quick stats */}
            <div className="flex gap-8 mt-12 pt-8" style={{ borderTop: "1px solid hsl(220, 30%, 20%)" }}>
              {[
                { value: "3+", label: "Years Experience" },
                { value: "200+", label: "Clients Served" },
                { value: "₹50Cr+", label: "Portfolio Managed" },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="text-2xl font-serif font-bold text-gold">{stat.value}</div>
                  <div className="text-xs mt-1" style={{ color: "hsl(220, 15%, 55%)" }}>{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Photo */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="hidden md:flex justify-center"
          >
            <div className="relative">
              <div className="w-80 h-96 rounded-2xl overflow-hidden border-2 border-gold/20 shadow-2xl">
                <img
                  src={profilePhoto}
                  alt="Nitesh Dhungana - Stock Market Advisor"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Floating card */}
              <div className="absolute -bottom-6 -left-6 glass-card rounded-xl p-4 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full gold-gradient flex items-center justify-center">
                  <BarChart3 className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-foreground">Global IME Capital</div>
                  <div className="text-xs text-muted-foreground">Stock Advisor</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
