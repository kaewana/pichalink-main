"use client";

import React, { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { useAuth } from "../../context/AuthContext";
import { recordView, addInboxMessage, getViews, getInbox } from "../../utils/providerStorage";

interface Provider {
  id: number;
  name: string;
  location: string;
  profession: string;
  rating: string;
  price: string;
  description?: string;
  avatarUrl?: string;
}

const providers: Provider[] = [
  { id: 1, name: "Alex Mwangi", location: "Westlands", profession: "Photographer", rating: "4.8", price: "KES 3,000/hr", description: "Passionate street photographer capturing everyday life.", avatarUrl: "https://via.placeholder.com/150" },
  { id: 2, name: "Sarah Kimani", location: "Kileleshwa", profession: "Videographer", rating: "4.7", price: "KES 2,500/hr", description: "Wedding and event videographer with a cinematic touch.", avatarUrl: "https://via.placeholder.com/150" },
  { id: 3, name: "John Kamau", location: "CBD", profession: "Video Editor", rating: "4.9", price: "KES 4,000/hr", description: "Creative video editor specializing in short films.", avatarUrl: "https://via.placeholder.com/150" },
  { id: 4, name: "Amina Yusuf", location: "Mombasa", profession: "Videographer", rating: "4.6", price: "KES 2,200/hr", description: "Documentary videographer exploring coastal stories.", avatarUrl: "https://via.placeholder.com/150" },
  { id: 5, name: "Brian Otieno", location: "Nairobi", profession: "Video Editor", rating: "4.8", price: "KES 3,200/hr", description: "Experienced editor for corporate videos.", avatarUrl: "https://via.placeholder.com/150" },
  { id: 6, name: "Mercy Njeri", location: "Kisumu", profession: "Wedding Photographer", rating: "4.9", price: "KES 5,000/hr", description: "Capturing love stories across Kenya.", avatarUrl: "https://via.placeholder.com/150" },
];

export default function ProviderProfile({ params }: { params: { id: string } }) {
  const { user } = useAuth();
  const id = parseInt(params.id, 10);
  const provider = providers.find((p) => p.id === id);

  // record view when profile loads
  useEffect(() => {
    if (provider) {
      recordView(provider.id);
    }
  }, [provider]);

  const viewCount = provider ? getViews(provider.id) : 0;
  const inboxCount = provider ? getInbox(provider.id).length : 0;
  const isOwner = user?.role === "provider" && user.name === provider.name;

  if (!provider) {
    return <p>Provider not found</p>;
  }

  const handleContact = () => {
    if (!user) {
      // ask to login
      if (confirm("You must be logged in to contact. Go to login?")) {
        window.location.href = "/login";
      }
      return;
    }
    const text = prompt("Enter your message to the provider:");
    if (text) {
      addInboxMessage(provider.id, {
        clientName: user.name,
        clientEmail: user.email,
        text,
        timestamp: Date.now(),
      });
      alert("Message sent!");
    }
  };

  return (
    <div className="min-h-screen bg-white p-8">
      <nav className="mb-4 flex items-center space-x-4">
        <Link href="/explore" className="text-lg">← Back</Link>
        <span className="text-gray-500">/</span>
        <Link href="/">Home</Link> / <Link href="/explore">Explore</Link> / {provider.name}
      </nav>
      <div className="max-w-xl mx-auto">
        {/* header with avatar and info */}
        <div className="flex items-center space-x-6 mb-6">
          {provider.avatarUrl && (
            <Image
              src={provider.avatarUrl}
              alt={provider.name}
              className="w-24 h-24 rounded-full object-cover"
              width={96}
              height={96}
            />
          )}
          <div>
            <h1 className="text-2xl font-bold">{provider.name}</h1>
            <p className="text-gray-600">{provider.profession}</p>
            <p className="text-gray-600 text-sm">{provider.location}</p>
          </div>
        </div>

        {/* stats row similar to IG */}
        <div className="flex justify-between text-center mb-6">
          <div>
            <span className="font-bold block">{viewCount}</span>
            <span className="text-xs text-gray-500">Views</span>
          </div>
          <div>
            <span className="font-bold block">{inboxCount}</span>
            <span className="text-xs text-gray-500">Messages</span>
          </div>
          {!isOwner && (
            <button
              onClick={handleContact}
              className="bg-[#FFD700] py-1 px-3 rounded text-sm font-medium"
            >
              {user ? "Message" : "Contact"}
            </button>
          )}
        </div>

        {provider.description && (
          <p className="mb-6 text-gray-700">{provider.description}</p>
        )}

        {isOwner && (
          <Link href="/dashboard" className="text-sm text-blue-500 underline mb-4 block">
            Edit profile
          </Link>
        )}

        {/* portfolio grid placeholder */}
        <div className="mt-8 grid grid-cols-3 gap-2">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="bg-gray-200 h-24" />
          ))}
        </div>
      </div>
    </div>
  );
}
