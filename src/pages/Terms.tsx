import { useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { FileText } from "lucide-react";

export default function Terms() {
  useEffect(() => {
    document.title = "Terms of Service | Arclium - Legal Terms and Conditions";
    
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute(
        "content",
        "Read Arclium's Terms of Service. Understand your rights and responsibilities when using our ARC campaign and book launch platform."
      );
    } else {
      const meta = document.createElement("meta");
      meta.name = "description";
      meta.content = "Read Arclium's Terms of Service. Understand your rights and responsibilities when using our ARC campaign and book launch platform.";
      document.head.appendChild(meta);
    }
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      <article className="container mx-auto px-6 py-16">
        <div className="mx-auto max-w-4xl">
          {/* Header */}
          <header className="mb-12 text-center">
            <div className="mb-4 flex justify-center">
              <FileText className="h-12 w-12 text-primary" />
            </div>
            <h1 className="mb-4 text-4xl font-bold tracking-tight sm:text-5xl">
              Terms of Service
            </h1>
            <p className="text-lg text-muted-foreground">
              Last updated: January 2025
            </p>
          </header>

          <Card className="border-border/50 shadow-lg">
            <CardContent className="prose prose-slate dark:prose-invert max-w-none p-8">
              <section className="mb-8">
                <h2 className="text-2xl font-bold mb-4">Agreement to Terms</h2>
                <p className="text-muted-foreground leading-relaxed">
                  By accessing or using Arclium's services, you agree to be bound by these Terms of Service and all applicable laws and regulations. If you do not agree with any of these terms, you are prohibited from using our services.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold mb-4">Description of Services</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Arclium provides an AI-powered platform for managing Advanced Reader Copy (ARC) campaigns, book launches, and related marketing services for authors and publishers. Our services include but are not limited to:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2 mt-4">
                  <li>ARC distribution and management</li>
                  <li>Reviewer matching and outreach automation</li>
                  <li>Campaign analytics and reporting</li>
                  <li>File watermarking and security features</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold mb-4">User Accounts</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  To use our services, you must create an account. You agree to:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                  <li>Provide accurate and complete registration information</li>
                  <li>Maintain the security of your account credentials</li>
                  <li>Promptly update any changes to your account information</li>
                  <li>Accept responsibility for all activities under your account</li>
                  <li>Notify us immediately of any unauthorized access</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold mb-4">Acceptable Use Policy</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  You agree not to:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                  <li>Use the service for any illegal or unauthorized purpose</li>
                  <li>Violate any laws in your jurisdiction</li>
                  <li>Infringe upon the intellectual property rights of others</li>
                  <li>Upload viruses, malware, or malicious code</li>
                  <li>Attempt to gain unauthorized access to our systems</li>
                  <li>Use the service to spam or harass others</li>
                  <li>Resell or redistribute our services without permission</li>
                  <li>Violate Amazon, Goodreads, or other platform policies</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold mb-4">Content Ownership and Rights</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  <strong>Your Content:</strong> You retain all rights to the books, manuscripts, and materials you upload to our platform. By uploading content, you grant us a limited license to use, store, and process your content solely to provide our services.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  <strong>Our Content:</strong> All content, features, and functionality on our platform, including text, graphics, logos, and software, are owned by Neurobytelabs LLC and protected by intellectual property laws.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold mb-4">Payment and Subscriptions</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  <strong>Billing:</strong> Subscription fees are billed in advance on a monthly or annual basis, depending on your chosen plan.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  <strong>Cancellation:</strong> You may cancel your subscription at any time. Cancellation will take effect at the end of your current billing period. No refunds will be provided for partial periods.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  <strong>Price Changes:</strong> We reserve the right to change our pricing with 30 days' advance notice. Continued use after price changes constitutes acceptance.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold mb-4">Disclaimers and Limitations</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  <strong>Service Availability:</strong> We strive for 99.9% uptime but cannot guarantee uninterrupted service. We are not liable for any downtime or service interruptions.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  <strong>No Guarantees:</strong> While we use AI to optimize reviewer matching and campaign performance, we do not guarantee specific results, review counts, or sales outcomes.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  <strong>Platform Compliance:</strong> You are responsible for ensuring your use of our service complies with all applicable platform policies (Amazon, Goodreads, etc.). We are not liable for account suspensions or violations.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold mb-4">Limitation of Liability</h2>
                <p className="text-muted-foreground leading-relaxed">
                  To the maximum extent permitted by law, Neurobytelabs LLC shall not be liable for any indirect, incidental, special, consequential, or punitive damages, including lost profits, data loss, or business interruption, arising from your use of our services.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold mb-4">Indemnification</h2>
                <p className="text-muted-foreground leading-relaxed">
                  You agree to indemnify and hold harmless Neurobytelabs LLC from any claims, damages, losses, or expenses arising from your use of our services, violation of these terms, or infringement of any third-party rights.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold mb-4">Termination</h2>
                <p className="text-muted-foreground leading-relaxed">
                  We reserve the right to suspend or terminate your account at our discretion, with or without notice, for violations of these terms or for any other reason. Upon termination, your right to use the services will immediately cease.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold mb-4">Changes to Terms</h2>
                <p className="text-muted-foreground leading-relaxed">
                  We may modify these Terms of Service at any time. We will notify users of material changes via email or through our platform. Continued use after changes constitutes acceptance of the modified terms.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold mb-4">Governing Law</h2>
                <p className="text-muted-foreground leading-relaxed">
                  These terms shall be governed by and construed in accordance with the laws of the United States, without regard to its conflict of law provisions.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4">Contact Information</h2>
                <p className="text-muted-foreground leading-relaxed">
                  For questions about these Terms of Service, please contact us:
                </p>
                <p className="mt-4">
                  <strong>Email:</strong>{" "}
                  <a href="mailto:legal@arclium.com" className="text-primary hover:underline">
                    legal@arclium.com
                  </a>
                </p>
                <p className="mt-2">
                  <strong>Company:</strong> Neurobytelabs LLC
                </p>
              </section>
            </CardContent>
          </Card>
        </div>
      </article>
    </div>
  );
}
