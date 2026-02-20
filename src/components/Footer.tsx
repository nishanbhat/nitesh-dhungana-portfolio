import { TrendingUp } from "lucide-react";

const Footer = () => {
  return (
    <footer className="navy-gradient py-16 px-4 md:px-8">
      <div className="container-narrow mx-auto">
        <div className="grid md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-lg gold-gradient flex items-center justify-center">
                <TrendingUp className="w-5 h-5" style={{ color: "hsl(220, 40%, 13%)" }} />
              </div>
              <span className="font-serif text-xl font-bold" style={{ color: "hsl(45, 60%, 94%)" }}>
                Nitesh Dhungana
              </span>
            </div>
            <p className="text-sm leading-relaxed max-w-sm" style={{ color: "hsl(220, 15%, 55%)" }}>
              Professional stock market advisor at Global IME Capital Ltd., providing 
              comprehensive equity advisory and investment consulting services in Nepal.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold mb-4" style={{ color: "hsl(45, 60%, 94%)" }}>Quick Links</h4>
            <ul className="space-y-2">
              {["About", "Services", "Insights", "Performance", "Contact"].map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase()}`}
                    className="text-sm hover:text-gold transition-colors"
                    style={{ color: "hsl(220, 15%, 55%)" }}
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Credentials */}
          <div>
            <h4 className="text-sm font-semibold mb-4" style={{ color: "hsl(45, 60%, 94%)" }}>Credentials</h4>
            <ul className="space-y-2 text-sm" style={{ color: "hsl(220, 15%, 55%)" }}>
              <li>SEBON Licensed</li>
              <li>Global IME Capital Ltd.</li>
              <li>Bachelor's in Finance</li>
              <li>Kathmandu, Nepal</li>
            </ul>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="border-t pt-8 mb-6" style={{ borderColor: "hsl(220, 30%, 20%)" }}>
          <p className="text-xs leading-relaxed" style={{ color: "hsl(220, 15%, 40%)" }}>
            <strong style={{ color: "hsl(220, 15%, 55%)" }}>Disclaimer:</strong> Investment in the stock market is 
            subject to market risks. Past performance is not indicative of future results. The information 
            provided on this website is for educational and informational purposes only and should not be 
            construed as financial advice. Please consult with a qualified financial advisor before making 
            any investment decisions. All investments carry risk, including loss of principal.
          </p>
        </div>

        <div className="text-center text-xs" style={{ color: "hsl(220, 15%, 35%)" }}>
          © {new Date().getFullYear()} Nitesh Dhungana. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
