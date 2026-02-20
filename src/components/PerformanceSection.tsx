import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from "recharts";
import { TrendingUp, Users, Award, Target } from "lucide-react";

const portfolioData = [
  { month: "Jan", value: 100 },
  { month: "Feb", value: 108 },
  { month: "Mar", value: 105 },
  { month: "Apr", value: 115 },
  { month: "May", value: 122 },
  { month: "Jun", value: 118 },
  { month: "Jul", value: 130 },
  { month: "Aug", value: 135 },
  { month: "Sep", value: 142 },
  { month: "Oct", value: 138 },
  { month: "Nov", value: 150 },
  { month: "Dec", value: 162 },
];

const sectorData = [
  { sector: "Banking", return: 18 },
  { sector: "Hydro", return: 24 },
  { sector: "Insurance", return: 12 },
  { sector: "Microfinance", return: 15 },
  { sector: "Hotels", return: 9 },
];

const stats = [
  { icon: TrendingUp, value: "62%", label: "Avg. Portfolio Growth", suffix: "" },
  { icon: Users, value: "200+", label: "Active Clients", suffix: "" },
  { icon: Award, value: "3+", label: "Years Experience", suffix: "" },
  { icon: Target, value: "85%", label: "Success Rate", suffix: "" },
];

const timeline = [
  { year: "2023", title: "Started Career", description: "Began as equity research trainee in Kathmandu" },
  { year: "2024", title: "Joined Global IME Capital", description: "Appointed as Stock Advisor at one of Nepal's leading brokerages" },
  { year: "2025", title: "Portfolio Milestone", description: "Managed portfolios exceeding ₹50 Crore in total advisory value" },
  { year: "2026", title: "Growing Advisory Practice", description: "Expanded client base with institutional and HNI advisory services" },
];

const PerformanceSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="performance" className="section-padding bg-muted/50" ref={ref}>
      <div className="container-narrow mx-auto">
        <div className="text-center mb-16">
          <span className="text-gold text-sm font-semibold tracking-wider uppercase">Track Record</span>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mt-2">
            Performance & Achievements
          </h2>
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16"
        >
          {stats.map((stat) => (
            <div key={stat.label} className="glass-card rounded-xl p-6 text-center">
              <stat.icon className="w-6 h-6 text-gold mx-auto mb-3" />
              <div className="text-3xl font-serif font-bold text-foreground">{stat.value}</div>
              <div className="text-xs text-muted-foreground mt-1">{stat.label}</div>
            </div>
          ))}
        </motion.div>

        {/* Charts */}
        <div className="grid md:grid-cols-2 gap-6 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="glass-card rounded-xl p-6"
          >
            <h3 className="text-lg font-serif font-semibold text-foreground mb-4">
              Portfolio Growth (Indexed to 100)
            </h3>
            <ResponsiveContainer width="100%" height={250}>
              <AreaChart data={portfolioData}>
                <defs>
                  <linearGradient id="goldGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(40, 65%, 50%)" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="hsl(40, 65%, 50%)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 15%, 88%)" />
                <XAxis dataKey="month" tick={{ fontSize: 12, fill: "hsl(220, 10%, 46%)" }} />
                <YAxis tick={{ fontSize: 12, fill: "hsl(220, 10%, 46%)" }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(0, 0%, 100%)",
                    border: "1px solid hsl(220, 15%, 88%)",
                    borderRadius: "8px",
                    fontSize: "12px",
                  }}
                />
                <Area type="monotone" dataKey="value" stroke="hsl(40, 65%, 50%)" fill="url(#goldGrad)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="glass-card rounded-xl p-6"
          >
            <h3 className="text-lg font-serif font-semibold text-foreground mb-4">
              Sector-wise Returns (%)
            </h3>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={sectorData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 15%, 88%)" />
                <XAxis dataKey="sector" tick={{ fontSize: 12, fill: "hsl(220, 10%, 46%)" }} />
                <YAxis tick={{ fontSize: 12, fill: "hsl(220, 10%, 46%)" }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(0, 0%, 100%)",
                    border: "1px solid hsl(220, 15%, 88%)",
                    borderRadius: "8px",
                    fontSize: "12px",
                  }}
                />
                <Bar dataKey="return" fill="hsl(220, 40%, 13%)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </motion.div>
        </div>

        {/* Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <h3 className="text-xl font-serif font-semibold text-foreground mb-8 text-center">
            Professional Journey
          </h3>
          <div className="relative max-w-2xl mx-auto">
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-border" />
            {timeline.map((item, i) => (
              <div
                key={item.year}
                className={`relative flex items-start gap-6 mb-8 ${
                  i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                <div className="absolute left-4 md:left-1/2 w-3 h-3 rounded-full gold-gradient -translate-x-1.5 mt-1.5" />
                <div className={`ml-10 md:ml-0 md:w-1/2 ${i % 2 === 0 ? "md:pr-12 md:text-right" : "md:pl-12"}`}>
                  <span className="text-gold text-sm font-bold">{item.year}</span>
                  <h4 className="text-base font-semibold text-foreground">{item.title}</h4>
                  <p className="text-sm text-muted-foreground mt-1">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default PerformanceSection;
