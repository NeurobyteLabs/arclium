import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  BookOpen,
  Users,
  Search,
  Zap,
  ArrowRight,
  CheckCircle,
  TrendingUp,
  Clock,
  Target,
  BarChart3,
  Sparkles,
  Shield,
  Rocket,
  Activity,
  Database,
  Brain,
} from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";
import React from "react";
import CompanyCarousel from "@/components/CompanyCarousel";

const Landing = () => {
  const [email, setEmail] = useState("");

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle email submission
    console.log("Email submitted:", email);
  };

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

  // SAFEGUARDED PAIN POINTS COPY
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
              Built for Indie Authors
            </Badge>
            <h1
              className="animate-slide-up mb-6 text-4xl font-bold tracking-tight sm:text-6xl lg:text-7xl"
              style={{ animationDelay: "0.1s" }}
            >
              Your AI Co-Pilot for a Bestselling Book Launch
            </h1>
            <p
              className="animate-slide-up mb-8 text-xl leading-relaxed text-muted-foreground sm:text-2xl"
              style={{ animationDelay: "0.2s" }}
            >
              The AI co-pilot for self-published authors: Full-cycle ARC campaigns, secure distribution, guided
              follow-ups, and launch analytics.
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
                  <span className="relative z-10">Get Started</span>
                  <ArrowRight className="relative z-10 ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
                </Link>
              </Button>
            </div>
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
                  {/* Problem Section */}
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

                  {/* Divider */}
                  <div className="h-px w-full bg-gradient-to-r from-transparent via-border to-transparent" />

                  {/* Solution Section */}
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

      {/* Industry Problems Section */}
      <section className="relative bg-muted/30 py-16">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background opacity-50"></div>
        <div className="container relative mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold sm:text-4xl">The harsh reality of indie publishing</h2>
            <p className="mx-auto max-w-3xl text-xl text-muted-foreground">
              These statistics reveal the challenges every indie author faces without the right tools
            </p>
          </div>

          <div className="grid gap-8 text-center md:grid-cols-2 lg:grid-cols-4">
            <Card className="group relative overflow-hidden border-border/50 bg-gradient-card p-6 transition-all duration-500 hover:shadow-glow hover:border-accent/50">
              <div className="absolute inset-0 bg-accent/5 opacity-0 transition-opacity duration-500 group-hover:opacity-100"></div>
              <div className="relative">
                <div className="mb-3 text-4xl font-bold text-accent">89%</div>
                <div className="text-sm leading-relaxed text-muted-foreground">
                  of indie authors spend more time marketing than writing
                </div>
                <div className="mt-2 text-xs text-muted-foreground/60">Source: ALLi Author Survey 2024</div>
              </div>
            </Card>

            <Card className="group relative overflow-hidden border-border/50 bg-gradient-card p-6 transition-all duration-500 hover:shadow-glow hover:border-accent/50">
              <div className="absolute inset-0 bg-accent/5 opacity-0 transition-opacity duration-500 group-hover:opacity-100"></div>
              <div className="relative">
                <div className="mb-3 text-4xl font-bold text-accent">74%</div>
                <div className="text-sm leading-relaxed text-muted-foreground">
                  struggle to get reviews for their books
                </div>
                <div className="mt-2 text-xs text-muted-foreground/60">Source: Reedsy Author Survey 2023</div>
              </div>
            </Card>

            <Card className="group relative overflow-hidden border-border/50 bg-gradient-card p-6 transition-all duration-500 hover:shadow-glow hover:border-accent/50">
              <div className="absolute inset-0 bg-accent/5 opacity-0 transition-opacity duration-500 group-hover:opacity-100"></div>
              <div className="relative">
                <div className="mb-3 text-4xl font-bold text-accent">$1,000</div>
                <div className="text-sm leading-relaxed text-muted-foreground">
                  average self-published author annual income
                </div>
                <div className="mt-2 text-xs text-muted-foreground/60">Source: Written Word Media 2024</div>
              </div>
            </Card>

            <Card className="group relative overflow-hidden border-border/50 bg-gradient-card p-6 transition-all duration-500 hover:shadow-glow hover:border-accent/50">
              <div className="absolute inset-0 bg-accent/5 opacity-0 transition-opacity duration-500 group-hover:opacity-100"></div>
              <div className="relative">
                <div className="mb-3 text-4xl font-bold text-accent">15%</div>
                <div className="text-sm leading-relaxed text-muted-foreground">
                  typical ARC-to-review conversion rate
                </div>
                <div className="mt-2 text-xs text-muted-foreground/60">Source: BookFunnel Analytics 2024</div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/10 via-background to-accent/10 py-16">
        <div className="animate-glow-pulse absolute left-1/3 top-1/2 h-96 w-96 rounded-full bg-primary/10 blur-3xl"></div>
        <div
          className="animate-glow-pulse absolute right-1/3 bottom-1/2 h-96 w-96 rounded-full bg-accent/10 blur-3xl"
          style={{ animationDelay: "2s" }}
        ></div>
        <div className="container relative mx-auto px-4">
          <div className="mx-auto max-w-4xl text-center">
            <h2 className="mb-6 text-4xl font-bold sm:text-5xl lg:text-6xl">Ready to grow your audience & revenue?</h2>
            <p className="mx-auto mb-8 max-w-2xl text-xl leading-relaxed text-muted-foreground">
              Join thousands of authors who've built profitable publishing businesses with AI automation
            </p>

            <div className="flex items-center justify-center gap-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-green-500" />
                <span>No setup fees</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-green-500" />
                <span>Cancel anytime</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section - UPDATED */}
      <section id="pricing" className="relative bg-secondary/30 py-16">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background opacity-50"></div>
        <div className="container relative mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold sm:text-4xl">Simple, transparent pricing</h2>
            <p className="text-xl text-muted-foreground">Choose the perfect Co-Pilot for your publishing goals</p>
          </div>

          <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-3">
            {/* Starter Plan: The Launch Toolkit */}
            <Card className="group relative overflow-hidden border-border/50 bg-gradient-card transition-all duration-500 hover:shadow-glow hover:border-primary/50">
              <div className="absolute inset-0 bg-gradient-brand opacity-0 transition-opacity duration-500 group-hover:opacity-5"></div>
              <div className="relative">
                <CardHeader>
                  <CardTitle>Starter</CardTitle>
                  <CardDescription className="text-muted-foreground">
                    The essential toolkit for a successful and safe launch.
                  </CardDescription>
                  <CardDescription className="text-2xl font-bold">
                    $49<span className="text-sm font-normal">/month</span>
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3 text-sm">
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span>
                        Up to <b>3 Active Campaigns</b>
                      </span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span>
                        <b>AI-Assisted List Building</b> (150 candidates/mo)
                      </span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span>
                        <b>Author-Controlled Verification</b> Workflow
                      </span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span>
                        <b>Guided Outreach Drafts</b> (Manual Send)
                      </span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span>Traceable, Watermarked ARCs</span>
                    </li>
                  </ul>
                  <Button asChild className="mt-6 w-full">
                    <Link to="/auth?mode=signup&plan=starter">Get Started</Link>
                  </Button>
                </CardContent>
              </div>
            </Card>

            {/* Professional Plan: The Career Co-Pilot */}
            <Card className="group relative scale-105 overflow-visible border-2 border-primary bg-gradient-card shadow-glow shadow-primary/20 transition-all duration-500 hover:shadow-xl hover:shadow-primary/40 hover:border-primary">
              <Badge className="pointer-events-none absolute left-1/2 top-0 z-20 -translate-x-1/2 -translate-y-1/2 transform rounded-full border-2 border-primary bg-background px-4 py-1.5 text-xs font-semibold text-primary shadow-glow">
                <span className="inline-flex items-center gap-1">
                  <Sparkles className="h-3 w-3" />
                  Most Popular
                </span>
              </Badge>
              <div className="absolute inset-0 bg-gradient-brand opacity-10"></div>
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-accent/20 opacity-50"></div>
              <div className="relative">
                <CardHeader>
                  <CardTitle>Professional</CardTitle>
                  <CardDescription className="text-muted-foreground">
                    The complete AI Co-Pilot for career authors.
                  </CardDescription>
                  <CardDescription className="text-2xl font-bold">
                    $99<span className="text-sm font-normal">/month</span>
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3 text-sm">
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span>
                        <b>Unlimited Active Campaigns</b>
                      </span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span>
                        <b>Full AI Co-Pilot Suite</b> (Unlimited Candidates)
                      </span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span>
                        <b>One-Click Guided Follow-up System</b>
                      </span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span>
                        <b>Post-Launch Review Tracking</b>
                      </span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span>Reviewer Relationship Manager (CRM)</span>
                    </li>
                  </ul>
                  <Button asChild className="mt-6 w-full">
                    <Link to="/auth?mode=signup&plan=professional">Start My AI-Powered Launch</Link>
                  </Button>
                </CardContent>
              </div>
            </Card>

            {/* Agency Plan: For Teams and Agencies */}
            <Card className="group relative overflow-hidden border-border/50 bg-gradient-card transition-all duration-500 hover:shadow-glow hover:border-primary/50">
              <div className="absolute inset-0 bg-gradient-brand opacity-0 transition-opacity duration-500 group-hover:opacity-5"></div>
              <div className="relative">
                <CardHeader>
                  <CardTitle>Agency</CardTitle>
                  <CardDescription className="text-muted-foreground">
                    For teams managing multiple authors and titles.
                  </CardDescription>
                  <CardDescription className="text-2xl font-bold">
                    Contact Sales<span className="text-sm font-normal"></span>
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3 text-sm">
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span>
                        Everything in <b>Professional</b>
                      </span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span>
                        <b>Multi-User Access</b> & Team Management
                      </span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span>AI Sentiment & Thematic Analysis</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span>Custom Data Source Integration</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span>Dedicated Account Manager</span>
                    </li>
                  </ul>
                  <Button asChild className="mt-6 w-full">
                    <a
                      href="https://calendly.com/admin-neurobytelabs/arclium"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Book a Consultation
                    </a>
                  </Button>
                </CardContent>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Competitor Comparison Section - REVISED & DETAILED */}
      <section id="comparison" className="relative bg-background py-16">
        <div className="absolute inset-0 bg-gradient-to-b from-secondary/30 via-transparent to-secondary/30 opacity-50"></div>
        <div className="container relative mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold sm:text-4xl">The Co-Pilot Advantage</h2>
            <p className="mx-auto max-w-3xl text-xl text-muted-foreground">
              Marketplaces offer a limited pool. Our AI Co-Pilot gives you the tools to build your own professional
              review team safely.
            </p>
          </div>

          <Card className="mx-auto max-w-6xl border-2 border-primary/20 shadow-xl">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-border">
                <thead>
                  <tr className="bg-primary/5">
                    <th className="px-4 py-4 text-left text-sm font-semibold text-foreground sm:px-6">Core Pillar</th>
                    <th className="px-4 py-4 text-center text-sm font-semibold text-muted-foreground sm:px-6">
                      Manual Tools (e.g., BookFunnel)
                    </th>
                    <th className="px-4 py-4 text-center text-sm font-semibold text-muted-foreground sm:px-6">
                      Marketplaces (e.g., Booksprout)
                    </th>
                    <th className="px-4 py-4 text-center text-lg font-bold text-primary sm:px-6">
                      Our AI Co-Pilot (Pro Plan)
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/60">
                  <tr className="hover:bg-card/50">
                    <td className="px-4 py-4 text-left text-sm font-medium text-foreground sm:px-6">
                      Reviewer Sourcing
                    </td>
                    <td className="px-4 py-4 text-center text-sm text-muted-foreground sm:px-6">
                      Fully Manual
                      <br />
                      <span className="text-xs">(Author does 100% of the work)</span>
                    </td>
                    <td className="px-4 py-4 text-center text-sm text-muted-foreground sm:px-6">
                      Shared, Fatigued Pool
                      <br />
                      <span className="text-xs">(Limited to on-platform users)</span>
                    </td>
                    <td className="px-4 py-4 text-center text-sm font-semibold text-foreground sm:px-6">
                      <span className="font-bold text-green-600">AI-Powered Discovery</span>
                      <br />
                      <span className="text-xs">(Finds fresh reviewers across the web)</span>
                    </td>
                  </tr>
                  <tr className="hover:bg-card/50">
                    <td className="px-4 py-4 text-left text-sm font-medium text-foreground sm:px-6">
                      Compliance & Safety
                    </td>
                    <td className="px-4 py-4 text-center text-sm text-destructive sm:px-6">
                      High Risk
                      <br />
                      <span className="text-xs">(Author assumes all liability)</span>
                    </td>
                    <td className="px-4 py-4 text-center text-sm text-muted-foreground sm:px-6">
                      Platform-Level Only
                      <br />
                      <span className="text-xs">(No protection for external outreach)</span>
                    </td>
                    <td className="px-4 py-4 text-center text-sm font-semibold text-foreground sm:px-6">
                      <span className="font-bold text-green-600">Proactive Compliance Co-Pilot</span>
                      <br />
                      <span className="text-xs">(Safeguards your author career)</span>
                    </td>
                  </tr>
                  <tr className="hover:bg-card/50">
                    <td className="px-4 py-4 text-left text-sm font-medium text-foreground sm:px-6">Author Control</td>
                    <td className="px-4 py-4 text-center text-sm text-muted-foreground sm:px-6">
                      Total Control, Total Effort
                      <br />
                      <span className="text-xs">(Time-intensive and manual)</span>
                    </td>
                    <td className="px-4 py-4 text-center text-sm text-muted-foreground sm:px-6">
                      Low Control
                      <br />
                      <span className="text-xs">(Passive "post and pray" model)</span>
                    </td>
                    <td className="px-4 py-4 text-center text-sm font-semibold text-foreground sm:px-6">
                      <span className="font-bold text-green-600">Maximum Control, Minimum Effort</span>
                      <br />
                      <span className="text-xs">(AI assists, author decides)</span>
                    </td>
                  </tr>
                  <tr className="hover:bg-card/50">
                    <td className="px-4 py-4 text-left text-sm font-medium text-foreground sm:px-6">Long-Term Asset</td>
                    <td className="px-4 py-4 text-center text-sm text-muted-foreground sm:px-6">
                      Manual Asset
                      <br />
                      <span className="text-xs">(Requires a separate spreadsheet)</span>
                    </td>
                    <td className="px-4 py-4 text-center text-sm text-destructive sm:px-6">
                      No Asset
                      <br />
                      <span className="text-xs">(You are renting their audience)</span>
                    </td>
                    <td className="px-4 py-4 text-center text-sm font-semibold text-foreground sm:px-6">
                      <span className="font-bold text-green-600">Builds Your Own Asset</span>
                      <br />
                      <span className="text-xs">(Creates a private "Superfan" database)</span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </Card>
        </div>
      </section>

      {/* Competitor Comparison Section */}
      <section id="comparison" className="relative bg-background py-16">
        <div className="absolute inset-0 bg-gradient-to-b from-secondary/30 via-transparent to-secondary/30 opacity-50"></div>
        <div className="container relative mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold sm:text-4xl">The ARC Market Comparison: Why a Co-Pilot Wins</h2>
            <p className="mx-auto max-w-3xl text-xl text-muted-foreground">
              Don't piece together three different tools. See how our Professional plan dominates the competition.
            </p>
          </div>

          <Card className="mx-auto max-w-6xl border-2 border-primary/20 shadow-xl">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-border">
                <thead>
                  <tr className="bg-primary/5">
                    <th className="px-4 py-3 text-left text-sm font-semibold text-foreground sm:px-6">Feature</th>
                    <th className="px-4 py-3 text-center text-sm font-semibold text-foreground sm:px-6">
                      Manual Tool (e.g., BookFunnel)
                    </th>
                    <th className="px-4 py-3 text-center text-sm font-semibold text-foreground sm:px-6">
                      Marketplace (e.g., BookSirens)
                    </th>
                    <th className="px-4 py-3 text-center text-lg font-bold text-primary sm:px-6">
                      Our AI Co-Pilot (Pro Plan)
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/60">
                  {/* Row 1: Reviewer Matching */}
                  <tr className="hover:bg-card/50">
                    <td className="px-4 py-4 text-left text-sm font-medium text-foreground sm:px-6">
                      Reviewer Matching
                    </td>
                    <td className="px-4 py-4 text-center text-sm text-muted-foreground sm:px-6">
                      Manual List Curation
                    </td>
                    <td className="px-4 py-4 text-center text-sm text-muted-foreground sm:px-6">Basic Genre Tagging</td>
                    <td className="px-4 py-4 text-center text-sm font-bold text-green-600 sm:px-6">
                      AI-Assisted (Author Verified)
                    </td>
                  </tr>
                  {/* Row 2: Conversion Automation */}
                  <tr className="hover:bg-card/50">
                    <td className="px-4 py-4 text-left text-sm font-medium text-foreground sm:px-6">
                      Outreach & Follow-up
                    </td>
                    <td className="px-4 py-4 text-center text-sm text-destructive sm:px-6">
                      Fully Manual Author Emails
                    </td>
                    <td className="px-4 py-4 text-center text-sm text-muted-foreground sm:px-6">
                      Basic Platform Reminders
                    </td>
                    <td className="px-4 py-4 text-center text-sm font-bold text-green-600 sm:px-6">
                      One-Click Guided Drafts
                    </td>
                  </tr>
                  {/* Row 3: ARC Limits */}
                  <tr className="hover:bg-card/50">
                    <td className="px-4 py-4 text-left text-sm font-medium text-foreground sm:px-6">
                      ARC Campaign Limit
                    </td>
                    <td className="px-4 py-4 text-center text-sm text-muted-foreground sm:px-6">
                      Capped by plan tier/Downloads
                    </td>
                    <td className="px-4 py-4 text-center text-sm text-muted-foreground sm:px-6">
                      Capped by budget/Fees
                    </td>
                    <td className="px-4 py-4 text-center text-sm font-bold text-green-600 sm:px-6">
                      Unlimited for Books/ARCs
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

      {/* FAQ Section */}

      <section id="faq" className="bg-secondary/30 py-16">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold sm:text-4xl">Frequently Asked Questions</h2>
            <p className="text-xl text-muted-foreground">
              Get answers to common questions about our AI-powered ARC platform
            </p>
          </div>

          <div className="mx-auto grid max-w-4xl gap-8 md:grid-cols-2">
            {/* Q1: How does AI build my list? */}
            <div>
              <h3 className="mb-2 font-semibold">How does your AI build my ARC list?</h3>
              <p className="text-sm text-muted-foreground">
                Our AI Reviewer Match uses collaborative filtering, genre tags, and a proprietary Reviewer Quality Score
                (RQS) to identify the best-fit readers. This maximizes your review conversion rate.
              </p>
            </div>

            {/* Q2: Piracy Protection */}
            <div>
              <h3 className="mb-2 font-semibold">How is my book protected from piracy?</h3>
              <p className="text-sm text-muted-foreground">
                Every digital ARC copy (ePub/MOBI) is delivered with unique, individualized watermarking. This invisible
                fingerprint links the file back to the specific reviewer who downloaded it.
              </p>
            </div>

            {/* Q3: Review Tracking */}
            <div>
              <h3 className="mb-2 font-semibold">What platforms do you track for reviews?</h3>
              <p className="text-sm text-muted-foreground">
                We automatically track review status and provide direct posting links for Amazon (Global), Goodreads,
                BookBub, and personal blogs. The Real-Time Review Analytics dashboard monitors all progress.
              </p>
            </div>

            {/* Q4: Importing Your Own Team */}
            <div>
              <h3 className="mb-2 font-semibold">Can I import my existing email list or ARC team?</h3>
              <p className="text-sm text-muted-foreground">
                Yes. Our Reviewer Import Tool allows you to seamlessly upload your existing subscribers. You can then
                use our automated distribution, RQS tracking, and follow-up features with your own list for a highly
                efficient campaign.
              </p>
            </div>

            {/* Q5: ROI / Guarantee */}
            <div>
              <h3 className="mb-2 font-semibold">What is the expected review conversion rate?</h3>
              <p className="text-sm text-muted-foreground">
                While we can't guarantee a specific number of reviews (due to platform rules), our RQS system
                consistently drives conversion rates 2x higher than manual campaigns, with users typically seeing 20-30%
                of claimed ARCs convert to reviews.
              </p>
            </div>

            {/* Q6: Reviewer Access / Quality */}
            <div>
              <h3 className="mb-2 font-semibold">Are the reviewers professional bloggers or average readers?</h3>
              <p className="text-sm text-muted-foreground">
                Our pool is a vetted mix of avid readers, established bookstagrammers, and reviewers who post to public
                platforms. They are strictly ranked by their Reviewer Quality Score (RQS)—the only metric that matters
                for a successful launch.
              </p>
            </div>

            {/* Q7: Review Window */}
            <div>
              <h3 className="mb-2 font-semibold">When should I run my ARC campaign before launch?</h3>
              <p className="text-sm text-muted-foreground">
                We recommend starting distribution 4-6 weeks before your book's publication date. This gives reviewers
                ample time to read and ensures you have a solid bank of reviews ready to post on or near launch day.
              </p>
            </div>

            {/* Q8: Cancellation Policy */}
            <div>
              <h3 className="mb-2 font-semibold">What is your cancellation policy?</h3>
              <p className="text-sm text-muted-foreground">
                You can cancel your subscription at any time within your dashboard. There are no cancellation fees,
                penalties, or long-term contracts for any of our paid plans.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Landing;
