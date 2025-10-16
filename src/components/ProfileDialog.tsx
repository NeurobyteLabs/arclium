import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Loader2, Save } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { z } from "zod";

// Validation schema
const profileSchema = z.object({
  author_name: z.string()
    .trim()
    .max(100, "Author name must be less than 100 characters")
    .optional(),
  pen_name: z.string()
    .trim()
    .max(100, "Pen name must be less than 100 characters")
    .optional(),
  primary_genre: z.string()
    .trim()
    .max(100, "Primary genre must be less than 100 characters")
    .optional(),
});

interface ProfileData {
  author_name: string | null;
  pen_name: string | null;
  primary_genre: string | null;
  email: string;
}

interface ProfileDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ProfileDialog({ open, onOpenChange }: ProfileDialogProps) {
  const { toast } = useToast();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  
  const [profileData, setProfileData] = useState<ProfileData>({
    author_name: "",
    pen_name: "",
    primary_genre: "",
    email: "",
  });

  useEffect(() => {
    if (open) {
      loadUserData();
    }
  }, [open]);

  const loadUserData = async () => {
    setLoading(true);
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      const { data: profile, error: profileError } = await supabase
        .from("profiles")
        .select("author_name, pen_name, primary_genre, email")
        .eq("id", user.id)
        .single();

      if (profileError) throw profileError;

      if (profile) {
        setProfileData(profile);
      }
    } catch (error: any) {
      toast({
        title: "Error loading profile",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleProfileSave = async () => {
    // Validate profile data
    const validation = profileSchema.safeParse({
      author_name: profileData.author_name,
      pen_name: profileData.pen_name,
      primary_genre: profileData.primary_genre,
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

    setSaving(true);
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error("Not authenticated");

      const { error } = await supabase
        .from("profiles")
        .update({
          author_name: profileData.author_name?.trim() || null,
          pen_name: profileData.pen_name?.trim() || null,
          primary_genre: profileData.primary_genre?.trim() || null,
        })
        .eq("id", user.id);

      if (error) throw error;

      toast({
        title: "Profile updated",
        description: "Your profile information has been saved successfully.",
      });
      onOpenChange(false);
    } catch (error: any) {
      toast({
        title: "Error saving profile",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setSaving(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Profile Information</DialogTitle>
          <DialogDescription>
            Update your author profile details that will be displayed in your campaigns
          </DialogDescription>
        </DialogHeader>
        
        {loading ? (
          <div className="flex justify-center py-8">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : (
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="author_name">Author Name</Label>
              <Input
                id="author_name"
                value={profileData.author_name || ""}
                onChange={(e) => setProfileData({ ...profileData, author_name: e.target.value })}
                placeholder="Your full name"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="pen_name">Pen Name</Label>
              <Input
                id="pen_name"
                value={profileData.pen_name || ""}
                onChange={(e) => setProfileData({ ...profileData, pen_name: e.target.value })}
                placeholder="Your pen name (optional)"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="primary_genre">Primary Genre</Label>
              <Input
                id="primary_genre"
                value={profileData.primary_genre || ""}
                onChange={(e) => setProfileData({ ...profileData, primary_genre: e.target.value })}
                placeholder="e.g., Fantasy, Romance, Thriller"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                value={profileData.email}
                disabled
                className="bg-muted"
              />
              <p className="text-sm text-muted-foreground">
                Email address cannot be changed
              </p>
            </div>

            <Button onClick={handleProfileSave} disabled={saving} className="w-full">
              {saving ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Saving...
                </>
              ) : (
                <>
                  <Save className="mr-2 h-4 w-4" />
                  Save Changes
                </>
              )}
            </Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
