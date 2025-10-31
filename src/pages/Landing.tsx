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
  PlayCircle,
  Search,
  MousePointerClick,
  Send,
  BarChart3,
  Zap,
  HelpCircle,
  Star,
  AlertCircle,
} from "lucide-react";
import { Link } from "react-router-dom";
import React from "react";
import CompanyCarousel from "@/components/CompanyCarousel";

const Landing = () => {
  const features = [
    {
      icon: <Star className="h-6 w-6" />,
      title: "AI Reviewer Quality Scoring",
      description:
        "Know BEFORE you contact them. Our AI scores every reviewer on 8 factors: review frequency, quality, genre fit, rating patterns, and more. See who's likely to actually review your book with a fair rating.",
    },
    {
      icon: <BarChart3 className="h-6 w-6" />,
      title: "Real-Time Campaign Analytics",
      description:
        "Track performance vs. benchmarks. See open rates, click rates, download rates in real-time. Get optimization insights like 'BookTube reviewers respond 2x better—focus there.'",
    },
    {
      icon: <Brain className="h-6 w-6" />,
      title: "AI-Powered Reviewer Discovery",
      description:
        "Search thousands of BookTube channels, Bookstagram accounts, podcasts, and blog directories. AI finds matches you'd never discover manually. You review scores and approve with one click.",
    },
    {
      icon: <Shield className="h-6 w-6" />,
      title: "Legitimacy Red Flag Detection",
      description:
        "Avoid sketchy reviewers. AI spots patterns humans miss: brand new accounts, generic bios, suspicious request-to-review ratios. Focus on proven, legitimate reviewers only.",
    },
    {
      icon: <Activity className="h-6 w-6" />,
      title: "Predictive Review Forecasting",
      description:
        "See expected outcomes before launch. Based on who downloaded your ARC, AI predicts average rating, review length, and sentiment. Adjust strategy mid-campaign.",
    },
    {
      icon: <Database className="h-6 w-6" />,
      title: "Reviewer CRM You Own",
      description:
        "Build your career asset. Track every reviewer's performance history. Tag superfans. Export anytime. By book 5, you'll have 200+ proven reviewers—relationships you own forever.",
    },
  ];

  const scoringFactors = [
    {
      icon: <Activity className="h-5 w-5" />,
      factor: "Review Frequency",
      description: "247 reviews posted = Prolific (95/100)",
    },
    {
      icon: <Target className="h-5 w-5" />,
      factor: "Genre Focus",
      description: "93% Romance reviews = Perfect Match (95/100)",
    },
    {
      icon: <Star className="h-5 w-5" />,
      factor: "Review Quality",
      description: "Avg 180 words = Detailed (90/100)",
    },
    {
      icon: <Clock className="h-5 w-5" />,
      factor: "Recent Activity",
      description: "Last review: 2 days ago = Active (95/100)",
    },
    {
      icon: <TrendingUp className="h-5 w-5" />,
      factor: "Rating Patterns",
      description: "Avg 4.2 stars = Fair but Positive (85/100)",
    },
    {
      icon: <Shield className="h-5 w-5" />,
      factor: "Account Age",
      description: "Active 4 years = Established (100/100)",
    },
  ];

  const painPoints = [
    {
      icon: <AlertCircle className="h-6 w-6" />,
      problem: "You send 50 ARCs. Only 5 actually review. You have no idea why.",
      solution:
        "Our AI scores reviewers BEFORE you contact them. See 'Success Probability: 78%' for each reviewer. Focus on high-scorers, avoid time-wasters.",
    },
    {
      icon: <Target className="h-6 w-6" />,
      problem: "You waste hours finding reviewers who never respond or ghost you",
      solution:
        "AI finds thousands of reviewers across YouTube, Instagram, blogs, podcasts. Shows legitimacy scores. Red flags sketchy accounts. You only contact proven reviewers.",
    },
    {
      icon: <BarChart3 className="h-6 w-6" />,
      problem: "Your campaign feels like a black box. No idea what's working.",
      solution:
        "Real-time dashboard shows: 44% clicked your link (vs 30% industry avg). BookTube = 58% response. Instagram = 35%. Optimize mid-campaign.",
    },
  ];

  const reviewerSources = [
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
      description: "Enter your genre, book description, and target audience. Takes 2 minutes.",
    },
    {
      icon: <Search className="h-6 w-6" />,
      step: "2",
      title: "AI Finds & Scores Matches",
      description:
        "Our AI searches platforms and returns reviewers with quality scores (0-100). See 'Success Probability: 78%' for each.",
    },
    {
      icon: <MousePointerClick className="h-6 w-6" />,
      step: "3",
      title: "Review Scores & Approve",
      description:
        "See detailed scoring breakdown: review frequency, genre fit, rating patterns, red flags. Approve high-scorers with one click.",
    },
    {
      icon: <Send className="h-6 w-6" />,
      step: "4",
      title: "Send Personalized Emails",
      description:
        "AI generates custom outreach for each reviewer. You review, edit if needed, and send from your email.",
    },
    {
      icon: <BarChart3 className="h-6 w-6" />,
      step: "5",
      title: "Track Performance & Optimize",
      description:
        "Real-time analytics: open rates, click rates, downloads vs. benchmarks. AI recommends: 'Focus more on BookTube—they respond 2x better.'",
    },
  ];

  const companies = ["Amazon KDP", "Goodreads", "BookBub", "Reedsy", "Draft2Digital", "IngramSpark"];

  return (
    <main className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-12 sm:py-16 md:py-20 lg:py-32">
        <div className="absolute inset-0 bg-gradient-hero opacity-50" />
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-background"></div>
          <div className="animate-glow-pulse absolute left-1/4 top-1/4 h-64 w-64 sm:h-96 sm:w-96 rounded-full bg-primary/20 blur-3xl"></div>
          <div
            className="animate-glow-pulse absolute bottom-1/4 right-1/4 h-64 w-64 sm:h-96 sm:w-96 rounded-full bg-accent/20 blur-3xl"
            style={{ animationDelay: "1.5s" }}
          ></div>
        </div>
        <div className="container relative mx-auto px-4">
          <div className="mx-auto max-w-4xl text-center">
            <Badge className="animate-slide-up mb-4 sm:mb-6 border-primary/50 bg-primary/10 px-4 sm:px-6 py-2 sm:py-3 text-xs sm:text-sm font-semibold backdrop-blur-sm">
              <Sparkles className="mr-1 sm:mr-2 h-3 w-3 sm:h-4 sm:w-4" />
              Built for Indie Authors
            </Badge>
            <h1
              className="animate-slide-up mb-4 sm:mb-6 text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight"
              style={{ animationDelay: "0.1s" }}
            >
              Know Which Reviewers Will Actually Review
            </h1>
            <p
              className="animate-slide-up mb-6 sm:mb-8 text-base sm:text-lg md:text-xl lg:text-2xl leading-relaxed text-muted-foreground px-2"
              style={{ animationDelay: "0.2s" }}
            >
              Stop wasting time on reviewers who ghost. Our AI scores every reviewer on 8 factors: review frequency,
              quality, genre fit, rating patterns. See "Success Probability: 78%" before you send a single email.
            </p>
            <div
              className="animate-slide-up flex flex-col gap-4 sm:flex-row sm:justify-center"
              style={{ animationDelay: "0.3s" }}
            >
              <Button
                asChild
                size="lg"
                className="group relative overflow-hidden bg-gradient-brand px-6 sm:px-8 py-5 sm:py-6 text-base sm:text-lg shadow-glow transition-all hover:shadow-xl hover:scale-105"
              >
                <Link to="./auth?mode=signup">
                  <span className="relative z-10">Get Started</span>
                  <ArrowRight className="relative z-10 ml-2 h-4 w-4 sm:h-5 sm:w-5 transition-transform group-hover:translate-x-1" />
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Scoring Example Section */}
      <section className="bg-muted/30 py-8 sm:py-12 md:py-16 border-y border-border/50">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <Badge className="mb-4 bg-primary/10 text-primary mx-auto block w-fit text-xs sm:text-sm">
              Live Example: Reviewer Scoring
            </Badge>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-6 sm:mb-8 text-center">See the Score BEFORE You Reach Out</h2>

            <Card className="p-4 sm:p-6 md:p-8 border-2 border-primary/30 shadow-xl">
              <div className="flex flex-col sm:flex-row items-start gap-4 sm:gap-6 mb-6">
                <div className="flex-shrink-0 mx-auto sm:mx-0">
                  <div className="h-16 w-16 sm:h-20 sm:w-20 rounded-full bg-primary/10 flex items-center justify-center">
                    <Star className="h-8 w-8 sm:h-10 sm:w-10 text-primary" />
                  </div>
                </div>
                <div className="flex-1 w-full">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-2">
                    <h3 className="text-xl sm:text-2xl font-bold">Sarah BookLover</h3>
                    <Badge className="bg-green-500/10 text-green-600 border-green-500/20 text-xs sm:text-sm w-fit">HIGH PRIORITY</Badge>
                  </div>
                  <p className="text-sm sm:text-base text-muted-foreground mb-4">BookTube Reviewer • Romance Focus</p>

                  <div className="mb-6">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs sm:text-sm font-semibold">Overall Score</span>
                      <span className="text-2xl sm:text-3xl font-bold text-primary">87/100</span>
                    </div>
                    <div className="h-2 sm:h-3 bg-muted rounded-full overflow-hidden">
                      <div className="h-full bg-primary w-[87%]"></div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4 mb-6">
                    {scoringFactors.map((factor, i) => (
                      <div key={i} className="flex items-start gap-2">
                        <div className="mt-0.5 text-primary">{factor.icon}</div>
                        <div>
                          <p className="text-xs font-semibold">{factor.factor}</p>
                          <p className="text-xs text-muted-foreground">{factor.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="bg-success/10 border border-success/20 rounded-lg p-3 sm:p-4">
                    <p className="text-xs sm:text-sm font-semibold text-success mb-1">✓ AI Recommendation</p>
                    <p className="text-xs sm:text-sm text-muted-foreground">
                      Success Probability: <strong>78%</strong> (will likely review + leave 4-5 stars). Contact ASAP.
                    </p>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-8 sm:py-12 md:py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="mb-8 sm:mb-12 text-center">
            <Badge className="mb-3 sm:mb-4 text-xs sm:text-sm">Simple 5-Step Process</Badge>
            <h2 className="mb-3 sm:mb-4 text-2xl sm:text-3xl md:text-4xl font-bold px-2">From Zero Reviews to Scored Reviewers in Minutes</h2>
            <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto px-4">
              No guesswork. No spreadsheets. Just data-driven reviewer selection.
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
            AI searches & scores reviewers across all major platforms
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 md:gap-6 max-w-3xl mx-auto">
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

      {/* Social Proof */}
      <section className="border-y border-border/50 bg-secondary/30 py-8 backdrop-blur-sm">
        <div className="container mx-auto px-4">
          <p className="mb-6 text-center text-sm font-medium text-muted-foreground">Trusted by authors publishing on</p>
          <CompanyCarousel companies={companies} className="opacity-60" />
        </div>
      </section>

      {/* Pain Points */}
      <section className="relative bg-background py-8 sm:py-12 md:py-16">
        <div className="container relative mx-auto px-4">
          <div className="mb-8 sm:mb-12 text-center">
            <h2 className="mb-3 sm:mb-4 text-2xl sm:text-3xl md:text-4xl font-bold px-2">Stop Guessing. Start Knowing.</h2>
            <p className="text-base sm:text-lg md:text-xl text-muted-foreground">The problems scoring solves</p>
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
              <h2 className="mb-3 sm:mb-4 text-2xl sm:text-3xl md:text-4xl font-bold">Why Scoring Beats Guessing</h2>
              <p className="text-base sm:text-lg md:text-xl text-muted-foreground">
                The only platform that turns reviewer selection into science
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
        <div className="animate-glow-pulse absolute left-1/3 top-1/2 h-64 w-64 sm:h-96 sm:w-96 rounded-full bg-primary/10 blur-3xl"></div>
        <div
          className="animate-glow-pulse absolute right-1/3 bottom-1/2 h-64 w-64 sm:h-96 sm:w-96 rounded-full bg-accent/10 blur-3xl"
          style={{ animationDelay: "2s" }}
        ></div>
        <div className="container relative mx-auto px-4">
          <div className="mx-auto max-w-4xl text-center">
            <Badge className="mb-4 sm:mb-6 bg-primary/10 text-primary text-xs sm:text-sm px-3 sm:px-4 py-1.5 sm:py-2">
              🎯 Score Reviewers. Track Performance. Optimize Campaigns.
            </Badge>
            <h2 className="mb-4 sm:mb-6 text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold px-2">Stop Wasting Time on Bad Reviewers</h2>
            <p className="mx-auto mb-6 sm:mb-8 max-w-2xl text-base sm:text-lg md:text-xl leading-relaxed text-muted-foreground px-4">
              See quality scores before you contact anyone. Track campaign performance in real-time. Know what's
              working. Optimize on the fly.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
              <Button asChild size="lg" className="group bg-primary hover:bg-primary/90 px-6 sm:px-8 py-5 sm:py-6 text-base sm:text-lg w-full sm:w-auto">
                <Link to="/auth?mode=signup">
                  <Star className="mr-2 h-4 w-4 sm:h-5 sm:w-5" />
                  Get Started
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
            <h2 className="mb-3 sm:mb-4 text-2xl sm:text-3xl md:text-4xl font-bold px-2">Simple, Transparent Pricing</h2>
            <p className="text-base sm:text-lg md:text-xl text-muted-foreground px-4">Choose based on how you want to find reviewers</p>
          </div>

          <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-3">
            {/* Essentials */}
            <Card className="group relative overflow-hidden border-border/50 bg-gradient-card transition-all duration-500 hover:shadow-glow hover:border-primary/50">
              <div className="absolute inset-0 bg-gradient-brand opacity-0 transition-opacity duration-500 group-hover:opacity-5"></div>
              <div className="relative">
                <CardHeader>
                  <CardTitle>Essentials</CardTitle>
                  <CardDescription className="text-muted-foreground">
                    Organize reviewers you find yourself
                  </CardDescription>
                  <CardDescription className="text-2xl font-bold">
                    $24.99<span className="text-sm font-normal">/month</span>
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3 text-sm mb-6">
                    <li className="flex items-center gap-2">
                      <div className="flex-shrink-0 w-5 h-5 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
                        <Shield className="h-3 w-3 text-white" />
                      </div>
                      <span>
                        <b>Basic reviewer scoring</b> (7 factors)
                      </span>
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="flex-shrink-0 w-5 h-5 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
                        <Shield className="h-3 w-3 text-white" />
                      </div>
                      <span>Reviewer CRM & campaign tracker</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="flex-shrink-0 w-5 h-5 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
                        <Shield className="h-3 w-3 text-white" />
                      </div>
                      <span>ARC download tracking</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="flex-shrink-0 w-5 h-5 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
                        <Shield className="h-3 w-3 text-white" />
                      </div>
                      <span>Import contacts (CSV)</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="flex-shrink-0 w-5 h-5 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
                        <Shield className="h-3 w-3 text-white" />
                      </div>
                      <span>AI email templates (10/month)</span>
                    </li>
                    <li className="flex items-center gap-2 opacity-50">
                      <XCircle className="h-4 w-4" />
                      <span>NO AI reviewer discovery</span>
                    </li>
                  </ul>
                  <Button asChild variant="outline" className="w-full">
                    <Link to="/auth?mode=signup&plan=essentials">Start Organizing</Link>
                  </Button>
                  <p className="text-xs text-center mt-3 text-muted-foreground">Best if you want to do the searching</p>
                </CardContent>
              </div>
            </Card>

            {/* Professional Plan */}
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
                  <CardDescription className="text-muted-foreground">
                    AI finds & scores reviewers for you
                  </CardDescription>
                  <CardDescription className="text-2xl font-bold">
                    $49.99<span className="text-sm font-normal">/month</span>
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3 text-sm mb-6">
                    <li className="flex items-center gap-2">
                      <div className="flex-shrink-0 w-5 h-5 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center animate-pulse">
                        <Sparkles className="h-3 w-3 text-white" />
                      </div>
                      <span>
                        <b>Everything in Essentials</b>
                      </span>
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="flex-shrink-0 w-5 h-5 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center animate-pulse">
                        <Sparkles className="h-3 w-3 text-white" />
                      </div>
                      <span>
                        <b>Advanced scoring: 8 factors + success probability</b>
                      </span>
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="flex-shrink-0 w-5 h-5 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center animate-pulse">
                        <Sparkles className="h-3 w-3 text-white" />
                      </div>
                      <span>
                        <b>AI discovers 100 scored matches/month</b>
                      </span>
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="flex-shrink-0 w-5 h-5 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center animate-pulse">
                        <Sparkles className="h-3 w-3 text-white" />
                      </div>
                      <span>Secure ARC links with download tracking</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="flex-shrink-0 w-5 h-5 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center animate-pulse">
                        <Sparkles className="h-3 w-3 text-white" />
                      </div>
                      <span>Real-time campaign analytics dashboard</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="flex-shrink-0 w-5 h-5 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center animate-pulse">
                        <Sparkles className="h-3 w-3 text-white" />
                      </div>
                      <span>Benchmark comparisons (you vs. industry)</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="flex-shrink-0 w-5 h-5 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center animate-pulse">
                        <Sparkles className="h-3 w-3 text-white" />
                      </div>
                      <span>Unlimited AI email templates</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="flex-shrink-0 w-5 h-5 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center animate-pulse">
                        <Sparkles className="h-3 w-3 text-white" />
                      </div>
                      <span>Export your data (CSV)</span>
                    </li>
                  </ul>
                  <Button asChild className="mt-6 w-full">
                    <Link to="/auth?mode=signup&plan=professional">Get Scored Matches →</Link>
                  </Button>
                </CardContent>
              </div>
            </Card>

            {/* Business Plan */}
            <Card className="group relative overflow-hidden border-border/50 bg-gradient-card transition-all duration-500 hover:shadow-glow hover:border-primary/50">
              <div className="relative">
                <CardHeader>
                  <CardTitle>Business</CardTitle>
                  <CardDescription className="text-muted-foreground">
                    For authors launching multiple books/year
                  </CardDescription>
                  <CardDescription className="text-2xl font-bold">
                    $99<span className="text-sm font-normal">/month</span>
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3 text-sm mb-6">
                    <li className="flex items-center gap-2">
                      <div className="flex-shrink-0 w-5 h-5 rounded-full bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center">
                        <Rocket className="h-3 w-3 text-white" />
                      </div>
                      <span>
                        <b>Everything in Professional</b>
                      </span>
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="flex-shrink-0 w-5 h-5 rounded-full bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center">
                        <Rocket className="h-3 w-3 text-white" />
                      </div>
                      <span>
                        <b>AI discovers 300 scored matches/month</b>
                      </span>
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="flex-shrink-0 w-5 h-5 rounded-full bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center">
                        <Rocket className="h-3 w-3 text-white" />
                      </div>
                      <span>Optional watermarking for ARCs</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="flex-shrink-0 w-5 h-5 rounded-full bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center">
                        <Rocket className="h-3 w-3 text-white" />
                      </div>
                      <span>Multi-campaign comparison analytics</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="flex-shrink-0 w-5 h-5 rounded-full bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center">
                        <Rocket className="h-3 w-3 text-white" />
                      </div>
                      <span>Predictive review forecasting</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="flex-shrink-0 w-5 h-5 rounded-full bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center">
                        <Rocket className="h-3 w-3 text-white" />
                      </div>
                      <span>Priority AI processing</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="flex-shrink-0 w-5 h-5 rounded-full bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center">
                        <Rocket className="h-3 w-3 text-white" />
                      </div>
                      <span>Priority support</span>
                    </li>
                  </ul>
                  <Button asChild className="mt-6 w-full">
                    <Link to="/auth?mode=signup&plan=business">Scale with Data</Link>
                  </Button>
                </CardContent>
              </div>
            </Card>
          </div>

          <div className="text-center mt-12">
            <p className="text-sm text-muted-foreground mb-4">
              Managing 5+ authors or need white-label? Enterprise plans available.
            </p>
            <Button asChild variant="link">
              <a href="https://calendly.com/admin-neurobytelabs/arclium" target="_blank" rel="noopener noreferrer">
                Contact Sales →
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Is This Right for You */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-8">
              <HelpCircle className="h-12 w-12 mx-auto mb-4 text-primary" />
              <h2 className="text-3xl font-bold mb-4">Is Scoring Right for You?</h2>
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
                      Scoring helps you avoid time-wasters by showing success probability before you contact anyone.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary font-semibold">
                    2
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold mb-2">Do you want to know what's working in your campaigns?</p>
                    <p className="text-sm text-muted-foreground">
                      Real-time analytics show you: open rates, click rates, which platforms perform best. Optimize
                      mid-campaign.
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
                      We have the best reviewer coverage for these genres. Other genres may have more limited options.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 p-6 bg-success/10 border border-success/20 rounded-lg">
                <p className="text-sm font-semibold text-success mb-2">✓ Answered yes to all 3?</p>
                <p className="text-sm text-muted-foreground mb-4">
                  Scoring will transform your campaigns. Get started now.
                </p>
                <Button asChild className="w-full sm:w-auto">
                  <Link to="/auth?mode=signup&plan=professional">See Your First Scores</Link>
                </Button>
              </div>

              <div className="mt-4 p-6 bg-muted rounded-lg">
                <p className="text-sm font-semibold text-muted-foreground mb-2">✗ Answered no to any question?</p>
                <p className="text-sm text-muted-foreground mb-4">
                  No problem. Check our FAQ or contact us to see if we can help.
                </p>
                <Button asChild variant="outline" className="w-full sm:w-auto">
                  <Link to="/resources#faq">Browse FAQ</Link>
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
            <h2 className="mb-4 text-3xl font-bold sm:text-4xl">Common Questions About Scoring</h2>
            <p className="text-xl text-muted-foreground">Everything authors ask about reviewer quality scoring</p>
          </div>

          <div className="mx-auto grid max-w-4xl gap-8 md:grid-cols-2">
            <div>
              <h3 className="mb-2 font-semibold">How accurate is the AI scoring?</h3>
              <p className="text-sm text-muted-foreground">
                Our AI analyzes 8 public data points: review frequency, quality, genre focus, rating patterns, account
                age, recent activity, and red flags. Scoring accuracy is approximately 75-80%. Not perfect, but far
                better than guessing.
              </p>
            </div>

            <div>
              <h3 className="mb-2 font-semibold">What does "Success Probability: 78%" mean?</h3>
              <p className="text-sm text-muted-foreground">
                Based on the reviewer's history, AI predicts a 78% chance they'll actually review your book (vs.
                ghosting). It also predicts likely rating range and review quality. This helps you prioritize
                high-probability reviewers.
              </p>
            </div>

            <div>
              <h3 className="mb-2 font-semibold">How does campaign analytics help me?</h3>
              <p className="text-sm text-muted-foreground">
                See real-time performance: 44% clicked your link (industry avg: 30%). BookTube reviewers respond 58%,
                Instagram 35%. You can optimize mid-campaign: "Focus more on BookTube, pause Instagram outreach."
              </p>
            </div>

            <div>
              <h3 className="mb-2 font-semibold">Can scoring prevent all bad reviewers?</h3>
              <p className="text-sm text-muted-foreground">
                No. Scoring reduces risk, it doesn't eliminate it. Even high-scoring reviewers (87/100) sometimes don't
                review. But you'll waste far less time than contacting random reviewers with no quality data.
              </p>
            </div>

            <div>
              <h3 className="mb-2 font-semibold">Does this work for all book genres?</h3>
              <p className="text-sm text-muted-foreground">
                Best for Romance, Fantasy, Thriller, Sci-Fi, Mystery, and YA. Good coverage for Contemporary Fiction.
                More limited for Literary Fiction and Non-Fiction. Scoring works for any genre, but reviewer
                availability varies.
              </p>
            </div>

            <div>
              <h3 className="mb-2 font-semibold">What if I already have reviewers?</h3>
              <p className="text-sm text-muted-foreground">
                Perfect! Import them into Essentials tier ($24.99) and get scoring on your existing contacts. See which
                of your current reviewers are high-quality (keep using them) vs. low-quality (deprioritize).
              </p>
            </div>

            <div>
              <h3 className="mb-2 font-semibold">How long until I see results?</h3>
              <p className="text-sm text-muted-foreground">
                Professional tier: Get 20 scored matches in under 10 minutes. Send outreach same day. Start seeing
                responses within 48-72 hours. Full campaign results in 3-4 weeks before launch.
              </p>
            </div>

            <div>
              <h3 className="mb-2 font-semibold">Is this better than BookSprout?</h3>
              <p className="text-sm text-muted-foreground">
                Different approach. BookSprout has a reviewer marketplace. We have scoring + discovery. You can use
                both: BookSprout for their pool, us for fresh scored reviewers from YouTube/Instagram/blogs they don't
                have.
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
            <h2 className="mb-6 text-4xl font-bold sm:text-5xl lg:text-6xl">Ready to Score Your Reviewers?</h2>
            <p className="mx-auto mb-8 max-w-2xl text-xl leading-relaxed text-muted-foreground">
              Stop guessing which reviewers will actually review. See quality scores, track campaign performance,
              optimize on the fly. Launch with data, not hope.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
              <Button asChild size="lg" className="group bg-primary hover:bg-primary/90 px-8 py-6">
                <Link to="/auth?mode=signup">
                  <Star className="mr-2 h-5 w-5" />
                  Get Started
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
