import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Mail, Phone, MapPin, Send, Linkedin, Facebook, Instagram } from "lucide-react";
import { z } from "zod";
import { useToast } from "@/hooks/use-toast";

const contactSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  email: z.string().trim().email("Invalid email address").max(255),
  phone: z.string().trim().max(20).optional(),
  subject: z.string().trim().min(1, "Subject is required").max(200),
  message: z.string().trim().min(1, "Message is required").max(2000),
});

const ContactSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const { toast } = useToast();
  const [form, setForm] = useState({ name: "", email: "", phone: "", subject: "", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = contactSchema.safeParse(form);
    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      result.error.errors.forEach((err) => {
        if (err.path[0]) fieldErrors[err.path[0] as string] = err.message;
      });
      setErrors(fieldErrors);
      return;
    }
    setErrors({});
    toast({ title: "Message Sent", description: "Thank you! I'll get back to you shortly." });
    setForm({ name: "", email: "", phone: "", subject: "", message: "" });
  };

  const update = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: "" }));
  };

  return (
    <section id="contact" className="section-padding bg-muted/50" ref={ref}>
      <div className="container-narrow mx-auto">
        <div className="text-center mb-16">
          <span className="text-gold text-sm font-semibold tracking-wider uppercase">Contact</span>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mt-2">
            Book a Consultation
          </h2>
          <p className="text-muted-foreground mt-4 max-w-xl mx-auto">
            Ready to take control of your investments? Get in touch for a personalized advisory session.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="grid md:grid-cols-5 gap-8"
        >
          {/* Info */}
          <div className="md:col-span-2 space-y-6">
            {[
              { icon: Mail, label: "Email", value: "nitesh.dhungana@globalime.com.np" },
              { icon: Phone, label: "Phone", value: "+977 98XX-XXXXXX" },
              { icon: MapPin, label: "Office", value: "Kathmandu, Nepal" },
            ].map((item) => (
              <div key={item.label} className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-gold/10 flex items-center justify-center flex-shrink-0">
                  <item.icon className="w-5 h-5 text-gold" />
                </div>
                <div>
                  <div className="text-xs text-muted-foreground">{item.label}</div>
                  <div className="text-sm font-medium text-foreground">{item.value}</div>
                </div>
              </div>
            ))}

            <div className="pt-4">
              <div className="text-xs text-muted-foreground mb-3">Connect</div>
              <div className="flex gap-3">
                {[Linkedin, Facebook, Instagram].map((Icon, i) => (
                  <a
                    key={i}
                    href="#"
                    className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center hover:bg-gold/10 transition-colors"
                  >
                    <Icon className="w-4 h-4 text-muted-foreground" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="md:col-span-3 glass-card rounded-xl p-6 space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              {[
                { name: "name", label: "Full Name", type: "text" },
                { name: "email", label: "Email", type: "email" },
                { name: "phone", label: "Phone (optional)", type: "tel" },
                { name: "subject", label: "Subject", type: "text" },
              ].map((field) => (
                <div key={field.name}>
                  <label className="text-xs font-medium text-muted-foreground mb-1 block">{field.label}</label>
                  <input
                    type={field.type}
                    value={form[field.name as keyof typeof form]}
                    onChange={(e) => update(field.name, e.target.value)}
                    className="w-full px-3 py-2.5 rounded-lg border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-gold/30"
                  />
                  {errors[field.name] && <span className="text-xs text-destructive mt-1">{errors[field.name]}</span>}
                </div>
              ))}
            </div>
            <div>
              <label className="text-xs font-medium text-muted-foreground mb-1 block">Message</label>
              <textarea
                rows={4}
                value={form.message}
                onChange={(e) => update("message", e.target.value)}
                className="w-full px-3 py-2.5 rounded-lg border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-gold/30 resize-none"
              />
              {errors.message && <span className="text-xs text-destructive mt-1">{errors.message}</span>}
            </div>
            <button
              type="submit"
              className="gold-gradient text-primary font-semibold px-6 py-3 rounded-lg inline-flex items-center gap-2 hover:opacity-90 transition-opacity w-full justify-center"
            >
              <Send className="w-4 h-4" /> Send Message
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactSection;
