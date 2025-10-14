import { useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { ArrowLeft, Clock, Calendar, ArrowRight, CheckCircle } from "lucide-react";

// Resource content database
const resourceContent: Record<string, any> = {
  "self-publishing-vs-traditional-publishing-2024": {
    title: "Self-Publishing vs Traditional Publishing in 2024",
    description: "Complete comparison of costs, timelines, and profit margins",
    category: "Publishing",
    readTime: "12 min read",
    publishDate: "2024-10-14",
    author: "Arclium Team",
    content: `
      <p class="lead text-lg text-muted-foreground mb-6">Choosing between self-publishing and traditional publishing is one of the most important decisions you'll make as an author. In 2024, the landscape has evolved significantly, with self-publishing platforms offering unprecedented control and profitability.</p>

      <h2 class="text-2xl font-bold mb-4 mt-8">Cost Comparison</h2>
      <h3 class="text-xl font-semibold mb-3">Traditional Publishing</h3>
      <ul class="list-disc pl-6 mb-6 space-y-2">
        <li><strong>Upfront Costs:</strong> $0 (publisher covers all costs)</li>
        <li><strong>Agent Fees:</strong> 15% of all earnings</li>
        <li><strong>Marketing:</strong> Limited publisher support ($0-$5,000)</li>
        <li><strong>Total Investment:</strong> Minimal upfront, high percentage ongoing</li>
      </ul>

      <h3 class="text-xl font-semibold mb-3 mt-6">Self-Publishing</h3>
      <ul class="list-disc pl-6 mb-6 space-y-2">
        <li><strong>Editing:</strong> $1,000-$3,000</li>
        <li><strong>Cover Design:</strong> $300-$1,500</li>
        <li><strong>Formatting:</strong> $100-$500</li>
        <li><strong>Marketing:</strong> $500-$5,000+</li>
        <li><strong>Total Investment:</strong> $2,000-$10,000 upfront</li>
      </ul>

      <h2 class="text-2xl font-bold mb-4 mt-8">Royalty Rates</h2>
      
      <div class="bg-muted/50 p-6 rounded-lg mb-6">
        <h3 class="text-xl font-semibold mb-3">Traditional Publishing</h3>
        <p class="mb-3">Authors typically earn 10-15% of net sales. For a $15 book:</p>
        <ul class="list-disc pl-6 space-y-2">
          <li><strong>Net price</strong> after retailer discount: ~$7.50</li>
          <li><strong>Author royalty (12%):</strong> $0.90 per book</li>
          <li><strong>After agent fees:</strong> $0.77 per book</li>
        </ul>
      </div>

      <div class="bg-muted/50 p-6 rounded-lg mb-6">
        <h3 class="text-xl font-semibold mb-3">Self-Publishing (Amazon KDP)</h3>
        <p class="mb-3">Authors earn 35-70% royalties. For a $15 ebook:</p>
        <ul class="list-disc pl-6 space-y-2">
          <li><strong>70% royalty option:</strong> $10.45 per book</li>
          <li><strong>35% royalty option:</strong> $5.25 per book</li>
        </ul>
      </div>

      <h2 class="text-2xl font-bold mb-4 mt-8">Timeline to Publication</h2>
      <div class="overflow-x-auto mb-8">
        <table class="w-full border-collapse bg-muted/30 rounded-lg overflow-hidden">
          <thead>
            <tr class="bg-primary/10">
              <th class="border border-border/50 px-4 py-3 text-left font-semibold">Stage</th>
              <th class="border border-border/50 px-4 py-3 text-left font-semibold">Traditional</th>
              <th class="border border-border/50 px-4 py-3 text-left font-semibold">Self-Publishing</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="border border-border/50 px-4 py-3">Agent Query</td>
              <td class="border border-border/50 px-4 py-3">3-12 months</td>
              <td class="border border-border/50 px-4 py-3">N/A</td>
            </tr>
            <tr>
              <td class="border border-border/50 px-4 py-3">Publisher Acquisition</td>
              <td class="border border-border/50 px-4 py-3">6-18 months</td>
              <td class="border border-border/50 px-4 py-3">N/A</td>
            </tr>
            <tr>
              <td class="border border-border/50 px-4 py-3">Editing & Production</td>
              <td class="border border-border/50 px-4 py-3">12-24 months</td>
              <td class="border border-border/50 px-4 py-3">2-6 months</td>
            </tr>
            <tr class="font-bold bg-primary/5">
              <td class="border border-border/50 px-4 py-3">Total Time</td>
              <td class="border border-border/50 px-4 py-3">2-4 years</td>
              <td class="border border-border/50 px-4 py-3">3-6 months</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 class="text-2xl font-bold mb-4 mt-8">Control & Rights</h2>
      
      <div class="grid md:grid-cols-2 gap-6 mb-8">
        <div class="bg-muted/50 p-6 rounded-lg">
          <h3 class="text-xl font-semibold mb-3">Traditional Publishing</h3>
          <ul class="list-disc pl-6 space-y-2">
            <li>Publisher controls pricing, cover, title, and distribution</li>
            <li>Publisher may acquire audio, film, and foreign rights</li>
            <li>Contract terms: 5-7 years or longer</li>
            <li>Limited ability to make changes after publication</li>
          </ul>
        </div>

        <div class="bg-muted/50 p-6 rounded-lg">
          <h3 class="text-xl font-semibold mb-3">Self-Publishing</h3>
          <ul class="list-disc pl-6 space-y-2">
            <li>Author controls all creative decisions</li>
            <li>Author retains 100% of rights</li>
            <li>Can update content anytime</li>
            <li>Flexible pricing and promotion strategies</li>
          </ul>
        </div>
      </div>

      <h2 class="text-2xl font-bold mb-4 mt-8">Distribution & Reach</h2>
      
      <div class="grid md:grid-cols-2 gap-6 mb-8">
        <div class="bg-muted/50 p-6 rounded-lg">
          <h3 class="text-xl font-semibold mb-3">Traditional Publishing Advantages</h3>
          <ul class="list-disc pl-6 space-y-2">
            <li>Automatic bookstore placement</li>
            <li>Library distribution networks</li>
            <li>Professional marketing team</li>
            <li>Book reviews from major publications</li>
            <li>Industry credibility and awards eligibility</li>
          </ul>
        </div>

        <div class="bg-muted/50 p-6 rounded-lg">
          <h3 class="text-xl font-semibold mb-3">Self-Publishing Distribution</h3>
          <ul class="list-disc pl-6 space-y-2">
            <li><strong>Amazon KDP:</strong> 90% of ebook market</li>
            <li><strong>IngramSpark:</strong> 39,000+ retailers worldwide</li>
            <li><strong>Draft2Digital:</strong> Apple Books, Kobo, Barnes & Noble</li>
            <li>Limited physical bookstore presence (unless hybrid)</li>
          </ul>
        </div>
      </div>

      <h2 class="text-2xl font-bold mb-4 mt-8">Marketing Responsibilities</h2>
      
      <div class="grid md:grid-cols-2 gap-6 mb-8">
        <div class="bg-muted/50 p-6 rounded-lg">
          <h3 class="text-xl font-semibold mb-3">Traditional Publishing</h3>
          <p class="mb-3">Authors must still do 80% of marketing. Publishers provide:</p>
          <ul class="list-disc pl-6 space-y-2">
            <li>Catalog listing and sales sheet</li>
            <li>Advance reader copies (ARCs)</li>
            <li>Some social media promotion</li>
            <li>Possibly book tour support for major releases</li>
          </ul>
        </div>

        <div class="bg-muted/50 p-6 rounded-lg">
          <h3 class="text-xl font-semibold mb-3">Self-Publishing</h3>
          <p class="mb-3">100% author responsibility, but with complete control:</p>
          <ul class="list-disc pl-6 space-y-2">
            <li>Build email list and reader community</li>
            <li>Run Amazon Ads and BookBub campaigns</li>
            <li>Manage ARC distribution and reviews</li>
            <li>Control promotion timing and budget</li>
          </ul>
        </div>
      </div>

      <h2 class="text-2xl font-bold mb-4 mt-8">Which Path is Right for You?</h2>
      
      <div class="grid md:grid-cols-2 gap-6 mb-8">
        <div class="bg-green-500/10 border border-green-500/20 p-6 rounded-lg">
          <h3 class="text-xl font-semibold mb-3 text-green-700 dark:text-green-400">Choose Traditional Publishing If:</h3>
          <ul class="list-disc pl-6 space-y-2">
            <li>You want validation from industry gatekeepers</li>
            <li>You have 2-4 years to wait for publication</li>
            <li>You're targeting libraries and physical bookstores</li>
            <li>You don't have $2,000-$10,000 to invest upfront</li>
            <li>You're willing to accept lower per-book earnings</li>
          </ul>
        </div>

        <div class="bg-blue-500/10 border border-blue-500/20 p-6 rounded-lg">
          <h3 class="text-xl font-semibold mb-3 text-blue-700 dark:text-blue-400">Choose Self-Publishing If:</h3>
          <ul class="list-disc pl-6 space-y-2">
            <li>You want to publish quickly (3-6 months)</li>
            <li>You want higher royalty rates (70% vs 10-15%)</li>
            <li>You want complete creative control</li>
            <li>You're willing to invest in professional services</li>
            <li>You're comfortable with marketing and promotion</li>
          </ul>
        </div>
      </div>

      <h2 class="text-2xl font-bold mb-4 mt-8">Conclusion</h2>
      <p class="mb-4">In 2024, self-publishing offers faster timelines, higher royalties, and complete creative control, but requires upfront investment and marketing effort. Traditional publishing provides industry validation and bookstore distribution, but takes years longer and offers lower per-book earnings.</p>
      
      <p class="mb-4">Many successful authors now use a hybrid approach: self-publishing backlist titles while pursuing traditional deals for flagship series. Consider your goals, timeline, and resources to make the best choice for your career.</p>
    `,
    relatedArticles: [
      "how-to-publish-book-amazon-kdp",
      "ingramspark-vs-kdp-comparison",
      "arc-strategy-guide-for-authors",
    ],
  },
  "how-to-publish-book-amazon-kdp": {
    title: "How to Publish Your Book on Amazon KDP",
    description: "Step-by-step guide to publishing on Kindle Direct Publishing",
    category: "Publishing",
    readTime: "8 min read",
    publishDate: "2024-10-10",
    author: "Arclium Team",
    content: `
      <p class="lead text-lg text-muted-foreground mb-6">Amazon Kindle Direct Publishing (KDP) is the world's largest self-publishing platform, giving authors direct access to millions of readers. With KDP, you can publish ebooks and paperbacks at no upfront cost and earn up to 70% royalties.</p>

      <h2 class="text-2xl font-bold mb-4 mt-8">Step 1: Prepare Your Manuscript</h2>
      
      <div class="bg-muted/50 p-6 rounded-lg mb-6">
        <h3 class="text-xl font-semibold mb-3">Formatting Requirements</h3>
        <ul class="list-disc pl-6 space-y-2">
          <li><strong>File Format:</strong> DOCX, DOC, or EPUB</li>
          <li><strong>Font:</strong> Standard fonts like Times New Roman, Arial, or Garamond</li>
          <li><strong>Spacing:</strong> Single or 1.15 line spacing</li>
          <li><strong>Chapter Headings:</strong> Use heading styles (Heading 1, Heading 2)</li>
          <li><strong>Table of Contents:</strong> Automatic TOC using Word's built-in feature</li>
        </ul>
      </div>

      <div class="bg-muted/50 p-6 rounded-lg mb-6">
        <h3 class="text-xl font-semibold mb-3">Professional Services</h3>
        <p class="mb-3">Before publishing, invest in:</p>
        <ul class="list-disc pl-6 space-y-2">
          <li><strong>Professional Editing:</strong> $1,000-$3,000 (developmental, copy, and proofreading)</li>
          <li><strong>Cover Design:</strong> $300-$1,500 (must be professionally designed for sales)</li>
          <li><strong>Formatting:</strong> $100-$500 (or use Vellum software for $250)</li>
        </ul>
      </div>

      <h2 class="text-2xl font-bold mb-4 mt-8">Step 2: Create Your KDP Account</h2>
      <ol class="list-decimal pl-6 space-y-3 mb-6">
        <li>Go to <strong>kdp.amazon.com</strong></li>
        <li>Click "Sign up" and use your Amazon account</li>
        <li>Complete your author profile with:
          <ul class="list-disc pl-6 mt-2 space-y-1">
            <li>Legal name and author pen name</li>
            <li>Tax information (W-9 for US, W-8 for international)</li>
            <li>Bank account for royalty deposits</li>
          </ul>
        </li>
      </ol>

      <h2>Step 3: Enter Book Details</h2>
      <h3>Title & Subtitle</h3>
      <p>Create a compelling, keyword-rich title:</p>
      <ul>
        <li><strong>Title:</strong> Clear and memorable (e.g., "The Midnight Library")</li>
        <li><strong>Subtitle:</strong> Include keywords and benefits (e.g., "A Novel About Second Chances and Infinite Possibilities")</li>
      </ul>

      <h3>Categories</h3>
      <p>Choose 2 relevant categories (can add up to 10 via KDP support):</p>
      <ul>
        <li>Fiction > Romance > Contemporary</li>
        <li>Fiction > Women's Fiction > Domestic Life</li>
      </ul>

      <h3>Keywords</h3>
      <p>Add 7 high-traffic, low-competition keywords:</p>
      <ul>
        <li>second chance romance</li>
        <li>enemies to lovers</li>
        <li>contemporary romance books</li>
        <li>emotional love stories</li>
        <li>heartwarming fiction</li>
        <li>beach reads for women</li>
        <li>feel good romance novels</li>
      </ul>

      <h2>Step 4: Upload Your Manuscript</h2>
      <ol>
        <li>Upload your formatted DOCX or EPUB file</li>
        <li>Wait for KDP to process (2-5 minutes)</li>
        <li>Use the online previewer to check:
          <ul>
            <li>Chapter breaks</li>
            <li>Table of contents links</li>
            <li>Image placement</li>
            <li>Font consistency</li>
          </ul>
        </li>
        <li>Enable DRM (Digital Rights Management) - <strong>Recommended</strong></li>
      </ol>

      <h2>Step 5: Set Your Pricing</h2>
      <h3>Royalty Options</h3>
      <p><strong>70% Royalty</strong> (Recommended for most books)</p>
      <ul>
        <li>Price range: $2.99-$9.99</li>
        <li>Example: $4.99 book = $3.49 per sale</li>
        <li>Must be enrolled in all Amazon marketplaces</li>
        <li>Delivery costs apply (usually $0.06-$0.15)</li>
      </ul>

      <p><strong>35% Royalty</strong></p>
      <ul>
        <li>Price range: $0.99-$200</li>
        <li>Example: $0.99 book = $0.35 per sale</li>
        <li>Use for permafree promotions or box sets</li>
      </ul>

      <h3>Pricing Strategy</h3>
      <ul>
        <li><strong>$0.99:</strong> New authors, launch promos, series starters</li>
        <li><strong>$2.99-$4.99:</strong> Most genre fiction, optimal for 70% royalty</li>
        <li><strong>$5.99-$9.99:</strong> Premium content, non-fiction, special editions</li>
      </ul>

      <h2>Step 6: Choose Distribution</h2>
      <h3>KDP Select (Exclusive to Amazon)</h3>
      <p><strong>Benefits:</strong></p>
      <ul>
        <li>Access to Kindle Unlimited (KU) readers (paid per page read)</li>
        <li>Kindle Countdown Deals and Free Book Promotions</li>
        <li>70% royalty in all markets (including India, Brazil, Japan)</li>
        <li>Typically 40-70% more earnings for genre fiction</li>
      </ul>
      <p><strong>Requirement:</strong> 90-day exclusivity (auto-renews)</p>

      <h3>Wide Distribution</h3>
      <p>Publish to all retailers (Amazon, Apple, Kobo, Barnes & Noble) via:</p>
      <ul>
        <li>KDP + Draft2Digital/PublishDrive</li>
        <li>Best for non-fiction, literary fiction, international authors</li>
        <li>More work but broader reach</li>
      </ul>

      <h2>Step 7: Publish!</h2>
      <ol>
        <li>Review all details carefully</li>
        <li>Click <strong>"Publish Your Kindle eBook"</strong></li>
        <li>Wait 24-72 hours for review and approval</li>
        <li>Receive confirmation email when live</li>
      </ol>

      <h2>Post-Publishing Checklist</h2>
      <h3>Week 1: Launch Activities</h3>
      <ul>
        <li>Set up Amazon Author Central profile</li>
        <li>Distribute ARCs to review team (aim for 50+ reviews)</li>
        <li>Run launch promotions on social media</li>
        <li>Email your mailing list</li>
      </ul>

      <h3>Week 2-4: Marketing</h3>
      <ul>
        <li>Start Amazon Ads campaigns (target $5-$10/day)</li>
        <li>Submit to BookBub, Freebooksy, BargainBooksy</li>
        <li>Encourage readers to leave reviews</li>
        <li>Join relevant Facebook reader groups</li>
      </ul>

      <h3>Ongoing Optimization</h3>
      <ul>
        <li>Monitor sales dashboard daily</li>
        <li>Test different pricing ($2.99 vs $4.99)</li>
        <li>Update keywords based on performance</li>
        <li>Request additional categories via KDP support</li>
        <li>Run periodic promotions (BookBub, $0.99 sales)</li>
      </ul>

      <h2>Common Mistakes to Avoid</h2>
      <ul>
        <li><strong>Poor cover design:</strong> 90% of purchase decisions are based on covers</li>
        <li><strong>No editing:</strong> Typos and errors kill credibility and reviews</li>
        <li><strong>Weak book description:</strong> Use formatting, bullet points, and urgency</li>
        <li><strong>Launching without reviews:</strong> Aim for 50+ reviews in first week</li>
        <li><strong>Wrong keywords:</strong> Research competition before choosing keywords</li>
        <li><strong>No marketing plan:</strong> Books don't sell themselves—plan promotions</li>
      </ul>

      <h2>Conclusion</h2>
      <p>Publishing on Amazon KDP is straightforward once you understand the process. The key to success is professional preparation (editing, cover design, formatting) combined with strategic marketing (ARCs, ads, promotions).</p>
      
      <p>Don't rush the process. Invest in quality, build your review base, and launch with momentum. With the right approach, Amazon KDP can be a highly profitable platform for indie authors.</p>
    `,
    relatedArticles: [
      "self-publishing-vs-traditional-publishing-2024",
      "amazon-algorithm-ranking-tips",
      "arc-strategy-guide-for-authors",
    ],
  },
  "arc-strategy-guide-for-authors": {
    title: "The Complete ARC Strategy Guide for Authors",
    description: "How to launch with 50+ reviews using Advanced Reader Copies",
    category: "Marketing",
    readTime: "15 min read",
    publishDate: "2024-10-12",
    author: "Arclium Team",
    content: `
      <h2>What are ARCs?</h2>
      <p>Advanced Reader Copies (ARCs) are pre-release versions of your book sent to readers in exchange for honest reviews. ARCs are the #1 strategy for successful book launches, helping you build social proof and algorithm visibility from day one.</p>

      <h2>Why ARCs Matter</h2>
      <h3>Algorithm Boost</h3>
      <p>Amazon's algorithm prioritizes books with early reviews:</p>
      <ul>
        <li><strong>0-10 reviews:</strong> Minimal visibility</li>
        <li><strong>10-25 reviews:</strong> "Also Boughts" start appearing</li>
        <li><strong>25-50 reviews:</strong> Algorithm actively recommends your book</li>
        <li><strong>50+ reviews:</strong> Maximum algorithm visibility and credibility</li>
      </ul>

      <h3>Social Proof</h3>
      <p>Psychology shows that buyers need validation:</p>
      <ul>
        <li>Books with 0-5 reviews: 2-3% conversion rate</li>
        <li>Books with 25+ reviews: 15-20% conversion rate</li>
        <li>Reviews reduce perceived risk and increase purchase confidence</li>
      </ul>

      <h2>The 90-Day ARC Timeline</h2>
      <h3>Day 90-60: Preparation</h3>
      <ul>
        <li>Finalize manuscript (must be 100% complete—no placeholders)</li>
        <li>Get professional editing (ARCs should be publication-quality)</li>
        <li>Create cover design (ARCs can use a "Not Final Cover" watermark if needed)</li>
        <li>Format ebook and generate EPUB/MOBI files</li>
        <li>Write ARC email templates and landing pages</li>
      </ul>

      <h3>Day 60-30: Recruit ARC Team</h3>
      <p><strong>Target Size:</strong> 100-200 ARC readers to get 50+ reviews (30-50% read and review rate)</p>

      <p><strong>Recruitment Sources:</strong></p>
      <ul>
        <li><strong>Email list:</strong> Your most valuable source (segment readers by genre interest)</li>
        <li><strong>Social media:</strong> Facebook groups, Instagram followers, TikTok community</li>
        <li><strong>ARC platforms:</strong> BookSprout, NetGalley, Hidden Gems, StoryOrigin</li>
        <li><strong>Street team:</strong> Dedicated fans who love your work</li>
        <li><strong>Beta readers:</strong> Those who provided feedback can become ARC readers</li>
      </ul>

      <h3>Day 30-14: Distribute ARCs</h3>
      <ul>
        <li>Send ARC copies via BookSprout, BookFunnel, or email</li>
        <li>Include clear instructions and deadlines</li>
        <li>Send reminder emails at Day 21 and Day 7</li>
        <li>Create a private Facebook group for ARC team communication</li>
      </ul>

      <h3>Day 14-0: Pre-Launch</h3>
      <ul>
        <li>Monitor ARC team progress and send reminders</li>
        <li>Create Amazon pre-order page (reviews can't post yet, but readers can prepare)</li>
        <li>Coordinate with ARC team on review posting schedule</li>
        <li>Prepare launch day marketing materials</li>
      </ul>

      <h3>Launch Day</h3>
      <ul>
        <li>ARC team posts reviews within first 24-48 hours</li>
        <li>Email list announcement</li>
        <li>Social media blitz</li>
        <li>Amazon Ads campaigns</li>
        <li>BookBub Featured Deal (if approved)</li>
      </ul>

      <h2>Crafting Your ARC Outreach</h2>
      <h3>Email Template: Initial Invitation</h3>
      <blockquote>
        <p><strong>Subject:</strong> Want an early copy of my new book [TITLE]?</p>
        
        <p>Hey [First Name],</p>
        
        <p>I'm so excited to share that my new [GENRE] novel, <strong>[TITLE]</strong>, releases on [DATE]! Before it goes live, I'm looking for 100 dedicated readers to receive an early copy in exchange for an honest review.</p>
        
        <p><strong>What's the book about?</strong><br/>
        [2-3 sentence hook that sells the story]</p>
        
        <p><strong>What I need from you:</strong></p>
        <ul>
          <li>Read the book by [DEADLINE]</li>
          <li>Post an honest review on Amazon by [LAUNCH DATE]</li>
          <li>Optional: Share on Goodreads, social media, or BookBub</li>
        </ul>
        
        <p><strong>What you get:</strong></p>
        <ul>
          <li>Free early access to the full book</li>
          <li>Exclusive behind-the-scenes content</li>
          <li>Your name in the acknowledgments (if you opt in)</li>
        </ul>
        
        <p>If you're interested, click here to sign up: [LINK]</p>
        
        <p>Thank you for being such an important part of my author journey!</p>
        
        <p>[Your Name]</p>
      </blockquote>

      <h3>Email Template: ARC Distribution</h3>
      <blockquote>
        <p><strong>Subject:</strong> Your ARC for [TITLE] is here! 📖</p>
        
        <p>Hi [First Name],</p>
        
        <p>Thank you so much for joining my ARC team! Your copy of <strong>[TITLE]</strong> is ready to download.</p>
        
        <p><strong>Download your ARC:</strong> [LINK]</p>
        
        <p><strong>Important Dates:</strong></p>
        <ul>
          <li>Reading Deadline: [DATE]</li>
          <li>Launch Date: [DATE]</li>
          <li>Review Posting Date: [LAUNCH DATE]</li>
        </ul>
        
        <p><strong>How to leave your review (step-by-step):</strong></p>
        <ol>
          <li>Go to the Amazon page: [AMAZON LINK]</li>
          <li>Click "Write a customer review"</li>
          <li>Rate the book (1-5 stars)</li>
          <li>Write your honest review (50+ words is ideal)</li>
          <li>Submit!</li>
        </ol>
        
        <p><strong>Review Guidelines:</strong></p>
        <ul>
          <li>Be honest—this is an ARC, not a guaranteed 5-star review</li>
          <li>Avoid spoilers (use "spoiler warning" if needed)</li>
          <li>Mention what you loved about the story, characters, or writing</li>
          <li>Don't mention that this is an ARC in your review (Amazon TOS)</li>
        </ul>
        
        <p>Have questions? Reply to this email or join our private Facebook group: [LINK]</p>
        
        <p>Happy reading!</p>
        <p>[Your Name]</p>
      </blockquote>

      <h3>Email Template: Reminder (7 Days Before Launch)</h3>
      <blockquote>
        <p><strong>Subject:</strong> [TITLE] launches in 7 days—review reminder!</p>
        
        <p>Hey [First Name],</p>
        
        <p>Just a quick reminder that <strong>[TITLE]</strong> launches in 7 days on [DATE]!</p>
        
        <p>If you've finished reading, please post your review on Amazon <strong>on launch day</strong> (not before). This helps the book get maximum visibility when it releases.</p>
        
        <p><strong>Haven't finished yet?</strong> No worries! If you can't make the launch date, feel free to post your review whenever you're done. Every review helps!</p>
        
        <p><strong>Quick links:</strong></p>
        <ul>
          <li>Amazon page: [LINK]</li>
          <li>Download ARC again: [LINK]</li>
          <li>ARC team Facebook group: [LINK]</li>
        </ul>
        
        <p>Thank you so much for your support!</p>
        <p>[Your Name]</p>
      </blockquote>

      <h2>ARC Platforms Comparison</h2>
      <table>
        <thead>
          <tr>
            <th>Platform</th>
            <th>Cost</th>
            <th>Best For</th>
            <th>Review Rate</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>BookSprout</strong></td>
            <td>$0-$20/month</td>
            <td>Romance, fantasy, indie authors</td>
            <td>40-50%</td>
          </tr>
          <tr>
            <td><strong>NetGalley</strong></td>
            <td>$450-$3,600</td>
            <td>Traditional publishers, literary fiction</td>
            <td>25-40%</td>
          </tr>
          <tr>
            <td><strong>Hidden Gems</strong></td>
            <td>$0-$99/campaign</td>
            <td>All genres, budget-friendly</td>
            <td>30-45%</td>
          </tr>
          <tr>
            <td><strong>StoryOrigin</strong></td>
            <td>$0-$10/month</td>
            <td>List building + ARCs</td>
            <td>35-50%</td>
          </tr>
          <tr>
            <td><strong>BookFunnel</strong></td>
            <td>$0-$20/month</td>
            <td>Delivery only (not discovery)</td>
            <td>N/A (your own readers)</td>
          </tr>
        </tbody>
      </table>

      <h2>Maximizing ARC Participation</h2>
      <h3>Improve Read & Review Rates</h3>
      <ul>
        <li><strong>Set clear expectations:</strong> Reading deadline, review posting date, review length</li>
        <li><strong>Send reminders:</strong> Day 21, Day 7, and Launch Day</li>
        <li><strong>Make it easy:</strong> Provide step-by-step review instructions with links</li>
        <li><strong>Create accountability:</strong> Private Facebook group where readers can discuss</li>
        <li><strong>Show appreciation:</strong> Thank readers publicly, feature their quotes on social media</li>
        <li><strong>Offer incentives:</strong> Early access to next book, swag, name in acknowledgments</li>
      </ul>

      <h3>Common Mistakes</h3>
      <ul>
        <li><strong>Sending ARCs too early:</strong> Readers forget by launch day (4 weeks is optimal)</li>
        <li><strong>No reminders:</strong> 70% of reviews come after reminder emails</li>
        <li><strong>Complicated instructions:</strong> Simple, clear steps increase participation</li>
        <li><strong>Not vetting readers:</strong> Target genre fans who actually read similar books</li>
        <li><strong>Expecting 100% participation:</strong> 30-50% review rate is normal and good</li>
      </ul>

      <h2>Legal & Ethical Guidelines</h2>
      <h3>Amazon's Review Policy</h3>
      <p>You CAN:</p>
      <ul>
        <li>Send free ARCs in exchange for honest reviews</li>
        <li>Ask readers to post reviews on Amazon</li>
        <li>Provide step-by-step instructions on how to leave reviews</li>
      </ul>

      <p>You CANNOT:</p>
      <ul>
        <li>Require 5-star reviews or positive reviews only</li>
        <li>Offer payment or compensation beyond the free book</li>
        <li>Ask family members or employees to review (Amazon can detect this)</li>
        <li>Have reviewers mention they received a free ARC (this violates Amazon TOS)</li>
      </ul>

      <h3>FTC Disclosure Requirements</h3>
      <p>According to FTC guidelines, reviewers should disclose when they received a free product. However, Amazon's TOS prohibits mentioning ARCs in reviews. Best practice: Educate ARC readers but don't require disclosure to comply with both regulations.</p>

      <h2>ARC Success Metrics</h2>
      <h3>Target Benchmarks</h3>
      <ul>
        <li><strong>ARC Team Size:</strong> 100-200 readers</li>
        <li><strong>Read & Review Rate:</strong> 30-50%</li>
        <li><strong>Launch Day Reviews:</strong> 50+ reviews</li>
        <li><strong>Week 1 Reviews:</strong> 75-100 reviews</li>
        <li><strong>Average Rating:</strong> 4.3-4.5 stars (realistic for quality books)</li>
      </ul>

      <h3>Tracking Your Campaign</h3>
      <p>Create a spreadsheet to monitor:</p>
      <ul>
        <li>Number of ARCs sent</li>
        <li>Number of reviews posted</li>
        <li>Review posting dates (pre-launch, launch day, post-launch)</li>
        <li>Average star rating</li>
        <li>Conversion rate (ARCs sent → reviews received)</li>
      </ul>

      <h2>Post-Launch ARC Strategy</h2>
      <h3>Thank Your Team</h3>
      <ul>
        <li>Send thank-you email to all ARC participants</li>
        <li>Feature top reviewers on social media</li>
        <li>Offer early access to your next book</li>
        <li>Include their names in acknowledgments</li>
      </ul>

      <h3>Leverage Reviews</h3>
      <ul>
        <li>Share glowing reviews on social media</li>
        <li>Create graphics with 5-star quotes</li>
        <li>Add testimonials to your author website</li>
        <li>Use positive reviews in Amazon Ads</li>
      </ul>

      <h2>Conclusion</h2>
      <p>ARCs are the single most effective launch strategy for indie authors. By building a team of 100-200 engaged readers and executing a well-timed campaign, you can launch with 50+ reviews and maximize algorithm visibility from day one.</p>
      
      <p>The key is preparation: recruit your team 60 days out, send ARCs 30 days before launch, provide clear instructions, and send reminders. With this system, you'll build the social proof needed for a successful book launch.</p>
      
      <p>Ready to automate your ARC campaign? <a href="/auth?mode=signup">Try Arclium free for 14 days</a>.</p>
    `,
    relatedArticles: [
      "how-to-get-amazon-reviews-legally",
      "arc-reader-outreach-templates",
      "book-marketing-checklist",
    ],
  },
};

export default function ResourceDetail() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const resource = slug ? resourceContent[slug] : null;

  useEffect(() => {
    if (resource) {
      // SEO meta tags
      document.title = `${resource.title} | Arclium Resources`;
      
      const metaDescription = document.querySelector('meta[name="description"]');
      if (metaDescription) {
        metaDescription.setAttribute("content", resource.description);
      } else {
        const meta = document.createElement("meta");
        meta.name = "description";
        meta.content = resource.description;
        document.head.appendChild(meta);
      }

      // Schema.org Article markup
      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.text = JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Article",
        headline: resource.title,
        description: resource.description,
        author: {
          "@type": "Organization",
          name: resource.author,
        },
        datePublished: resource.publishDate,
        publisher: {
          "@type": "Organization",
          name: "Arclium",
          logo: {
            "@type": "ImageObject",
            url: "https://arclium.com/logo.png",
          },
        },
      });
      document.head.appendChild(script);

      return () => {
        document.head.removeChild(script);
      };
    }
  }, [resource]);

  if (!resource) {
    return (
      <div className="container mx-auto px-6 py-16 text-center">
        <h1 className="mb-4 text-3xl font-bold">Resource Not Found</h1>
        <p className="mb-8 text-muted-foreground">
          The resource you're looking for doesn't exist.
        </p>
        <Link to="/resources">
          <Button>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Resources
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Breadcrumb */}
      <div className="border-b border-border/50 bg-muted/30">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Link to="/" className="hover:text-foreground transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link to="/resources" className="hover:text-foreground transition-colors">
              Resources
            </Link>
            <span>/</span>
            <span className="text-foreground">{resource.category}</span>
          </div>
        </div>
      </div>

      {/* Article Header */}
      <article className="container mx-auto max-w-4xl px-6 py-12">
        <Link to="/resources">
          <Button variant="ghost" className="mb-6">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Resources
          </Button>
        </Link>

        <Badge className="mb-4">{resource.category}</Badge>
        
        <h1 className="mb-4 text-4xl font-bold tracking-tight md:text-5xl">
          {resource.title}
        </h1>
        
        <p className="mb-6 text-xl text-muted-foreground">
          {resource.description}
        </p>

        <div className="mb-8 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4" />
            <span>{new Date(resource.publishDate).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
          </div>
          <span>•</span>
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4" />
            <span>{resource.readTime}</span>
          </div>
          <span>•</span>
          <span>By {resource.author}</span>
        </div>

        <Separator className="mb-12" />

        {/* Article Content */}
        <div 
          className="prose prose-lg prose-slate dark:prose-invert max-w-none"
          dangerouslySetInnerHTML={{ __html: resource.content }}
        />

        <Separator className="my-12" />

        {/* CTA Card */}
        <Card className="border-primary/20 bg-gradient-to-r from-primary/5 to-primary/10">
          <CardContent className="p-8">
            <div className="flex items-start gap-4">
              <CheckCircle className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
              <div>
                <h3 className="mb-2 text-xl font-bold">
                  Ready to launch your book with 50+ reviews?
                </h3>
                <p className="mb-4 text-muted-foreground">
                  Arclium automates your ARC campaign from start to finish. Distribute ARCs, track reviews, and launch with confidence.
                </p>
                <Link to="/auth?mode=signup">
                  <Button className="group">
                    Get Started
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Button>
                </Link>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Related Articles */}
        {resource.relatedArticles && resource.relatedArticles.length > 0 && (
          <div className="mt-16">
            <h2 className="mb-6 text-2xl font-bold">Related Articles</h2>
            <div className="grid gap-6 md:grid-cols-3">
              {resource.relatedArticles.map((relatedSlug: string) => {
                const related = resourceContent[relatedSlug];
                if (!related) return null;
                
                return (
                  <Link
                    key={relatedSlug}
                    to={`/resources/${relatedSlug}`}
                    className="group"
                  >
                    <Card className="h-full transition-all duration-300 hover:shadow-lg hover:border-primary/50">
                      <CardHeader>
                        <Badge variant="secondary" className="mb-2 w-fit">
                          {related.category}
                        </Badge>
                        <CardTitle className="text-lg group-hover:text-primary transition-colors">
                          {related.title}
                        </CardTitle>
                        <CardDescription className="text-sm">
                          {related.description}
                        </CardDescription>
                      </CardHeader>
                    </Card>
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </article>
    </div>
  );
}
