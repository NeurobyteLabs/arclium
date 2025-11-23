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
  Search,
  MousePointerClick,
  Send,
  BarChart3,
  Star,
  AlertCircle,
  Video,
  ScanLine,
  FileText,
  UserCheck,
  HelpCircle,
} from "lucide-react";
import { Link } from "react-router-dom";
import React from "react";
import CompanyCarousel from "@/components/CompanyCarousel";

const Landing = () => {
  // Features Data (Unchanged)
  const features = [
    {
      icon: <Brain className="h-6 w-6" />,
      title: "AI Reviewer Profiling",
      description:
        "Go beyond numbers. Our AI profiles reviewers on their style, pet peeves, and preferred genres based on their past reviews. Know who they are, not just their score.",
    },
    {
      icon: <Rocket className="h-6 w-6" />,
      title: "AI Campaign Strategy Generator",
      description:
        "Get a day-by-day action plan. Based on your book and data from similar successful launches, our AI generates a complete campaign strategy, from timeline to reviewer mix.",
    },
    {
      icon: <Sparkles className="h-6 w-6" />,
      title: "AI Email Optimization Engine",
      description:
        "Stop using generic templates. Our AI rewrites your outreach emails to resonate with each specific reviewer, referencing their known preferences and pet peeves.",
    },
    {
      icon: <Activity className="h-6 w-6" />,
      title: "AI Review Prediction Engine",
      description:
        "See the likely outcome. For each reviewer, our AI predicts the Likelihood to Review, Expected Rating (e.g., 4-4.5 stars), and Review Sentiment (Positive/Mixed).",
    },
    {
      icon: <BarChart3 className="h-6 w-6" />,
      title: "Real-Time Campaign Intelligence",
      description:
        "Track performance with an AI data analyst. See daily AI recommendations, open rates, download rates, and discover patterns like BookTube reviewers responding 2x better on Tuesdays.",
    },
    {
      icon: <Database className="h-6 w-6" />,
      title: "Reviewer CRM You Own",
      description:
        "Build your career asset. Track every reviewer performance history. Tag superfans. Export anytime. By book 5, you will have 200+ proven reviewers—relationships you own forever.",
    },
  ];

  const painPoints = [
    {
      icon: <AlertCircle className="h-6 w-6" />,
      problem: "You send 50 ARCs. Only 5 actually review. You have no idea why.",
      solution:
        "Our AI predicts Success Probability: 85% for each reviewer. More importantly, it tells you why—Pet Peeve: Hates info-dumping. You avoid time-wasters.",
    },
    {
      icon: <Target className="h-6 w-6" />,
      problem: "You waste hours finding reviewers who never respond or ghost you.",
      solution:
        "AI finds and profiles reviewers across YouTube, Instagram, blogs, and podcasts. See their pet peeves and best approach before you ever contact them.",
    },
    {
      icon: <BarChart3 className="h-6 w-6" />,
      problem: "Your campaign feels like a black box. No idea what is working.",
      solution:
        "A real-time AI analyst shows you: BookTube = 58% response. Instagram = 35%. Get daily todos like Follow up with these 3 high-impact reviewers.",
    },
  ];

  const reviewerSources = [
    { icon: <Video className="h-5 w-5" />, name: "BookTok", count: "Thousands" },
    { icon: <Youtube className="h-5 w-5" />, name: "BookTube", count: "Thousands" },
    { icon: <Instagram className="h-5 w-5" />, name: "Bookstagram", count: "Thousands" },
    { icon: <Mic className="h-5 w-5" />, name: "Podcasts", count: "Hundreds" },
    { icon: <Globe className="h-5 w-5" />, name: "Blog Directories", count: "Thousands" },
  ];

  const howItWorksSteps = [
    {
      icon: <BookOpen className="h-6 w-6" />,
      step: "1",
      title: "Tell Us About Your Book",
      description: "Enter your book title and genre. Takes 2 minutes.",
    },
    {
      icon: <Search className="h-6 w-6" />,
      step: "2",
      title: "AI Finds & Profiles Matches",
      description:
        "Our AI searches platforms and returns full reviewer profiles. See their Pet Peeves and Predicted Rating for your book.",
    },
    {
      icon: <MousePointerClick className="h-6 w-6" />,
      step: "3",
      title: "Review Your AI Strategy",
      description:
        "Approve your AI-generated, day-by-day action plan. See which reviewers to contact, when, and what to say.",
    },
    {
      icon: <Send className="h-6 w-6" />,
      step: "4",
      title: "Send AI-Optimized Emails",
      description:
        "Our AI rewrites your outreach for each reviewer, highlighting things they will love and avoiding their known pet peeves.",
    },
    {
      icon: <BarChart3 className="h-6 w-6" />,
      step: "5",
      title: "Track Your AI Co-Pilot",
      description:
        "Real-time analytics & AI insights: Campaign is on track for 45 reviews. Risk detected: Low response from Instagram.",
    },
  ];

  const companies = ["Amazon KDP", "Goodreads", "BookBub", "Reedsy", "Draft2Digital", "IngramSpark"];

  return (
    <main className="min-h-screen bg-background selection:bg-primary/20">
      {/* 
        NEW HERO SECTION 
        Style: Split Layout, High Contrast, "Connecting Nodes" Visual
      */}
      <section className="relative overflow-hidden pt-12 pb-20 lg:pt-24 lg:pb-32">
        <div className="container relative mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
            {/* LEFT COLUMN: TEXT & CTA */}
            <div className="flex flex-col text-center lg:text-left z-10">
              <div className="inline-flex items-center justify-center lg:justify-start mb-6">
                <Badge
                  variant="secondary"
                  className="px-3 py-1 text-sm border border-primary/20 bg-primary/10 text-primary"
                >
                  <Sparkles className="w-3 h-3 mr-2 fill-primary" />
                  Language AI Reviewer Discovery
                </Badge>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6 leading-tight">
                Discover Reviewers Who Actually <span className="text-primary italic">Get</span> Your Writing.
              </h1>

              <p className="text-lg text-muted-foreground mb-8 leading-relaxed max-w-xl mx-auto lg:mx-0">
                Stop mass-emailing strangers. Our <strong>Language AI</strong> analyzes your book's specific tone and
                tropes, then matches you with reviewers who have a proven history of loving exactly what you write.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Button size="lg" className="h-14 px-8 text-base shadow-xl shadow-primary/10">
                  <Link to="/auth?mode=signup" className="flex items-center">
                    Find My Perfect Matches
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="h-14 px-8 text-base border-primary/20 bg-background/50 backdrop-blur-sm"
                >
                  <Link to="#how-it-works" className="flex items-center">
                    How AI Matching Works
                  </Link>
                </Button>
              </div>

              <div className="mt-8 flex items-center justify-center lg:justify-start gap-4 text-sm text-muted-foreground">
                <div className="flex -space-x-2">
                  {[1, 2, 3].map((i) => (
                    <div
                      key={i}
                      className="h-8 w-8 rounded-full border-2 border-background bg-muted flex items-center justify-center text-[10px] font-bold"
                    >
                      {i === 1 ? "YT" : i === 2 ? "IG" : "TT"}
                    </div>
                  ))}
                </div>
                <p>Analyzing 15,000+ active reviewers daily</p>
              </div>
            </div>

            {/* RIGHT COLUMN: THE "MATCH" VISUAL (CRISP, NO BLUR) */}
            <div className="relative mx-auto w-full max-w-[500px] lg:max-w-none perspective-1000">
              {/* Background Geometric Decoration */}
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/5 to-transparent rounded-full opacity-50 blur-3xl -z-10" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] border border-dashed border-primary/10 rounded-full animate-[spin_60s_linear_infinite]" />

              {/* The "Card Stack" Visual */}
              <div className="relative">
                {/* 1. The Source (Your Book) - Floating Left/Top */}
                <div className="absolute -left-4 -top-8 z-20 bg-card border border-border shadow-lg rounded-lg p-3 w-40 hidden sm:block animate-in fade-in slide-in-from-left-4 duration-700">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="h-8 w-6 bg-primary/20 rounded-sm flex items-center justify-center">
                      <BookOpen className="h-3 w-3 text-primary" />
                    </div>
                    <div className="text-xs font-semibold">Your Book</div>
                  </div>
                  <div className="space-y-1">
                    <div className="h-1.5 w-full bg-muted rounded-full overflow-hidden">
                      <div className="h-full w-3/4 bg-primary"></div>
                    </div>
                    <p className="text-[10px] text-muted-foreground">Analyzing Tone...</p>
                  </div>
                </div>

                {/* 2. The Connector Line (Desktop Only) */}
                <svg className="absolute top-12 left-24 w-48 h-24 z-0 hidden lg:block stroke-primary/30" fill="none">
                  <path
                    d="M 0 10 C 50 10, 50 80, 150 80"
                    strokeWidth="2"
                    strokeDasharray="4 4"
                    className="animate-[dash_20s_linear_infinite]"
                  />
                </svg>

                {/* 3. The Match Card (Main Visual) */}
                <Card className="relative z-10 border-2 border-primary/10 shadow-2xl bg-background/95 backdrop-blur-sm overflow-hidden">
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-purple-500 to-blue-500"></div>
                  <CardHeader className="pb-3 bg-muted/20 border-b border-border/50">
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-2">
                        <div className="bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 px-2 py-0.5 rounded text-xs font-bold border border-green-200 dark:border-green-800">
                          96% MATCH
                        </div>
                        <span className="text-xs text-muted-foreground">via Language AI</span>
                      </div>
                      <Globe className="h-4 w-4 text-muted-foreground" />
                    </div>
                  </CardHeader>
                  <CardContent className="pt-6">
                    <div className="flex items-start gap-4 mb-6">
                      <div className="h-14 w-14 rounded-full bg-gradient-to-br from-gray-200 to-gray-300 dark:from-gray-700 dark:to-gray-800 flex-shrink-0 border-2 border-background shadow-sm" />
                      <div>
                        <h3 className="font-bold text-lg">Sarah's Book Corner</h3>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-1">
                          <Youtube className="h-3 w-3 text-red-500" />
                          <span>24k Subscribers</span>
                        </div>
                        <p className="text-xs text-muted-foreground">Usually reviews within 12 days</p>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <div className="flex items-center justify-between text-sm font-medium">
                        <span>Why this reviewer?</span>
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <div className="bg-primary/5 border border-primary/10 rounded p-2 flex items-center gap-2">
                          <CheckCircle className="h-3 w-3 text-primary" />
                          <span className="text-xs">Loves "Slow Burn"</span>
                        </div>
                        <div className="bg-primary/5 border border-primary/10 rounded p-2 flex items-center gap-2">
                          <CheckCircle className="h-3 w-3 text-primary" />
                          <span className="text-xs">Favors "First Person"</span>
                        </div>
                        <div className="bg-primary/5 border border-primary/10 rounded p-2 flex items-center gap-2">
                          <CheckCircle className="h-3 w-3 text-primary" />
                          <span className="text-xs">High Reply Rate</span>
                        </div>
                        <div className="bg-red-50 dark:bg-red-900/10 border border-red-100 dark:border-red-900/20 rounded p-2 flex items-center gap-2 opacity-60">
                          <UserCheck className="h-3 w-3 text-muted-foreground" />
                          <span className="text-xs text-muted-foreground"> Verified Active</span>
                        </div>
                      </div>

                      <div className="mt-4 pt-4 border-t border-dashed border-border">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                            Prediction
                          </span>
                          <div className="flex text-yellow-500">
                            <Star className="h-3 w-3 fill-current" />
                            <Star className="h-3 w-3 fill-current" />
                            <Star className="h-3 w-3 fill-current" />
                            <Star className="h-3 w-3 fill-current" />
                            <Star className="h-3 w-3 fill-current opacity-50" />
                          </div>
                        </div>
                        <p className="text-xs text-muted-foreground mt-1">
                          "Based on her past reviews of similar titles, Sarah is likely to rate this <b>4.5 stars</b>{" "}
                          due to the strong character development."
                        </p>
                      </div>
                    </div>
                  </CardContent>

                  {/* Floating Action Button within Card */}
                  <div className="absolute bottom-4 right-4">
                    <div className="h-8 w-8 bg-primary rounded-full flex items-center justify-center shadow-lg animate-pulse">
                      <ArrowRight className="h-4 w-4 text-primary-foreground" />
                    </div>
                  </div>
                </Card>

                {/* 4. Background Stack Effect */}
                <div className="absolute top-4 left-4 right-[-1rem] h-full bg-card border border-border rounded-lg -z-10 scale-[0.95] opacity-50 shadow-sm"></div>
                <div className="absolute top-8 left-8 right-[-2rem] h-full bg-card border border-border rounded-lg -z-20 scale-[0.9] opacity-30 shadow-sm"></div>
              </div>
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

      {/* How It Works */}
      <section id="how-it-works" className="py-8 sm:py-12 md:py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="mb-8 sm:mb-12 text-center">
            <Badge className="mb-3 sm:mb-4 text-xs sm:text-sm">Simple 5-Step Process</Badge>
            <h2 className="mb-3 sm:mb-4 text-2xl sm:text-3xl md:text-4xl font-bold px-2">
              From Zero Reviews to AI-Powered Campaign in Minutes
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto px-4">
              No guesswork. No spreadsheets. Just data-driven, AI-assisted outreach.
            </p>
          </div>
          <div className="max-w-5xl mx-auto space-y-4 sm:space-y-6 md:space-y-8">
            {howItWorksSteps.map((step, index) => (
              <Card
                key={index}
                className="group relative overflow-hidden border-border/50 bg-gradient-card transition-all duration-500 hover:shadow-glow hover:border-primary/50"
              >
                <div className="absolute inset-0 bg-gradient-brand opacity-0 transition-opacity duration-500 group-hover:opacity-5"></div>
                <CardContent className="relative p-4 sm:p-6 md:p-8">
                  <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 items-start">
                    <div className="flex-shrink-0 mx-auto sm:mx-0">
                      <div className="relative">
                        <div className="h-12 w-12 sm:h-14 sm:w-14 md:h-16 md:w-16 rounded-xl sm:rounded-2xl bg-primary/10 text-primary flex items-center justify-center transition-all duration-500 group-hover:scale-110 group-hover:bg-primary/20 group-hover:shadow-glow">
                          {step.icon}
                        </div>
                        <div className="absolute -top-1 -right-1 sm:-top-2 sm:-right-2 h-6 w-6 sm:h-8 sm:w-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs sm:text-sm font-bold">
                          {step.step}
                        </div>
                      </div>
                    </div>
                    <div className="flex-1 text-center sm:text-left">
                      <h3 className="text-lg sm:text-xl font-semibold mb-2 text-foreground">{step.title}</h3>
                      <p className="text-sm sm:text-base text-muted-foreground">{step.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Reviewer Sources Visual */}
      <section className="border-y border-border/50 bg-secondary/30 py-8 sm:py-10 md:py-12">
        <div className="container mx-auto px-4">
          <p className="mb-4 sm:mb-6 text-center text-xs sm:text-sm font-medium text-muted-foreground px-2">
            AI finds & profiles reviewers across all major platforms
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 sm:gap-4 md:gap-6 max-w-4xl mx-auto">
            {reviewerSources.map((source, i) => (
              <Card
                key={i}
                className="p-3 sm:p-4 text-center border-border/50 bg-gradient-card hover:shadow-glow transition-all"
              >
                <div className="flex justify-center mb-1 sm:mb-2 text-primary">{source.icon}</div>
                <div className="font-semibold text-xs sm:text-sm">{source.name}</div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Pain Points */}
      <section className="relative bg-background py-8 sm:py-12 md:py-16">
        <div className="container relative mx-auto px-4">
          <div className="mb-8 sm:mb-12 text-center">
            <h2 className="mb-3 sm:mb-4 text-2xl sm:text-3xl md:text-4xl font-bold px-2">
              Stop Guessing. Start Strategizing.
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-muted-foreground">The problems AI strategy solves</p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:gap-8 md:grid-cols-3">
            {painPoints.map((point, index) => (
              <Card
                key={index}
                className="group relative overflow-hidden border-border/50 bg-gradient-card transition-all duration-500 hover:shadow-glow hover:border-primary/50"
              >
                <div className="absolute inset-0 bg-gradient-brand opacity-0 transition-opacity duration-500 group-hover:opacity-5"></div>
                <CardContent className="relative space-y-6 p-8">
                  <div className="space-y-4">
                    <div className="flex items-center gap-4">
                      <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-full bg-destructive/10 text-destructive transition-transform duration-300 group-hover:scale-105">
                        {React.cloneElement(point.icon as React.ReactElement, {
                          className: "h-7 w-7",
                        })}
                      </div>
                      <div className="flex-1">
                        <h3 className="mb-1 text-lg font-semibold text-destructive">The Problem</h3>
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

      {/* Features Section */}
      <section id="features" className="py-8 sm:py-12 md:py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid gap-8 sm:gap-10 md:gap-12">
            <div className="mx-auto max-w-3xl text-center px-2">
              <h2 className="mb-3 sm:mb-4 text-2xl sm:text-3xl md:text-4xl font-bold">
                Why an AI Strategist Beats Scoring
              </h2>
              <p className="text-base sm:text-lg md:text-xl text-muted-foreground">
                The only platform that builds your campaign strategy for you
              </p>
            </div>

            <div className="grid gap-6 sm:gap-8 md:grid-cols-2 lg:grid-cols-3">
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

      {/* CTA Before Pricing */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/10 via-background to-accent/10 py-8 sm:py-12 md:py-16">
        <div className="absolute left-0 top-0 h-full w-full opacity-20 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/30 via-transparent to-transparent"></div>
        <div className="container relative mx-auto px-4">
          <div className="mx-auto max-w-4xl text-center">
            <Badge className="mb-4 sm:mb-6 bg-primary/10 text-primary text-xs sm:text-sm px-3 sm:px-4 py-1.5 sm:py-2">
              🎯 Profile Reviewers. Predict Outcomes. Optimize Campaigns.
            </Badge>
            <h2 className="mb-4 sm:mb-6 text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold px-2">
              Stop Wasting Time on Bad Reviewers
            </h2>
            <p className="mx-auto mb-6 sm:mb-8 max-w-2xl text-base sm:text-lg md:text-xl leading-relaxed text-muted-foreground px-4">
              See AI-profiles and predicted ratings before you contact anyone. Get a day-by-day action plan. Know what
              is working with an AI Co-Pilot.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
              <Button
                asChild
                size="lg"
                className="group bg-primary hover:bg-primary/90 px-6 sm:px-8 py-5 sm:py-6 text-base sm:text-lg w-full sm:w-auto"
              >
                <Link to="/auth?mode=signup">
                  <Star className="mr-2 h-4 w-4 sm:h-5 sm:w-5" />
                  Try Demo Free
                  <ArrowRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="relative bg-secondary/30 py-8 sm:py-12 md:py-16">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background opacity-50"></div>
        <div className="container relative mx-auto px-4">
          <div className="mb-6 sm:mb-8 text-center">
            <h2 className="mb-3 sm:mb-4 text-2xl sm:text-3xl md:text-4xl font-bold px-2">Simple, AI-First Pricing</h2>
            <p className="text-base sm:text-lg md:text-xl text-muted-foreground px-4">
              Choose your level of AI assistance
            </p>
          </div>

          <div className="mx-auto grid max-w-5xl gap-6 sm:gap-8 md:grid-cols-3">
            {/* Scout Plan */}
            <Card className="group relative overflow-hidden border-border/50 bg-gradient-card transition-all duration-500 hover:shadow-glow hover:border-primary/50">
              <div className="absolute inset-0 bg-gradient-brand opacity-0 transition-opacity duration-500 group-hover:opacity-5"></div>
              <div className="relative">
                <CardHeader>
                  <CardTitle>Scout</CardTitle>
                  <CardDescription className="text-muted-foreground">
                    The essential AI-Data toolkit for finding and profiling reviewers.
                  </CardDescription>
                  <CardDescription className="text-2xl font-bold">
                    $49<span className="text-sm font-normal">/month</span>
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3 text-sm mb-6">
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span>
                        <b>AI Reviewer Profiling</b> (Pet Peeves, Style)
                      </span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span>
                        <b>AI Review Prediction Engine</b> (Rating, Sentiment)
                      </span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span>
                        <b>AI-Powered Discovery</b> (Unlimited Candidates)
                      </span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span>Reviewer CRM You Own</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span>Secure ARC Distribution</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span>Basic Campaign Analytics</span>
                    </li>
                  </ul>
                  <Button asChild variant="outline" className="w-full">
                    <Link to="/auth?mode=signup&plan=scout">Start With Scout</Link>
                  </Button>
                </CardContent>
              </div>
            </Card>

            {/* Strategist Plan */}
            <Card className="group relative scale-105 overflow-visible border-2 border-primary bg-gradient-card shadow-glow shadow-primary/20 transition-all duration-500 hover:shadow-xl hover:shadow-primary/40 hover:border-primary">
              <Badge className="pointer-events-none absolute left-1/2 top-0 z-20 -translate-x-1/2 -translate-y-1/2 transform rounded-full border-2 border-primary bg-background px-4 py-1.5 text-xs font-semibold text-primary shadow-glow">
                <span className="inline-flex items-center gap-1">
                  <Sparkles className="h-3 w-3" />
                  Most Popular
                </span>
              </Badge>
              <div className="relative">
                <CardHeader className="pt-8">
                  <CardTitle>Strategist</CardTitle>
                  <CardDescription className="text-muted-foreground">
                    The complete AI Co-Pilot to build and run your campaign.
                  </CardDescription>
                  <CardDescription className="text-2xl font-bold">
                    $99<span className="text-sm font-normal">/month</span>
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3 text-sm mb-6">
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span>
                        <b>Everything in Scout</b>
                      </span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span>
                        <b>AI Campaign Strategy Generator</b>
                      </span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span>
                        <b>AI Email Optimization Engine</b>
                      </span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span>
                        <b>AI Campaign Intelligence Dashboard</b>
                      </span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span>Daily AI Recommendations</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span>Post-Launch Review Tracking</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span>AI Review Sentiment Analysis</span>
                    </li>
                  </ul>
                  <Button asChild className="mt-6 w-full">
                    <Link to="/auth?mode=signup&plan=strategist">Get Your AI Strategist →</Link>
                  </Button>
                </CardContent>
              </div>
            </Card>

            {/* Agency Plan */}
            <Card className="group relative overflow-hidden border-border/50 bg-gradient-card transition-all duration-500 hover:shadow-glow hover:border-primary/50">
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
                  <ul className="space-y-3 text-sm mb-6">
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span>
                        Everything in <b>Strategist</b>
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
                      <span>Centralized Campaign Dashboard</span>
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

      {/* Is This Right for You */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-8">
              <HelpCircle className="h-12 w-12 mx-auto mb-4 text-primary" />
              <h2 className="text-3xl font-bold mb-4">Is an AI Strategist Right for You?</h2>
              <p className="text-xl text-muted-foreground">Answer these 3 quick questions:</p>
            </div>

            <Card className="p-8 border-2 border-primary/20">
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary font-semibold">
                    1
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold mb-2">Are you tired of reviewers who ghost or never review?</p>
                    <p className="text-sm text-muted-foreground">
                      AI profiling helps you avoid time-wasters by showing success probability and pet peeves before you
                      contact anyone.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary font-semibold">
                    2
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold mb-2">
                      Do you want to know what is working and get help to fix what is not?
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Real-time analytics + AI insights show you what to do, who to contact, and how to optimize your
                      campaign.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary font-semibold">
                    3
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold mb-2">
                      Is your book Romance, Fantasy, Thriller, Sci-Fi, Mystery, or YA?
                    </p>
                    <p className="text-sm text-muted-foreground">
                      We have the best AI profiling data for these genres. Other genres may have more limited options.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 p-6 bg-success/10 border border-success/20 rounded-lg">
                <p className="text-sm font-semibold text-success mb-2">✓ Answered yes to all 3?</p>
                <p className="text-sm text-muted-foreground mb-4">
                  An AI Co-Pilot will transform your campaigns. Get started now.
                </p>
                <Button asChild className="w-full sm:w-auto">
                  <Link to="/auth?mode=signup&plan=strategist">Get Your AI Strategist</Link>
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Resources Section */}
      <section id="resources" className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold sm:text-4xl">Free Resources for Authors</h2>
            <p className="text-xl text-muted-foreground">Learn everything about book marketing and reviews</p>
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
                    Ethical strategies to get more reviews, email templates, and best practices
                  </CardDescription>
                </CardHeader>
              </Card>
            </Link>
          </div>

          <div className="mt-12 text-center">
            <Button asChild size="lg" variant="outline" className="group">
              <Link to="/resources">
                Browse All Free Resources
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="bg-background py-16">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold sm:text-4xl">Common Questions About AI Profiling</h2>
            <p className="text-xl text-muted-foreground">Everything authors ask about our AI campaign strategist</p>
          </div>

          <div className="mx-auto grid max-w-4xl gap-8 md:grid-cols-2">
            <div>
              <h3 className="mb-2 font-semibold">How accurate is the AI profiling?</h3>
              <p className="text-sm text-muted-foreground">
                Our AI analyzes public data points from past reviews to identify patterns. It is not perfect, but it is
                far more accurate than guessing. It is designed to give you a massive strategic advantage.
              </p>
            </div>

            <div>
              <h3 className="mb-2 font-semibold">What does "Success Probability: 85%" mean?</h3>
              <p className="text-sm text-muted-foreground">
                Based on the reviewer history and match with your book, AI predicts an 85% chance they will review your
                book (vs. ghosting). This helps you prioritize high-probability reviewers.
              </p>
            </div>

            <div>
              <h3 className="mb-2 font-semibold">What is an AI-Optimized Email?</h3>
              <p className="text-sm text-muted-foreground">
                The Strategist plan AI rewrites your email for each reviewer. It might add a line like, Since you
                enjoyed The Digital Dawn, I thought you would appreciate the world-building in my book.
              </p>
            </div>

            <div>
              <h3 className="mb-2 font-semibold">What is an AI Campaign Strategy?</h3>
              <p className="text-sm text-muted-foreground">
                The Strategist plan AI analyzes your book and data from similar launches to give you a day-by-day plan.
                E.g., Days 1-5: Contact 20 BookTube reviewers. Day 6: Follow up with high-priority opens.
              </p>
            </div>

            <div>
              <h3 className="mb-2 font-semibold">Does this work for all book genres?</h3>
              <p className="text-sm text-muted-foreground">
                Best for Romance, Fantasy, Thriller, Sci-Fi, Mystery, and YA. Good coverage for Contemporary Fiction.
                More limited for Literary Fiction and Non-Fiction. Profiling works for any genre, but reviewer
                availability varies.
              </p>
            </div>

            <div>
              <h3 className="mb-2 font-semibold">What if I already have reviewers?</h3>
              <p className="text-sm text-muted-foreground">
                Perfect! Import them into the Scout tier ($49) and get AI profiles and predictions on your existing
                contacts. See which of your current reviewers are high-priority.
              </p>
            </div>
          </div>

          <div className="mt-12 text-center">
            <p className="text-sm text-muted-foreground mb-4">Still have questions?</p>
            <Button asChild variant="outline">
              <Link to="/resources#faq">View Complete FAQ →</Link>
            </Button>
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
            <h2 className="mb-6 text-4xl font-bold sm:text-5xl lg:text-6xl">Ready for Your AI Co-Pilot?</h2>
            <p className="mx-auto mb-8 max-w-2xl text-xl leading-relaxed text-muted-foreground">
              Stop guessing. See AI-profiles, get a custom strategy, and optimize your campaign with a dedicated AI
              strategist. Launch with data, not hope.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
              <Button asChild size="lg" className="group bg-primary hover:bg-primary/90 px-8 py-6">
                <Link to="/auth?mode=signup">
                  Try AI Demo Free
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Landing;
