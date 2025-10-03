import { Link } from "react-router-dom";

export default function Welcome() {
  document.title = "Welcome";
  return (
    <div className="container mx-auto max-w-2xl py-14">
      <h1 className="mb-4 text-3xl font-bold">You're all set! 🎉</h1>
      <p className="mb-6 text-muted-foreground">
        Your subscription is active. Let's start your first campaign.
      </p>
      <Link to="/dashboard" className="underline text-primary">Go to Dashboard</Link>
    </div>
  );
}
