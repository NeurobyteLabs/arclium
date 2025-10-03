import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { ChevronRight, CheckCircle, BookOpen, User, Sparkles } from "lucide-react";

const GENRES = [
  "Romance",
  "Mystery/Thriller",
  "Science Fiction",
  "Fantasy",
  "Historical Fiction",
  "Horror",
  "Literary Fiction",
  "Young Adult",
  "Middle Grade",
  "Non-Fiction",
  "Biography/Memoir",
  "Self-Help",
  "Other"
];

export default function Onboarding() {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();

  // Form data
  const [authorName, setAuthorName] = useState("");
  const [penName, setPenName] = useState("");
  const [primaryGenre, setPrimaryGenre] = useState("");

  useEffect(() => {
    document.title = "Welcome to SynopBoost";
  }, []);

  const handleProfileSubmit = async () => {
    if (!authorName || !primaryGenre) {
      toast({
        title: "Missing information",
        description: "Please fill in all required fields",
        variant: "destructive"
      });
      return;
    }

    setLoading(true);
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error("Not authenticated");

      const { error } = await supabase
        .from("profiles")
        .update({
          author_name: authorName,
          pen_name: penName || null,
          primary_genre: primaryGenre,
          onboarding_completed: true
        })
        .eq("id", user.id);

      if (error) throw error;

      toast({
        title: "Profile saved!",
        description: "Your author profile has been set up successfully"
      });

      setStep(2);
    } catch (error: any) {
      toast({
        title: "Error saving profile",
        description: error.message,
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const handleComplete = () => {
    navigate("/dashboard");
  };

  if (step === 1) {
    return (
      <div className="container mx-auto max-w-2xl py-14">
        <div className="mb-8 text-center">
          <div className="flex items-center justify-center mb-4">
            <Sparkles className="h-12 w-12 text-primary" />
          </div>
          <h1 className="text-4xl font-bold mb-2">Welcome to SynopBoost! 🎉</h1>
          <p className="text-lg text-muted-foreground">
            Let's set up your author profile to get you started
          </p>
        </div>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <User className="h-5 w-5 text-primary" />
              <CardTitle>Author Profile</CardTitle>
            </div>
            <CardDescription>
              Tell us a bit about yourself so we can personalize your experience
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="authorName">
                Author Name <span className="text-destructive">*</span>
              </Label>
              <Input
                id="authorName"
                placeholder="Your full name"
                value={authorName}
                onChange={(e) => setAuthorName(e.target.value)}
              />
              <p className="text-sm text-muted-foreground">
                This is the name associated with your account
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="penName">Pen Name (Optional)</Label>
              <Input
                id="penName"
                placeholder="Your pen name if different"
                value={penName}
                onChange={(e) => setPenName(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="genre">
                Primary Genre <span className="text-destructive">*</span>
              </Label>
              <Select value={primaryGenre} onValueChange={setPrimaryGenre}>
                <SelectTrigger id="genre">
                  <SelectValue placeholder="Select your primary genre" />
                </SelectTrigger>
                <SelectContent>
                  {GENRES.map((genre) => (
                    <SelectItem key={genre} value={genre}>
                      {genre}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <Button
              className="w-full gap-2"
              onClick={handleProfileSubmit}
              disabled={loading}
            >
              Continue
              <ChevronRight className="h-4 w-4" />
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Step 2: Completion
  return (
    <div className="container mx-auto max-w-2xl py-14">
      <div className="text-center">
        <div className="flex items-center justify-center mb-6">
          <div className="rounded-full bg-green-100 dark:bg-green-900/20 p-4">
            <CheckCircle className="h-16 w-16 text-green-600 dark:text-green-500" />
          </div>
        </div>
        <h1 className="text-4xl font-bold mb-4">You're All Set!</h1>
        <p className="text-lg text-muted-foreground mb-8">
          Your account is ready. Let's start your first ARC campaign!
        </p>

        <Card className="text-left mb-8">
          <CardHeader>
            <div className="flex items-center gap-2">
              <BookOpen className="h-5 w-5 text-primary" />
              <CardTitle>What's Next?</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-start gap-3">
              <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-medium text-primary">
                1
              </div>
              <div>
                <h3 className="font-medium">Create Your First Campaign</h3>
                <p className="text-sm text-muted-foreground">
                  Upload your book details and set up your ARC distribution
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-medium text-primary">
                2
              </div>
              <div>
                <h3 className="font-medium">Find Perfect Reviewers</h3>
                <p className="text-sm text-muted-foreground">
                  Use AI-powered matching to connect with ideal readers
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-medium text-primary">
                3
              </div>
              <div>
                <h3 className="font-medium">Track Your Success</h3>
                <p className="text-sm text-muted-foreground">
                  Monitor review submissions and engagement in real-time
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Button size="lg" onClick={handleComplete} className="gap-2">
          Go to Dashboard
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
