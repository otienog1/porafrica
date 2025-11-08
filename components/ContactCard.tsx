"use client";

import React from "react";
import { Phone, Mail, Clock, MapPin } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

interface ContactCardProps {
  icon: "phone" | "email" | "clock" | "location";
  title: string;
  details: string[];
  links?: string[];
}

export function ContactCard({ icon, title, details, links }: ContactCardProps) {
  const iconMap = {
    phone: Phone,
    email: Mail,
    clock: Clock,
    location: MapPin,
  };

  const Icon = iconMap[icon];

  return (
    <Card className="border-none shadow-sm bg-gray-50">
      <CardContent className="p-6">
        <div className="flex items-start space-x-4">
          <div className="flex-shrink-0 w-12 h-12 bg-amber-600 rounded-full flex items-center justify-center">
            <Icon className="h-6 w-6 text-white" />
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-lg mb-2 text-gray-900">{title}</h3>
            <div className="space-y-1">
              {details.map((detail, index) => (
                <div key={index}>
                  {links && links[index] ? (
                    <a
                      href={links[index]}
                      className="text-gray-700 hover:text-amber-600 transition-colors"
                    >
                      {detail}
                    </a>
                  ) : (
                    <p className="text-gray-700">{detail}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}