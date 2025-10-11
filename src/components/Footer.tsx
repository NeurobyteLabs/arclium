import scribeLogo from "@/assets/synopboost-logo.png";

export const Footer = () => {
  return (
    <footer className="border-t border-border/50 bg-secondary/50 backdrop-blur-sm">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          {/* Logo and Company Info */}
          <div className="md:col-span-2">
            <div className="mb-6 flex items-center space-x-3">
              <div className="relative">
                <img src={scribeLogo} alt="SCRIBE" className="h-12 w-12" />
              </div>
              {/* LOGO FONT FIXED for the Geometric Aeonik Style */}
              <h2 className="font-serif-elegant text-2xl font-thin uppercase tracking-widest text-gray-500 dark:text-white">
                Scribe
              </h2>
            </div>
            {/* SECONDARY FONT: Functional Sans-Serif for Legibility */}
            {/* Adjusted tracking and applied the functional sans-serif font */}
            <p className="font-sans-functional text-xs tracking-normal text-gray-400 dark:text-gray-500">
              © 2024 Neurobytelabs LLC. All rights reserved.
            </p>
          </div>
          {/* Quick Links */}
          <div>
            <h3 className="mb-4 font-semibold text-foreground">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <a
                  href="#features"
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  Features
                </a>
              </li>
              <li>
                <a
                  href="#pricing"
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  Pricing
                </a>
              </li>
              <li>
                <a
                  href="#resources"
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  Resources
                </a>
              </li>
              <li>
                <a
                  href="#faq"
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="mb-4 font-semibold text-foreground">Support</h3>
            <ul className="space-y-2">
              <li>
                <a
                  href="/contact"
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  Contact Us
                </a>
              </li>
              <li>
                <a
                  href="/help"
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  Help Center
                </a>
              </li>
              <li>
                <a
                  href="/privacy"
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  Privacy Policy
                </a>
              </li>
              <li>
                <a
                  href="/terms"
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  Terms of Service
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
};
