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
} from "lucide-react";
import { Link } from "react-router-dom";
import React from "react";
import CompanyCarousel from "@/components/CompanyCarousel";

const Landing = () => {
  const features = [
    {
      icon: <Brain className="h-6 w-6" />,
      title: "AI-Powered Reviewer Discovery",
      description:
        "Our AI searches thousands of reviewer profiles to find readers who love your genre. You review the matches and approve with one click—combining AI efficiency with your final decision.",
    },
    {
      icon: <Rocket className="h-6 w-6" />,
      title: "Automated Follow-Up Reminders",
      description:
        "Never miss an opportunity. The platform tracks reviewer progress and reminds you when it's time to follow up. Generate personalized follow-up emails with one click.",
    },
    {
      icon: <Shield className="h-6 w-6" />,
      title: "Secure ARC Delivery",
      description:
        "Protect your manuscript. Each ARC is delivered via a secure link that you control. Track downloads and know exactly who has access to your book.",
    },
    {
      icon: <CheckCircle className="h-6 w-6" />,
      title: "Email Templates & Best Practices",
      description:
        "Launch with confidence. Get proven email templates, compliance guidance, and best practices for ethical reviewer outreach built right into the platform.",
    },
    {
      icon: <Activity className="h-6 w-6" />,
      title: "Review Tracking Dashboard",
      description:
        "Monitor your campaign in one place. Track who you've contacted, who responded, who received ARCs, and who posted reviews. See your progress at a glance.",
    },
    {
      icon: <Database className="h-6 w-6" />,
      title: "Your Reviewer Database",
      description:
        "Build an asset for your author career. Organize all your reviewer contacts in one place. Export your data anytime—you own your reviewer relationships.",
    },
  ];

  const painPoints = [
    {
      icon: <Target className="h-6 w-6" />,
      problem: "You have zero reviews and don't know where to start",
      solution:
        "Our AI searches YouTube, Instagram, blogs, and podcasts to find reviewers who love your genre. Get matches in minutes instead of spending days searching manually.",
    },
    {
      icon: <Clock className="h-6 w-6" />,
      problem: "Spending 20+ hours manually searching for reviewers",
      solution:
        "AI does the research for you. What takes a week of manual searching across platforms, our AI completes in minutes with better targeting.",
    },
    {
      icon: <TrendingUp className="h-6 w-6" />,
      problem: "Low response rates from generic outreach",
      solution:
        "AI generates personalized emails that mention books reviewers have loved. Professional, personal outreach that gets responses—not spam.",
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
      title: "AI Finds Perfect Matches",
      description: "Our AI searches across multiple platforms and shows you reviewers who match your genre and style.",
    },
    {
      icon: <MousePointerClick className="h-6 w-6" />,
      step: "3",
      title: "Review & Approve",
      description:
        "See each reviewer's profile, reading history, and compatibility score. Approve the ones you like with one click.",
    },
    {
      icon: <Send className="h-6 w-6" />,
      step: "4",
      title: "Send Personalized Emails",
      description:
        "AI generates custom outreach emails for each reviewer. You review, edit if needed, and send from your email.",
    },
    {
      icon: <BarChart3 className="h-6 w-6" />,
      step: "5",
      title: "Track & Follow Up",
      description:
        "Monitor responses, distribute ARCs, and get reminded when to follow up. Manage everything from one dashboard.",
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
              Perfect for First-Time Authors
            </Badge>
            <h1
              className="animate-slide-up mb-6 text-4xl font-bold tracking-tight sm:text-6xl lg:text-7xl"
              style={{ animationDelay: "0.1s" }}
            >
              Published Your Book But Have Zero Reviews?
            </h1>
            <p
              className="animate-slide-up mb-8 text-xl leading-relaxed text-muted-foreground sm:text-2xl"
              style={{ animationDelay: "0.2s" }}
            >
              Stop wasting hours searching YouTube and Instagram for book reviewers. Our AI finds readers who love your
              genre in minutes. Launch with reviews, not silence.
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
                  <span className="relative z-10">Find Reviewers with AI</span>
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
            <p className="mt-6 text-sm text-muted-foreground">
              ✓ No marketing experience needed • ✓ AI does the searching • ✓ You stay in control
            </p>
          </div>
        </div>
      </section>

      {/* ARC Education Section */}
      <section className="bg-muted/30 py-16 border-y border-border/50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="mb-4 bg-primary/10 text-primary">New to Book Marketing?</Badge>
            <h2 className="text-3xl font-bold mb-4 sm:text-4xl">Why Reviews Matter for Your Book's Success</h2>
            <p className="text-xl text-muted-foreground mb-8">
              Reviews significantly boost sales on Amazon. But most indie authors struggle to get their first reviews.
              Professional authors use a strategy called <strong>Advanced Review Copies (ARCs)</strong>.
            </p>
            <div className="grid md:grid-cols-3 gap-6 text-left mb-8">
              <Card className="p-6 border-border/50 bg-gradient-card hover:shadow-glow transition-all">
                <div className="flex items-center justify-center mb-4">
                  <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-xl">
                    1
                  </div>
                </div>
                <h3 className="font-semibold mb-3 text-center">What Are ARCs?</h3>
                <p className="text-sm text-muted-foreground">
                  Free early copies sent to readers before your book launches. They read it and post honest reviews on
                  launch day. Professional authors use ARCs to launch with reviews instead of zero.
                </p>
              </Card>
              <Card className="p-6 border-border/50 bg-gradient-card hover:shadow-glow transition-all">
                <div className="flex items-center justify-center mb-4">
                  <div className="h-12 w-12 rounded-full bg-destructive/10 flex items-center justify-center text-destructive font-bold text-xl">
                    2
                  </div>
                </div>
                <h3 className="font-semibold mb-3 text-center">The Old Way (Slow)</h3>
                <p className="text-sm text-muted-foreground">
                  Manually searching YouTube channels for hours. Scrolling through thousands of Instagram profiles.
                  Digging through blog directories. Writing each email from scratch. Most authors give up after finding
                  a handful.
                </p>
              </Card>
              <Card className="p-6 border-border/50 bg-gradient-card hover:shadow-glow transition-all">
                <div className="flex items-center justify-center mb-4">
                  <div className="h-12 w-12 rounded-full bg-success/10 flex items-center justify-center text-success font-bold text-xl">
                    3
                  </div>
                </div>
                <h3 className="font-semibold mb-3 text-center">The New Way (Fast)</h3>
                <p className="text-sm text-muted-foreground">
                  Our AI searches across all platforms in minutes. It shows you reviewers who love your genre. You
                  approve with one click. AI writes personalized emails. You send them. Done.
                </p>
              </Card>
            </div>
            <div className="bg-primary/5 border border-primary/20 rounded-lg p-6 max-w-2xl mx-auto">
              <p className="text-sm font-semibold text-primary mb-2">⚡ The Difference</p>
              <p className="text-sm text-muted-foreground">
                Authors using AI reviewer discovery save 15-20 hours per launch and find significantly more qualified
                reviewers than manual searching alone.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <Badge className="mb-4">Simple 5-Step Process</Badge>
            <h2 className="mb-4 text-3xl font-bold sm:text-4xl">How It Works (Even If You're Brand New)</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              No marketing experience needed. No technical skills required. Just follow these simple steps.
            </p>
          </div>
          <div className="max-w-5xl mx-auto space-y-8">
            {howItWorksSteps.map((step, index) => (
              <Card
                key={index}
                className="group relative overflow-hidden border-border/50 bg-gradient-card transition-all duration-500 hover:shadow-glow hover:border-primary/50"
              >
                <div className="absolute inset-0 bg-gradient-brand opacity-0 transition-opacity duration-500 group-hover:opacity-5"></div>
                <CardContent className="relative p-8">
                  <div className="flex flex-col md:flex-row gap-6 items-start">
                    <div className="flex-shrink-0">
                      <div className="relative">
                        <div className="h-16 w-16 rounded-2xl bg-primary/10 text-primary flex items-center justify-center transition-all duration-500 group-hover:scale-110 group-hover:bg-primary/20 group-hover:shadow-glow">
                          {step.icon}
                        </div>
                        <div className="absolute -top-2 -right-2 h-8 w-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">
                          {step.step}
                        </div>
                      </div>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold mb-2 text-foreground">{step.title}</h3>
                      <p className="text-muted-foreground">{step.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="mt-12 text-center">
            <div className="inline-flex items-center gap-2 bg-success/10 border border-success/20 rounded-lg px-6 py-3 text-sm">
              <Zap className="h-4 w-4 text-success" />
              <span className="font-semibold text-success">
                Setup takes about 30 minutes. Then let AI do the heavy lifting.
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Reviewer Sources Visual */}
      <section className="border-y border-border/50 bg-secondary/30 py-12">
        <div className="container mx-auto px-4">
          <p className="mb-6 text-center text-sm font-medium text-muted-foreground">
            AI automatically searches across all major reviewer platforms
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto">
            {reviewerSources.map((source, i) => (
              <Card
                key={i}
                className="p-4 text-center border-border/50 bg-gradient-card hover:shadow-glow transition-all"
              >
                <div className="flex justify-center mb-2 text-primary">{source.icon}</div>
                <div className="font-semibold text-sm">{source.name}</div>
                <div className="text-xs text-muted-foreground">{source.count} of reviewers</div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="border-y border-border/50 bg-secondary/30 py-8 backdrop-blur-sm">
        <div className="container mx-auto px-4">
          <p className="mb-6 text-center text-sm font-medium text-muted-foreground">Authors publish on</p>
          <CompanyCarousel companies={companies} className="opacity-60" />
        </div>
      </section>

      {/* We Understand Your Struggle */}
      <section className="relative bg-background py-16">
        <div className="container relative mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold sm:text-4xl">We Understand Your Struggle</h2>
            <p className="text-xl text-muted-foreground">Here's what we solve for first-time authors</p>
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
                        <h3 className="mb-1 text-lg font-semibold text-primary">Your Problem</h3>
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
      <section id="features" className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid gap-12">
            <div className="mx-auto max-w-3xl text-center">
              <h2 className="mb-4 text-3xl font-bold sm:text-4xl">Everything You Need to Launch Successfully</h2>
              <p className="text-xl text-muted-foreground">
                Simple tools that do the heavy lifting. You stay in control.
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

      {/* CTA Before Pricing */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/10 via-background to-accent/10 py-16">
        <div className="animate-glow-pulse absolute left-1/3 top-1/2 h-96 w-96 rounded-full bg-primary/10 blur-3xl"></div>
        <div
          className="animate-glow-pulse absolute right-1/3 bottom-1/2 h-96 w-96 rounded-full bg-accent/10 blur-3xl"
          style={{ animationDelay: "2s" }}
        ></div>
        <div className="container relative mx-auto px-4">
          <div className="mx-auto max-w-4xl text-center">
            <Badge className="mb-6 bg-primary/10 text-primary">
              🚀 Early Access: Join Authors Testing the Platform
            </Badge>
            <h2 className="mb-6 text-4xl font-bold sm:text-5xl lg:text-6xl">Ready to Find Your Reviewers?</h2>
            <p className="mx-auto mb-8 max-w-2xl text-xl leading-relaxed text-muted-foreground">
              Stop spending hours on manual searches. Let AI find reviewers who love your genre. Launch your book with
              reviews, not silence.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
              <Button asChild size="lg" className="group bg-primary hover:bg-primary/90 px-8 py-6">
                <Link to="/auth?mode=signup&plan=professional">
                  <Brain className="mr-2 h-5 w-5" />
                  Start Finding Reviewers
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="px-8 py-6">
                <Link to="/demo">
                  <PlayCircle className="mr-2 h-5 w-5" />
                  Watch How It Works
                </Link>
              </Button>
            </div>

            <div className="flex items-center justify-center gap-6 text-sm text-muted-foreground flex-wrap">
              <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-green-500" />
                <span>No marketing experience needed</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-green-500" />
                <span>14-day money-back guarantee</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-green-500" />
                <span>Cancel anytime</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="relative bg-secondary/30 py-16">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background opacity-50"></div>
        <div className="container relative mx-auto px-4">
          <div className="mb-8 text-center">
            <div className="bg-primary/5 border border-primary/20 rounded-lg p-4 max-w-2xl mx-auto mb-8">
              <p className="text-sm font-semibold text-primary mb-1">✓ Risk-Free Guarantee</p>
              <p className="text-sm text-muted-foreground">
                Try it for 14 days. If you're not satisfied, we'll refund you in full—no questions asked.
              </p>
            </div>
            <h2 className="mb-4 text-3xl font-bold sm:text-4xl">Simple, Transparent Pricing</h2>
            <p className="text-xl text-muted-foreground">Start organizing, or let AI discover reviewers for you</p>
          </div>

          <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-3">
            {/* Essentials */}
            <Card className="group relative overflow-hidden border-border/50 bg-gradient-card transition-all duration-500 hover:shadow-glow hover:border-primary/50">
              <div className="absolute inset-0 bg-gradient-brand opacity-0 transition-opacity duration-500 group-hover:opacity-5"></div>
              <div className="relative">
                <CardHeader>
                  <CardTitle>Essentials</CardTitle>
                  <CardDescription className="text-muted-foreground">
                    For authors who want to organize contacts they find themselves
                  </CardDescription>
                  <CardDescription className="text-2xl font-bold">
                    $24.99<span className="text-sm font-normal">/month</span>
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3 text-sm mb-6">
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span>Unlimited book campaigns</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span>Import contacts you find (CSV)</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span>Campaign tracker & follow-up reminders</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span>Email template generator</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span>Review tracking dashboard</span>
                    </li>
                    <li className="flex items-center gap-2 opacity-50">
                      <XCircle className="h-4 w-4" />
                      <span>NO AI reviewer discovery</span>
                    </li>
                  </ul>
                  <Button asChild variant="outline" className="w-full">
                    <Link to="/auth?mode=signup&plan=essentials">Start Organizing</Link>
                  </Button>
                  <p className="text-xs text-center mt-3 text-muted-foreground">
                    Best if you want to do the searching yourself
                  </p>
                </CardContent>
              </div>
            </Card>

            {/* Professional Plan */}
            <Card className="group relative scale-105 overflow-visible border-2 border-primary bg-gradient-card shadow-glow shadow-primary/20 transition-all duration-500 hover:shadow-xl hover:shadow-primary/40 hover:border-primary">
              <Badge className="pointer-events-none absolute left-1/2 top-0 z-20 -translate-x-1/2 -translate-y-1/2 transform rounded-full border-2 border-primary bg-background px-4 py-1.5 text-xs font-semibold text-primary shadow-glow">
                <span className="inline-flex items-center gap-1">
                  <Sparkles className="h-3 w-3" />
                  Best for New Authors
                </span>
              </Badge>
              <div className="relative">
                <CardHeader>
                  <CardTitle>Professional</CardTitle>
                  <CardDescription className="text-muted-foreground">
                    Let AI do the searching for you automatically
                  </CardDescription>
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
                        <b>AI discovers 100 matches per month</b>
                      </span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span>Searches YouTube, Instagram, blogs, podcasts</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span>AI compatibility scoring (genre matching)</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span>Personalized email generation</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span>Export your reviewer database (CSV)</span>
                    </li>
                  </ul>
                  <Button asChild className="mt-6 w-full">
                    <Link to="/auth?mode=signup&plan=professional">Let AI Find Reviewers →</Link>
                  </Button>
                  <p className="text-xs text-center mt-3 text-muted-foreground">14-day money-back • Cancel anytime</p>
                </CardContent>
              </div>
            </Card>

            {/* Business Plan */}
            <Card className="group relative overflow-hidden border-border/50 bg-gradient-card transition-all duration-500 hover:shadow-glow hover:border-primary/50">
              <div className="relative">
                <CardHeader>
                  <CardTitle>Business</CardTitle>
                  <CardDescription className="text-muted-foreground">
                    For authors launching multiple books per year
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
                        <b>Everything in Professional</b>
                      </span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span>
                        <b>AI discovers 300 matches per month</b>
                      </span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span>Priority AI processing (faster results)</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span>Advanced reviewer analytics</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span>Priority email support</span>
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
              Publishing house or managing 5+ authors? Enterprise plans available.
            </p>
            <Button asChild variant="link">
              <a href="https://calendly.com/admin-neurobytelabs/arclium" target="_blank" rel="noopener noreferrer">
                Schedule Enterprise Demo →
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
              <h2 className="text-3xl font-bold mb-4">Is This Right for You?</h2>
              <p className="text-xl text-muted-foreground">Answer these 3 quick questions:</p>
            </div>

            <Card className="p-8 border-2 border-primary/20">
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary font-semibold">
                    1
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold mb-2">Have you published or are you launching a book soon?</p>
                    <p className="text-sm text-muted-foreground">
                      This platform is designed for authors ready to launch or already published.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary font-semibold">
                    2
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold mb-2">Do you have fewer than 50 confirmed reviewers?</p>
                    <p className="text-sm text-muted-foreground">
                      If you're starting from zero or have a small list, AI discovery will help you scale quickly.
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
                <p className="text-sm text-muted-foreground mb-4">You're perfect for our platform. Get started now.</p>
                <Button asChild className="w-full sm:w-auto">
                  <Link to="/auth?mode=signup&plan=professional">Start Finding Reviewers</Link>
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
            <h2 className="mb-4 text-3xl font-bold sm:text-4xl">Common Questions</h2>
            <p className="text-xl text-muted-foreground">Everything new authors ask about AI reviewer discovery</p>
          </div>

          <div className="mx-auto grid max-w-4xl gap-8 md:grid-cols-2">
            <div>
              <h3 className="mb-2 font-semibold">I've never done marketing before. Will this work for me?</h3>
              <p className="text-sm text-muted-foreground">
                Absolutely. The AI does the searching and finding. You just review the matches and approve the ones you
                like. We provide email templates and guidance at every step. No marketing experience needed.
              </p>
            </div>

            <div>
              <h3 className="mb-2 font-semibold">How does AI find reviewers for my specific genre?</h3>
              <p className="text-sm text-muted-foreground">
                Our AI searches public reviewer profiles across YouTube, Instagram, podcasts, and blog directories. It
                analyzes their reading preferences and review history to match you with reviewers who love books in your
                genre.
              </p>
            </div>

            <div>
              <h3 className="mb-2 font-semibold">Is this legal? I don't want to spam people.</h3>
              <p className="text-sm text-muted-foreground">
                100% legal and ethical. We only show you publicly available contact information. You send personalized
                emails from YOUR email account—not automated spam. This is the same outreach professional authors do
                manually, just faster.
              </p>
            </div>

            <div>
              <h3 className="mb-2 font-semibold">What if reviewers don't respond?</h3>
              <p className="text-sm text-muted-foreground">
                Our AI writes personalized emails that reference books reviewers have loved. This approach typically
                gets better response rates than generic messages. Plus, our system reminds you when to send polite
                follow-ups.
              </p>
            </div>

            <div>
              <h3 className="mb-2 font-semibold">Does this work for all book genres?</h3>
              <p className="text-sm text-muted-foreground">
                Best results for Romance, Fantasy, Thriller, Sci-Fi, Mystery, and YA. Good coverage for Contemporary
                Fiction. More limited options for Literary Fiction and Non-Fiction, but we're constantly expanding our
                database.
              </p>
            </div>

            <div>
              <h3 className="mb-2 font-semibold">How long until I see results?</h3>
              <p className="text-sm text-muted-foreground">
                Most authors send their first outreach emails within an hour of signing up. You'll start getting
                responses within a few days. Plan for 3-4 weeks from starting your campaign to launch day.
              </p>
            </div>

            <div>
              <h3 className="mb-2 font-semibold">Can I use this if I already published my book?</h3>
              <p className="text-sm text-muted-foreground">
                Yes. While ARCs work best pre-launch, you can still find reviewers for already-published books. Just
                offer free review copies instead of advance copies. The AI discovery works the same way.
              </p>
            </div>

            <div>
              <h3 className="mb-2 font-semibold">What if I need help?</h3>
              <p className="text-sm text-muted-foreground">
                Professional and Business users get email support with responses within 24 hours on weekdays. The
                platform also includes guides, templates, and tips at every stage so you always know what to do next.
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
            <h2 className="mb-6 text-4xl font-bold sm:text-5xl lg:text-6xl">Start Your Book Launch Today</h2>
            <p className="mx-auto mb-8 max-w-2xl text-xl leading-relaxed text-muted-foreground">
              Stop wasting hours on manual searches. Let AI find reviewers who love your genre. Launch your book with
              reviews from day one.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
              <Button asChild size="lg" className="group bg-primary hover:bg-primary/90 px-8 py-6">
                <Link to="/auth?mode=signup&plan=professional">
                  <Brain className="mr-2 h-5 w-5" />
                  Get Started with AI
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="px-8 py-6">
                <Link to="/demo">
                  <PlayCircle className="mr-2 h-5 w-5" />
                  Watch Demo First
                </Link>
              </Button>
            </div>

            <div className="flex items-center justify-center gap-6 text-sm text-muted-foreground flex-wrap">
              <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-green-500" />
                <span>No experience required</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-green-500" />
                <span>14-day money-back guarantee</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-green-500" />
                <span>Cancel anytime</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Landing;
