import { useEffect } from "react";
import { Link } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { BookOpen, TrendingUp, DollarSign, Users, ArrowRight } from "lucide-react";

// SEO-optimized resource categories
const resourceCategories = [
  {
    id: "publishing-guides",
    title: "Publishing Guides",
    description: "Complete guides to traditional and self-publishing",
    icon: <BookOpen className="h-6 w-6" />,
    color: "bg-blue-500/10 text-blue-600",
    articles: [
      {
        slug: "self-publishing-vs-traditional-publishing-2024",
        title: "Self-Publishing vs Traditional Publishing in 2024",
        description: "Complete comparison of costs, timelines, and profit margins",
        readTime: "12 min read",
        category: "Publishing",
      },
      {
        slug: "how-to-publish-book-amazon-kdp",
        title: "How to Publish Your Book on Amazon KDP",
        description: "Step-by-step guide to publishing on Kindle Direct Publishing",
        readTime: "8 min read",
        category: "Publishing",
      },
      {
        slug: "ingramspark-vs-kdp-comparison",
        title: "IngramSpark vs KDP: Which Platform is Right for You?",
        description: "Detailed comparison of distribution, costs, and royalties",
        readTime: "10 min read",
        category: "Publishing",
      },
    ],
  },
  {
    id: "marketing-strategies",
    title: "Marketing Strategies",
    description: "Proven tactics to promote your books and build your author brand",
    icon: <TrendingUp className="h-6 w-6" />,
    color: "bg-purple-500/10 text-purple-600",
    articles: [
      {
        slug: "arc-strategy-guide-for-authors",
        title: "The Complete ARC Strategy Guide for Authors",
        description: "How to launch with 50+ reviews using Advanced Reader Copies",
        readTime: "15 min read",
        category: "Marketing",
      },
      {
        slug: "book-marketing-checklist",
        title: "Pre-Launch Book Marketing Checklist",
        description: "90-day marketing plan for successful book launches",
        readTime: "7 min read",
        category: "Marketing",
      },
      {
        slug: "amazon-algorithm-ranking-tips",
        title: "How to Rank Higher on Amazon's Algorithm",
        description: "Optimize keywords, categories, and reviews for visibility",
        readTime: "9 min read",
        category: "Marketing",
      },
    ],
  },
  {
    id: "platform-guides",
    title: "Platform Comparisons",
    description: "In-depth reviews of publishing platforms and tools",
    icon: <DollarSign className="h-6 w-6" />,
    color: "bg-green-500/10 text-green-600",
    articles: [
      {
        slug: "best-book-publishing-platforms-2024",
        title: "Best Book Publishing Platforms in 2024",
        description: "Compare KDP, IngramSpark, Draft2Digital, and more",
        readTime: "11 min read",
        category: "Platforms",
      },
      {
        slug: "bookbub-ads-complete-guide",
        title: "BookBub Ads: Complete Guide for Authors",
        description: "Maximize ROI with targeted book advertising campaigns",
        readTime: "13 min read",
        category: "Platforms",
      },
      {
        slug: "goodreads-author-program-setup",
        title: "Setting Up Your Goodreads Author Program",
        description: "Build your reader community on Goodreads",
        readTime: "6 min read",
        category: "Platforms",
      },
    ],
  },
  {
    id: "review-strategies",
    title: "Review Acquisition",
    description: "Get more reviews and build social proof for your books",
    icon: <Users className="h-6 w-6" />,
    color: "bg-orange-500/10 text-orange-600",
    articles: [
      {
        slug: "how-to-get-amazon-reviews-legally",
        title: "How to Get Amazon Reviews (Without Violating TOS)",
        description: "Ethical strategies to build review count and ratings",
        readTime: "8 min read",
        category: "Reviews",
      },
      {
        slug: "arc-reader-outreach-templates",
        title: "ARC Reader Outreach Email Templates",
        description: "Proven email templates that get 60% response rates",
        readTime: "5 min read",
        category: "Reviews",
      },
      {
        slug: "netgalley-vs-booksprout-comparison",
        title: "NetGalley vs BookSprout: ARC Distribution Comparison",
        description: "Which ARC platform delivers the best results?",
        readTime: "10 min read",
        category: "Reviews",
      },
    ],
  },
];

export default function Resources() {
  useEffect(() => {
    // SEO meta tags
    document.title = "Author Resources & Guides | Publishing, Marketing & ARC Strategies";
    
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute(
        "content",
        "Free guides for authors on self-publishing, book marketing, ARC strategies, and platform comparisons. Learn how to publish, promote, and sell more books."
      );
    } else {
      const meta = document.createElement("meta");
      meta.name = "description";
      meta.content = "Free guides for authors on self-publishing, book marketing, ARC strategies, and platform comparisons. Learn how to publish, promote, and sell more books.";
      document.head.appendChild(meta);
    }
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      {/* Hero Section */}
      <section className="container mx-auto px-6 py-16">
        <div className="mx-auto max-w-4xl text-center">
          <Badge className="mb-4 bg-primary/10 text-primary hover:bg-primary/20">
            Free Resources
          </Badge>
          <h1 className="mb-6 text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
            Author Resources & Publishing Guides
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            Comprehensive guides, strategies, and comparisons to help you publish, market, and sell more books. All resources are free and regularly updated.
          </p>
        </div>
      </section>

      {/* Resource Categories */}
      <section className="container mx-auto px-6 pb-24">
        <div className="space-y-16">
          {resourceCategories.map((category) => (
            <div key={category.id} id={category.id}>
              <div className="mb-8 flex items-center gap-4">
                <div className={`rounded-lg p-3 ${category.color}`}>
                  {category.icon}
                </div>
                <div>
                  <h2 className="text-3xl font-bold">{category.title}</h2>
                  <p className="text-muted-foreground">{category.description}</p>
                </div>
              </div>

              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {category.articles.map((article) => (
                  <Link
                    key={article.slug}
                    to={`/resources/${article.slug}`}
                    className="group"
                  >
                    <Card className="h-full transition-all duration-300 hover:shadow-lg hover:border-primary/50">
                      <CardHeader>
                        <div className="mb-2 flex items-center justify-between">
                          <Badge variant="secondary">{article.category}</Badge>
                          <span className="text-xs text-muted-foreground">
                            {article.readTime}
                          </span>
                        </div>
                        <CardTitle className="group-hover:text-primary transition-colors">
                          {article.title}
                        </CardTitle>
                        <CardDescription>{article.description}</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="flex items-center text-sm text-primary font-medium">
                          Read Article
                          <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-6 pb-24">
        <Card className="border-primary/20 bg-gradient-to-r from-primary/5 via-primary/10 to-primary/5">
          <CardContent className="p-12 text-center">
            <h2 className="mb-4 text-3xl font-bold">
              Ready to Launch Your Next Book?
            </h2>
            <p className="mx-auto mb-8 max-w-2xl text-muted-foreground">
              Experience how Arclium automates ARC campaigns and helps you launch with 50+ reviews in our interactive sandbox.
            </p>
            <Link to="/auth?mode=signup">
              <Button size="lg" className="group">
                Get Started
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
