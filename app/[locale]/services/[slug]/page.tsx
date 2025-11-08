"use client";

import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Link from 'next/link';
import { ArrowRight, Clock, Users, Star, MapPin, Calendar, Award } from 'lucide-react';
import { useParams } from 'next/navigation';
import contentData from '@/data/content.json';

export default function ServicePage() {
  const params = useParams();
  const locale = params.locale as string;
  const slug = params.slug as string;

  // Find the service by slug
  const service = contentData.services.find(s => s.slug === slug);

  if (!service) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Service Not Found</h1>
            <p className="text-lg text-gray-600 mb-8">The requested service could not be found.</p>
            <Button asChild>
              <Link href={`/${locale}/services`}>
                View All Services
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1">
        <Hero
          title={service.title}
          subtitle={service.subtitle || "Expert Safari Experience"}
          description={service.description}
          backgroundImage={service.image || "/images/services/family.jpg"}
          showCTAs={false}
        />

        {/* Service Details Section */}
        <section className="py-16 lg:py-20">
          <div className="container mx-auto px-4 max-w-6xl">
            <div className="grid lg:grid-cols-2 gap-16 items-start">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8">
                  About This Experience
                </h2>

                <div className="prose prose-lg text-gray-700 mb-8">
                  <p className="text-lg leading-relaxed">
                    {service.description}
                  </p>

                  {service.longDescription && (
                    <p className="text-lg leading-relaxed">
                      {service.longDescription}
                    </p>
                  )}
                </div>

                <div className="space-y-4 mb-8">
                  <div className="flex items-center gap-3">
                    <Clock className="h-5 w-5 text-amber-600" />
                    <span className="text-gray-700">Duration: {service.duration || "7-14 days"}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Users className="h-5 w-5 text-amber-600" />
                    <span className="text-gray-700">Group Size: {service.groupSize || "2-8 people"}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <MapPin className="h-5 w-5 text-amber-600" />
                    <span className="text-gray-700">Destinations: {service.destinations || "Kenya, Tanzania"}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Star className="h-5 w-5 text-amber-600" />
                    <span className="text-gray-700">Difficulty: {service.difficulty || "Easy to Moderate"}</span>
                  </div>
                </div>

                <Button asChild size="lg" className="bg-amber-600 hover:bg-amber-700">
                  <Link href={`/${locale}/contact`}>
                    Get Custom Quote
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>

              <div className="space-y-8">
                {/* Package Highlights */}
                <Card className="border-none shadow-lg">
                  <CardHeader>
                    <CardTitle className="text-2xl text-gray-900">Package Highlights</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex items-start gap-3">
                        <Award className="h-5 w-5 text-amber-600 mt-0.5" />
                        <span className="text-gray-700">Expert bilingual guide (English & Spanish)</span>
                      </div>
                      <div className="flex items-start gap-3">
                        <MapPin className="h-5 w-5 text-amber-600 mt-0.5" />
                        <span className="text-gray-700">Carefully selected accommodations</span>
                      </div>
                      <div className="flex items-start gap-3">
                        <Users className="h-5 w-5 text-amber-600 mt-0.5" />
                        <span className="text-gray-700">Small group or private options</span>
                      </div>
                      <div className="flex items-start gap-3">
                        <Calendar className="h-5 w-5 text-amber-600 mt-0.5" />
                        <span className="text-gray-700">Flexible departure dates</span>
                      </div>
                      <div className="flex items-start gap-3">
                        <Star className="h-5 w-5 text-amber-600 mt-0.5" />
                        <span className="text-gray-700">All meals and activities included</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Pricing Card */}
                <Card className="border-none shadow-lg bg-amber-50">
                  <CardHeader>
                    <CardTitle className="text-2xl text-gray-900">Starting From</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-center">
                      <div className="text-4xl font-bold text-amber-600 mb-2">
                        ${service.price || "2,500"}
                      </div>
                      <div className="text-gray-600 mb-4">per person</div>
                      <div className="text-sm text-gray-500 mb-6">
                        * Price varies by season, group size, and accommodation level
                      </div>
                      <Button asChild className="w-full bg-amber-600 hover:bg-amber-700">
                        <Link href={`/${locale}/contact`}>
                          Request Detailed Quote
                        </Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Sample Itinerary Section */}
        <section className="py-16 lg:py-20 bg-gray-50">
          <div className="container mx-auto px-4 max-w-4xl">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Sample Itinerary
              </h2>
              <p className="text-lg text-gray-700">
                Every safari is customized to your preferences. Here's a sample of what you might experience.
              </p>
            </div>

            <div className="space-y-6">
              <Card className="border-none shadow-md">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 bg-amber-600 rounded-full flex items-center justify-center text-white font-bold">
                      1
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">Arrival in Nairobi</h3>
                      <p className="text-gray-700">
                        Welcome to Kenya! Transfer to your hotel and safari briefing with Larry "El Rey".
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-none shadow-md">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 bg-amber-600 rounded-full flex items-center justify-center text-white font-bold">
                      2
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">Maasai Mara National Reserve</h3>
                      <p className="text-gray-700">
                        Experience the world-famous Great Migration and search for the Big Five.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-none shadow-md">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 bg-amber-600 rounded-full flex items-center justify-center text-white font-bold">
                      3
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">Cultural Experience</h3>
                      <p className="text-gray-700">
                        Visit a Maasai village and learn about traditional culture and conservation efforts.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="text-center mt-12">
              <Button asChild variant="outline" size="lg">
                <Link href={`/${locale}/contact`}>
                  View Complete Itinerary
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 lg:py-20 bg-amber-600 text-white">
          <div className="container mx-auto px-4 text-center max-w-4xl">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Experience East Africa?
            </h2>
            <p className="text-lg mb-8 max-w-2xl mx-auto">
              Let our expert team create a personalized safari experience that exceeds your expectations.
              Contact us today for a custom quote.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" variant="outline" className="border-white text-amber-600 bg-white hover:bg-gray-100">
                <Link href={`/${locale}/contact`}>
                  Get Custom Quote
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                <Link href={`/${locale}/services`}>
                  View All Services
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}