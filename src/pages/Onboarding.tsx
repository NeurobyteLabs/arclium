import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { ChevronRight, CheckCircle, BookOpen, User, Sparkles, Target, Info } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";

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
  "Other",
];

export default function Onboarding() {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [isDemoMode, setIsDemoMode] = useState(true);
  const navigate = useNavigate();
  const { toast } = useToast();

  // Step 1: Author Profile
  const [authorName, setAuthorName] = useState("");
  const [penName, setPenName] = useState("");
  const [primaryGenre, setPrimaryGenre] = useState("");

  // Step 2: First Book/Campaign
  const [bookTitle, setBookTitle] = useState("");
  const [bookGenre, setBookGenre] = useState("");
  const [releaseDate, setReleaseDate] = useState("");
  const [targetPlatforms, setTargetPlatforms] = useState<string[]>([]);
  const [arcGoal, setArcGoal] = useState("");

  useEffect(() => {
    document.title = "Welcome to Arclium";
    
    // Check if user is in demo mode
    const checkDemoMode = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        const { data: profile } = await supabase
          .from("profiles")
          .select("demo_mode")
          .eq("id", user.id)
          .single();
        
        if (profile) {
          setIsDemoMode(profile.demo_mode);
        }
      }
    };
    
    checkDemoMode();
  }, []);

  const platforms = [
    { id: "amazon", label: "Amazon" },
    { id: "goodreads", label: "Goodreads" },
    { id: "bookbub", label: "BookBub" },
    { id: "other", label: "Other Platforms" },
  ];

  const togglePlatform = (platformId: string) => {
    setTargetPlatforms((prev) =>
      prev.includes(platformId) ? prev.filter((p) => p !== platformId) : [...prev, platformId],
    );
  };

  const handleProfileSubmit = () => {
    if (!authorName || !primaryGenre) {
      toast({
        title: "Missing information",
        description: "Please fill in all required fields",
        variant: "destructive",
      });
      return;
    }
    setStep(2);
  };

  const generateDummyData = () => {
    // Generate dummy metrics based on user inputs
    const baseArcGoal = arcGoal ? parseInt(arcGoal) : 50;
    const distributed = Math.floor(baseArcGoal * 0.85); // 85% distributed
    const reviewsReceived = Math.floor(distributed * 0.6); // 60% conversion
    const avgRating = (3.8 + Math.random() * 1.0).toFixed(1); // 3.8-4.8 stars
    
    return {
      arcs_distributed: distributed,
      reviews_received: reviewsReceived,
      average_rating: parseFloat(avgRating),
      email_open_rate: (0.45 + Math.random() * 0.25).toFixed(2), // 45-70%
      response_rate: (0.35 + Math.random() * 0.25).toFixed(2), // 35-60%
    };
  };

  const handleCampaignSubmit = async () => {
    if (!bookTitle || !bookGenre || targetPlatforms.length === 0) {
      toast({
        title: "Missing information",
        description: "Please fill in all required fields",
        variant: "destructive",
      });
      return;
    }

    setLoading(true);
    try {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) throw new Error("Not authenticated");

      // Update profile
      const { error: profileError } = await supabase
        .from("profiles")
        .update({
          author_name: authorName,
          pen_name: penName || null,
          primary_genre: primaryGenre,
          onboarding_completed: true,
        })
        .eq("id", user.id);

      if (profileError) throw profileError;

      // Generate dummy data if in demo mode
      const campaignData = isDemoMode ? generateDummyData() : {};

      // Create first campaign with dummy data if demo mode
      const { error: campaignError } = await supabase.from("campaigns").insert({
        user_id: user.id,
        book_title: bookTitle,
        book_genre: bookGenre,
        release_date: releaseDate || null,
        target_platforms: targetPlatforms,
        arc_goal: arcGoal ? parseInt(arcGoal) : null,
        status: "active",
        ...campaignData,
      });

      if (campaignError) throw campaignError;

      toast({
        title: "Setup complete!",
        description: isDemoMode 
          ? "Demo campaign created with sample data" 
          : "Your profile and first campaign have been created",
      });

      setStep(3);
    } catch (error: any) {
      toast({
        title: "Error saving data",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleComplete = () => {
    const params = new URLSearchParams(window.location.search);
    const plan = params.get("plan");

    if (plan) {
      navigate(`/checkout?plan=${plan}`);
    } else {
      navigate("/dashboard");
    }
  };

  if (step === 1) {
    return (
      <div className="container mx-auto max-w-2xl py-14">
        {isDemoMode && (
          <Alert className="mb-6 border-primary/50 bg-primary/5">
            <Info className="h-4 w-4" />
            <AlertDescription>
              <strong>Demo Mode:</strong> You're exploring Arclium with sample data. Feel free to use fake or made-up values for all inputs.
            </AlertDescription>
          </Alert>
        )}
        
        <div className="mb-8 text-center">
          <div className="flex items-center justify-center mb-4">
            <Sparkles className="h-12 w-12 text-primary" />
          </div>
          <h1 className="text-4xl font-bold mb-2">Welcome to Arclium! 🎉</h1>
          <p className="text-lg text-muted-foreground">Let's set up your author profile to get you started</p>
        </div>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <User className="h-5 w-5 text-primary" />
              <CardTitle>Author Profile</CardTitle>
            </div>
            <CardDescription>Tell us a bit about yourself so we can personalize your experience</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="authorName">
                Author Name <span className="text-destructive">*</span>
              </Label>
              <Input
                id="authorName"
                placeholder={isDemoMode ? "e.g., Jane Smith" : "Your full name"}
                value={authorName}
                onChange={(e) => setAuthorName(e.target.value)}
              />
              <p className="text-sm text-muted-foreground">
                {isDemoMode 
                  ? "💡 Tip: Use any name you like - this is just for demo purposes" 
                  : "This is the name associated with your account"}
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="penName">Pen Name (Optional)</Label>
              <Input
                id="penName"
                placeholder={isDemoMode ? "e.g., J.S. Writer" : "Your pen name if different"}
                value={penName}
                onChange={(e) => setPenName(e.target.value)}
              />
              {isDemoMode && (
                <p className="text-sm text-muted-foreground">
                  💡 Tip: Many authors use pen names for different genres
                </p>
              )}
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
              {isDemoMode && (
                <p className="text-sm text-muted-foreground">
                  💡 Tip: Our AI will discover reviewers who specialize in your chosen genre
                </p>
              )}
            </div>

            <Button className="w-full gap-2" onClick={handleProfileSubmit} disabled={loading}>
              Continue
              <ChevronRight className="h-4 w-4" />
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Step 2: First Campaign Setup
  if (step === 2) {
    return (
      <div className="container mx-auto max-w-2xl py-14">
        {isDemoMode && (
          <Alert className="mb-6 border-primary/50 bg-primary/5">
            <Info className="h-4 w-4" />
            <AlertDescription>
              <strong>Demo Mode:</strong> Use made-up book details - we'll generate sample campaign data for you to explore!
            </AlertDescription>
          </Alert>
        )}
        
        <div className="mb-8 text-center">
          <div className="flex items-center justify-center mb-4">
            <BookOpen className="h-12 w-12 text-primary" />
          </div>
          <h1 className="text-4xl font-bold mb-2">Your First Campaign</h1>
          <p className="text-lg text-muted-foreground">Tell us about the book you want to promote</p>
        </div>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Target className="h-5 w-5 text-primary" />
              <CardTitle>Campaign Details</CardTitle>
            </div>
            <CardDescription>
              {isDemoMode 
                ? "Enter any book details - we'll create a demo campaign with realistic sample data" 
                : "This information will help us track your campaign performance"}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="bookTitle">
                Book Title <span className="text-destructive">*</span>
              </Label>
              <Input
                id="bookTitle"
                placeholder={isDemoMode ? "e.g., The Midnight Garden" : "Enter your book title"}
                value={bookTitle}
                onChange={(e) => setBookTitle(e.target.value)}
              />
              {isDemoMode && (
                <p className="text-sm text-muted-foreground">
                  💡 Tip: In live mode, our AI will use this to find reviewers who love similar books
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="bookGenre">
                Book Genre <span className="text-destructive">*</span>
              </Label>
              <Select value={bookGenre} onValueChange={setBookGenre}>
                <SelectTrigger id="bookGenre">
                  <SelectValue placeholder="Select book genre" />
                </SelectTrigger>
                <SelectContent>
                  {GENRES.map((genre) => (
                    <SelectItem key={genre} value={genre}>
                      {genre}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {isDemoMode && (
                <p className="text-sm text-muted-foreground">
                  💡 Tip: Genre helps our AI discover the most relevant reviewers across Goodreads, BookBub, and blogs
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="releaseDate">Release/Launch Date (Optional)</Label>
              <Input
                id="releaseDate"
                type="date"
                value={releaseDate}
                onChange={(e) => setReleaseDate(e.target.value)}
              />
              {isDemoMode && (
                <p className="text-sm text-muted-foreground">
                  💡 Tip: We'll send automated follow-ups and track reviews post-launch
                </p>
              )}
            </div>

            <div className="space-y-3">
              <Label>
                Target Review Platforms <span className="text-destructive">*</span>
              </Label>
              <p className="text-sm text-muted-foreground">
                {isDemoMode 
                  ? "Where would you want to collect reviews?" 
                  : "Where do you want to collect reviews?"}
              </p>
              <div className="space-y-3">
                {platforms.map((platform) => (
                  <div key={platform.id} className="flex items-center space-x-2">
                    <Checkbox
                      id={platform.id}
                      checked={targetPlatforms.includes(platform.id)}
                      onCheckedChange={() => togglePlatform(platform.id)}
                    />
                    <label
                      htmlFor={platform.id}
                      className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                    >
                      {platform.label}
                    </label>
                  </div>
                ))}
              </div>
              {isDemoMode && (
                <p className="text-sm text-muted-foreground">
                  💡 Tip: We centralize and track all reviews across these platforms automatically
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="arcGoal">ARC Distribution Goal (Optional)</Label>
              <Input
                id="arcGoal"
                type="number"
                placeholder="e.g., 50"
                value={arcGoal}
                onChange={(e) => setArcGoal(e.target.value)}
              />
              <p className="text-sm text-muted-foreground">
                {isDemoMode 
                  ? "💡 Tip: We'll generate realistic sample metrics based on this goal" 
                  : "How many ARCs do you plan to distribute?"}
              </p>
            </div>

            <div className="flex gap-3">
              <Button variant="outline" className="w-full" onClick={() => setStep(1)} disabled={loading}>
                Back
              </Button>
              <Button className="w-full gap-2" onClick={handleCampaignSubmit} disabled={loading}>
                {loading ? "Creating Campaign..." : "Complete Setup"}
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Step 3: Completion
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
                <h3 className="font-medium">AI Discovers Your Perfect Reviewers</h3>
                <p className="text-sm text-muted-foreground">
                  Our AI scans Goodreads, BookBub, and thousands of blogs to build a custom reviewer list for your book's genre
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-medium text-primary">
                2
              </div>
              <div>
                <h3 className="font-medium">Ethical, Compliant Outreach</h3>
                <p className="text-sm text-muted-foreground">AI vetting ensures all contacts have public opt-in language—protecting you from policy violations</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-medium text-primary">
                3
              </div>
              <div>
                <h3 className="font-medium">Ongoing Post-Launch Tracking</h3>
                <p className="text-sm text-muted-foreground">Automatic daily review tracking across Amazon, Goodreads, BookBub with sentiment analysis</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-medium text-primary">
                4
              </div>
              <div>
                <h3 className="font-medium">Build Your Reviewer Network</h3>
                <p className="text-sm text-muted-foreground">Create your personal Reviewer CRM of "Superfans"—an asset that grows with every launch</p>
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
