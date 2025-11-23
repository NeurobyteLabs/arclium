import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  BookOpen,
  Users,
  ArrowRight,
  CheckCircle,
  TrendingUp,
  Target,
  Sparkles,
  Shield,
  Rocket,
  Activity,
  Database,
  Brain,
  Youtube,
  Instagram,
  Mic,
  Globe,
  Video,
  Search,
  MousePointerClick,
  Send,
  BarChart3,
  HelpCircle,
  Star,
  AlertCircle,
  ChevronDown,
  ChevronUp,
  Menu,
  X,
} from "lucide-react";
import { Link } from "react-router-dom";
import React, { useState, useEffect } from "react";
import CompanyCarousel from "@/components/CompanyCarousel";

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-background/80 backdrop-blur-md border-b border-border/50 py-3" : "bg-transparent py-5"
      }`}
    >
      <div className="container mx-auto px-4 flex items-center justify-between">
        <div className="flex items-center gap-2 font-bold text-xl tracking-tight">
          <div className="bg-primary text-primary-foreground p-1 rounded-lg">
            <Sparkles className="h-5 w-5" />
          </div>
          <span>Arclium</span>
        </div>

        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
          <a href="#features" className="hover:text-primary transition-colors">
            Features
          </a>
          <a href="#how-it-works" className="hover:text-primary transition-colors">
            How it Works
          </a>
          <a href="#pricing" className="hover:text-primary transition-colors">
            Pricing
          </a>
          <a href="#faq" className="hover:text-primary transition-colors">
            FAQ
          </a>
        </nav>

        <div className="hidden md:flex items-center gap-4">
          <Link to="/auth?mode=login" className="text-sm font-medium hover:text-primary transition-colors">
            Sign In
          </Link>
          <Button asChild size="sm" className="bg-primary hover:bg-primary/90 shadow-glow">
            <Link to="/auth?mode=signup">Get Started Free</Link>
          </Button>
        </div>

        <button className="md:hidden p-2" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="absolute top-full left-0 right-0 bg-background border-b border-border/50 p-4 flex flex-col gap-4 md:hidden shadow-2xl animate-in slide-in-from-top-5">
          <a
            href="#features"
            className="text-sm font-medium p-2 hover:bg-muted rounded-md"
            onClick={() => setMobileMenuOpen(false)}
          >
            Features
          </a>
          <a
            href="#pricing"
            className="text-sm font-medium p-2 hover:bg-muted rounded-md"
            onClick={() => setMobileMenuOpen(false)}
          >
            Pricing
          </a>
          <div className="h-px bg-border/50 my-2" />
          <Link to="/auth?mode=login" className="text-sm font-medium p-2 hover:bg-muted rounded-md">
            Sign In
          </Link>
          <Button asChild className="w-full">
            <Link to="/auth?mode=signup">Get Started Free</Link>
          </Button>
        </div>
      )}
    </header>
  );
};

const ProductShowcaseCard = () => (
  <div className="relative mx-auto max-w-md rounded-2xl border border-border/50 bg-card/50 p-6 shadow-2xl backdrop-blur-xl">
    {/* Floating Badge */}
    <div className="absolute -right-4 -top-4 animate-bounce rounded-full bg-green-500 px-3 py-1 text-xs font-bold text-white shadow-lg">
      Match Score: 94%
    </div>

    <div className="flex items-start gap-4">
      <div className="h-12 w-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold text-lg">
        JS
      </div>
      <div className="flex-1 space-y-1">
        <div className="flex items-center justify-between">
          <h4 className="font-semibold">Jane's Book Nook</h4>
          <Badge variant="outline" className="border-blue-500/30 bg-blue-500/10 text-blue-500">
            YouTube
          </Badge>
        </div>
        <p className="text-xs text-muted-foreground">Fantasy & Sci-Fi Reviewer • 12k Subs</p>
      </div>
    </div>

    <div className="mt-4 space-y-3">
      <div className="rounded-lg bg-background/50 p-3 text-sm border border-border/30">
        <div className="flex items-center gap-2 mb-1 text-green-600 font-semibold text-xs uppercase tracking-wider">
          <Sparkles className="h-3 w-3" /> Why it's a match
        </div>
        <p className="text-muted-foreground text-xs leading-relaxed">
          Jane loves <strong>complex magic systems</strong> and recently gave 5 stars to <em>"The Fourth Wing"</em>.
          Your book's elemental magic system is a perfect fit.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <div className="rounded-lg bg-red-500/5 border border-red-500/10 p-2">
          <div className="text-[10px] font-bold text-red-500 uppercase mb-1">Avoid</div>
          <div className="text-xs text-muted-foreground">Cliffhangers</div>
        </div>
        <div className="rounded-lg bg-blue-500/5 border border-blue-500/10 p-2">
          <div className="text-[10px] font-bold text-blue-500 uppercase mb-1">Approach</div>
          <div className="text-xs text-muted-foreground">Mention her cat</div>
        </div>
      </div>
    </div>
  </div>
);

const FaqItem = ({ question, answer }: { question: string; answer: string }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-border/50 last:border-0">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex w-full items-center justify-between py-4 text-left hover:text-primary transition-colors"
      >
        <span className="font-semibold text-sm sm:text-base pr-4">{question}</span>
        {isOpen ? (
          <ChevronUp className="h-5 w-5 text-muted-foreground" />
        ) : (
          <ChevronDown className="h-5 w-5 text-muted-foreground" />
        )}
      </button>
      <div
        className={`overflow-hidden transition-all duration-300 ease-in-out ${
          isOpen ? "max-h-96 opacity-100 pb-4" : "max-h-0 opacity-0"
        }`}
      >
        <p className="text-sm text-muted-foreground leading-relaxed">{answer}</p>
      </div>
    </div>
  );
};

const Landing = () => {
  const companies = ["Amazon KDP", "Goodreads", "BookBub", "Reedsy", "Draft2Digital", "IngramSpark"];

  const painPoints = [
    {
      icon: <AlertCircle className="h-6 w-6" />,
      problem: "Low Response Rates",
      solution: "AI predicts an 85% success probability before you send.",
    },
    {
      icon: <Target className="h-6 w-6" />,
      problem: "Reviewer Ghosting",
      solution: "Profile checks for 'Likelihood to Review' based on history.",
    },
    {
      icon: <BarChart3 className="h-6 w-6" />,
      problem: "Black Box Marketing",
      solution: "Real-time analytics show exactly which platform performs best.",
    },
  ];

  const reviewerSources = [
    { icon: <Video className="h-4 w-4" />, name: "BookTok" },
    { icon: <Youtube className="h-4 w-4" />, name: "BookTube" },
    { icon: <Instagram className="h-4 w-4" />, name: "Bookstagram" },
    { icon: <Mic className="h-4 w-4" />, name: "Podcasts" },
    { icon: <Globe className="h-4 w-4" />, name: "Blogs" },
  ];

  return (
    <main className="min-h-screen bg-background selection:bg-primary/20">
      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-32 pb-16 lg:pt-40 lg:pb-24">
        {/* Ambient Background */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl">
            <div className="absolute top-10 left-10 w-72 h-72 bg-primary/20 rounded-full blur-[100px] opacity-50 mix-blend-screen animate-pulse"></div>
            <div className="absolute bottom-10 right-10 w-72 h-72 bg-purple-500/20 rounded-full blur-[100px] opacity-50 mix-blend-screen animate-pulse delay-1000"></div>
          </div>
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
        </div>

        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
            {/* Text Content */}
            <div className="flex-1 text-center lg:text-left">
              <Badge className="mb-6 border-primary/20 bg-primary/5 text-primary hover:bg-primary/10 px-4 py-1.5 text-sm font-medium backdrop-blur-sm transition-colors">
                <Sparkles className="mr-2 h-3.5 w-3.5" />
                New: AI Campaign Strategist
              </Badge>

              <h1 className="mb-6 text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1]">
                Stop Guessing. <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-purple-500 to-primary animate-gradient bg-300%">
                  Start Strategizing.
                </span>
              </h1>

              <p className="mb-8 text-lg sm:text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto lg:mx-0">
                Don't waste ARC copies on ghosters. Our AI profiles reviewers, predicts their ratings, and writes the
                perfect outreach email for you.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start items-center">
                <Button
                  asChild
                  size="lg"
                  className="w-full sm:w-auto h-12 px-8 text-base shadow-lg shadow-primary/25 transition-all hover:scale-105 hover:shadow-primary/40"
                >
                  <Link to="/auth?mode=signup">
                    Analyze My Book (Free)
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <span className="text-xs text-muted-foreground font-medium">
                  <CheckCircle className="inline h-3 w-3 mr-1 text-green-500" /> No credit card required
                </span>
              </div>
            </div>

            {/* Visual Content (Hero Graphic) */}
            <div className="flex-1 w-full max-w-md lg:max-w-full relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-purple-500/20 blur-3xl rounded-full transform rotate-6"></div>
              <ProductShowcaseCard />

              {/* Floating Elements */}
              <div className="absolute -bottom-6 -left-6 hidden sm:block bg-background/80 backdrop-blur border border-border/50 p-3 rounded-xl shadow-xl animate-float">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                    <Send className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-muted-foreground">Email Optimized</div>
                    <div className="text-sm font-bold">Open Rate +42%</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="border-y border-border/50 bg-muted/20 py-10">
        <div className="container mx-auto px-4">
          <p className="mb-6 text-center text-xs font-semibold uppercase tracking-widest text-muted-foreground/70">
            Trusted by authors publishing on
          </p>
          <CompanyCarousel
            companies={companies}
            className="opacity-50 grayscale hover:grayscale-0 transition-all duration-500"
          />
        </div>
      </section>

      {/* Bento Grid Features */}
      <section id="features" className="py-20 lg:py-32 bg-background">
        <div className="container mx-auto px-4">
          <div className="mb-16 text-center max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Your AI Co-Pilot for Book Launches</h2>
            <p className="text-lg text-muted-foreground">
              The only platform that combines massive data with generative AI to secure more reviews.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[minmax(200px,auto)]">
            {/* Large Feature 1 */}
            <Card className="md:col-span-2 overflow-hidden group border-border/50 bg-gradient-to-br from-card to-muted/50">
              <CardHeader>
                <div className="mb-2 h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                  <Brain className="h-6 w-6" />
                </div>
                <CardTitle>AI Reviewer Profiling</CardTitle>
                <CardDescription className="text-base">
                  Go beyond numbers. Know their style, pet peeves, and preferred tropes before you click send.
                </CardDescription>
              </CardHeader>
              <CardContent className="relative min-h-[200px] p-0">
                <div className="absolute bottom-0 left-0 right-0 top-12 bg-background/50 border-t border-border/50 p-6 backdrop-blur-sm transition-transform group-hover:-translate-y-2">
                  <div className="flex gap-2 overflow-hidden opacity-70">
                    {/* Pseudo-UI elements */}
                    <div className="h-2 w-24 rounded-full bg-primary/20"></div>
                    <div className="h-2 w-16 rounded-full bg-muted-foreground/20"></div>
                    <div className="h-2 w-32 rounded-full bg-muted-foreground/20"></div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Feature 2 */}
            <Card className="md:col-span-1 border-border/50">
              <CardHeader>
                <div className="mb-2 h-10 w-10 rounded-lg bg-purple-500/10 flex items-center justify-center text-purple-500">
                  <Activity className="h-6 w-6" />
                </div>
                <CardTitle>Review Prediction</CardTitle>
                <CardDescription>See likely ratings (e.g., 4.5★) and sentiment before contacting.</CardDescription>
              </CardHeader>
            </Card>

            {/* Feature 3 */}
            <Card className="md:col-span-1 border-border/50">
              <CardHeader>
                <div className="mb-2 h-10 w-10 rounded-lg bg-green-500/10 flex items-center justify-center text-green-500">
                  <Sparkles className="h-6 w-6" />
                </div>
                <CardTitle>Email Rewriter</CardTitle>
                <CardDescription>
                  AI customizes every email to reference the reviewer's specific tastes.
                </CardDescription>
              </CardHeader>
            </Card>

            {/* Large Feature 2 */}
            <Card className="md:col-span-2 overflow-hidden border-border/50 bg-gradient-to-br from-card to-muted/50">
              <div className="flex flex-col md:flex-row h-full">
                <CardHeader className="flex-1">
                  <div className="mb-2 h-10 w-10 rounded-lg bg-orange-500/10 flex items-center justify-center text-orange-500">
                    <Database className="h-6 w-6" />
                  </div>
                  <CardTitle>CRM You Own</CardTitle>
                  <CardDescription className="text-base">
                    Build a career asset. Track every interaction. By book 5, you'll have 200+ superfans on speed dial.
                  </CardDescription>
                </CardHeader>
                <div className="flex-1 bg-muted/30 p-6 flex items-center justify-center">
                  <div className="grid grid-cols-2 gap-3 w-full opacity-80">
                    {reviewerSources.map((s, i) => (
                      <div
                        key={i}
                        className="flex items-center gap-2 bg-background p-2 rounded-md border border-border/50 shadow-sm text-xs"
                      >
                        {s.icon} {s.name}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Streamlined How It Works */}
      <section id="how-it-works" className="py-20 bg-muted/20 relative border-y border-border/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold">From Zero to Campaign in Minutes</h2>
          </div>

          <div className="relative grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Connector Line (Desktop) */}
            <div className="hidden md:block absolute top-8 left-[12%] right-[12%] h-0.5 bg-gradient-to-r from-transparent via-primary/30 to-transparent" />

            {[
              { icon: BookOpen, title: "1. Connect Book", desc: "Enter title & genre." },
              { icon: Search, title: "2. AI Finds Matches", desc: "Scans YouTube, Blogs, etc." },
              { icon: MousePointerClick, title: "3. Select Reviewers", desc: "Approve high-match profiles." },
              { icon: Send, title: "4. Auto-Outreach", desc: "AI writes & sends emails." },
            ].map((step, i) => (
              <div key={i} className="relative flex flex-col items-center text-center group">
                <div className="relative z-10 h-16 w-16 rounded-2xl bg-background border-2 border-border group-hover:border-primary transition-colors flex items-center justify-center mb-4 shadow-sm">
                  <step.icon className="h-8 w-8 text-muted-foreground group-hover:text-primary transition-colors" />
                </div>
                <h3 className="font-bold text-lg mb-2">{step.title}</h3>
                <p className="text-sm text-muted-foreground">{step.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Button asChild variant="outline" className="border-primary/20 hover:bg-primary/5">
              <Link to="/how-it-works">
                See Detailed Process <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Pain Points (Compact) */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {painPoints.map((pt, i) => (
              <div
                key={i}
                className="flex gap-4 items-start p-6 rounded-2xl bg-secondary/20 hover:bg-secondary/40 transition-colors"
              >
                <div className="shrink-0 mt-1 text-destructive bg-destructive/10 p-2 rounded-lg">{pt.icon}</div>
                <div>
                  <h3 className="font-bold text-foreground mb-1">{pt.problem}</h3>
                  <p className="text-sm text-muted-foreground">{pt.solution}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20 bg-muted/20 relative overflow-hidden">
        <div className="container relative mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Simple, AI-First Pricing</h2>
            <p className="text-muted-foreground">Start for free, upgrade for the AI Strategist.</p>
          </div>

          <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-3 items-start">
            {/* Scout */}
            <Card className="bg-background/50 backdrop-blur-sm border-border/50 hover:border-primary/30 transition-colors">
              <CardHeader>
                <CardTitle className="text-xl">Scout</CardTitle>
                <div className="text-3xl font-bold mt-2">
                  $49<span className="text-sm font-normal text-muted-foreground">/mo</span>
                </div>
                <CardDescription>Essential AI profiling tools.</CardDescription>
              </CardHeader>
              <CardContent>
                <Button asChild variant="outline" className="w-full mb-6">
                  <Link to="/auth?mode=signup&plan=scout">Start Scout</Link>
                </Button>
                <ul className="space-y-3 text-sm text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-primary" /> AI Profiling
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-primary" /> Predictions
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-primary" /> Basic CRM
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* Strategist (Highlighted) */}
            <Card className="relative bg-background border-2 border-primary shadow-2xl scale-105 z-10">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-full shadow-lg">
                Most Popular
              </div>
              <CardHeader>
                <CardTitle className="text-xl text-primary">Strategist</CardTitle>
                <div className="text-3xl font-bold mt-2">
                  $99<span className="text-sm font-normal text-muted-foreground">/mo</span>
                </div>
                <CardDescription>Complete AI Co-Pilot.</CardDescription>
              </CardHeader>
              <CardContent>
                <Button asChild className="w-full mb-6 bg-primary hover:bg-primary/90">
                  <Link to="/auth?mode=signup&plan=strategist">Get Strategist</Link>
                </Button>
                <ul className="space-y-3 text-sm font-medium">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-600" /> <b>Everything in Scout</b>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-600" /> AI Campaign Strategy
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-600" /> Email Rewriter Engine
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-600" /> Daily Recommendations
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* Agency */}
            <Card className="bg-background/50 backdrop-blur-sm border-border/50 hover:border-primary/30 transition-colors">
              <CardHeader>
                <CardTitle className="text-xl">Agency</CardTitle>
                <div className="text-3xl font-bold mt-2">Custom</div>
                <CardDescription>For publishers & teams.</CardDescription>
              </CardHeader>
              <CardContent>
                <Button asChild variant="outline" className="w-full mb-6">
                  <a href="https://calendly.com/admin-neurobytelabs/arclium" target="_blank" rel="noopener noreferrer">
                    Contact Sales
                  </a>
                </Button>
                <ul className="space-y-3 text-sm text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-primary" /> Multi-User Access
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-primary" /> Central Dashboard
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-primary" /> Dedicated Support
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* FAQ (Accordion) */}
      <section id="faq" className="py-20 bg-background">
        <div className="container mx-auto px-4 max-w-3xl">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold">Questions?</h2>
          </div>
          <div className="space-y-2">
            <FaqItem
              question="How accurate is the AI profiling?"
              answer="Our AI analyzes public data points from past reviews to identify patterns. While not perfect, it provides a massive strategic advantage over blind guessing."
            />
            <FaqItem
              question="What does 'Success Probability' mean?"
              answer="Based on the reviewer history and genre match, our AI predicts the percentage chance they will actually review your book vs. ghosting you."
            />
            <FaqItem
              question="Does this work for all genres?"
              answer="It works best for Romance, Fantasy, Thriller, Sci-Fi, and Mystery. Non-fiction profiling is available but reviewer pools are smaller."
            />
            <FaqItem
              question="Can I import my own reviewer list?"
              answer="Yes! Upload your existing CSV and our AI will enrich your contacts with profile data and predictions."
            />
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-gradient-to-b from-background to-primary/5">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready for Your AI Co-Pilot?</h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Launch with data, not hope. Get your custom strategy today.
          </p>
          <Button asChild size="lg" className="h-14 px-10 text-lg shadow-xl shadow-primary/20">
            <Link to="/auth?mode=signup">
              Analyze My Book Now <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
          <p className="mt-4 text-sm text-muted-foreground">Free 7-day trial on all plans.</p>
        </div>
      </section>

      <footer className="border-t border-border/50 py-8 bg-background text-center text-sm text-muted-foreground">
        <div className="container mx-auto px-4">
          <div className="flex justify-center gap-6 mb-4">
            <Link to="/resources" className="hover:text-primary">
              Resources
            </Link>
            <Link to="/privacy" className="hover:text-primary">
              Privacy
            </Link>
            <Link to="/terms" className="hover:text-primary">
              Terms
            </Link>
          </div>
          <p>&copy; {new Date().getFullYear()} Arclium. All rights reserved.</p>
        </div>
      </footer>
    </main>
  );
};

export default Landing;
