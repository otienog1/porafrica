"use client";

import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Star } from "lucide-react";

interface TestimonialCardProps {
  testimonial: {
    id: number;
    name: string;
    location: string;
    text: string;
    rating: number;
    trip: string;
    date: string;
  };
  className?: string;
}

export function TestimonialCard({ testimonial, className = "" }: TestimonialCardProps) {
  return (
    <Card className={`h-full ${className}`}>
      <CardContent className="p-6">
        <div className="flex items-center mb-4">
          {[...Array(testimonial.rating)].map((_, index) => (
            <Star
              key={index}
              className="h-5 w-5 fill-amber-400 text-amber-400"
            />
          ))}
        </div>

        <blockquote className="text-gray-700 mb-6 italic">
          "{testimonial.text}"
        </blockquote>

        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-amber-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
            {testimonial.name.charAt(0)}
          </div>
          <div>
            <p className="font-semibold text-gray-900">{testimonial.name}</p>
            <p className="text-sm text-gray-600">{testimonial.location}</p>
            <p className="text-sm text-amber-700 font-medium">{testimonial.trip}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}