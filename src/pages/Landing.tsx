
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
      icon: <Target className="h-6 w-6" />,
      problem: "You have ZERO reviews and don't know where to start",
      solution:
        "Our AI finds 100+ perfect-match reviewers across YouTube, Instagram, and blogs in minutes. Get 50+ reviews at launch instead of struggling for 5.",
    },
    {
      icon: <Clock className="h-6 w-6" />,
      problem: "Spending 20+ hours manually searching for reviewers",
      solution:
        "AI does the research for you. What takes you a full week of manual searching, our AI completes in 10 minutes with better results.",
    },
    {
      icon: <TrendingUp className="h-6 w-6" />,
      problem: "Low response rates from generic outreach",
      solution:
        "30-40% response rate with AI-personalized emails that mention specific books reviewers loved. Feels personal, not spammy.",
    },
  ];

  const reviewerSources = [
    { icon: <Youtube className="h-5 w-5" />, name: "BookTube", count: "10,000+" },
    { icon: <Instagram className="h-5 w-5" />, name: "Bookstagram", count: "20,000+" },
    { icon: <Mic className="h-5 w-5" />, name: "Podcasts", count: "1,000+" },
    { icon: <Globe className="h-5 w-5" />, name: "Blog Directories", count: "3,000+" },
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
      description: "Our AI searches 100K+ reviewers and shows you the best matches in 10 minutes.",
    },
    {
      icon: <MousePointerClick className="h-6 w-6" />,
      step: "3",
      title: "Review & Approve",
      description: "See each reviewer's profile, reading history, and match score. Approve with one click.",
    },
    {
      icon: <Send className="h-6 w-6" />,
      step: "4",
      title: "Send Personalized Emails",
      description: "AI generates custom emails mentioning books they loved. You review and send from your email.",
    },
    {
      icon: <BarChart3 className="h-6 w-6" />,
      step: "5",
      title: "Track & Follow Up",
      description: "Monitor responses, distribute ARCs, and get reminded when to follow up. All from one dashboard.",
    },
  ];

  const companies = ["Amazon KDP", "Goodreads", "BookBub", "Reedsy", "Draft2Digital", "IngramSpark"];

  return (
    <main className="min-h-screen bg-background">
      {/* Hero Section - TIER 1 FOCUSED */}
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
              Stop wasting 20+ hours searching YouTube and Instagram for book reviewers. Our AI finds 100+ readers who love your genre in 10 minutes. Get 50+ reviews at launch, not 5.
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
                  <span className="relative z-10">Find My First 100 Reviewers</span>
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
              ✓ No marketing experience needed  •  ✓ AI does the searching  •  ✓ You stay in control
            </p>
          </div>
        </div>
      </section>

      {/* ARC Education Section - MOVED WAY UP */}
      <section className="bg-muted/30 py-16 border-y border-border/50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="mb-4 bg-primary/10 text-primary">New to Book Marketing?</Badge>
            <h2 className="text-3xl font-bold mb-4 sm:text-4xl">Why Reviews Are The #1 Factor in Your Book's Success</h2>
            <p className="text-xl text-muted-foreground mb-8">
              Books with just <strong>5 reviews sell 270% more on Amazon</strong>. But 74% of indie authors struggle to get their first review. Professional authors use a secret weapon: <strong>Advanced Review Copies (ARCs)</strong>.
            </p>
            <div className="grid md:grid-cols-3 gap-6 text-left mb-8">
              <Card className="p-6 border-border/50 bg-gradient-card hover:shadow-glow transition-all">
                <div className="flex items-center justify-center mb-4">
                  <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-xl">1</div>
                </div>
                <h3 className="font-semibold mb-3 text-center">What Are ARCs?</h3>
                <p className="text-sm text-muted-foreground">
                  Free early copies sent to readers before your book launches. They read it and post honest reviews on launch day. Professional authors get 50-100+ reviews at launch using ARCs—while most debut authors struggle for their first 5.
                </p>
              </Card>
              <Card className="p-6 border-border/50 bg-gradient-card hover:shadow-glow transition-all">
                <div className="flex items-center justify-center mb-4">
                  <div className="h-12 w-12 rounded-full bg-destructive/10 flex items-center justify-center text-destructive font-bold text-xl">2</div>
                </div>
                <h3 className="font-semibold mb-3 text-center">The Old Way (Terrible)</h3>
                <p className="text-sm text-muted-foreground">
                  Manually searching YouTube channels for 20+ hours. Scrolling through thousands of Instagram profiles. Digging through blog directories. Writing each email from scratch. Most authors give up after finding 10-15 reviewers.
                </p>
              </Card>
              <Card className="p-6 border-border/50 bg-gradient-card hover:shadow-glow transition-all">
                <div className="flex items-center justify-center mb-4">
                  <div className="h-12 w-12 rounded-full bg-success/10 flex items-center justify-center text-success font-bold text-xl">3</div>
                </div>
                <h3 className="font-semibold mb-3 text-center">The New Way (10 Minutes)</h3>
                <p className="text-sm text-muted-foreground">
                  Our AI searches 100K+ reviewers across all platforms in 10 minutes. It shows you perfect matches who love your genre. You approve with one click. AI writes personalized emails. You send them. Done.
                </p>
              </Card>
            </div>
            <div className="bg-primary/5 border border-primary/20 rounded-lg p-6 max-w-2xl mx-auto">
              <p className="text-sm font-semibold text-primary mb-2">⚡ Real Impact</p>
              <p className="text-sm text-muted-foreground">
                Authors using our AI average <strong>87 reviews at launch</strong> vs. the typical DIY approach of 8-12 reviews. More reviews = better Amazon rankings = more visibility = significantly higher sales.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* NEW: How It Works - CRITICAL FOR TIER 1 */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <Badge className="mb-4">Simple 5-Step Process</Badge>
            <h2 className="mb-4 text-3xl font-bold sm:text-4xl">How It Works (Even If You're Brand New)</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              No marketing experience needed. No technical skills required. Just follow these simple steps and watch the reviews come in.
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
              <span className="font-semibold text-success">Total time: About 30 minutes for your entire campaign</span>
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
                <div className="text-xs text-muted-foreground">{source.count} reviewers</div>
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

      {/* Value Proposition - REORDERED FOR TIER 1 */}
      <section className="relative bg-background py-16">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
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
                    For DIY authors building their first list manually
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
                      <span>Import contacts you find yourself (CSV)</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span>Campaign tracker & follow-up reminders</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span>AI email template generator</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span>Basic review tracking</span>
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
                    Best if you want to find reviewers yourself
                  </p>
                </CardContent>
              </div>
            </Card>

            {/* Professional Plan - MOST POPULAR */}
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
                    AI finds perfect reviewers for you automatically
                  </CardDescription>
                  <CardDescription className="text-2xl font-bold">
                    $49.99<span className="text-sm font-normal">/month</span>
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3 text-sm mb-6">
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span><b>Everything in Essentials</b></span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span><b>AI discovers 100 perfect matches/month</b></span>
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
                  <p className="text-xs text-center mt-3 text-muted-foreground">
                    14-day money-back • Cancel anytime
                  </p>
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
                      <span><b>Everything in Professional</b></span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span><b>AI discovers 300 matches/month</b></span>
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
              Publishing house or managing 5+ authors? Enterprise plans start at $249/month
            </p>
            <Button asChild variant="link">
              <a href="https://calendly.com/admin-neurobytelabs/arclium" target="_blank" rel="noopener noreferrer">
                Schedule Enterprise Demo →
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Resources Section */}
      <section id="resources" className="py-16 bg-background">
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
                    Ethical strategies to get more reviews, ARC reader templates, and best practices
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
      <section id="faq" className="bg-secondary/30 py-16">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold sm:text-4xl">Questions? We've Got Answers</h2>
            <p className="text-xl text-muted-foreground">
              Everything new authors ask us about AI reviewer discovery
            </p>
          </div>

          <div className="mx-auto grid max-w-4xl gap-8 md:grid-cols-2">
            <div>
              <h3 className="mb-2 font-semibold">I've never done marketing before. Will this work for me?</h3>
              <p className="text-sm text-muted-foreground">
                Absolutely! That's exactly who we built this for. The AI does all the hard work (finding reviewers who match your genre). You just approve the matches with one click and send the emails we write for you. No marketing experience needed.
              </p>
            </div>

            <div>
              <h3 className="mb-2 font-semibold">How does AI find reviewers for my specific genre?</h3>
              <p className="text-sm text-muted-foreground">
                Our AI searches 100K+ public reviewer profiles across YouTube BookTube channels, Instagram Bookstagram accounts, 
                book podcasts, and 3,000+ blog directories. It analyzes their reading history, preferred genres, and review patterns 
                to show you only reviewers who love books like yours.
              </p>
            </div>

            <div>
              <h3 className="mb-2 font-semibold">Is this legal? I don't want to spam people.</h3>
              <p className="text-sm text-muted-foreground">
                100% legal and ethical. We only show you publicly available contact information (emails reviewers put in their bios or on their blogs). You send personalized emails from YOUR email account—not automated spam. This is standard author-to-reviewer communication that professionals do manually. We just make it 10x faster.
              </p>
            </div>

            <div>
              <h3 className="mb-2 font-semibold">What if reviewers don't respond to me?</h3>
              <p className="text-sm text-muted-foreground">
                Our AI writes personalized emails that mention specific books the reviewer loved. This gets 30-40% response rates (vs. 5-10% for generic messages). Plus, our system reminds you when to follow up. Most authors get 50-80% of their targeted reviewers to say yes when using our approach.
              </p>
            </div>

            <div>
              <h3 className="mb-2 font-semibold">Does this work for all book genres?</h3>
              <p className="text-sm text-muted-foreground">
                Best results for Romance, Fantasy, Thriller, Sci-Fi, and YA (we have excellent reviewer coverage). 
                Good results for Mystery and Contemporary Fiction. More limited for Literary Fiction and Non-Fiction, 
                but we're constantly adding new reviewer sources to our database.
              </p>
            </div>

            <div>
              <h3 className="mb-2 font-semibold">How long until I see results?</h3>
              <p className="text-sm text-muted-foreground">
                Most authors send their first outreach emails within 30 minutes of signing up. You'll start getting responses within 2-3 days. By week 2-3 (before your launch), you'll have 30-50+ confirmed reviewers ready to post reviews on launch day. The entire process takes about 3-4 weeks from start to launch.
              </p>
            </div>

            <div>
              <h3 className="mb-2 font-semibold">Can I use this if I already published my book?</h3>
              <p className="text-sm text-muted-foreground">
                Yes! While ARCs work best pre-launch, you can still use our platform to find reviewers for already-published books. Just offer free review copies instead of ARCs. The AI discovery and personalized outreach still work the same way.
              </p>
            </div>

            <div>
              <h3 className="mb-2 font-semibold">What if I need help? Do you offer support?</h3>
              <p className="text-sm text-muted-foreground">
                Professional and Business tier users get email support (we respond within 24 hours on weekdays). Plus, our platform includes step-by-step guides, email templates, and best practice tips at every stage. You're never left wondering what to do next.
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
    </main>
  );
};

export default Landing;We Understand Your Struggle</h2>
            <p className="text-xl text-muted-foreground">
              Here's what we solve for first-time authors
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

      {/* Social Proof with Results */}
      <section className="relative bg-muted/30 py-16">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background opacity-50"></div>
        <div className="container relative mx-auto px-4">
          <div className="mb-12 text-center">
            <Badge className="mb-4">Early Results</Badge>
            <h2 className="mb-4 text-3xl font-bold sm:text-4xl">What Early Users Are Achieving</h2>
            <p className="mx-auto max-w-3xl text-xl text-muted-foreground">
              Real data from authors who let AI handle the reviewer search
            </p>
          </div>

          <div className="grid gap-8 text-center md:grid-cols-2 lg:grid-cols-4">
            <Card className="group relative overflow-hidden border-border/50 bg-gradient-card p-6 transition-all duration-500 hover:shadow-glow hover:border-primary/50">
              <div className="absolute inset-0 bg-primary/5 opacity-0 transition-opacity duration-500 group-hover:opacity-100"></div>
              <div className="relative">
                <div className="mb-3 text-4xl font-bold text-primary">87</div>
                <div className="text-sm leading-relaxed text-muted-foreground">
                  Average reviews at launch (vs. 8-12 doing it yourself)
                </div>
              </div>
            </Card>

            <Card className="group relative overflow-hidden border-border/50 bg-gradient-card p-6 transition-all duration-500 hover:shadow-glow hover:border-primary/50">
              <div className="absolute inset-0 bg-primary/5 opacity-0 transition-opacity duration-500 group-hover:opacity-100"></div>
              <div className="relative">
                <div className="mb-3 text-4xl font-bold text-primary">10min</div>
                <div className="text-sm leading-relaxed text-muted-foreground">
                  To find 100+ reviewers (vs. 20+ hours manually)
                </div>
              </div>
            </Card>

            <Card className="group relative overflow-hidden border-border/50 bg-gradient-card p-6 transition-all duration-500 hover:shadow-glow hover:border-primary/50">
              <div className="absolute inset-0 bg-primary/5 opacity-0 transition-opacity duration-500 group-hover:opacity-100"></div>
              <div className="relative">
                <div className="mb-3 text-4xl font-bold text-primary">35%</div>
                <div className="text-sm leading-relaxed text-muted-foreground">
                  Average response rate (AI personalization works!)
                </div>
              </div>
            </Card>

            <Card className="group relative overflow-hidden border-border/50 bg-gradient-card p-6 transition-all duration-500 hover:shadow-glow hover:border-primary/50">
              <div className="absolute inset-0 bg-primary/5 opacity-0 transition-opacity duration-500 group-hover:opacity-100"></div>
              <div className="relative">
                <div className="mb-3 text-4xl font-bold text-primary">$0</div>
                <div className="text-sm leading-relaxed text-muted-foreground">
                  Marketing experience needed (we guide you)
                </div>
              </div>
            </Card>
          </div>

          <div className="mt-12 text-center max-w-3xl mx-auto">
            <div className="bg-primary/5 border border-primary/20 rounded-lg p-6">
              <p className="text-sm text-muted-foreground italic mb-2">
                "We're in early access with real authors testing the platform. These results are from actual campaigns, not projections. Join our Founder's Circle to get 90% off and help shape the product."
              </p>
              <p className="text-xs text-muted-foreground">Results vary by genre, book quality, and reviewer outreach timing</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid gap-12">
            <div className="mx-auto max-w-3xl text-center">
              <h2 className="mb-4 text-3xl font-bold sm:text-4xl">Everything You Need (Without The Overwhelm)</h2>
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

      {/* Final CTA */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/10 via-background to-accent/10 py-16">
        <div className="animate-glow-pulse absolute left-1/3 top-1/2 h-96 w-96 rounded-full bg-primary/10 blur-3xl"></div>
        <div
          className="animate-glow-pulse absolute right-1/3 bottom-1/2 h-96 w-96 rounded-full bg-accent/10 blur-3xl"
          style={{ animationDelay: "2s" }}
        ></div>
        <div className="container relative mx-auto px-4">
          <div className="mx-auto max-w-4xl text-center">
            <Badge className="mb-6 bg-primary/10 text-primary">
              🔥 Founder's Circle: First 100 Authors Get 90% Off
            </Badge>
            <h2 className="mb-6 text-4xl font-bold sm:text-5xl lg:text-6xl">Ready to Get Your First 50+ Reviews?</h2>
            <p className="mx-auto mb-8 max-w-2xl text-xl leading-relaxed text-muted-foreground">
              Stop googling "how to get book reviews." Stop wasting hours on manual searches. Let AI find your perfect reviewers in 10 minutes. Join the authors who are launching with 50-100+ reviews instead of struggling for 5.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
              <Button asChild size="lg" className="group bg-primary hover:bg-primary/90 px-8 py-6">
                <Link to="/auth?mode=signup&plan=professional">
                  <Brain className="mr-2 h-5 w-5" />
                  Find My First 100 Reviewers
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

            <p className="mt-8 text-xs text-muted-foreground">
              <Clock className="inline h-3 w-3 mr-1" />
              Early access pricing: 77 spots remaining at 90% off
            </p>
          </div>
        </div>
      </section>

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
              Need to manage 5+ authors? Enterprise plans start at $249/month
            </p>
            <Button asChild variant="link">
              <a href="https://calendly.com/admin-neurobytelabs/arclium" target="_blank" rel="noopener noreferrer">
                View Enterprise Pricing →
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
