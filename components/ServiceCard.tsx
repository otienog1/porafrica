"use client";

import React from "react";
import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Clock, DollarSign } from "lucide-react";

interface ServiceCardProps {
  service: {
    id: string;
    name: string;
    slug: string;
    shortDescription: string;
    description: string;
    featured: string;
    price: string;
    duration: string;
    image: string;
  };
  locale: string;
  className?: string;
}

export function ServiceCard({ service, locale, className = "" }: ServiceCardProps) {
  return (
    <Card className={`group overflow-hidden hover:shadow-lg transition-all duration-300 ${className}`}>
      <div className="relative h-48 overflow-hidden">
        <div
          className="w-full h-full bg-cover bg-center bg-no-repeat group-hover:scale-105 transition-transform duration-300"
          style={{
            backgroundImage: `url(${service.image})`,
          }}
        />
        <div className="absolute inset-0 bg-black bg-opacity-20 group-hover:bg-opacity-30 transition-all duration-300" />
      </div>

      <CardHeader>
        <CardTitle className="text-xl text-amber-800">
          {service.name}
        </CardTitle>
        <CardDescription className="text-gray-600">
          {service.shortDescription}
        </CardDescription>
      </CardHeader>

      <CardContent>
        <p className="text-gray-700 mb-4 line-clamp-3">
          {service.description}
        </p>

        <div className="mb-4 p-3 bg-amber-50 rounded-lg">
          <p className="text-sm font-semibold text-amber-800 mb-1">Featured Package:</p>
          <p className="text-sm text-gray-700">{service.featured}</p>
        </div>

        <div className="flex justify-between items-center mb-4 text-sm text-gray-600">
          <div className="flex items-center gap-1">
            <Clock className="h-4 w-4" />
            <span>{service.duration}</span>
          </div>
          <div className="flex items-center gap-1">
            <DollarSign className="h-4 w-4" />
            <span className="font-semibold text-amber-700">{service.price}</span>
          </div>
        </div>

        <Button asChild className="w-full bg-amber-600 hover:bg-amber-700">
          <Link href={`/${locale}/services/${service.slug}`}>
            Learn More & Book
          </Link>
        </Button>
      </CardContent>
    </Card>
  );
}