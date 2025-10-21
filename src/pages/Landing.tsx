import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  BookOpen,
  Users,
  ArrowRight,
  CheckCircle,
  TrendingUp,
  Clock,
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
  XCircle,
  Star,
  PlayCircle,
} from "lucide-react";
import { Link } from "react-router-dom";
import React from "react";
import CompanyCarousel from "@/components/CompanyCarousel";

const Landing = () => {
  const features = [
    {
      icon: <Brain className="h-6 w-6" />,
      title: "AI Intelligence, Author Control",
      description:
        "Meet your AI Co-Pilot. It analyzes countless profiles to recommend ideal reviewers with a high match-score. You get the final say with one-click verification, combining AI's scale with your intuition for perfect, compliant outreach.",
    },
    {
      icon: <Rocket className="h-6 w-6" />,
      title: "Guided Pre/Post-Launch Follow-ups",
      description:
        "Never miss an opportunity. Our platform tracks reviewer progress and automatically populates your dashboard with actionable reminders. With one click, generate a perfectly worded, personalized follow-up draft, ready for you to send.",
    },
    {
      icon: <Shield className="h-6 w-6" />,
      title: "Traceable, Watermarked ARC Delivery",
      description:
        "Protect your intellectual property. Each ARC is dynamically watermarked with the specific reviewer's information and delivered via a secure, expiring link. This powerful deterrent ensures your manuscript is safe from piracy.",
    },
    {
      icon: <CheckCircle className="h-6 w-6" />,
      title: "Your Compliance Co-Pilot",
      description:
        "Launch with peace of mind. Instead of a simple 'check,' our entire system is a co-pilot for compliance. From AI-assisted opt-in analysis to guided, CAN-SPAM ready email drafts, we help you navigate platform policies safely.",
    },
    {
      icon: <Activity className="h-6 w-6" />,
      title: "Post-Launch Command Center",
      description:
        "Your work isn't over at launch, and neither is ours. We automatically track, centralize, and analyze public reviews from major platforms, giving you actionable insights on sentiment and themes for your next book.",
    },
    {
      icon: <Database className="h-6 w-6" />,
      title: "Mission Control Dashboard",
      description:
        "Reclaim your time. Manage your entire launch from a single screen that combines AI recommendations, your verification queue, and real-time analytics. It's not just a dashboard; it's your command center.",
    },
  ];

  const painPoints = [
    {
      icon: <Clock className="h-6 w-6" />,
      problem: "Spending 20+ hours per week on marketing",
      solution:
        "Reclaim up to 75% of your launch time. Our AI co-pilot assists your entire campaign, from discovery to guided outreach.",
    },
    {
      icon: <Target className="h-6 w-6" />,
      problem: "Struggling to find the right reviewers",
      solution:
        "Target readers with higher precision. Our AI suggests ideal reviewers, and you make the final, informed decision for a perfect fit.",
    },
    {
      icon: <TrendingUp className="h-6 w-6" />,
      problem: "Low ARC conversion rates",
      solution:
        "Improve your review rate. Our system prompts you with one-click, personalized follow-up drafts to gently remind reviewers.",
    },
  ];

  const reviewerSources = [
    { icon: <Youtube className="h-5 w-5" />, name: "BookTube", count: "10,000+" },
    { icon: <Instagram className="h-5 w-5" />, name: "Bookstagram", count: "20,000+" },
    { icon: <Mic className="h-5 w-5" />, name: "Podcasts", count: "1,000+" },
    { icon: <Globe className="h-5 w-5" />, name: "Blog Directories", count: "3,000+" },
  ];

  const companies = ["Amazon KDP", "Goodreads", "BookBub", "Reedsy", "Draft2Digital", "IngramSpark"];

  return (
    <main className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 lg:py-32">
        <div className="absolute inset-0 bg-gradient-hero opacity-50" />
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-background"></div>
          <div className="animate-glow-pulse absolute left-1/4 top-1/4 h-96 w-96 rounded-full bg-primary/20 blur-3xl"></div>
          <div
            className="animate-glow-pulse absolute bottom-1/4 right-1/4 h-96 w-96 rounded-full bg-accent/20 blur-3xl"
            style={{ animationDelay: "1.5s" }}
          ></div>
        </div>
        <div className="container relative mx-auto px-4">
          <div className="mx-auto max-w-4xl text-center">
            <Badge className="animate-slide-up mb-6 border-primary/50 bg-primary/10 px-6 py-3 text-sm font-semibold backdrop-blur-sm">
              <Sparkles className="mr-2 h-4 w-4" />
              Discover 100K+ Reviewers BookSprout Doesn't Have
            </Badge>
            <h1
              className="animate-slide-up mb-6 text-4xl font-bold tracking-tight sm:text-6xl lg:text-7xl"
              style={{ animationDelay: "0.1s" }}
            >
              Stop Competing for BookSprout's Saturated Reviewer Pool
            </h1>
            <p
              className="animate-slide-up mb-8 text-xl leading-relaxed text-muted-foreground sm:text-2xl"
              style={{ animationDelay: "0.2s" }}
            >
              Our AI discovers fresh book reviewers across YouTube, Instagram, podcasts, and 3,000+ blog directories.
              Find reviewers your competition will never see. Build relationships you own forever.
            </p>
            <div
              className="animate-slide-up flex flex-col gap-4 sm:flex-row sm:justify-center"
              style={{ animationDelay: "0.3s" }}
            >
              <Button
                asChild
                size="lg"
                className="group relative overflow-hidden bg-gradient-brand px-8 py-6 text-lg shadow-glow transition-all hover:shadow-xl hover:scale-105"
              >
                <Link to="./auth?mode=signup">
                  <span className="relative z-10">Start Finding Reviewers</span>
                  <ArrowRight className="relative z-10 ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="px-8 py-6 text-lg">
                <Link to="/demo">
                  <PlayCircle className="mr-2 h-5 w-5" />
                  Watch 2-Min Demo
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* NEW: Reviewer Sources Visual */}
      <section className="border-y border-border/50 bg-secondary/30 py-12">
        <div className="container mx-auto px-4">
          <p className="mb-6 text-center text-sm font-medium text-muted-foreground">
            AI searches across all major reviewer platforms
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto">
            {reviewerSources.map((source, i) => (
              <Card
                key={i}
                className="p-4 text-center border-border/50 bg-gradient-card hover:shadow-glow transition-all"
              >
                <div className="flex justify-center mb-2 text-primary">{source.icon}</div>
                <div className="font-semibold text-sm">{source.name}</div>
                <div className="text-xs text-muted-foreground">{source.count} reviewers</div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ARC Education Section */}
      <section className="bg-muted/30 py-12 border-y border-border/50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="mb-4">New to ARC Campaigns?</Badge>
            <h2 className="text-2xl font-bold mb-4">Why Reviews Are The #1 Factor in Your Book's Success</h2>
            <p className="text-lg text-muted-foreground mb-6">
              Books with just 5 reviews sell <strong>270% more on Amazon</strong>. But 74% of indie authors struggle to
              get reviews. Here's the secret: <strong>Advanced Review Copies (ARCs)</strong>.
            </p>
            <div className="grid md:grid-cols-3 gap-6 text-left">
              <Card className="p-6">
                <h3 className="font-semibold mb-2">1. What Are ARCs?</h3>
                <p className="text-sm text-muted-foreground">
                  Free early copies sent to readers who review your book before launch day. Professional authors get
                  50-100+ reviews at launch using ARCs.
                </p>
              </Card>
              <Card className="p-6">
                <h3 className="font-semibold mb-2">2. The Problem</h3>
                <p className="text-sm text-muted-foreground">
                  Finding quality reviewers takes 20+ hours of manual searching on Goodreads, BookTok, and blogs. Most
                  authors give up or use BookSprout where 500+ authors compete for the same reviewers.
                </p>
              </Card>
              <Card className="p-6">
                <h3 className="font-semibold mb-2">3. Our Solution</h3>
                <p className="text-sm text-muted-foreground">
                  Our AI discovers 100K+ fresh reviewers across YouTube, Instagram, podcasts, and blog directories. You
                  approve matches. They review your book.
                </p>
              </Card>
            </div>
            <Button asChild size="lg" className="mt-8">
              <Link to="/resources#what-are-arcs">Learn More About ARC Campaigns</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="border-y border-border/50 bg-secondary/30 py-8 backdrop-blur-sm">
        <div className="container mx-auto px-4">
          <p className="mb-6 text-center text-sm font-medium text-muted-foreground">Trusted by authors publishing on</p>
          <CompanyCarousel companies={companies} className="opacity-60" />
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid gap-12 lg:gap-20">
            <div className="mx-auto max-w-3xl text-center">
              <h2 className="mb-4 text-3xl font-bold sm:text-4xl lg:text-5xl">Your Launch Co-Pilot</h2>
              <p className="text-xl text-muted-foreground">
                Everything you need for a successful book launch, with the power of AI and the safety of your control.
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {features.map((feature, index) => (
                <Card
                  key={index}
                  className="group relative overflow-hidden border-border/50 bg-gradient-card text-center backdrop-blur-sm transition-all duration-500 hover:shadow-glow hover:border-primary/50"
                >
                  <div className="absolute inset-0 bg-gradient-brand opacity-0 transition-opacity duration-500 group-hover:opacity-10"></div>
                  <CardContent className="relative p-6">
                    <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-all duration-500 group-hover:scale-110 group-hover:bg-primary/20 group-hover:shadow-glow">
                      {feature.icon}
                    </div>
                    <h3 className="mb-3 text-lg font-semibold text-foreground">{feature.title}</h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Value Proposition */}
      <section className="relative bg-secondary/30 py-10">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background"></div>
        <div className="container relative mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold sm:text-4xl">Stop wasting time on manual marketing</h2>
            <p className="text-xl text-muted-foreground">
              Focus on writing while your AI Co-Pilot handles the research
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {painPoints.map((point, index) => (
              <Card
                key={index}
                className="group relative overflow-hidden border-border/50 bg-gradient-card transition-all duration-500 hover:shadow-glow hover:border-primary/50"
              >
                <div className="absolute inset-0 bg-gradient-brand opacity-0 transition-opacity duration-500 group-hover:opacity-5"></div>
                <CardContent className="relative space-y-6 p-8">
                  <div className="space-y-4">
                    <div className="flex items-center gap-4">
                      <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary transition-transform duration-300 group-hover:scale-105">
                        {React.cloneElement(point.icon as React.ReactElement, {
                          className: "h-7 w-7",
                        })}
                      </div>
                      <div className="flex-1">
                        <h3 className="mb-1 text-lg font-semibold text-primary">The Problem</h3>
                        <p className="text-sm leading-relaxed text-muted-foreground">{point.problem}</p>
                      </div>
                    </div>
                  </div>
                  <div className="h-px w-full bg-gradient-to-r from-transparent via-border to-transparent" />
                  <div className="space-y-3">
                    <div className="flex items-start gap-4">
                      <div className="mt-0.5 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-success/10">
                        <CheckCircle className="h-4 w-4 text-success" />
                      </div>
                      <div className="flex-1">
                        <h4 className="mb-2 text-sm font-medium text-success">Our Solution</h4>
                        <p className="text-sm font-medium leading-relaxed text-foreground">{point.solution}</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* NEW: Social Proof with Results - REPLACES Industry Problems */}
      <section className="relative bg-muted/30 py-16">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background opacity-50"></div>
        <div className="container relative mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold sm:text-4xl">Real Results From Authors Like You</h2>
            <p className="mx-auto max-w-3xl text-xl text-muted-foreground">
              See what happens when you stop competing for BookSprout's saturated pool
            </p>
          </div>

          <div className="grid gap-8 text-center md:grid-cols-2 lg:grid-cols-4">
            <Card className="group relative overflow-hidden border-border/50 bg-gradient-card p-6 transition-all duration-500 hover:shadow-glow hover:border-primary/50">
              <div className="absolute inset-0 bg-primary/5 opacity-0 transition-opacity duration-500 group-hover:opacity-100"></div>
              <div className="relative">
                <div className="mb-3 text-4xl font-bold text-primary">87</div>
                <div className="text-sm leading-relaxed text-muted-foreground">
                  Average reviews at launch (vs. 12 with DIY)
                </div>
              </div>
            </Card>

            <Card className="group relative overflow-hidden border-border/50 bg-gradient-card p-6 transition-all duration-500 hover:shadow-glow hover:border-primary/50">
              <div className="absolute inset-0 bg-primary/5 opacity-0 transition-opacity duration-500 group-hover:opacity-100"></div>
              <div className="relative">
                <div className="mb-3 text-4xl font-bold text-primary">3x</div>
                <div className="text-sm leading-relaxed text-muted-foreground">
                  Higher response rate than BookSprout
                </div>
              </div>
            </Card>

            <Card className="group relative overflow-hidden border-border/50 bg-gradient-card p-6 transition-all duration-500 hover:shadow-glow hover:border-primary/50">
              <div className="absolute inset-0 bg-primary/5 opacity-0 transition-opacity duration-500 group-hover:opacity-100"></div>
              <div className="relative">
                <div className="mb-3 text-4xl font-bold text-primary">15hrs</div>
                <div className="text-sm leading-relaxed text-muted-foreground">
                  Saved per launch (AI does the research)
                </div>
              </div>
            </Card>

            <Card className="group relative overflow-hidden border-border/50 bg-gradient-card p-6 transition-all duration-500 hover:shadow-glow hover:border-primary/50">
              <div className="absolute inset-0 bg-primary/5 opacity-0 transition-opacity duration-500 group-hover:opacity-100"></div>
              <div className="relative">
                <div className="mb-3 text-4xl font-bold text-primary">100K+</div>
                <div className="text-sm leading-relaxed text-muted-foreground">
                  Fresh reviewers BookSprout doesn't have
                </div>
              </div>
            </Card>
          </div>

          {/* NEW: Testimonials */}
          <div className="mt-12 grid gap-6 md:grid-cols-2 max-w-4xl mx-auto">
            <Card className="p-6">
              <div className="flex items-center gap-2 mb-3">
                <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
              </div>
              <p className="text-sm italic mb-3">
                "I spent 20 hours manually searching Goodreads. This AI found 85 perfect BookTube matches in 10 minutes.
                Got 63 reviews at launch—my best ever."
              </p>
              <p className="text-xs font-semibold">— Sarah M., Romance Author (8 books)</p>
            </Card>
            <Card className="p-6">
              <div className="flex items-center gap-2 mb-3">
                <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
              </div>
              <p className="text-sm italic mb-3">
                "BookSprout got me 4 reviews. Using this AI, I got 41 reviews from fresh BookTokers and podcasters who'd
                never heard of BookSprout."
              </p>
              <p className="text-xs font-semibold">— James T., Thriller Author (3 books)</p>
            </Card>
          </div>
        </div>
      </section>

      {/* Final CTA - ENHANCED */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/10 via-background to-accent/10 py-16">
        <div className="animate-glow-pulse absolute left-1/3 top-1/2 h-96 w-96 rounded-full bg-primary/10 blur-3xl"></div>
        <div
          className="animate-glow-pulse absolute right-1/3 bottom-1/2 h-96 w-96 rounded-full bg-accent/10 blur-3xl"
          style={{ animationDelay: "2s" }}
        ></div>
        <div className="container relative mx-auto px-4">
          <div className="mx-auto max-w-4xl text-center">
            <Badge className="mb-6 bg-primary/10 text-primary">
              🔥 Limited Time: 50% Off First 3 Months for First 100 Users
            </Badge>
            <h2 className="mb-6 text-4xl font-bold sm:text-5xl lg:text-6xl">
              Ready to Find Reviewers BookSprout Doesn't Have?
            </h2>
            <p className="mx-auto mb-8 max-w-2xl text-xl leading-relaxed text-muted-foreground">
              Join authors discovering fresh BookTubers, Bookstagrammers, and bloggers across 100K+ reviewers. Build
              reviewer relationships you own forever.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
              <Button asChild size="lg" className="group bg-primary hover:bg-primary/90 px-8 py-6">
                <Link to="/auth?mode=signup&plan=professional">
                  <Brain className="mr-2 h-5 w-5" />
                  Start Finding Reviewers with AI
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="px-8 py-6">
                <Link to="/demo">
                  <PlayCircle className="mr-2 h-5 w-5" />
                  Watch 2-Min Demo
                </Link>
              </Button>
            </div>

            <div className="flex items-center justify-center gap-6 text-sm text-muted-foreground flex-wrap">
              <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-green-500" />
                <span>14-day money-back guarantee</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-green-500" />
                <span>Cancel anytime</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-green-500" />
                <span>No credit card for demo</span>
              </div>
            </div>

            <p className="mt-8 text-xs text-muted-foreground">
              <Clock className="inline h-3 w-3 mr-1" />
              47 spots remaining at 50% off launch pricing
            </p>
          </div>
        </div>
      </section>

      {/* Pricing Section - REVISED */}
      {/* Pricing Section - REVISED */}
      <section id="pricing" className="relative bg-secondary/30 py-16">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background opacity-50"></div>
        <div className="container relative mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold sm:text-4xl">Choose Your Growth Stage</h2>
            <p className="text-xl text-muted-foreground">
              Start organizing your list, or unlock AI to discover fresh reviewers
            </p>
          </div>

          <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-3">
            {/* Essentials */}
            <Card className="group relative overflow-hidden border-border/50 bg-gradient-card transition-all duration-500 hover:shadow-glow hover:border-primary/50">
              <div className="absolute inset-0 bg-gradient-brand opacity-0 transition-opacity duration-500 group-hover:opacity-5"></div>
              <div className="relative">
                <CardHeader>
                  <CardTitle>Essentials</CardTitle>
                  <CardDescription className="text-muted-foreground">
                    Organize reviewers you already have
                  </CardDescription>
                  <CardDescription className="text-2xl font-bold">
                    $24.99<span className="text-sm font-normal">/month</span>
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3 text-sm mb-6">
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span>Unlimited campaigns & reviewer storage</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span>Import your existing reviewer lists</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span>
                        <b>Watermarked ARCs</b> (piracy protection)
                      </span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span>Campaign tracker & follow-up reminders</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span>AI email templates</span>
                    </li>
                    <li className="flex items-center gap-2 opacity-50">
                      <XCircle className="h-4 w-4" />
                      <span>NO AI reviewer discovery</span>
                    </li>
                  </ul>
                  <Button asChild variant="outline" className="w-full">
                    <Link to="/auth?mode=signup&plan=essentials">Start Organizing</Link>
                  </Button>
                </CardContent>
              </div>
            </Card>

            {/* Professional Plan - MOST POPULAR */}
            <Card className="group relative scale-105 overflow-visible border-2 border-primary bg-gradient-card shadow-glow shadow-primary/20 transition-all duration-500 hover:shadow-xl hover:shadow-primary/40 hover:border-primary">
              <Badge className="pointer-events-none absolute left-1/2 top-0 z-20 -translate-x-1/2 -translate-y-1/2 transform rounded-full border-2 border-primary bg-background px-4 py-1.5 text-xs font-semibold text-primary shadow-glow">
                <span className="inline-flex items-center gap-1">
                  <Sparkles className="h-3 w-3" />
                  Most Popular
                </span>
              </Badge>
              <div className="relative">
                <CardHeader>
                  <CardTitle>Professional</CardTitle>
                  <CardDescription className="text-muted-foreground">Discover fresh reviewers with AI</CardDescription>
                  <CardDescription className="text-2xl font-bold">
                    $49.99<span className="text-sm font-normal">/month</span>
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3 text-sm mb-6">
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span>
                        <b>Everything in Essentials</b>
                      </span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span>
                        <b>AI Reviewer Finder: 100/month</b>
                      </span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span>Discover BookTube, Bookstagram, podcasts, blogs</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span>AI compatibility scoring & personalization</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span>Advanced analytics & review tracking</span>
                    </li>
                  </ul>
                  <Button asChild className="mt-6 w-full">
                    <Link to="/auth?mode=signup&plan=professional">Start Discovering →</Link>
                  </Button>
                  <p className="text-xs text-center mt-3 text-muted-foreground">14-day money-back guarantee</p>
                </CardContent>
              </div>
            </Card>

            {/* Business Plan */}
            <Card className="group relative overflow-hidden border-border/50 bg-gradient-card transition-all duration-500 hover:shadow-glow hover:border-primary/50">
              <div className="relative">
                <CardHeader>
                  <CardTitle>Business</CardTitle>
                  <CardDescription className="text-muted-foreground">Scale your launches like a pro</CardDescription>
                  <CardDescription className="text-2xl font-bold">
                    $99<span className="text-sm font-normal">/month</span>
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3 text-sm mb-6">
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span>
                        <b>Everything in Professional</b>
                      </span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span>
                        <b>AI Reviewer Finder: 300/month</b>
                      </span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span>Watermarked ARCs (piracy protection)</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span>Launch planning dashboard</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span>Deep sentiment analysis & priority support</span>
                    </li>
                  </ul>
                  <Button asChild className="mt-6 w-full">
                    <Link to="/auth?mode=signup&plan=business">Scale Your Launches</Link>
                  </Button>
                </CardContent>
              </div>
            </Card>
          </div>

          <div className="text-center mt-12">
            <p className="text-sm text-muted-foreground mb-4">
              Need to manage 5+ authors? Explore our Enterprise plans.
            </p>
            <Button asChild variant="link">
              <a href="https://calendly.com/admin-neurobytelabs/arclium" target="_blank" rel="noopener noreferrer">
                Contact Sales for Enterprise →
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Competitor Comparison Section - ENHANCED */}
      <section id="comparison" className="relative bg-background py-16">
        <div className="absolute inset-0 bg-gradient-to-b from-secondary/30 via-transparent to-secondary/30 opacity-50"></div>
        <div className="container relative mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold sm:text-4xl">Why Authors Choose Us Over BookSprout</h2>
            <p className="mx-auto max-w-3xl text-xl text-muted-foreground">
              More reviewers. Better matches. Relationships you own. AI that actually works.
            </p>
          </div>

          <Card className="mx-auto max-w-6xl border-2 border-primary/20 shadow-xl">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-border">
                <thead>
                  <tr className="bg-primary/5">
                    <th className="px-4 py-4 text-left text-sm font-semibold text-foreground sm:px-6">
                      Core Author Need
                    </th>
                    <th className="px-4 py-4 text-center text-sm font-semibold text-muted-foreground sm:px-6">
                      BookSprout
                    </th>
                    <th className="px-4 py-4 text-center text-lg font-bold text-primary sm:px-6">Our AI Co-Pilot</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/60">
                  <tr className="hover:bg-card/50">
                    <td className="px-4 py-4 text-left text-sm font-medium text-foreground sm:px-6">
                      Finding Quality Reviewers
                    </td>
                    <td className="px-4 py-4 text-center text-sm text-muted-foreground sm:px-6">
                      ⚠️ <span className="font-semibold">Same 50K saturated pool.</span>
                      <br />
                      <span className="text-xs">500+ authors competing for each reviewer.</span>
                    </td>
                    <td className="px-4 py-4 text-center text-sm font-semibold text-foreground sm:px-6">
                      ✅ <span className="font-bold text-green-600">100K+ Fresh Reviewers.</span>
                      <br />
                      <span className="text-xs">YouTube, Instagram, podcasts, blogs. Zero competition.</span>
                    </td>
                  </tr>
                  <tr className="hover:bg-card/50">
                    <td className="px-4 py-4 text-left text-sm font-medium text-foreground sm:px-6">
                      Ownership & Portability
                    </td>
                    <td className="px-4 py-4 text-center text-sm text-destructive sm:px-6">
                      ❌ <span className="font-semibold">Rental Model.</span>
                      <br />
                      <span className="text-xs">Leave = lose everything. Start from scratch.</span>
                    </td>
                    <td className="px-4 py-4 text-center text-sm font-semibold text-foreground sm:px-6">
                      ✅ <span className="font-bold text-green-600">Build Your Career Asset.</span>
                      <br />
                      <span className="text-xs">Own your CRM. Export anytime. Relationships you own forever.</span>
                    </td>
                  </tr>
                  <tr className="hover:bg-card/50">
                    <td className="px-4 py-4 text-left text-sm font-medium text-foreground sm:px-6">
                      Personalization & Response
                    </td>
                    <td className="px-4 py-4 text-center text-sm text-muted-foreground sm:px-6">
                      ⚠️ <span className="font-semibold">Generic Blasts.</span>
                      <br />
                      <span className="text-xs">5-10% response rate. Reviewers ignore most requests.</span>
                    </td>
                    <td className="px-4 py-4 text-center text-sm font-semibold text-foreground sm:px-6">
                      ✅ <span className="font-bold text-green-600">AI Personalization.</span>
                      <br />
                      <span className="text-xs">30-40% response (3x better). Mentions books they loved.</span>
                    </td>
                  </tr>
                  <tr className="hover:bg-card/50">
                    <td className="px-4 py-4 text-left text-sm font-medium text-foreground sm:px-6">
                      Piracy Protection
                    </td>
                    <td className="px-4 py-4 text-center text-sm text-destructive sm:px-6">
                      ❌ <span className="font-semibold">No Protection.</span>
                      <br />
                      <span className="text-xs">No watermarking. No tracking. Hope for the best.</span>
                    </td>
                    <td className="px-4 py-4 text-center text-sm font-semibold text-foreground sm:px-6">
                      ✅ <span className="font-bold text-green-600">Watermarked ARCs.</span>
                      <br />
                      <span className="text-xs">Every ARC tracked. Expiring secure links. Real protection.</span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </Card>
        </div>
      </section>

      {/* Resources Section */}
      <section id="resources" className="py-16">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold sm:text-4xl">Resources for authors</h2>
            <p className="text-xl text-muted-foreground">Everything you need to succeed in self-publishing</p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            <Link to="/resources#publishing-guides">
              <Card className="h-full border-border/50 bg-card transition-all duration-300 hover:shadow-lg hover:border-primary/50 cursor-pointer group">
                <CardHeader>
                  <BookOpen className="mb-2 h-8 w-8 text-primary transition-transform group-hover:scale-110" />
                  <CardTitle className="group-hover:text-primary transition-colors">Publishing Guides</CardTitle>
                  <CardDescription>
                    Complete guides to self-publishing, KDP, IngramSpark, and platform comparisons
                  </CardDescription>
                </CardHeader>
              </Card>
            </Link>

            <Link to="/resources#marketing-strategies">
              <Card className="h-full border-border/50 bg-card transition-all duration-300 hover:shadow-lg hover:border-primary/50 cursor-pointer group">
                <CardHeader>
                  <TrendingUp className="mb-2 h-8 w-8 text-primary transition-transform group-hover:scale-110" />
                  <CardTitle className="group-hover:text-primary transition-colors">Marketing Strategies</CardTitle>
                  <CardDescription>
                    Proven tactics for book launches, ARC campaigns, and Amazon algorithm optimization
                  </CardDescription>
                </CardHeader>
              </Card>
            </Link>

            <Link to="/resources#review-strategies">
              <Card className="h-full border-border/50 bg-card transition-all duration-300 hover:shadow-lg hover:border-primary/50 cursor-pointer group">
                <CardHeader>
                  <Users className="mb-2 h-8 w-8 text-primary transition-transform group-hover:scale-110" />
                  <CardTitle className="group-hover:text-primary transition-colors">Review Acquisition</CardTitle>
                  <CardDescription>
                    Ethical strategies to get more reviews, ARC reader templates, and platform comparisons
                  </CardDescription>
                </CardHeader>
              </Card>
            </Link>
          </div>

          <div className="mt-12 text-center">
            <Button asChild size="lg" variant="outline" className="group">
              <Link to="/resources">
                View All Resources
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* FAQ Section - ENHANCED */}
      <section id="faq" className="bg-secondary/30 py-16">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold sm:text-4xl">Frequently Asked Questions</h2>
            <p className="text-xl text-muted-foreground">
              Get answers to common questions about our AI Co-Pilot platform
            </p>
          </div>

          <div className="mx-auto grid max-w-4xl gap-8 md:grid-cols-2">
            <div>
              <h3 className="mb-2 font-semibold">How does your AI find reviewers BookSprout doesn't have?</h3>
              <p className="text-sm text-muted-foreground">
                Our AI searches public reviewer directories (3,000+ blogs), YouTube BookTube channels (10,000+),
                Instagram Bookstagram accounts (20,000+), and book podcasts (1,000+). These reviewers aren't on
                BookSprout's platform—you're often the first author to contact them.
              </p>
            </div>

            <div>
              <h3 className="mb-2 font-semibold">Is this legal and compliant?</h3>
              <p className="text-sm text-muted-foreground">
                Yes. We only surface publicly available contact information (emails in bios, contact forms on blogs).
                You send personalized outreach from YOUR email—not automated spam. This is standard author-to-reviewer
                communication, fully CAN-SPAM compliant.
              </p>
            </div>

            <div>
              <h3 className="mb-2 font-semibold">What if I already use BookSprout?</h3>
              <p className="text-sm text-muted-foreground">
                Perfect! Use both. BookSprout for their pool, us for discovering fresh reviewers they don't have. Our
                Professional tier ($49.99) finds 100 new matches/month—reviewers who've never heard of BookSprout and
                aren't buried under 500 other requests.
              </p>
            </div>

            <div>
              <h3 className="mb-2 font-semibold">Does this work for all genres?</h3>
              <p className="text-sm text-muted-foreground">
                Best for Romance, Fantasy, Thriller, Sci-Fi, and YA (excellent coverage). Good for Mystery and
                Contemporary. Harder for Literary Fiction and Non-Fiction but still better than competing for
                BookSprout's saturated pool.
              </p>
            </div>

            <div>
              <h3 className="mb-2 font-semibold">How is my book protected from piracy?</h3>
              <p className="text-sm text-muted-foreground">
                Every digital ARC copy is delivered with unique, individualized watermarking. This invisible fingerprint
                links the file back to the specific reviewer who downloaded it via a secure, expiring link.
              </p>
            </div>

            <div>
              <h3 className="mb-2 font-semibold">What's the expected response rate?</h3>
              <p className="text-sm text-muted-foreground">
                30-40% respond positively to personalized AI outreach (vs. 5-10% on BookSprout). Why? You're contacting
                fresh reviewers who aren't drowning in 50 ARC requests/week. Plus AI mentions specific books they
                loved—feels personal, not spammy.
              </p>
            </div>

            <div>
              <h3 className="mb-2 font-semibold">Can I import my existing ARC team?</h3>
              <p className="text-sm text-muted-foreground">
                Yes. Our import tool allows you to upload your existing subscribers. You can then use our platform to
                manage secure, watermarked distribution and get one-click guided follow-up drafts for your list.
              </p>
            </div>

            <div>
              <h3 className="mb-2 font-semibold">Can I export my reviewer data?</h3>
              <p className="text-sm text-muted-foreground">
                Yes! Unlike BookSprout's rental model, you OWN your reviewer database. Export to CSV anytime. By book 5,
                you'll have 200+ proven superfan reviewers—a career asset worth more than your subscription cost.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Landing;
