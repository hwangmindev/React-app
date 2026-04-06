import { useState, FormEvent } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

export default function Profile() {
  const { user, updateProfile } = useAuth();
  const [name, setName] = useState(user?.name ?? "");
  const [email, setEmail] = useState(user?.email ?? "");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      toast.error("Name is required");
      return;
    }
    updateProfile({ name, email });
    toast.success("Profile updated!");
  };

  return (
    <div className="max-w-lg space-y-6 fade-in">
      <h1 className="text-2xl font-bold tracking-tight">Profile</h1>

      <form onSubmit={handleSubmit} className="glass-card rounded-lg p-6 space-y-4">
        <div className="flex items-center gap-4 mb-2">
          <div className="h-14 w-14 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-xl font-bold">
            {user?.name?.charAt(0) ?? "?"}
          </div>
          <div>
            <div className="font-semibold">{user?.name}</div>
            <div className="text-sm text-muted-foreground">{user?.role}</div>
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="name">Full Name</Label>
          <Input id="name" value={name} onChange={(e) => setName(e.target.value)} required />
        </div>

        <div className="space-y-2">
          <Label htmlFor="pemail">Email</Label>
          <Input id="pemail" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        </div>

        <Button type="submit">Save Changes</Button>
      </form>
    </div>
  );
}
