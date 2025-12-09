import { usePWAInstall } from "@/hooks/usePWAInstall";
import { Button } from "@/components/ui/button";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Download, Smartphone, Check, Share, MoreVertical, PlusSquare } from "lucide-react";

export default function Install() {
  const { isInstallable, isInstalled, install } = usePWAInstall();

  const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent);
  const isAndroid = /Android/.test(navigator.userAgent);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      
      <main className="flex-1 container mx-auto px-4 py-12">
        <div className="max-w-2xl mx-auto text-center">
          {/* Hero Section */}
          <div className="mb-12">
            <div className="w-24 h-24 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-lg">
              <Smartphone className="w-12 h-12 text-primary-foreground" />
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Install CentrePoint App
            </h1>
            <p className="text-lg text-muted-foreground">
              Get the full mobile experience with our installable app. Access your dashboard anywhere, even offline.
            </p>
          </div>

          {/* Status Card */}
          {isInstalled ? (
            <div className="bg-accent/10 border border-accent/20 rounded-2xl p-8 mb-8">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-accent/20 flex items-center justify-center">
                <Check className="w-8 h-8 text-accent" />
              </div>
              <h2 className="text-xl font-semibold text-foreground mb-2">
                App Installed Successfully!
              </h2>
              <p className="text-muted-foreground">
                CentrePoint is now installed on your device. You can access it from your home screen.
              </p>
            </div>
          ) : isInstallable ? (
            <div className="bg-card border border-border rounded-2xl p-8 mb-8">
              <h2 className="text-xl font-semibold text-foreground mb-4">
                Ready to Install
              </h2>
              <p className="text-muted-foreground mb-6">
                Click the button below to install CentrePoint on your device.
              </p>
              <Button
                size="lg"
                onClick={install}
                className="gap-2"
              >
                <Download className="w-5 h-5" />
                Install App
              </Button>
            </div>
          ) : (
            <div className="bg-card border border-border rounded-2xl p-8 mb-8">
              <h2 className="text-xl font-semibold text-foreground mb-4">
                Install Instructions
              </h2>
              
              {isIOS ? (
                <div className="text-left space-y-4">
                  <p className="text-muted-foreground">
                    To install CentrePoint on your iPhone or iPad:
                  </p>
                  <ol className="space-y-3">
                    <li className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                        <Share className="w-4 h-4 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium text-foreground">Tap the Share button</p>
                        <p className="text-sm text-muted-foreground">Located at the bottom of Safari</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                        <PlusSquare className="w-4 h-4 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium text-foreground">Tap "Add to Home Screen"</p>
                        <p className="text-sm text-muted-foreground">Scroll down in the share menu to find it</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-4 h-4 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium text-foreground">Tap "Add"</p>
                        <p className="text-sm text-muted-foreground">The app will appear on your home screen</p>
                      </div>
                    </li>
                  </ol>
                </div>
              ) : isAndroid ? (
                <div className="text-left space-y-4">
                  <p className="text-muted-foreground">
                    To install CentrePoint on your Android device:
                  </p>
                  <ol className="space-y-3">
                    <li className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                        <MoreVertical className="w-4 h-4 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium text-foreground">Tap the menu button</p>
                        <p className="text-sm text-muted-foreground">Three dots in the top right of Chrome</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                        <PlusSquare className="w-4 h-4 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium text-foreground">Tap "Add to Home screen"</p>
                        <p className="text-sm text-muted-foreground">Or "Install app" if shown</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-4 h-4 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium text-foreground">Tap "Add"</p>
                        <p className="text-sm text-muted-foreground">The app will appear on your home screen</p>
                      </div>
                    </li>
                  </ol>
                </div>
              ) : (
                <p className="text-muted-foreground">
                  Visit this page on your mobile device to install CentrePoint as an app.
                </p>
              )}
            </div>
          )}

          {/* Features */}
          <div className="grid sm:grid-cols-3 gap-6 text-left">
            <div className="p-4 rounded-xl bg-card border border-border">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-3">
                <Smartphone className="w-5 h-5 text-primary" />
              </div>
              <h3 className="font-medium text-foreground mb-1">Native Feel</h3>
              <p className="text-sm text-muted-foreground">
                Works just like a native app with smooth animations
              </p>
            </div>
            <div className="p-4 rounded-xl bg-card border border-border">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-3">
                <Download className="w-5 h-5 text-primary" />
              </div>
              <h3 className="font-medium text-foreground mb-1">Offline Access</h3>
              <p className="text-sm text-muted-foreground">
                Access cached content even without internet
              </p>
            </div>
            <div className="p-4 rounded-xl bg-card border border-border">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-3">
                <Check className="w-5 h-5 text-primary" />
              </div>
              <h3 className="font-medium text-foreground mb-1">Quick Access</h3>
              <p className="text-sm text-muted-foreground">
                Launch instantly from your home screen
              </p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}