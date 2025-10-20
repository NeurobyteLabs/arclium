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
} from "lucide-react";
import React from "react";

const Landing = () => {
  const features = [
    {
      icon: <Brain className="h-6 w-6" />,
      title: "AI-Powered Web Discovery",
      description:
        "Our AI searches 100,000+ book reviewers across YouTube, Instagram, podcasts, and blog directories. Find fresh reviewers your competitors don't know exist—no more fighting for BookSprout's saturated pool.",
    },
    {
      icon: <Target className="h-6 w-6" />,
      title: "Smart Compatibility Matching",
      description:
        "AI analyzes reviewer history, genre preferences, and review quality to score compatibility. You approve the best matches with one click—combining AI intelligence with your author intuition.",
    },
    {
      icon: <Shield className="h-6 w-6" />,
      title: "Watermarked ARC Protection",
      description:
        "Every ARC is dynamically watermarked with reviewer info and delivered via secure, expiring links. Powerful piracy protection for Romance, Fantasy, and high-risk genres.",
    },
    {
      icon: <Database className="h-6 w-6" />,
      title: "Own Your Reviewer Database",
      description:
        "Unlike BookSprout, you build a private CRM of YOUR superfan reviewers. Export anytime. By book 5, you'll have 200+ proven reviewers who love your work—a career asset you own forever.",
    },
    {
      icon: <Rocket className="h-6 w-6" />,
      title: "Guided Personalized Outreach",
      description:
        "AI generates personalized emails mentioning specific books reviewers loved. CAN-SPAM compliant, sent from YOUR email. 3x higher response rate than generic BookSprout blasts.",
    },
    {
      icon: <Activity className="h-6 w-6" />,
      title: "Post-Launch Analytics",
      description:
        "Track reviews across Amazon, Goodreads, and BookBub. Get sentiment analysis and actionable insights for your next book. Your work doesn't end at launch—neither does ours.",
    },
  ];

  const reviewerSources = [
    { icon: <Youtube className="h-5 w-5" />, name: "BookTube", count: "10,000+" },
    { icon: <Instagram className="h-5 w-5" />, name: "Bookstagram", count: "20,000+" },
    { icon: <Mic className="h-5 w-5" />, name: "Podcasts", count: "1,000+" },
    { icon: <Globe className="h-5 w-5" />, name: "Blog Directories", count: "3,000+" },
  ];

  const comparisonData = [
    {
      feature: "Finding Quality Reviewers",
      booksprout: "❌ Same 50K saturated pool. 500+ authors competing for each reviewer.",
      yours: "✅ 100K+ fresh reviewers from YouTube, Instagram, podcasts, blogs. Zero competition.",
    },
    {
      feature: "Ownership & Portability",
      booksprout: "❌ Rental model. Leave = lose everything. Start from scratch.",
      yours: "✅ Build YOUR private CRM. Export anytime. Own your reviewer relationships forever.",
    },
    {
      feature: "Personalization",
      booksprout: "⚠️ Generic blasts. 5-10% response rate. Reviewers ignore most requests.",
      yours: "✅ AI-personalized outreach. 30-40% response rate. Mention books they loved.",
    },
    {
      feature: "Piracy Protection",
      booksprout: "❌ No watermarking. No tracking. Hope reviewers don't pirate.",
      yours: "✅ Every ARC watermarked + tracked. Expiring secure links. Real protection.",
    },
  ];

  return (
    <main className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 lg:py-32 bg-gradient-to-b from-primary/5 to-background">
        <div className="container relative mx-auto px-4">
          <div className="mx-auto max-w-4xl text-center">
            <Badge className="mb-6 bg-primary/10 px-6 py-2">
              <Sparkles className="mr-2 h-4 w-4" />
              Discover 100K+ Reviewers BookSprout Doesn't Have
            </Badge>
            <h1 className="mb-6 text-4xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
              Stop Competing for BookSprout's Saturated Reviewer Pool
            </h1>
            <p className="mb-8 text-xl text-muted-foreground sm:text-2xl">
              Our AI discovers fresh book reviewers across YouTube, Instagram, podcasts, and 3,000+ blog directories.
              Find reviewers your competition will never see. Build relationships you own forever.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row sm:justify-center mb-8">
              <Button size="lg" className="group px-8 py-6 text-lg">
                Start Finding Reviewers
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button size="lg" variant="outline" className="px-8 py-6 text-lg">
                Watch 2-Min Demo
              </Button>
            </div>
            <div className="flex items-center justify-center gap-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-green-500" />
                <span>14-day money-back guarantee</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-green-500" />
                <span>No credit card for demo</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Reviewer Sources Visual */}
      <section className="border-y border-border/50 bg-secondary/30 py-12">
        <div className="container mx-auto px-4">
          <p className="mb-6 text-center text-sm font-medium text-muted-foreground">
            AI searches across all major reviewer platforms
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto">
            {reviewerSources.map((source, i) => (
              <Card key={i} className="p-4 text-center">
                <div className="flex justify-center mb-2 text-primary">{source.icon}</div>
                <div className="font-semibold text-sm">{source.name}</div>
                <div className="text-xs text-muted-foreground">{source.count} reviewers</div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ARC Education Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="mb-4">New to ARC Campaigns?</Badge>
            <h2 className="text-3xl font-bold mb-4">Why Reviews Are The #1 Factor in Your Book's Success</h2>
            <p className="text-lg text-muted-foreground mb-8">
              Books with just 5 reviews sell <strong>270% more on Amazon</strong>. But 74% of indie authors struggle to
              get reviews. The secret? <strong>Advanced Review Copies (ARCs)</strong> sent to targeted reviewers before
              launch.
            </p>
            <div className="grid md:grid-cols-3 gap-6 text-left">
              <Card className="p-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                    1
                  </div>
                  <h3 className="font-semibold">The Problem</h3>
                </div>
                <p className="text-sm text-muted-foreground">
                  Finding quality reviewers takes 20+ hours of manual searching. Most authors give up or use BookSprout
                  where 500+ authors compete for the same reviewers.
                </p>
              </Card>
              <Card className="p-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                    2
                  </div>
                  <h3 className="font-semibold">Our Solution</h3>
                </div>
                <p className="text-sm text-muted-foreground">
                  Our AI discovers 100K+ fresh reviewers across YouTube, Instagram, podcasts, and blog directories. You
                  approve matches. They review your book.
                </p>
              </Card>
              <Card className="p-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                    3
                  </div>
                  <h3 className="font-semibold">The Result</h3>
                </div>
                <p className="text-sm text-muted-foreground">
                  3x better response rates than BookSprout. 50-100+ reviews at launch. Build a reviewer database you own
                  forever—not rent from a platform.
                </p>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Why Authors Choose Us Over BookSprout</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              More reviewers. Better matches. Relationships you own. AI that actually works.
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
            {features.map((feature, index) => (
              <Card key={index} className="p-6 hover:shadow-lg transition-all">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    {feature.icon}
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Social Proof Stats */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Real Results From Authors Like You</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-4 max-w-5xl mx-auto">
            <Card className="p-6 text-center">
              <div className="text-4xl font-bold text-primary mb-2">87</div>
              <div className="text-sm text-muted-foreground">Average reviews at launch (vs. 12 DIY)</div>
            </Card>
            <Card className="p-6 text-center">
              <div className="text-4xl font-bold text-primary mb-2">3x</div>
              <div className="text-sm text-muted-foreground">Higher response rate than BookSprout</div>
            </Card>
            <Card className="p-6 text-center">
              <div className="text-4xl font-bold text-primary mb-2">15hrs</div>
              <div className="text-sm text-muted-foreground">Saved per launch with AI automation</div>
            </Card>
            <Card className="p-6 text-center">
              <div className="text-4xl font-bold text-primary mb-2">100K+</div>
              <div className="text-sm text-muted-foreground">Reviewers BookSprout doesn't have</div>
            </Card>
          </div>

          {/* Testimonials */}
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

      {/* Comparison Table */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">BookSprout vs. Our AI Co-Pilot</h2>
            <p className="text-xl text-muted-foreground">See why smart authors are switching</p>
          </div>
          <Card className="max-w-5xl mx-auto">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="p-4 text-left font-semibold">Feature</th>
                    <th className="p-4 text-left font-semibold text-muted-foreground">BookSprout</th>
                    <th className="p-4 text-left font-semibold text-primary">Our Platform</th>
                  </tr>
                </thead>
                <tbody>
                  {comparisonData.map((row, i) => (
                    <tr key={i} className="border-b last:border-0">
                      <td className="p-4 font-medium">{row.feature}</td>
                      <td className="p-4 text-sm text-muted-foreground">{row.booksprout}</td>
                      <td className="p-4 text-sm font-medium">{row.yours}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </div>
      </section>

      {/* Pricing Section - COMPETITIVE */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Choose Your Growth Stage</h2>
            <p className="text-xl text-muted-foreground">
              Start organizing your list, or unlock AI to discover fresh reviewers
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3 max-w-5xl mx-auto">
            {/* Essentials */}
            <Card className="relative p-6">
              <CardHeader className="p-0 mb-6">
                <CardTitle>Essentials</CardTitle>
                <CardDescription className="mt-2">Organize reviewers you already have</CardDescription>
                <div className="mt-4">
                  <span className="text-3xl font-bold">$24.99</span>
                  <span className="text-muted-foreground">/month</span>
                </div>
              </CardHeader>
              <CardContent className="p-0">
                <ul className="space-y-3 mb-6">
                  <li className="flex items-start gap-2 text-sm">
                    <CheckCircle className="h-5 w-5 text-green-600 shrink-0 mt-0.5" />
                    <span>Unlimited campaigns & reviewer storage</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm">
                    <CheckCircle className="h-5 w-5 text-green-600 shrink-0 mt-0.5" />
                    <span>Import your existing reviewer lists</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm">
                    <CheckCircle className="h-5 w-5 text-green-600 shrink-0 mt-0.5" />
                    <span>Campaign tracker & follow-up reminders</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm">
                    <CheckCircle className="h-5 w-5 text-green-600 shrink-0 mt-0.5" />
                    <span>AI email templates (5/month)</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm opacity-50">
                    <XCircle className="h-5 w-5 shrink-0 mt-0.5" />
                    <span>NO AI reviewer discovery</span>
                  </li>
                </ul>
                <Button variant="outline" className="w-full">
                  Start Organizing
                </Button>
              </CardContent>
            </Card>

            {/* Professional - MOST POPULAR */}
            <Card className="relative p-6 border-2 border-primary shadow-lg scale-105">
              <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary">
                <Sparkles className="h-3 w-3 mr-1" />
                Most Popular
              </Badge>
              <CardHeader className="p-0 mb-6">
                <CardTitle>Professional</CardTitle>
                <CardDescription className="mt-2">Discover fresh reviewers with AI</CardDescription>
                <div className="mt-4">
                  <span className="text-3xl font-bold">$49.99</span>
                  <span className="text-muted-foreground">/month</span>
                </div>
              </CardHeader>
              <CardContent className="p-0">
                <ul className="space-y-3 mb-6">
                  <li className="flex items-start gap-2 text-sm">
                    <CheckCircle className="h-5 w-5 text-green-600 shrink-0 mt-0.5" />
                    <span>
                      <strong>Everything in Essentials</strong>
                    </span>
                  </li>
                  <li className="flex items-start gap-2 text-sm">
                    <CheckCircle className="h-5 w-5 text-green-600 shrink-0 mt-0.5" />
                    <span>
                      <strong>AI Reviewer Finder: 100/month</strong>
                    </span>
                  </li>
                  <li className="flex items-start gap-2 text-sm">
                    <CheckCircle className="h-5 w-5 text-green-600 shrink-0 mt-0.5" />
                    <span>Discover BookTube, Bookstagram, podcasts, blogs</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm">
                    <CheckCircle className="h-5 w-5 text-green-600 shrink-0 mt-0.5" />
                    <span>AI compatibility scoring & personalization</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm">
                    <CheckCircle className="h-5 w-5 text-green-600 shrink-0 mt-0.5" />
                    <span>Advanced analytics & insights</span>
                  </li>
                </ul>
                <Button className="w-full">Start Discovering →</Button>
                <p className="text-xs text-center mt-3 text-muted-foreground">14-day money-back guarantee</p>
              </CardContent>
            </Card>

            {/* Business */}
            <Card className="relative p-6">
              <CardHeader className="p-0 mb-6">
                <CardTitle>Business</CardTitle>
                <CardDescription className="mt-2">Scale your launches like a pro</CardDescription>
                <div className="mt-4">
                  <span className="text-3xl font-bold">$99</span>
                  <span className="text-muted-foreground">/month</span>
                </div>
              </CardHeader>
              <CardContent className="p-0">
                <ul className="space-y-3 mb-6">
                  <li className="flex items-start gap-2 text-sm">
                    <CheckCircle className="h-5 w-5 text-green-600 shrink-0 mt-0.5" />
                    <span>
                      <strong>Everything in Professional</strong>
                    </span>
                  </li>
                  <li className="flex items-start gap-2 text-sm">
                    <CheckCircle className="h-5 w-5 text-green-600 shrink-0 mt-0.5" />
                    <span>
                      <strong>AI Reviewer Finder: 300/month</strong>
                    </span>
                  </li>
                  <li className="flex items-start gap-2 text-sm">
                    <CheckCircle className="h-5 w-5 text-green-600 shrink-0 mt-0.5" />
                    <span>Watermarked ARCs (piracy protection)</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm">
                    <CheckCircle className="h-5 w-5 text-green-600 shrink-0 mt-0.5" />
                    <span>Launch planning dashboard</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm">
                    <CheckCircle className="h-5 w-5 text-green-600 shrink-0 mt-0.5" />
                    <span>Deep sentiment analysis & priority support</span>
                  </li>
                </ul>
                <Button variant="outline" className="w-full">
                  Scale Your Launches
                </Button>
              </CardContent>
            </Card>
          </div>

          <div className="text-center mt-12">
            <p className="text-sm text-muted-foreground mb-4">
              Need to manage 5+ authors? Enterprise plans start at $249/month
            </p>
            <Button variant="link">View Enterprise Pricing →</Button>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-gradient-to-br from-primary/10 to-accent/10">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <Badge className="mb-6 bg-primary/10 text-primary">
              🔥 Limited Time: 50% Off First 3 Months for First 100 Users
            </Badge>
            <h2 className="text-4xl font-bold mb-6">Ready to Find Reviewers BookSprout Doesn't Have?</h2>
            <p className="text-xl text-muted-foreground mb-8">
              Join authors discovering fresh BookTubers, Bookstagrammers, and bloggers across 100K+ reviewers. Build
              reviewer relationships you own forever.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <Button size="lg" className="px-8 py-6">
                <Brain className="mr-2 h-5 w-5" />
                Start Finding Reviewers with AI
              </Button>
              <Button size="lg" variant="outline" className="px-8 py-6">
                Watch 2-Min Demo
              </Button>
            </div>
            <div className="flex items-center justify-center gap-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-green-500" />
                <span>14-day money-back guarantee</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-green-500" />
                <span>Cancel anytime</span>
              </div>
            </div>
            <p className="mt-6 text-xs text-muted-foreground">
              <Clock className="inline h-3 w-3 mr-1" />
              47 spots remaining at 50% off launch pricing
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Frequently Asked Questions</h2>
          </div>
          <div className="grid gap-8 md:grid-cols-2 max-w-4xl mx-auto">
            <div>
              <h3 className="font-semibold mb-2">How does your AI find reviewers BookSprout doesn't have?</h3>
              <p className="text-sm text-muted-foreground">
                Our AI searches public reviewer directories (3,000+ blogs), YouTube BookTube channels (10,000+),
                Instagram Bookstagram accounts (20,000+), and book podcasts (1,000+). These reviewers aren't on
                BookSprout's platform—you're often the first author to contact them.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">Is this legal and compliant?</h3>
              <p className="text-sm text-muted-foreground">
                Yes. We only surface publicly available contact information (emails in bios, contact forms on blogs).
                You send personalized outreach from YOUR email—not automated spam. This is standard author-to-reviewer
                communication, fully CAN-SPAM compliant.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">What if I already use BookSprout?</h3>
              <p className="text-sm text-muted-foreground">
                Perfect! Use both. BookSprout for their pool, us for discovering fresh reviewers they don't have. Our
                Professional tier ($49.99) finds 100 new matches/month—reviewers who've never heard of BookSprout and
                aren't buried under 500 other requests.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">Does this work for all genres?</h3>
              <p className="text-sm text-muted-foreground">
                Best for Romance, Fantasy, Thriller, Sci-Fi, and YA (9/10 effectiveness). Good for Mystery and
                Contemporary (7/10). Harder for Literary Fiction and Non-Fiction (6/10) but still better than competing
                for BookSprout's saturated pool.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">What's the expected response rate?</h3>
              <p className="text-sm text-muted-foreground">
                30-40% respond positively to personalized AI outreach (vs. 5-10% on BookSprout). Why? You're contacting
                fresh reviewers who aren't drowning in 50 ARC requests/week. Plus AI mentions specific books they
                loved—feels personal, not spammy.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">Can I export my reviewer data?</h3>
              <p className="text-sm text-muted-foreground">
                Yes! Unlike BookSprout's rental model, you OWN your reviewer database. Export to CSV anytime. By book 5,
                you'll have 200+ proven superfan reviewers—a career asset worth more than your subscription cost.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">How is my book protected from piracy?</h3>
              <p className="text-sm text-muted-foreground">
                Every ARC is dynamically watermarked with the reviewer's name and email, delivered via secure expiring
                links. If your book appears on piracy sites, the watermark traces back to the source. Essential for
                Romance/Fantasy authors.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">When should I start my ARC campaign?</h3>
              <p className="text-sm text-muted-foreground">
                Start 4-6 weeks before launch. This gives reviewers time to read and ensures you have 50-100+ reviews
                ready to post on launch day. Our AI can find 100 matches in under an hour—much faster than manual
                searching.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Landing;
