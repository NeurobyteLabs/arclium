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
  Lightbulb,
  Crown,
  Shield,
  ShieldAlert, // Added
  Rocket,
  Activity,
  Database,
  Brain,
  Youtube,
  Instagram,
  Mic,
  Globe,
  XCircle,
  Search,
  MousePointerClick,
  Send,
  BarChart3,
  HelpCircle,
  Star,
  AlertCircle,
  Video,
  Zap,
  ArrowDown, // Added
} from "lucide-react";
import { Link } from "react-router-dom";
import React from "react";
import CompanyCarousel from "@/components/CompanyCarousel";

const Landing = () => {
  const features = [
    {
      icon: <Search className="h-6 w-6" />,
      title: "Multi-Platform Discovery",
      description:
        "Stop manual searching. Our engine scans BookTok, BookTube, Instagram, X, and Blogs to find active reviewers in your exact genre.",
    },
    {
      icon: <Brain className="h-6 w-6" />,
      title: "AI Reviewer Profiling",
      description:
        "Go beyond numbers. Our AI profiles reviewers on their style, pet peeves, and preferred tropes based on their past reviews.",
    },
    {
      icon: <Rocket className="h-6 w-6" />,
      title: "AI Campaign Strategy",
      description:
        "Get a day-by-day action plan. AI generates a complete campaign strategy, from timeline to reviewer mix, based on your specific book.",
    },
    {
      icon: <Brain className="h-6 w-6" />,
      title: "AI Email Optimization",
      description:
        "Stop using generic templates. AI rewrites outreach emails to resonate with specific reviewers, referencing their known preferences.",
    },
    {
      icon: <Activity className="h-6 w-6" />,
      title: "Prediction Engine",
      description:
        "See the likely outcome. AI predicts the Likelihood to Review, Expected Rating, and Sentiment before you even click send.",
    },
    {
      icon: <Database className="h-6 w-6" />,
      title: "Reviewer CRM You Own",
      description:
        "Build your career asset. Track history, tag superfans, and export anytime. By book 5, you will have 200+ proven relationships.",
    },
  ];

  // UPDATED: Focused on "Potential" and "Outcomes" rather than stats
  const painPoints = [
    {
      icon: <ShieldAlert />,
      problem: "Sending endless ARCs into the void with zero feedback.",
      solution: "Target the specific readers who are actively looking for stories exactly like yours.",
    },
    {
      icon: <Zap />,
      problem: "Wasting writing time vetting influencers who never reply.",
      solution: "Automate the vetting process and reclaim your energy for high-leverage creative work.",
    },
    {
      icon: <BarChart3 />,
      problem: "Marketing strategies based on guesswork and gut feeling.",
      solution: "Execute with the precision of a major publisher, backed by real-time predictive intelligence.",
    },
  ];

  const reviewerSources = [
    { icon: <Video className="h-5 w-5" />, name: "BookTok", color: "text-pink-500" },
    { icon: <Youtube className="h-5 w-5" />, name: "BookTube", color: "text-red-500" },
    { icon: <Instagram className="h-5 w-5" />, name: "Bookstagram", color: "text-purple-500" },
    { icon: <XCircle className="h-5 w-5" />, name: "X (Twitter)", color: "text-foreground" },
    { icon: <Mic className="h-5 w-5" />, name: "Podcasts", color: "text-yellow-500" },
    { icon: <Globe className="h-5 w-5" />, name: "Blogs", color: "text-blue-500" },
  ];

  const howItWorksSteps = [
    {
      icon: <BookOpen className="h-6 w-6" />,
      title: "Input Book Details",
      description: "Enter your title and genre. Takes 2 mins.",
    },
    {
      icon: <Search className="h-6 w-6" />,
      title: "AI Finds Matches",
      description: "AI scans platforms to find & profile your ideal reviewers.",
    },
    {
      icon: <MousePointerClick className="h-6 w-6" />,
      title: "Review Strategy",
      description: "Approve your AI-generated day-by-day action plan.",
    },
    {
      icon: <Send className="h-6 w-6" />,
      title: "AI Outreach",
      description: "Send hyper-personalized emails rewritten by AI.",
    },
    {
      icon: <BarChart3 className="h-6 w-6" />,
      title: "Track & Optimize",
      description: "Get real-time insights and daily adjustments.",
    },
  ];

  const companies = ["Amazon KDP", "Goodreads", "BookBub", "Reedsy", "Draft2Digital", "IngramSpark"];

  return (
    <main className="min-h-screen bg-background selection:bg-primary/20 selection:text-primary relative overflow-hidden">
      {/* Global Background Tech Grid */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:24px_24px]"></div>
        <div className="absolute left-0 right-0 top-0 -z-10 m-auto h-[310px] w-[310px] rounded-full bg-primary/20 opacity-20 blur-[100px]"></div>
        <div className="absolute right-0 top-0 -z-10 h-[500px] w-[500px] bg-blue-500/10 opacity-30 blur-[120px]"></div>
      </div>

      {/* Hero Section */}
      <section className="relative py-12 sm:py-20 lg:py-32 z-10">
        <div className="container relative mx-auto px-4">
          <div className="mx-auto max-w-5xl text-center">
            <div className="animate-slide-up inline-flex items-center rounded-full border border-primary/20 bg-secondary/50 px-3 py-1 text-sm font-medium text-primary backdrop-blur-md mb-6 hover:bg-secondary/80 transition-colors cursor-default">
              <Rocket className="mr-2 h-3.5 w-3.5" />
              Your AI Campaign Strategist is here
            </div>

            <h1 className="animate-slide-up mb-6 text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
              Stop Guessing. <br className="hidden md:block" />
              Let AI{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-purple-500 to-blue-500">
                Find, Profile, & Pitch
              </span>{" "}
              <br />
              Your Next Reviewer.
            </h1>

            <p className="animate-slide-up mx-auto mb-8 max-w-2xl text-lg text-muted-foreground sm:text-xl leading-relaxed">
              Stop wasting time on reviewers who ghost. Our AI discovers ideal reviewers across all platforms, predicts
              their ratings, and generates a custom campaign strategy.
            </p>

            <div className="animate-slide-up flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button
                asChild
                size="lg"
                className="relative h-14 overflow-hidden rounded-full px-8 text-lg shadow-[0_0_40px_-10px_rgba(var(--primary),0.3)] hover:shadow-[0_0_60px_-15px_rgba(var(--primary),0.5)] transition-all duration-300"
              >
                <Link to="./auth?mode=signup">
                  <span className="relative z-10 flex items-center gap-2">
                    Try AI-Powered Demo (Free) <ArrowRight className="h-5 w-5" />
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-primary via-purple-600 to-primary opacity-80 transition-opacity hover:opacity-100"></div>
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="relative border-y border-white/5 bg-white/5 backdrop-blur-sm py-10 z-10">
        <div className="container mx-auto px-4">
          <p className="mb-6 text-center text-sm font-medium uppercase tracking-widest text-muted-foreground/70">
            Trusted by authors publishing on
          </p>
          <CompanyCarousel
            companies={companies}
            className="opacity-70 grayscale transition-all duration-500 hover:grayscale-0 hover:opacity-100"
          />
        </div>
      </section>

      {/* How It Works */}
      <section className="relative py-20 lg:py-24 z-10">
        <div className="container mx-auto px-4">
          <div className="mb-16 text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
              From Zero to <span className="text-primary">AI-Launched</span> in Minutes
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              No guesswork. No spreadsheets. Just data-driven, AI-assisted outreach.
            </p>
          </div>

          <div className="relative mx-auto max-w-6xl">
            {/* Connecting Line (Desktop) */}
            <div
              className="absolute left-0 top-12 hidden h-0.5 w-full -translate-y-1/2 border-t-2 border-dashed border-border/60 lg:block"
              aria-hidden="true"
            ></div>

            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-5">
              {howItWorksSteps.map((step, index) => (
                <div key={index} className="group relative flex flex-col items-center text-center">
                  <div className="relative z-10 mb-6 flex h-24 w-24 items-center justify-center rounded-2xl border border-white/10 bg-gradient-to-br from-background via-background to-secondary shadow-xl transition-all duration-300 group-hover:-translate-y-2 group-hover:shadow-primary/20 group-hover:border-primary/30">
                    <div className="absolute -right-2 -top-2 flex h-8 w-8 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground shadow-lg">
                      {index + 1}
                    </div>
                    <div className="text-primary transition-transform duration-300 group-hover:scale-110">
                      {step.icon}
                    </div>
                  </div>
                  <h3 className="mb-2 text-lg font-semibold">{step.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Reviewer Sources Visual */}
      <section className="py-12 border-y border-border/50 bg-secondary/10 z-10">
        <div className="container mx-auto px-4 text-center">
          <Badge
            variant="outline"
            className="mb-6 border-primary/30 bg-primary/5 text-primary hover:bg-primary/10 transition-colors px-4 py-1 text-sm"
          >
            Comprehensive Coverage
          </Badge>
          <h3 className="mb-8 text-xl font-semibold md:text-2xl">AI profiles reviewers across all major platforms</h3>
          <div className="flex flex-wrap justify-center gap-4 md:gap-6">
            {reviewerSources.map((source, i) => (
              <div
                key={i}
                className="flex items-center gap-3 rounded-full border border-border/60 bg-background/50 px-6 py-3 shadow-sm backdrop-blur-sm transition-all hover:scale-105 hover:border-primary/30 hover:shadow-md"
              >
                <div className={`${source.color}`}>{source.icon}</div>
                <span className="font-semibold">{source.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* UPDATED: Pain Points (Comparison / Transformation Flow) */}
      <section className="relative py-12 sm:py-16 lg:py-24 overflow-hidden z-10">
        {/* Section Background */}
        <div className="absolute inset-0 bg-background z-0">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
          <div className="absolute left-0 right-0 top-0 -z-10 m-auto h-[310px] w-[310px] rounded-full bg-primary/20 opacity-20 blur-[100px]"></div>
        </div>

        <div className="container relative z-10 mx-auto px-4">
          {/* Header Section */}
          <div className="mb-12 sm:mb-16 lg:mb-20 text-center max-w-3xl mx-auto">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight mb-4 sm:mb-6">
              Stop Guessing. Start{" "}
              <span className="text-primary relative inline-block">
                Winning
                <svg
                  className="absolute w-full h-2 sm:h-3 -bottom-1 left-0 text-primary/30"
                  viewBox="0 0 100 10"
                  preserveAspectRatio="none"
                >
                  <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="4" fill="none" />
                </svg>
              </span>
              .
            </h2>
            <p className="text-base sm:text-lg lg:text-xl text-muted-foreground leading-relaxed">
              Move away from limitations. Discover what your launch is actually capable of when AI bridges the gap
              between your book and its readers.
            </p>
          </div>

          {/* Cards Grid */}
          <div className="grid gap-6 sm:gap-8 md:grid-cols-2 lg:grid-cols-3 max-w-7xl mx-auto">
            {painPoints.map((point, index) => (
              <div key={index} className="group relative h-full">
                {/* Hover Glow Effect behind card */}
                <div className="absolute -inset-0.5 bg-gradient-to-b from-destructive/20 to-primary/40 rounded-2xl sm:rounded-3xl blur opacity-20 group-hover:opacity-60 transition duration-500"></div>

                <Card className="relative h-full border-border/50 bg-card/50 backdrop-blur-xl overflow-hidden rounded-xl sm:rounded-2xl transition-all duration-300 hover:-translate-y-1">
                  <CardContent className="flex flex-col h-full p-0">
                    {/* Top: The Pain (Muted/Darker) */}
                    <div className="relative p-5 sm:p-6 lg:p-8 pb-5 sm:pb-6 lg:pb-8 bg-gradient-to-b from-muted/50 to-muted/10">
                      <div className="mb-3 sm:mb-4 flex items-center gap-2 sm:gap-3 opacity-80 group-hover:opacity-100 transition-opacity">
                        <div className="flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-lg sm:rounded-xl bg-destructive/10 text-destructive ring-1 ring-destructive/20">
                          {React.cloneElement(point.icon as React.ReactElement, { className: "h-4 w-4 sm:h-5 sm:w-5" })}
                        </div>
                        <span className="font-semibold text-xs sm:text-sm uppercase tracking-wider text-muted-foreground">
                          The Bottleneck
                        </span>
                      </div>
                      <p className="text-base sm:text-lg text-muted-foreground leading-snug font-medium">"{point.problem}"</p>
                    </div>

                    {/* Gradient Transformation Divider */}
                    <div className="relative h-px bg-gradient-to-r from-transparent via-border to-transparent">
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                        <div className="flex h-6 w-6 sm:h-7 sm:w-7 items-center justify-center rounded-full bg-background border border-border/50 shadow-sm group-hover:border-primary/50 group-hover:shadow-primary/20 transition-all duration-300">
                          <div className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse"></div>
                        </div>
                      </div>
                    </div>

                    {/* Bottom: The Potential (Vibrant/Light) */}
                    <div className="relative flex-1 p-5 sm:p-6 lg:p-8 pt-5 sm:pt-6 lg:pt-8 bg-gradient-to-br from-background to-primary/5 group-hover:to-primary/10 transition-colors">
                      <div className="mb-3 sm:mb-4 flex items-center gap-2 sm:gap-3">
                        <div className="flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-lg sm:rounded-xl bg-primary/10 text-primary ring-1 ring-primary/20 shadow-[0_0_15px_-3px_rgba(var(--primary),0.3)]">
                          <Lightbulb className="h-4 w-4 sm:h-5 sm:w-5" />
                        </div>
                        <span className="font-bold text-xs sm:text-sm uppercase tracking-wider text-primary">
                          The Breakthrough
                        </span>
                      </div>
                      <p className="text-lg sm:text-xl text-foreground font-semibold leading-snug">{point.solution}</p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-20 lg:py-28 bg-background z-10">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center mb-16">
            <Badge className="mb-4 bg-primary/10 text-primary hover:bg-primary/20 border-primary/20">
              Power Features
            </Badge>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
              Why an AI Strategist Beats Scoring
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              The only platform that builds your campaign strategy for you.
            </p>
          </div>

          <div className="grid gap-6 sm:gap-8 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, index) => (
              <Card
                key={index}
                className="group relative overflow-hidden border-white/10 bg-gradient-to-b from-white/5 to-transparent p-1 backdrop-blur-md transition-all duration-300 hover:border-primary/40 hover:shadow-[0_0_30px_-10px_rgba(var(--primary),0.2)]"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <CardContent className="relative h-full rounded-xl bg-background/40 p-6 sm:p-8">
                  <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-secondary text-primary ring-1 ring-white/10 transition-transform duration-300 group-hover:scale-110 group-hover:bg-primary group-hover:text-primary-foreground">
                    {feature.icon}
                  </div>
                  <h3 className="mb-3 text-xl font-bold text-foreground">{feature.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Strip */}
      <section className="relative overflow-hidden py-20 z-10">
        <div className="absolute inset-0 bg-primary/5"></div>
        <div className="absolute -left-40 top-0 h-[500px] w-[500px] rounded-full bg-primary/20 blur-[120px]"></div>
        <div className="absolute -right-40 bottom-0 h-[500px] w-[500px] rounded-full bg-purple-500/20 blur-[120px]"></div>

        <div className="container relative mx-auto px-4 text-center">
          <div className="mx-auto max-w-4xl rounded-3xl border border-white/10 bg-background/30 p-8 backdrop-blur-xl md:p-12 shadow-2xl">
            <h2 className="mb-6 text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
              Stop Wasting Time on Bad Reviewers
            </h2>
            <p className="mx-auto mb-8 max-w-2xl text-lg text-muted-foreground">
              See AI-profiles and predicted ratings before you contact anyone. Get a day-by-day action plan. Know what
              is working with an AI Co-Pilot.
            </p>
            <Button
              asChild
              size="lg"
              className="h-12 rounded-full bg-foreground text-background hover:bg-foreground/90 px-8 text-base font-semibold shadow-lg transition-transform hover:scale-105"
            >
              <Link to="/auth?mode=signup">
                <Zap className="mr-2 h-4 w-4 text-yellow-400 fill-yellow-400" />
                Start Profiling Now
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Pricing Section (Original Structure) */}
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
                    Find & profile reviewers with AI precision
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
                        <b>50 Reviewer Discoveries</b>/month
                      </span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span>
                        <b>AI Profile Analysis</b> (Pet peeves, style)
                      </span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span>
                        <b>Success Predictions</b> (85% accuracy)
                      </span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span>
                        <b>25 AI-Written Emails</b>/month
                      </span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span>3 Active Campaigns</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span>Reviewer CRM & Export</span>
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
                  <Crown className="h-3 w-3" />
                  Most Popular
                </span>
              </Badge>
              <div className="relative">
                <CardHeader className="pt-8">
                  <CardTitle>Strategist</CardTitle>
                  <CardDescription className="text-muted-foreground">
                    Your AI co-pilot runs the entire campaign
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
                        <b>200 Reviewer Discoveries</b>/month
                      </span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span>
                        <b>100 AI-Written Emails</b>/month
                      </span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span>
                        <b>Daily AI Tasks:</b> "Contact these 5 today"
                      </span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span>
                        <b>AI Campaign Strategy</b> (Day-by-day plan)
                      </span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span>Smart Follow-up Reminders</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span>Unlimited Campaigns</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span>Priority Support</span>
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

      {/* Resources Section */}
      <section id="resources" className="py-20 z-10">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold sm:text-4xl">Free Resources</h2>
            <p className="mt-2 text-lg text-muted-foreground">Master the art of modern book marketing.</p>
          </div>

          <div className="grid gap-6 md:grid-cols-3 max-w-5xl mx-auto">
            {[
              {
                icon: BookOpen,
                title: "Publishing Guides",
                desc: "KDP, IngramSpark, & more",
                link: "#publishing-guides",
              },
              {
                icon: TrendingUp,
                title: "Marketing Strategies",
                desc: "Launch tactics & Amazon SEO",
                link: "#marketing-strategies",
              },
              {
                icon: Users,
                title: "Review Acquisition",
                desc: "Ethical strategies & templates",
                link: "#review-strategies",
              },
            ].map((item, i) => (
              <Link to={`/resources${item.link}`} key={i} className="group">
                <Card className="h-full border-border/50 bg-card hover:bg-secondary/50 transition-all hover:border-primary/30 hover:shadow-lg hover:-translate-y-1">
                  <CardHeader>
                    <item.icon className="mb-3 h-8 w-8 text-muted-foreground transition-colors group-hover:text-primary" />
                    <CardTitle className="group-hover:text-primary transition-colors">{item.title}</CardTitle>
                    <CardDescription>{item.desc}</CardDescription>
                  </CardHeader>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-16 bg-secondary/5 z-10">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold">Common Questions</h2>
          </div>

          <div className="mx-auto grid max-w-4xl gap-8 md:grid-cols-2">
            {[
              {
                q: "How accurate is AI profiling?",
                a: "Our AI analyzes public data points from past reviews to identify patterns with high accuracy, far exceeding manual guesswork.",
              },
              {
                q: "What does '85% Success' mean?",
                a: "Based on reviewer history and book match, AI predicts an 85% chance they will accept and review your book.",
              },
              {
                q: "What is an AI-Optimized Email?",
                a: "The AI rewrites your pitch for each specific reviewer, referencing their past likes to increase open rates.",
              },
              {
                q: "Does this work for all genres?",
                a: "Best for Romance, Fantasy, Thriller, Sci-Fi, Mystery, and YA. Profiling works for any genre.",
              },
            ].map((faq, i) => (
              <div key={i} className="rounded-lg border border-border/50 bg-background p-6">
                <h3 className="mb-2 font-bold text-foreground">{faq.q}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Button asChild variant="link" className="text-muted-foreground hover:text-primary">
              <Link to="/resources#faq">View Complete FAQ →</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative overflow-hidden py-24 z-10">
        <div className="container relative mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="mb-6 text-4xl font-extrabold tracking-tight sm:text-5xl">
              Ready for your <span className="text-primary">AI Co-Pilot?</span>
            </h2>
            <p className="mx-auto mb-10 text-xl text-muted-foreground">
              Launch with data, not hope. Join authors using AI to build their careers.
            </p>
            <div className="flex justify-center">
              <Button
                asChild
                size="lg"
                className="h-16 px-10 text-lg rounded-full bg-primary hover:bg-primary/90 shadow-xl shadow-primary/20 transition-all hover:scale-105"
              >
                <Link to="/auth?mode=signup">
                  Try AI Demo Free
                  <ArrowRight className="ml-2 h-6 w-6" />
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
