import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Calendar, Clock, ArrowUpRight, Search } from "lucide-react";

const articles = [
  {
    category: "Market Analysis",
    title: "NEPSE Index Outlook: Key Support and Resistance Levels for Q1 2026",
    excerpt: "An in-depth technical breakdown of the NEPSE composite index trend, identifying critical price zones and volume patterns for informed trading decisions.",
    date: "Feb 15, 2026",
    readTime: "5 min read",
  },
  {
    category: "Investment Strategy",
    title: "Building a Resilient Portfolio in Nepal's Banking Sector",
    excerpt: "Commercial banks remain a cornerstone of NEPSE. Learn how to evaluate banking stocks using key ratios like P/E, ROE, and NPA coverage.",
    date: "Feb 10, 2026",
    readTime: "7 min read",
  },
  {
    category: "IPO Review",
    title: "Upcoming IPOs: What Investors Should Know Before Applying",
    excerpt: "A comprehensive review of recent and upcoming IPO offerings, examining company fundamentals, valuation, and subscription strategies.",
    date: "Feb 5, 2026",
    readTime: "4 min read",
  },
  {
    category: "Market Update",
    title: "Hydropower Sector: Growth Potential and Investment Risks",
    excerpt: "Nepal's hydropower stocks have shown significant momentum. Analyzing the sector's long-term potential versus short-term volatility risks.",
    date: "Jan 28, 2026",
    readTime: "6 min read",
  },
  {
    category: "Financial Literacy",
    title: "Understanding WACC and Its Role in Stock Valuation",
    excerpt: "A beginner-friendly guide to Weighted Average Cost of Capital and how it's used to assess whether a stock is fairly valued.",
    date: "Jan 20, 2026",
    readTime: "5 min read",
  },
  {
    category: "Investment Tips",
    title: "5 Common Mistakes New Investors Make in NEPSE",
    excerpt: "From chasing tips to ignoring fundamentals — here are the most frequent pitfalls and how to avoid them for sustainable wealth building.",
    date: "Jan 15, 2026",
    readTime: "4 min read",
  },
];

const categories = ["All", "Market Analysis", "Investment Strategy", "IPO Review", "Market Update", "Financial Literacy", "Investment Tips"];

const InsightsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filtered = articles.filter((a) => {
    const matchesCategory = activeCategory === "All" || a.category === activeCategory;
    const matchesSearch =
      searchQuery === "" ||
      a.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="insights" className="section-padding bg-background" ref={ref}>
      <div className="container-narrow mx-auto">
        <div className="text-center mb-12">
          <span className="text-gold text-sm font-semibold tracking-wider uppercase">Insights</span>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mt-2">
            Market Insights & Analysis
          </h2>
        </div>

        {/* Search & Filter */}
        <div className="mb-10 space-y-4">
          <div className="relative max-w-md mx-auto">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search articles..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-border bg-card text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-gold/30"
            />
          </div>
          <div className="flex flex-wrap justify-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-1.5 rounded-full text-xs font-medium transition-colors ${
                  activeCategory === cat
                    ? "gold-gradient text-primary"
                    : "bg-secondary text-muted-foreground hover:text-foreground"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Articles */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((article, i) => (
            <motion.article
              key={article.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="glass-card rounded-xl p-6 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group cursor-pointer"
            >
              <span className="text-xs font-semibold text-gold uppercase tracking-wider">
                {article.category}
              </span>
              <h3 className="text-base font-serif font-semibold text-foreground mt-2 mb-3 group-hover:text-gold transition-colors leading-snug">
                {article.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                {article.excerpt}
              </p>
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <div className="flex items-center gap-3">
                  <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {article.date}</span>
                  <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {article.readTime}</span>
                </div>
                <ArrowUpRight className="w-4 h-4 text-gold opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            </motion.article>
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="text-center text-muted-foreground mt-8">No articles match your search.</p>
        )}
      </div>
    </section>
  );
};

export default InsightsSection;
