"use client";

import React from "react";
import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MapPin } from "lucide-react";

interface DestinationCardProps {
  destination: {
    id: string;
    name: string;
    slug: string;
    shortDescription: string;
    description: string;
    highlights: string[];
    image: string;
    featured: boolean;
  };
  locale: string;
  className?: string;
}

export function DestinationCard({ destination, locale, className = "" }: DestinationCardProps) {
  return (
    <Card className={`group overflow-hidden hover:shadow-lg transition-all duration-300 ${className}`}>
      <div className="relative h-48 overflow-hidden">
        <div
          className="w-full h-full bg-cover bg-center bg-no-repeat group-hover:scale-105 transition-transform duration-300"
          style={{
            backgroundImage: `url(${destination.image})`,
          }}
        />
        <div className="absolute inset-0 bg-black bg-opacity-20 group-hover:bg-opacity-30 transition-all duration-300" />
        {destination.featured && (
          <div className="absolute top-4 left-4 bg-amber-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
            Featured
          </div>
        )}
      </div>

      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-xl">
          <MapPin className="h-5 w-5 text-amber-600" />
          {destination.name}
        </CardTitle>
        <CardDescription className="text-gray-600">
          {destination.shortDescription}
        </CardDescription>
      </CardHeader>

      <CardContent>
        <p className="text-gray-700 mb-4 line-clamp-3">
          {destination.description}
        </p>

        <div className="mb-4">
          <h4 className="font-semibold text-sm text-gray-800 mb-2">Highlights:</h4>
          <div className="flex flex-wrap gap-2">
            {destination.highlights.slice(0, 3).map((highlight, index) => (
              <span
                key={index}
                className="bg-amber-100 text-amber-800 px-2 py-1 rounded-md text-xs font-medium"
              >
                {highlight}
              </span>
            ))}
            {destination.highlights.length > 3 && (
              <span className="text-gray-500 text-xs px-2 py-1">
                +{destination.highlights.length - 3} more
              </span>
            )}
          </div>
        </div>

        <Button asChild className="w-full bg-amber-600 hover:bg-amber-700">
          <Link href={`/${locale}/destinations/${destination.slug}`}>
            Explore {destination.name}
          </Link>
        </Button>
      </CardContent>
    </Card>
  );
}