import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { User, Bell, Shield, Palette, Sun, Moon, Monitor, Check } from "lucide-react";
import { cn } from "@/lib/utils";

type Theme = "light" | "dark" | "system";
type AccentColor = "gold" | "emerald" | "sapphire" | "rose" | "amber";
type FontSize = "small" | "default" | "large";

const accentColors: { id: AccentColor; name: string; color: string; hsl: string }[] = [
  { id: "gold", name: "Gold", color: "bg-[hsl(38,80%,55%)]", hsl: "38 80% 55%" },
  { id: "emerald", name: "Emerald", color: "bg-[hsl(142,70%,45%)]", hsl: "142 70% 45%" },
  { id: "sapphire", name: "Sapphire", color: "bg-[hsl(217,91%,60%)]", hsl: "217 91% 60%" },
  { id: "rose", name: "Rose", color: "bg-[hsl(346,77%,55%)]", hsl: "346 77% 55%" },
  { id: "amber", name: "Amber", color: "bg-[hsl(25,95%,53%)]", hsl: "25 95% 53%" },
];

export default function Settings() {
  const { user, role } = useAuth();
  const { toast } = useToast();
  
  const [notifications, setNotifications] = useState({
    emailNewLeads: true,
    emailWeeklyReport: false,
    browserNotifications: true
  });

  const [theme, setTheme] = useState<Theme>(() => {
    const saved = localStorage.getItem("theme") as Theme;
    return saved || "system";
  });

  const [accentColor, setAccentColor] = useState<AccentColor>(() => {
    const saved = localStorage.getItem("accentColor") as AccentColor;
    return saved || "gold";
  });

  const [fontSize, setFontSize] = useState<FontSize>(() => {
    const saved = localStorage.getItem("fontSize") as FontSize;
    return saved || "default";
  });

  const [compactMode, setCompactMode] = useState(() => {
    return localStorage.getItem("compactMode") === "true";
  });

  useEffect(() => {
    const root = document.documentElement;
    
    // Apply theme
    if (theme === "system") {
      const systemTheme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
      root.classList.toggle("dark", systemTheme === "dark");
    } else {
      root.classList.toggle("dark", theme === "dark");
    }
    localStorage.setItem("theme", theme);
  }, [theme]);

  useEffect(() => {
    const root = document.documentElement;
    const selectedColor = accentColors.find(c => c.id === accentColor);
    
    if (selectedColor) {
      root.style.setProperty("--accent", selectedColor.hsl);
      root.style.setProperty("--ring", selectedColor.hsl);
      root.style.setProperty("--gold", selectedColor.hsl);
      root.style.setProperty("--sidebar-primary", selectedColor.hsl);
      root.style.setProperty("--sidebar-ring", selectedColor.hsl);
    }
    localStorage.setItem("accentColor", accentColor);
  }, [accentColor]);

  useEffect(() => {
    const root = document.documentElement;
    const sizes = {
      small: "14px",
      default: "16px",
      large: "18px"
    };
    root.style.fontSize = sizes[fontSize];
    localStorage.setItem("fontSize", fontSize);
  }, [fontSize]);

  useEffect(() => {
    localStorage.setItem("compactMode", String(compactMode));
  }, [compactMode]);

  const handleSaveProfile = () => {
    toast({ title: "Profile updated successfully" });
  };

  const handleSaveNotifications = () => {
    toast({ title: "Notification preferences saved" });
  };

  const handleResetAppearance = () => {
    setTheme("system");
    setAccentColor("gold");
    setFontSize("default");
    setCompactMode(false);
    toast({ title: "Appearance reset to defaults" });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-display font-semibold text-foreground">Settings</h1>
        <p className="text-muted-foreground">Manage your account and preferences</p>
      </div>

      <div className="grid gap-6">
        {/* Profile Settings */}
        <Card className="border-border/50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="h-5 w-5 text-primary" />
              Profile Settings
            </CardTitle>
            <CardDescription>Update your personal information</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <Input
                  id="email"
                  type="email"
                  value={user?.email || ""}
                  disabled
                  className="bg-muted/50"
                />
                <p className="text-xs text-muted-foreground">Email cannot be changed</p>
              </div>
              <div className="space-y-2">
                <Label htmlFor="role">Role</Label>
                <Input
                  id="role"
                  value={role || "User"}
                  disabled
                  className="bg-muted/50 capitalize"
                />
                <p className="text-xs text-muted-foreground">Contact admin to change role</p>
              </div>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="fullName">Full Name</Label>
                <Input id="fullName" placeholder="John Smith" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number</Label>
                <Input id="phone" placeholder="+1 234 567 890" />
              </div>
            </div>
            <Button variant="gold" onClick={handleSaveProfile}>Save Profile</Button>
          </CardContent>
        </Card>

        {/* Notification Settings */}
        <Card className="border-border/50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bell className="h-5 w-5 text-primary" />
              Notifications
            </CardTitle>
            <CardDescription>Configure how you receive notifications</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <Label>Email for New Leads</Label>
                <p className="text-sm text-muted-foreground">Receive email when new leads come in</p>
              </div>
              <Switch
                checked={notifications.emailNewLeads}
                onCheckedChange={(checked) =>
                  setNotifications(prev => ({ ...prev, emailNewLeads: checked }))
                }
              />
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div>
                <Label>Weekly Reports</Label>
                <p className="text-sm text-muted-foreground">Get weekly summary of activity</p>
              </div>
              <Switch
                checked={notifications.emailWeeklyReport}
                onCheckedChange={(checked) =>
                  setNotifications(prev => ({ ...prev, emailWeeklyReport: checked }))
                }
              />
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div>
                <Label>Browser Notifications</Label>
                <p className="text-sm text-muted-foreground">Show desktop notifications</p>
              </div>
              <Switch
                checked={notifications.browserNotifications}
                onCheckedChange={(checked) =>
                  setNotifications(prev => ({ ...prev, browserNotifications: checked }))
                }
              />
            </div>
            <Button variant="outline" onClick={handleSaveNotifications}>Save Preferences</Button>
          </CardContent>
        </Card>

        {/* Security Settings */}
        <Card className="border-border/50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="h-5 w-5 text-primary" />
              Security
            </CardTitle>
            <CardDescription>Manage your account security</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Change Password</Label>
              <p className="text-sm text-muted-foreground">
                Update your password to keep your account secure
              </p>
              <Button variant="outline">Change Password</Button>
            </div>
            <Separator />
            <div className="space-y-2">
              <Label>Two-Factor Authentication</Label>
              <p className="text-sm text-muted-foreground">
                Add an extra layer of security to your account
              </p>
              <Button variant="outline" disabled>Coming Soon</Button>
            </div>
          </CardContent>
        </Card>

        {/* Appearance Settings */}
        <Card className="border-border/50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Palette className="h-5 w-5 text-primary" />
              Appearance
            </CardTitle>
            <CardDescription>Customize the look and feel</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Theme Selection */}
            <div className="space-y-3">
              <Label>Theme</Label>
              <div className="grid grid-cols-3 gap-3">
                <button
                  onClick={() => setTheme("light")}
                  className={cn(
                    "flex flex-col items-center gap-2 p-4 rounded-lg border-2 transition-all",
                    theme === "light" 
                      ? "border-accent bg-accent/10" 
                      : "border-border hover:border-accent/50"
                  )}
                >
                  <div className="p-2 rounded-full bg-amber-100">
                    <Sun className="h-5 w-5 text-amber-600" />
                  </div>
                  <span className="text-sm font-medium">Light</span>
                  {theme === "light" && <Check className="h-4 w-4 text-accent" />}
                </button>
                <button
                  onClick={() => setTheme("dark")}
                  className={cn(
                    "flex flex-col items-center gap-2 p-4 rounded-lg border-2 transition-all",
                    theme === "dark" 
                      ? "border-accent bg-accent/10" 
                      : "border-border hover:border-accent/50"
                  )}
                >
                  <div className="p-2 rounded-full bg-slate-800">
                    <Moon className="h-5 w-5 text-slate-200" />
                  </div>
                  <span className="text-sm font-medium">Dark</span>
                  {theme === "dark" && <Check className="h-4 w-4 text-accent" />}
                </button>
                <button
                  onClick={() => setTheme("system")}
                  className={cn(
                    "flex flex-col items-center gap-2 p-4 rounded-lg border-2 transition-all",
                    theme === "system" 
                      ? "border-accent bg-accent/10" 
                      : "border-border hover:border-accent/50"
                  )}
                >
                  <div className="p-2 rounded-full bg-gradient-to-br from-amber-100 to-slate-800">
                    <Monitor className="h-5 w-5 text-foreground" />
                  </div>
                  <span className="text-sm font-medium">System</span>
                  {theme === "system" && <Check className="h-4 w-4 text-accent" />}
                </button>
              </div>
            </div>

            <Separator />

            {/* Accent Color */}
            <div className="space-y-3">
              <Label>Accent Color</Label>
              <p className="text-sm text-muted-foreground">Choose your preferred accent color</p>
              <div className="flex flex-wrap gap-3">
                {accentColors.map((color) => (
                  <button
                    key={color.id}
                    onClick={() => setAccentColor(color.id)}
                    className={cn(
                      "relative h-10 w-10 rounded-full transition-all",
                      color.color,
                      accentColor === color.id 
                        ? "ring-2 ring-offset-2 ring-offset-background ring-foreground scale-110" 
                        : "hover:scale-105"
                    )}
                    title={color.name}
                  >
                    {accentColor === color.id && (
                      <Check className="absolute inset-0 m-auto h-5 w-5 text-white drop-shadow-md" />
                    )}
                  </button>
                ))}
              </div>
            </div>

            <Separator />

            {/* Font Size */}
            <div className="space-y-3">
              <Label>Font Size</Label>
              <RadioGroup 
                value={fontSize} 
                onValueChange={(value) => setFontSize(value as FontSize)}
                className="flex gap-4"
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="small" id="small" />
                  <Label htmlFor="small" className="text-sm cursor-pointer">Small</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="default" id="default" />
                  <Label htmlFor="default" className="cursor-pointer">Default</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="large" id="large" />
                  <Label htmlFor="large" className="text-lg cursor-pointer">Large</Label>
                </div>
              </RadioGroup>
            </div>

            <Separator />

            {/* Compact Mode */}
            <div className="flex items-center justify-between">
              <div>
                <Label>Compact Mode</Label>
                <p className="text-sm text-muted-foreground">Reduce spacing for more content</p>
              </div>
              <Switch
                checked={compactMode}
                onCheckedChange={setCompactMode}
              />
            </div>

            <Separator />

            <Button variant="outline" onClick={handleResetAppearance}>
              Reset to Defaults
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
