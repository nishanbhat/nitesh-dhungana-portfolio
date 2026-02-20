import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Rajesh Sharma",
    role: "Business Owner, Kathmandu",
    content:
      "Nitesh's guidance on NEPSE investments has been invaluable. His disciplined approach to equity analysis helped me restructure my portfolio and achieve consistent returns over the past year.",
    rating: 5,
  },
  {
    name: "Suman Adhikari",
    role: "IT Professional, Lalitpur",
    content:
      "As a first-time investor, I was overwhelmed by the stock market. Nitesh patiently explained the fundamentals and helped me build a well-diversified portfolio aligned with my risk tolerance.",
    rating: 5,
  },
  {
    name: "Anita Gurung",
    role: "Teacher, Pokhara",
    content:
      "His market research reports are thorough and actionable. I particularly appreciate the sector-wise analysis and timely IPO reviews that have helped me make better investment decisions.",
    rating: 5,
  },
  {
    name: "Bikram Thapa",
    role: "Engineer, Butwal",
    content:
      "Nitesh combines technical analysis with strong fundamentals. His risk assessment for my hydropower stock positions saved me from significant losses during the market correction last quarter.",
    rating: 5,
  },
];

const TestimonialsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="testimonials" className="section-padding bg-background" ref={ref}>
      <div className="container-narrow mx-auto">
        <div className="text-center mb-16">
          <span className="text-gold text-sm font-semibold tracking-wider uppercase">Testimonials</span>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mt-2">
            Client Feedback
          </h2>
          <p className="text-muted-foreground mt-4 max-w-xl mx-auto">
            Trusted by investors across Nepal for transparent and result-oriented advisory services.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass-card rounded-xl p-6 relative"
            >
              <Quote className="w-8 h-8 text-gold/20 absolute top-4 right-4" />
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} className="w-4 h-4 fill-gold text-gold" />
                ))}
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed mb-5">
                "{t.content}"
              </p>
              <div>
                <div className="text-sm font-semibold text-foreground">{t.name}</div>
                <div className="text-xs text-muted-foreground">{t.role}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
