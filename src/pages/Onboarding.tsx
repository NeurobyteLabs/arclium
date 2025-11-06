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
import { ChevronRight, CheckCircle, BookOpen, User, Target, Info, CalendarIcon } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import GuidedTour, { TourStep } from "@/components/GuidedTour";
import { z } from "zod";

// Validation schemas
const authorProfileSchema = z.object({
  authorName: z
    .string()
    .trim()
    .min(1, "Author name is required")
    .max(100, "Author name must be less than 100 characters"),
  penName: z.string().trim().max(100, "Pen name must be less than 100 characters").optional(),
});

const campaignSchema = z.object({
  bookTitle: z.string().trim().min(1, "Book title is required").max(200, "Book title must be less than 200 characters"),
  arcGoal: z
    .string()
    .optional()
    .refine((val) => {
      if (!val || val === "") return true;
      const num = parseInt(val);
      return !isNaN(num) && num >= 1 && num <= 10000;
    }, "ARC goal must be between 1 and 10,000"),
});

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

  // Step 2: First Book/Campaign
  const [bookTitle, setBookTitle] = useState("");
  const [bookGenre, setBookGenre] = useState("");
  const [releaseDate, setReleaseDate] = useState<Date | undefined>();
  const [targetPlatforms, setTargetPlatforms] = useState<string[]>([]);
  const [arcGoal, setArcGoal] = useState("");

  useEffect(() => {
    document.title = "Welcome to Arclium";

    // Check if user is in demo mode
    const checkDemoMode = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (user) {
        const { data: profile } = await supabase.from("profiles").select("demo_mode").eq("id", user.id).single();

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
    const validation = authorProfileSchema.safeParse({
      authorName,
      penName,
    });

    if (!validation.success) {
      const firstError = validation.error.errors[0];
      toast({
        title: "Validation error",
        description: firstError.message,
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
    // Validate campaign data
    const validation = campaignSchema.safeParse({
      bookTitle,
      arcGoal,
    });

    if (!validation.success) {
      const firstError = validation.error.errors[0];
      toast({
        title: "Validation error",
        description: firstError.message,
        variant: "destructive",
      });
      return;
    }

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
          primary_genre: bookGenre,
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
        release_date: releaseDate ? releaseDate.toISOString().split("T")[0] : null,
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

  const step1TourSteps: TourStep[] = isDemoMode
    ? [
        {
          target: "#authorName",
          title: "Enter Your Author Name",
          description:
            "In demo mode, feel free to use any name. This helps us personalize your experience throughout the platform.",
          position: "right",
        },
        {
          target: "#penName",
          title: "Pen Name (Optional)",
          description:
            "Many authors use pen names for different genres or to maintain privacy. You can add yours here.",
          position: "right",
        },
      ]
    : [];

  if (step === 1) {
    return (
      <>
        {isDemoMode && <GuidedTour steps={step1TourSteps} tourId="onboarding-step1" />}

        <div className="container mx-auto max-w-2xl py-14 animate-fade-in">
          {isDemoMode && (
            <Alert className="mb-6 border-primary/50 bg-primary/5 animate-slide-in-right">
              <Info className="h-4 w-4" />
              <AlertDescription>
                <strong>Demo Mode:</strong> You're exploring Arclium with sample data. Feel free to use fake or made-up
                values for all inputs.
              </AlertDescription>
            </Alert>
          )}

          <div className="mb-8 text-center animate-fade-in" style={{ animationDelay: "0.1s" }}>
            <h1 className="text-4xl font-bold mb-3 tracking-tight bg-gradient-to-r from-primary via-primary/80 to-primary/60 bg-clip-text text-transparent animate-scale-in">
              Welcome to Arclium
            </h1>
            <p className="text-muted-foreground text-lg">Let's set up your author profile to get you started</p>
          </div>

          <Card className="animate-scale-in" style={{ animationDelay: "0.2s" }}>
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
              </div>

              <div className="space-y-2">
                <Label htmlFor="penName">Pen Name (Optional)</Label>
                <Input
                  id="penName"
                  placeholder={isDemoMode ? "e.g., J.S. Writer" : "Your pen name if different"}
                  value={penName}
                  onChange={(e) => setPenName(e.target.value)}
                />
              </div>

              <Button className="w-full gap-2" onClick={handleProfileSubmit} disabled={loading}>
                Continue
                <ChevronRight className="h-4 w-4" />
              </Button>
            </CardContent>
          </Card>
        </div>
      </>
    );
  }

  // Step 2: First Campaign Setup
  const step2TourSteps: TourStep[] = isDemoMode
    ? [
        {
          target: "#bookTitle",
          title: "AI-Powered Reviewer Discovery",
          description:
            "Our AI scans the entire internet—Goodreads, BookBub, blogs—to find fresh reviewers you'd never discover alone.",
          position: "right",
        },
        {
          target: "#bookGenre",
          title: "Compliance Protection",
          description:
            "Our Compliance Co-Pilot ensures all discovered reviewers have ethical opt-in language—protecting you from spam complaints.",
          position: "right",
        },
        {
          target: '[data-tour="target-platforms"]',
          title: "Build Your Reviewer Network",
          description:
            "Track reviews across all major platforms and build your owned asset—a private CRM of 'Superfan' reviewers.",
          position: "top",
          offset: { x: 0, y: 20 },
        },
      ]
    : [];

  // Step 2: First Campaign Setup
  const step2TourSteps: TourStep[] = isDemoMode
    ? [
        {
          target: "#bookTitle",
          title: "AI Reviewer Profiling",
          description:
            "Our AI won't just *find* reviewers; it will *profile* them, identifying their pet peeves, style, and predicted rating for this specific book.",
          position: "right",
        },
        {
          target: "#bookGenre",
          title: "AI Campaign Strategy",
          description:
            "Based on this genre, our AI will generate a day-by-day action plan (in the 'Strategist' tier) based on thousands of successful launches.",
          position: "right",
        },
        {
          target: '[data-tour="target-platforms"]',
          title: "AI-Powered Prediction",
          description:
            "We'll not only track reviews from these platforms but *predict* your success on each, helping you focus your efforts.",
          position: "top",
          offset: { x: 0, y: 20 },
        },
      ]
    : [];

  if (step === 2) {
    return (
      <>
        {isDemoMode && <GuidedTour steps={step2TourSteps} tourId="onboarding-step2" />}

        <div className="container mx-auto max-w-2xl py-14 animate-fade-in">
          {isDemoMode && (
            <Alert className="mb-6 border-primary/50 bg-primary/5 animate-slide-in-right">
              <Info className="h-4 w-4" />
              <AlertDescription>
                <strong>Demo Mode:</strong> Use made-up book details - we'll generate a sample campaign with
                AI-predicted outcomes!
              </AlertDescription>
            </Alert>
          )}

          <div className="mb-8 text-center animate-fade-in" style={{ animationDelay: "0.1s" }}>
            <h1 className="text-4xl font-bold mb-3 tracking-tight bg-gradient-to-r from-primary via-primary/80 to-primary/60 bg-clip-text text-transparent animate-scale-in">
              Let's Build Your AI Strategy
            </h1>
            <p className="text-muted-foreground text-lg">
              Your AI Co-Pilot will use these details to *profile* reviewers, *predict* their ratings, and build your
              launch strategy
            </p>
          </div>

          <Card className="animate-scale-in" style={{ animationDelay: "0.2s" }}>
            <CardHeader>
              <div className="flex items-center gap-2">
                <Target className="h-5 w-5 text-primary" />
                <CardTitle>Campaign Details</CardTitle>
              </div>
              <CardDescription>
                {isDemoMode
                  ? "Enter any book details - we'll create a demo campaign with realistic AI profiles and predictions"
                  : "Your AI Co-Pilot uses this to profile high-quality reviewers and build your campaign strategy"}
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
              </div>

              <div className="space-y-2">
                <Label htmlFor="releaseDate">Release/Launch Date (Optional)</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      id="releaseDate"
                      variant="outline"
                      className={cn(
                        "w-full justify-start text-left font-normal",
                        !releaseDate && "text-muted-foreground",
                      )}
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {releaseDate ? format(releaseDate, "PPP") : <span>Pick a date</span>}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      mode="single"
                      selected={releaseDate}
                      onSelect={setReleaseDate}
                      initialFocus
                      className="pointer-events-auto"
                    />
                  </PopoverContent>
                </Popover>
              </div>

              <div className="space-y-3" data-tour="target-platforms">
                <Label>
                  Target Review Platforms <span className="text-destructive">*</span>
                </Label>
                <p className="text-sm text-muted-foreground">
                  Where do you want our AI to track and predict review success?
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
      </>
    );
  }

  // Step 3: Completion
  return (
    <div className="container mx-auto max-w-2xl py-14 animate-fade-in">
      <div className="text-center">
        <div className="flex items-center justify-center mb-8 animate-scale-in">
          <div className="rounded-full bg-gradient-to-br from-green-500/20 to-emerald-500/20 p-6 backdrop-blur-sm border border-green-500/30">
            <CheckCircle className="h-20 w-20 text-green-600 dark:text-green-400 animate-pulse" />
          </div>
        </div>
        <h1
          className="text-5xl font-bold mb-4 tracking-tight bg-gradient-to-r from-primary via-green-500 to-primary bg-clip-text text-transparent animate-scale-in"
          style={{ animationDelay: "0.2s" }}
        >
          You're All Set!
        </h1>
        <p
          className="text-xl text-muted-foreground mb-12 animate-fade-in max-w-lg mx-auto"
          style={{ animationDelay: "0.3s" }}
        >
          Your AI Co-Pilot is ready to discover reviewers and build your career asset
        </p>

        <Button
          size="lg"
          onClick={handleComplete}
          className="gap-2 animate-fade-in hover-scale text-lg px-8 py-6"
          style={{ animationDelay: "0.4s" }}
        >
          Go to Dashboard
          <ChevronRight className="h-5 w-5" />
        </Button>
      </div>
    </div>
  );
}
