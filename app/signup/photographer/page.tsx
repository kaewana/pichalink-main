"use client";

import { useRouter } from "next/navigation";
import { useAuth } from "../../context/AuthContext";
import React from "react";

export default function PhotographerSignup() {
  const { login } = useAuth();
  const router = useRouter();
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [location, setLocation] = React.useState("");
  const [avatar, setAvatar] = React.useState("");

  const fillLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((pos) => {
        setLocation(`${pos.coords.latitude}, ${pos.coords.longitude}`);
      });
    } else {
      alert("Geolocation not supported");
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    login({
      name,
      email,
      password,
      providerType: "Photographer",
      role: "provider", // assume provider on signup
      ...(avatar && { avatarUrl: avatar }),
      ...(location && { location }),
    } as any);
    router.push("/onboarding");
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white">
      <h1 className="text-2xl font-bold mb-4">Photographer Sign Up</h1>
      <form onSubmit={handleSubmit} className="max-w-md w-full flex flex-col gap-4">
        <p className="text-sm text-blue-600">
          Already have an account? <a href="/login" className="underline">Log in</a>
        </p>
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border p-2 rounded"
          required
        />
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="border p-2 rounded"
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="border p-2 rounded"
          required
        />
        <input
          type="text"
          placeholder="Avatar image URL (optional)"
          value={avatar}
          onChange={(e) => setAvatar(e.target.value)}
          className="border p-2 rounded"
        />
        <div className="relative">
          <input
            type="text"
            placeholder="Location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="border p-2 rounded w-full"
          />
          <button
            type="button"
            onClick={fillLocation}
            className="absolute right-2 top-2 text-xs text-blue-500"
          >
            Use current
          </button>
        </div>
        <button type="submit" className="bg-[#FFD700] py-2 rounded font-medium">
          Create account
        </button>
      </form>
    </div>
  );
}
