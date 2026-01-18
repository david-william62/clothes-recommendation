"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { User, Shirt, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const genderOptions = [
  { value: "male", label: "Men's Fashion", icon: "👔" },
  { value: "female", label: "Women's Fashion", icon: "👗" },
  { value: "all", label: "All Styles", icon: "✨" },
];

const sizeOptions = ["XS", "S", "M", "L", "XL", "XXL"];

export default function PreferencesPage() {
  const router = useRouter();
  const { data: session, status } = useSession();
  const [isLoading, setIsLoading] = useState(false);
  const [isFetching, setIsFetching] = useState(true);
  const [step, setStep] = useState(1);
  const [preferences, setPreferences] = useState({
    gender: "",
    size: "",
  });

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
    }
  }, [status, router]);

  useEffect(() => {
    const fetchPreferences = async () => {
      try {
        const res = await fetch("/api/preferences");
        const data = await res.json();
        if (data.preference) {
          setPreferences({
            gender: data.preference.gender,
            size: data.preference.size,
          });
          setStep(2); // Show size selection if they already have preferences
        }
      } catch (error) {
        console.error("Error fetching preferences:", error);
      } finally {
        setIsFetching(false);
      }
    };

    if (session) {
      fetchPreferences();
    }
  }, [session]);

  const handleSave = async () => {
    if (!preferences.gender || !preferences.size) return;

    setIsLoading(true);
    try {
      const res = await fetch("/api/preferences", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(preferences),
      });

      if (res.ok) {
        router.push("/user/recommendations");
        router.refresh();
      }
    } catch (error) {
      console.error("Error saving preferences:", error);
    } finally {
      setIsLoading(false);
    }
  };

  if (status === "loading" || isFetching) {
    return (
      <div className="min-h-[calc(100vh-12rem)] flex items-center justify-center">
        <div className="h-8 w-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-12rem)] py-12 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Progress indicator */}
        <div className="flex items-center justify-center gap-4 mb-12">
          <div className={`flex items-center gap-2 ${step >= 1 ? "text-primary" : "text-muted-foreground"}`}>
            <div className={`flex h-8 w-8 items-center justify-center rounded-full ${step >= 1 ? "bg-primary text-primary-foreground" : "bg-muted"}`}>
              <User className="h-4 w-4" />
            </div>
            <span className="text-sm font-medium hidden sm:block">Gender</span>
          </div>
          <div className={`w-12 h-0.5 ${step >= 2 ? "bg-primary" : "bg-muted"}`} />
          <div className={`flex items-center gap-2 ${step >= 2 ? "text-primary" : "text-muted-foreground"}`}>
            <div className={`flex h-8 w-8 items-center justify-center rounded-full ${step >= 2 ? "bg-primary text-primary-foreground" : "bg-muted"}`}>
              <Shirt className="h-4 w-4" />
            </div>
            <span className="text-sm font-medium hidden sm:block">Size</span>
          </div>
        </div>

        {/* Step 1: Gender */}
        {step === 1 && (
          <div className="animate-fadeIn">
            <div className="text-center mb-8">
              <h1 className="text-3xl font-bold">What styles interest you?</h1>
              <p className="text-muted-foreground mt-2">
                Help us personalize your recommendations
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {genderOptions.map((option) => (
                <Card
                  key={option.value}
                  hover
                  className={`cursor-pointer transition-all p-6 text-center ${
                    preferences.gender === option.value
                      ? "ring-2 ring-primary border-primary"
                      : ""
                  }`}
                  onClick={() => {
                    setPreferences((prev) => ({ ...prev, gender: option.value }));
                    setTimeout(() => setStep(2), 300);
                  }}
                >
                  <div className="text-4xl mb-3">{option.icon}</div>
                  <h3 className="font-semibold">{option.label}</h3>
                  {preferences.gender === option.value && (
                    <div className="mt-2 flex justify-center">
                      <Check className="h-5 w-5 text-primary" />
                    </div>
                  )}
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Step 2: Size */}
        {step === 2 && (
          <div className="animate-fadeIn">
            <div className="text-center mb-8">
              <h1 className="text-3xl font-bold">What&apos;s your size?</h1>
              <p className="text-muted-foreground mt-2">
                We&apos;ll show you clothes available in your size
              </p>
            </div>

            <div className="grid grid-cols-3 sm:grid-cols-6 gap-3 mb-8">
              {sizeOptions.map((size) => (
                <button
                  key={size}
                  onClick={() => setPreferences((prev) => ({ ...prev, size }))}
                  className={`py-4 rounded-xl font-semibold transition-all border ${
                    preferences.size === size
                      ? "bg-primary text-primary-foreground border-primary"
                      : "bg-background hover:bg-secondary border-border"
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>

            <div className="flex gap-3">
              <Button variant="outline" onClick={() => setStep(1)} className="flex-1">
                Back
              </Button>
              <Button
                onClick={handleSave}
                isLoading={isLoading}
                disabled={!preferences.size}
                className="flex-1"
              >
                Save Preferences
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
