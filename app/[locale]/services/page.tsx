"use client";

import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { Footer } from '@/components/Footer';
import { ServiceCard } from '@/components/ServiceCard';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight, Clock, Users, Star, Award } from 'lucide-react';
import { useParams } from 'next/navigation';
import contentData from '@/data/content.json';

export default function ServicesPage() {
  const params = useParams();
  const locale = params.locale as string;

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1">
        <Hero
          title="Our Safari Services"
          subtitle="East African Safari Excellence"
          description="With over 15 years of expertise, we specialize in creating unforgettable journeys across East Africa. From family adventures to luxury escapes, bilingual guidance in English and Spanish."
          backgroundImage="/images/services/family.jpg"
          showCTAs={false}
        />

        {/* Introduction Section */}
        <section className="py-16 lg:py-20 bg-gray-50">
          <div className="container mx-auto px-4 max-w-4xl text-center">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-8 text-gray-900">
              Precision, Purpose & Passion
            </h2>
            <p className="text-lg lg:text-xl text-gray-700 leading-relaxed mb-8">
              Whether you dream of tracking the Big Five, experiencing cultural immersion with Maasai communities, or planning a romantic escape to Zanzibar, we make it happen with expertise and bilingual guidance.
            </p>
            <div className="w-16 h-1 bg-amber-600 mx-auto"></div>
          </div>
        </section>

        {/* Services Grid */}
        <section className="py-16 lg:py-24">
          <div className="container mx-auto px-4 max-w-7xl">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-900">
                Our Safari Services
              </h2>
              <p className="text-lg text-gray-700 max-w-3xl mx-auto">
                Comprehensive safari and travel solutions designed to showcase the best of East Africa while creating meaningful, transformative experiences for every traveler.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {contentData.services.map((service) => (
                <ServiceCard
                  key={service.id}
                  service={service}
                  locale={locale}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Why Choose Us Section */}
        <section className="py-16 lg:py-24 bg-gray-50">
          <div className="container mx-auto px-4 max-w-6xl">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold mb-8 text-gray-900">
                  Why Choose Por Africa Safaris?
                </h2>
                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0 w-8 h-8 bg-amber-600 rounded-full flex items-center justify-center">
                      <span className="text-white font-bold text-sm">15</span>
                    </div>
                    <div>
                      <h3 className="text-lg mb-2 text-gray-900 font-semibold">Years of Excellence</h3>
                      <p className="text-gray-700">15+ years of excellence in East African safari planning with deep local knowledge and expertise.</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0 w-8 h-8 bg-amber-600 rounded-full flex items-center justify-center">
                      <Users className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <h3 className="text-lg mb-2 text-gray-900 font-semibold">Bilingual Excellence</h3>
                      <p className="text-gray-700">Professional guidance in both English and Spanish, making your African adventure accessible and meaningful.</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0 w-8 h-8 bg-amber-600 rounded-full flex items-center justify-center">
                      <Star className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <h3 className="text-lg mb-2 text-gray-900 font-semibold">Tailor-Made Safaris</h3>
                      <p className="text-gray-700">Bespoke itineraries designed around your interests, preferences, and budget for individuals, families, and groups.</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0 w-8 h-8 bg-amber-600 rounded-full flex items-center justify-center">
                      <Award className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <h3 className="text-lg mb-2 text-gray-900 font-semibold">KATO Certified</h3>
                      <p className="text-gray-700">Certified by Kenya Association of Tour Operators, ensuring professional standards and responsible tourism practices.</p>
                    </div>
                  </div>
                </div>
              </div>
              <div>
                <div className="relative aspect-[4/3] bg-gray-200 overflow-hidden rounded-lg">
                  <div
                    className="w-full h-full bg-cover bg-center"
                    style={{
                      backgroundImage: `url('/images/about/larry-guide.jpg')`,
                    }}
                  />
                </div>
                <div className="mt-6 p-6 bg-amber-50 rounded-lg">
                  <h4 className="font-bold text-lg mb-3 text-gray-900">Meet Larry "El Rey"</h4>
                  <p className="text-gray-700 mb-4">
                    Your expert bilingual guide with over 15 years of experience in East Africa. Larry leads our team with passion, knowledge, and commitment to creating unforgettable safari experiences.
                  </p>
                  <Button asChild variant="outline" size="sm">
                    <Link href={`/${locale}/about`}>
                      Learn More About Our Team
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Packages */}
        <section className="py-16 lg:py-20">
          <div className="container mx-auto px-4 max-w-6xl">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-900">
                Popular Safari Packages
              </h2>
              <p className="text-lg text-gray-700 max-w-3xl mx-auto">
                Discover our most popular safari packages, each designed to showcase the best of East Africa's wildlife, culture, and natural beauty.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                <div
                  className="h-48 bg-cover bg-center"
                  style={{
                    backgroundImage: `url('/images/services/family.jpg')`,
                  }}
                />
                <div className="p-6">
                  <h3 className="font-bold text-xl mb-3 text-gray-900">Kenya Family Discovery</h3>
                  <p className="text-gray-700 mb-4">7 days exploring the Maasai Mara and Lake Nakuru with educational wildlife encounters perfect for all ages.</p>
                  <div className="flex items-center gap-4 text-sm text-gray-600 mb-4">
                    <div className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      <span>7 days</span>
                    </div>
                    <div className="font-semibold text-amber-700">From $2,500 per person</div>
                  </div>
                  <Button asChild className="w-full bg-amber-600 hover:bg-amber-700">
                    <Link href={`/${locale}/contact`}>
                      Learn More & Book
                    </Link>
                  </Button>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                <div
                  className="h-48 bg-cover bg-center"
                  style={{
                    backgroundImage: `url('/images/services/romantic.jpg')`,
                  }}
                />
                <div className="p-6">
                  <h3 className="font-bold text-xl mb-3 text-gray-900">Romantic Kenya & Zanzibar</h3>
                  <p className="text-gray-700 mb-4">10 days combining safari adventure with an Indian Ocean paradise, perfect for honeymoons and couples.</p>
                  <div className="flex items-center gap-4 text-sm text-gray-600 mb-4">
                    <div className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      <span>10 days</span>
                    </div>
                    <div className="font-semibold text-amber-700">From $4,500 per couple</div>
                  </div>
                  <Button asChild className="w-full bg-amber-600 hover:bg-amber-700">
                    <Link href={`/${locale}/contact`}>
                      Learn More & Book
                    </Link>
                  </Button>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                <div
                  className="h-48 bg-cover bg-center"
                  style={{
                    backgroundImage: `url('/images/services/luxury.jpg')`,
                  }}
                />
                <div className="p-6">
                  <h3 className="font-bold text-xl mb-3 text-gray-900">East Africa Grand Tour</h3>
                  <p className="text-gray-700 mb-4">14 days across Kenya, Tanzania, and Rwanda with premium accommodations and exclusive experiences.</p>
                  <div className="flex items-center gap-4 text-sm text-gray-600 mb-4">
                    <div className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      <span>14 days</span>
                    </div>
                    <div className="font-semibold text-amber-700">From $8,000 per person</div>
                  </div>
                  <Button asChild className="w-full bg-amber-600 hover:bg-amber-700">
                    <Link href={`/${locale}/contact`}>
                      Learn More & Book
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Service Guarantee */}
        <section className="py-16 bg-amber-50">
          <div className="container mx-auto px-4 max-w-4xl text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-8 text-gray-900">
              Our Service Promise
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-amber-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Star className="h-8 w-8 text-white" />
                </div>
                <h3 className="font-bold text-lg mb-3">Personalized Service</h3>
                <p className="text-gray-700">Every safari is tailored to your interests, budget, and dreams, ensuring a unique and memorable experience.</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-amber-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="h-8 w-8 text-white" />
                </div>
                <h3 className="font-bold text-lg mb-3">Expert Guidance</h3>
                <p className="text-gray-700">Bilingual expertise in English and Spanish with deep knowledge of East African wildlife and culture.</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-amber-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="h-8 w-8 text-white" />
                </div>
                <h3 className="font-bold text-lg mb-3">Responsible Tourism</h3>
                <p className="text-gray-700">Supporting conservation efforts and local communities through sustainable and responsible travel practices.</p>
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
              Ready to Create Your East African Experience?
            </h2>
            <p className="text-lg lg:text-xl text-white/90 mb-12 max-w-2xl mx-auto leading-relaxed">
              Our team of safari specialists is ready to craft your perfect East African adventure. Let's turn your vision into an unforgettable experience with bilingual guidance and local expertise.
            </p>

            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Button asChild size="lg" className="bg-amber-600 hover:bg-amber-700 text-lg h-14 px-8">
                <Link href={`/${locale}/contact`}>
                  Start Planning Your Safari
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-gray-800 text-lg h-14 px-8">
                <Link href={`/${locale}/destinations`}>
                  Explore Destinations
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>

            {/* Trust Indicators */}
            <div className="mt-16 pt-8 border-t border-white/20">
              <p className="text-white/80 text-sm mb-4">East African safari specialists for over 15 years</p>
              <div className="flex justify-center items-center space-x-8 text-white/60 text-xs">
                <span>KATO Certified</span>
                <span>•</span>
                <span>Bilingual Excellence</span>
                <span>•</span>
                <span>500+ Happy Travelers</span>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}