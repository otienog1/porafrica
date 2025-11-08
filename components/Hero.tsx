"use client";

import React from "react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useParams } from "next/navigation";

interface HeroProps {
  title?: string;
  subtitle?: string;
  description?: string;
  backgroundImage?: string;
  className?: string;
  showCTAs?: boolean;
}

export function Hero({
  title = "Discover East Africa's Hidden Treasures",
  subtitle = "Authentic safaris in Spanish and English with Kenya's most experienced bilingual guide",
  description = "Experience the thundering hooves of the Great Migration, the gentle giants of Rwanda's mountains, and the crystal waters of Zanzibar—all guided by Larry 'El Rey' Mwanzia, East Africa's premier bilingual safari expert with over 15 years of transforming dreams into unforgettable adventures.",
  backgroundImage = "/images/hero/safari-landscape.jpg",
  className = "",
  showCTAs = true
}: HeroProps) {
  const params = useParams();
  const locale = params.locale as string;

  return (
    <section
      className={`relative bg-amber-800 text-white py-24 md:py-32 lg:h-[70vh] lg:min-h-[500px] lg:py-0 lg:flex lg:items-center ${className}`}
      aria-label="Hero section"
    >
      {backgroundImage && (
        <div className="absolute inset-0">
          <div
            className="w-full h-full bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage: `url(${backgroundImage})`,
            }}
          />
          <div className="absolute inset-0 bg-black bg-opacity-50" />
        </div>
      )}

      <div className="relative container mx-auto px-4 z-10">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
            {title}
          </h1>

          {subtitle && (
            <h2 className="text-xl md:text-2xl mb-8 text-amber-100 font-medium">
              {subtitle}
            </h2>
          )}

          <p className="text-lg md:text-xl leading-relaxed text-gray-100 max-w-3xl mx-auto mb-10">
            {description}
          </p>

          {showCTAs && (
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button
                size="lg"
                className="bg-amber-600 hover:bg-amber-700 text-white px-8 py-3 text-lg font-semibold"
                asChild
              >
                <Link href={`/${locale}/contact`}>
                  Start Planning Your Dream Safari
                </Link>
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="border-2 border-white text-white hover:bg-white hover:text-amber-800 px-8 py-3 text-lg font-semibold"
                asChild
              >
                <Link href={`/${locale}/about`}>
                  Meet Our Expert Guide
                </Link>
              </Button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}