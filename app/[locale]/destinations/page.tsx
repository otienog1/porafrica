"use client";

import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { Footer } from '@/components/Footer';
import { DestinationCard } from '@/components/DestinationCard';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { useParams } from 'next/navigation';
import contentData from '@/data/content.json';

export default function DestinationsPage() {
  const params = useParams();
  const locale = params.locale as string;
  const [selectedFilter, setSelectedFilter] = useState('all');

  // Filter destinations based on selection
  const filteredDestinations = selectedFilter === 'all'
    ? contentData.destinations
    : contentData.destinations.filter(dest => {
        if (selectedFilter === 'eastern') {
          return ['kenya', 'tanzania', 'rwanda', 'uganda'].includes(dest.slug);
        } else if (selectedFilter === 'beaches') {
          return dest.slug === 'zanzibar';
        }
        return true;
      });

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1">
        <Hero
          title="East African Destinations"
          subtitle="Discover Africa's Most Incredible Places"
          description="From the vast savannas of Kenya to the pristine beaches of Zanzibar, explore destinations that will leave you breathless."
          backgroundImage="/images/destinations/kenya-wildlife.jpg"
          showCTAs={false}
        />

        {/* Introduction Section */}
        <section className="py-16 lg:py-20 bg-gray-50">
          <div className="container mx-auto px-4 max-w-4xl text-center">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-8 text-gray-900">
              Where East Africa Calls to the Soul
            </h2>
            <p className="text-lg lg:text-xl text-gray-700 leading-relaxed mb-8">
              Each destination in East Africa tells a story that transcends the ordinary. From the thundering hooves of the Great Migration to the gentle whispers of mountain gorillas, every journey becomes a chapter in your personal narrative of discovery.
            </p>
            <div className="w-16 h-1 bg-amber-600 mx-auto"></div>
          </div>
        </section>

        {/* Filter Navigation */}
        <section className="py-8 bg-white sticky top-20 z-40 border-b border-gray-200">
          <div className="container mx-auto px-4">
            <div className="flex flex-wrap justify-center gap-2">
              <button
                onClick={() => setSelectedFilter('all')}
                className={`px-8 py-3 rounded-full text-sm transition-all duration-300 ${
                  selectedFilter === 'all'
                    ? 'bg-amber-600 text-white shadow-md'
                    : 'bg-gray-50 text-gray-600 hover:bg-amber-50 hover:text-gray-800'
                }`}
              >
                All Destinations
              </button>
              <button
                onClick={() => setSelectedFilter('eastern')}
                className={`px-8 py-3 rounded-full text-sm transition-all duration-300 ${
                  selectedFilter === 'eastern'
                    ? 'bg-amber-600 text-white shadow-md'
                    : 'bg-gray-50 text-gray-600 hover:bg-amber-50 hover:text-gray-800'
                }`}
              >
                Safari Destinations
              </button>
              <button
                onClick={() => setSelectedFilter('beaches')}
                className={`px-8 py-3 rounded-full text-sm transition-all duration-300 ${
                  selectedFilter === 'beaches'
                    ? 'bg-amber-600 text-white shadow-md'
                    : 'bg-gray-50 text-gray-600 hover:bg-amber-50 hover:text-gray-800'
                }`}
              >
                Beach Destinations
              </button>
            </div>
          </div>
        </section>

        {/* Destinations Grid */}
        <section className="py-16 lg:py-24">
          <div className="container mx-auto px-4 max-w-7xl">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-900">
                {selectedFilter === 'all' ? 'All East African Destinations' :
                 selectedFilter === 'eastern' ? 'Safari Destinations' :
                 'Beach Paradise Destinations'}
              </h2>
              <p className="text-lg text-gray-700 max-w-3xl mx-auto">
                {selectedFilter === 'all' ? 'Discover the incredible diversity of East African destinations, from iconic wildlife safaris to pristine beaches.' :
                 selectedFilter === 'eastern' ? 'Experience the wildlife-rich destinations of East Africa, each offering unique encounters with nature.' :
                 'Relax on the pristine beaches of the Indian Ocean after your safari adventure.'}
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredDestinations.map((destination) => (
                <DestinationCard
                  key={destination.id}
                  destination={destination}
                  locale={locale}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Kenya Spotlight Section */}
        <section className="py-16 lg:py-20 bg-gray-50">
          <div className="container mx-auto px-4 max-w-6xl">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-900">
                  Kenya: The Heart of Safari Adventure
                </h2>
                <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                  Kenya is home to the world-famous Maasai Mara, where the awe-inspiring Great Wildebeest Migration takes center stage each year. Explore Amboseli, renowned for its large-tusked elephants and stunning views of Mount Kilimanjaro.
                </p>
                <p className="text-lg text-gray-700 mb-8 leading-relaxed">
                  From the vast plains of the Maasai Mara to Lake Nakuru's flamingo spectacles, Kenya offers diverse wildlife experiences that have made it the quintessential safari destination.
                </p>

                <div className="space-y-4 mb-8">
                  <div className="flex items-start space-x-3">
                    <div className="flex-shrink-0 w-2 h-2 bg-amber-600 rounded-full mt-3"></div>
                    <p className="text-gray-700">Witness the Great Migration in Maasai Mara</p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="flex-shrink-0 w-2 h-2 bg-amber-600 rounded-full mt-3"></div>
                    <p className="text-gray-700">See large-tusked elephants in Amboseli</p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="flex-shrink-0 w-2 h-2 bg-amber-600 rounded-full mt-3"></div>
                    <p className="text-gray-700">Experience flamingo spectacles at Lake Nakuru</p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="flex-shrink-0 w-2 h-2 bg-amber-600 rounded-full mt-3"></div>
                    <p className="text-gray-700">Explore red elephants in Tsavo National Parks</p>
                  </div>
                </div>

                <Button asChild size="lg" className="bg-amber-600 hover:bg-amber-700">
                  <Link href={`/${locale}/destinations/kenya`}>
                    Explore Kenya
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div
                  className="aspect-square rounded-lg bg-cover bg-center"
                  style={{
                    backgroundImage: `url('/images/destinations/kenya-wildlife.jpg')`,
                  }}
                />
                <div
                  className="aspect-square rounded-lg bg-cover bg-center"
                  style={{
                    backgroundImage: `url('/images/destinations/tanzania-landscape.jpg')`,
                  }}
                />
                <div
                  className="aspect-square rounded-lg bg-cover bg-center"
                  style={{
                    backgroundImage: `url('/images/destinations/rwanda-gorillas.jpg')`,
                  }}
                />
                <div
                  className="aspect-square rounded-lg bg-cover bg-center"
                  style={{
                    backgroundImage: `url('/images/destinations/zanzibar-beach.jpg')`,
                  }}
                />
              </div>
            </div>
          </div>
        </section>

        {/* Planning Section */}
        <section className="py-16 lg:py-20">
          <div className="container mx-auto px-4 max-w-6xl">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="order-2 lg:order-1">
                <div className="grid grid-cols-2 gap-4">
                  <div
                    className="aspect-[3/4] rounded-lg bg-cover bg-center"
                    style={{
                      backgroundImage: `url('/images/destinations/kenya-wildlife.jpg')`,
                    }}
                  />
                  <div className="space-y-4">
                    <div
                      className="aspect-square rounded-lg bg-cover bg-center"
                      style={{
                        backgroundImage: `url('/images/destinations/tanzania-landscape.jpg')`,
                      }}
                    />
                    <div
                      className="aspect-square rounded-lg bg-cover bg-center"
                      style={{
                        backgroundImage: `url('/images/destinations/rwanda-gorillas.jpg')`,
                      }}
                    />
                  </div>
                </div>
              </div>

              <div className="order-1 lg:order-2">
                <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-900">
                  Planning Your East African Adventure?
                </h2>
                <p className="text-lg text-gray-700 mb-8 leading-relaxed">
                  Our expert guide Larry "El Rey" has over 15 years of experience across East Africa. We'll help you choose the perfect destinations, plan your itinerary in English or Spanish, and ensure every moment of your journey is unforgettable.
                </p>
                <div className="space-y-4 mb-8">
                  <div className="flex items-start space-x-3">
                    <div className="flex-shrink-0 w-2 h-2 bg-amber-600 rounded-full mt-3"></div>
                    <p className="text-gray-700">Expert destination recommendations based on your interests</p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="flex-shrink-0 w-2 h-2 bg-amber-600 rounded-full mt-3"></div>
                    <p className="text-gray-700">Custom itinerary planning with optimal timing</p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="flex-shrink-0 w-2 h-2 bg-amber-600 rounded-full mt-3"></div>
                    <p className="text-gray-700">Bilingual guidance in English and Spanish</p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="flex-shrink-0 w-2 h-2 bg-amber-600 rounded-full mt-3"></div>
                    <p className="text-gray-700">Support for conservation and local communities</p>
                  </div>
                </div>
                <Button asChild size="lg" className="bg-amber-600 hover:bg-amber-700">
                  <Link href={`/${locale}/contact`}>
                    Get Personal Recommendations
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="relative py-24 lg:py-32 overflow-hidden">
          <div className="absolute inset-0 z-0">
            <div
              className="w-full h-full bg-cover bg-center"
              style={{
                backgroundImage: `url('/images/destinations/kenya-wildlife.jpg')`,
              }}
            />
            <div className="absolute inset-0 bg-black/60"></div>
          </div>

          <div className="relative z-10 container mx-auto px-4 text-center max-w-4xl">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-8 text-white">
              Your East African Story Awaits
            </h2>
            <p className="text-lg lg:text-xl text-white/90 mb-12 max-w-2xl mx-auto leading-relaxed">
              Let us craft a journey that transcends the ordinary. From the thundering wildebeest migration to intimate cultural encounters, your personalized East African adventure begins with a single conversation.
            </p>

            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Button asChild size="lg" className="bg-amber-600 hover:bg-amber-700 text-lg h-14 px-8">
                <Link href={`/${locale}/contact`}>
                  Begin Your Journey
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-gray-800 text-lg h-14 px-8">
                <Link href={`/${locale}/services`}>
                  Discover Our Services
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>

            {/* Trust Indicators */}
            <div className="mt-16 pt-8 border-t border-white/20">
              <p className="text-white/80 text-sm mb-4">Trusted by travelers for over 15 years</p>
              <div className="flex justify-center items-center space-x-8 text-white/60 text-xs">
                <span>KATO Certified</span>
                <span>•</span>
                <span>Bilingual Excellence</span>
                <span>•</span>
                <span>Conservation Focused</span>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}