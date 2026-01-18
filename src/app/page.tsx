import Link from "next/link";
import { ArrowRight, Sparkles, Shield, Palette, Users } from "lucide-react";

export default function HomePage() {
  return (
    <div className="animate-fadeIn">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-accent/30 to-background">
        <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))]" />
        <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
              <Sparkles className="h-4 w-4" />
              Personalized Fashion Recommendations
            </div>
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              Discover Your{" "}
              <span className="text-primary">Perfect Style</span>
            </h1>
            <p className="mt-6 text-lg text-muted-foreground">
              Get personalized clothing recommendations based on your preferences. 
              Tell us your style, and we&apos;ll curate the perfect wardrobe for you.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/register" className="btn btn-primary text-base px-8 py-3">
                Get Started Free
                <ArrowRight className="h-5 w-5" />
              </Link>
              <Link href="/browse" className="btn btn-outline text-base px-8 py-3">
                Browse Collection
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-muted/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold sm:text-4xl">How It Works</h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Three simple steps to your personalized wardrobe
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Step 1 */}
            <div className="relative p-8 bg-background rounded-2xl border border-border">
              <div className="absolute -top-4 left-8 flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold">
                1
              </div>
              <Users className="h-12 w-12 text-primary mb-4" />
              <h3 className="text-xl font-semibold mb-2">Create Account</h3>
              <p className="text-muted-foreground">
                Sign up in seconds and join our community of fashion enthusiasts.
              </p>
            </div>

            {/* Step 2 */}
            <div className="relative p-8 bg-background rounded-2xl border border-border">
              <div className="absolute -top-4 left-8 flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold">
                2
              </div>
              <Palette className="h-12 w-12 text-primary mb-4" />
              <h3 className="text-xl font-semibold mb-2">Set Preferences</h3>
              <p className="text-muted-foreground">
                Tell us your gender and preferred size for accurate recommendations.
              </p>
            </div>

            {/* Step 3 */}
            <div className="relative p-8 bg-background rounded-2xl border border-border">
              <div className="absolute -top-4 left-8 flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold">
                3
              </div>
              <Sparkles className="h-12 w-12 text-primary mb-4" />
              <h3 className="text-xl font-semibold mb-2">Get Recommendations</h3>
              <p className="text-muted-foreground">
                Receive personalized clothing suggestions tailored just for you.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="flex-1">
              <div className="inline-flex items-center gap-2 rounded-full bg-success/10 px-4 py-1.5 text-sm font-medium text-success mb-6">
                <Shield className="h-4 w-4" />
                Trusted & Secure
              </div>
              <h2 className="text-3xl font-bold sm:text-4xl mb-6">
                Your Data is Safe With Us
              </h2>
              <p className="text-lg text-muted-foreground mb-8">
                We use industry-standard encryption and never share your personal 
                information. Your style preferences are used only to enhance your 
                shopping experience.
              </p>
              <ul className="space-y-4">
                <li className="flex items-center gap-3">
                  <div className="flex h-6 w-6 items-center justify-center rounded-full bg-success/10">
                    <svg className="h-4 w-4 text-success" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span>Secure password hashing</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="flex h-6 w-6 items-center justify-center rounded-full bg-success/10">
                    <svg className="h-4 w-4 text-success" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span>Protected authentication</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="flex h-6 w-6 items-center justify-center rounded-full bg-success/10">
                    <svg className="h-4 w-4 text-success" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span>Privacy-first approach</span>
                </li>
              </ul>
            </div>
            <div className="flex-1">
              <div className="relative">
                <div className="absolute inset-0 bg-primary/5 rounded-3xl transform rotate-3" />
                <div className="relative bg-gradient-to-br from-primary/10 to-accent rounded-3xl p-12 text-center">
                  <div className="text-6xl font-bold text-primary mb-4">1000+</div>
                  <div className="text-lg text-muted-foreground">Curated Clothing Items</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-primary">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-primary-foreground sm:text-4xl">
            Ready to Find Your Style?
          </h2>
          <p className="mt-4 text-lg text-primary-foreground/80">
            Join thousands of fashion-conscious individuals who trust StyleRec.
          </p>
          <Link
            href="/register"
            className="mt-8 inline-flex items-center gap-2 bg-white text-primary px-8 py-3 rounded-lg font-semibold hover:bg-white/90 transition-colors"
          >
            Create Free Account
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
