"use client";

import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "../context/AuthContext";

export default function OnboardingPage() {
  const router = useRouter();
  const { user, updateUser } = useAuth();
  const [step, setStep] = React.useState<"role" | "service" | "details">("role");
  const [choice, setChoice] = React.useState<"customer" | "provider" | null>(null);
  const [service, setService] = React.useState<
    "Photographer" | "Videographer" | "Video Editor" | null
  >(null);
  const [avatar, setAvatar] = React.useState<string>("");
  const [description, setDescription] = React.useState<string>("");

  // always run redirects in effect (hooks must run unconditionally)
  useEffect(() => {
    if (!user) {
      router.push("/login");
    } else if (user.role === "customer") {
      router.push("/explore");
    } else if (user.role === "provider" && user.providerType) {
      router.push("/dashboard");
    }
  }, [user, router]);

  if (!user) {
    return null;
  }

  const handleRoleChoice = (c: "customer" | "provider") => {
    setChoice(c);
    updateUser({ role: c });
    if (c === "provider") {
      setStep("service");
    } else {
      // done, go to explore
      router.push("/explore");
    }
  };

  const handleServiceChoice = (s: "Photographer" | "Videographer" | "Video Editor") => {
    setService(s);
    updateUser({ providerType: s });
    // move to details step so provider can set avatar/description
    setStep("details");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-white">
      <div className="max-w-md w-full p-6 bg-white rounded-lg shadow">
        {step === "role" && (
          <>
            <h2 className="text-2xl font-bold mb-4">What kind of account?</h2>
            <div className="flex flex-col gap-4">
              <button
                onClick={() => handleRoleChoice("customer")}
                className="bg-[#FFD700] py-2 rounded font-medium"
              >
                I&apos;m a customer
              </button>
              <button
                onClick={() => handleRoleChoice("provider")}
                className="border border-gray-300 py-2 rounded font-medium"
              >
                I provide services
              </button>
            </div>
          </>
        )}
        {step === "service" && (
          <>
            <h2 className="text-2xl font-bold mb-4">What service will you offer?</h2>
            <div className="flex flex-col gap-4">
              {(["Photographer", "Videographer", "Video Editor"] as const).map(
                (s) => (
                  <button
                    key={s}
                    onClick={() => handleServiceChoice(s)}
                    className="bg-[#FFD700] py-2 rounded font-medium"
                  >
                    {s}
                  </button>
                )
              )}
            </div>
          </>
        )}
        {step === "details" && (
          <>
            <h2 className="text-2xl font-bold mb-4">Tell us about yourself</h2>
            <div className="flex flex-col gap-4">
              <input
                type="text"
                placeholder="Avatar image URL"
                value={avatar}
                onChange={(e) => setAvatar(e.target.value)}
                className="border px-3 py-2 rounded"
              />
              <textarea
                placeholder="Short description or portfolio info"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="border px-3 py-2 rounded"
              />
              <button
                onClick={() => {
                  updateUser({ avatarUrl: avatar, description });
                  router.push("/dashboard");
                }}
                className="bg-[#FFD700] py-2 rounded font-medium"
              >
                Finish
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
