import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { Footer } from '@/components/Footer';
import { DestinationCard } from '@/components/DestinationCard';
import { ServiceCard } from '@/components/ServiceCard';
import { TestimonialCard } from '@/components/TestimonialCard';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight, CheckCircle, Users, Award, Globe } from 'lucide-react';
import contentData from '@/data/content.json';

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const featuredDestinations = contentData.destinations.filter(dest => dest.featured);
  const featuredServices = contentData.services.slice(0, 3);
  const testimonials = contentData.testimonials;

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1">
        {/* Hero Section */}
        <Hero />

        {/* About Section */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                  Born from passion, built on expertise
                </h2>
                <p className="text-lg text-gray-700 mb-6">
                  Since 2008, Por Africa Safaris has been East Africa's premier bilingual safari specialist,
                  bridging cultures and connecting adventurers with the continent's most spectacular wildlife experiences.
                </p>
                <p className="text-lg text-gray-700 mb-8">
                  We are more than a safari company – we are travel designers committed to creating journeys
                  that connect people with nature, culture, and community while supporting conservation efforts
                  and local communities across Kenya, Tanzania, Rwanda, Uganda, and Zanzibar.
                </p>

                <div className="grid grid-cols-2 gap-6 mb-8">
                  <div className="flex items-center gap-3">
                    <CheckCircle className="h-6 w-6 text-amber-600" />
                    <span className="font-semibold">15+ Years Experience</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Globe className="h-6 w-6 text-amber-600" />
                    <span className="font-semibold">Bilingual Expertise</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Users className="h-6 w-6 text-amber-600" />
                    <span className="font-semibold">500+ Happy Clients</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Award className="h-6 w-6 text-amber-600" />
                    <span className="font-semibold">KATO Certified</span>
                  </div>
                </div>

                <Button asChild size="lg" className="bg-amber-600 hover:bg-amber-700">
                  <Link href={`/${locale}/about`}>
                    Meet Our Expert Guide
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>

              <div className="relative">
                <div
                  className="aspect-[4/5] rounded-lg bg-cover bg-center"
                  style={{
                    backgroundImage: `url('/images/about/larry-guide.jpg')`,
                  }}
                />
                <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-lg shadow-lg">
                  <p className="text-2xl font-bold text-amber-600">Larry "El Rey"</p>
                  <p className="text-gray-600">Your Expert Guide</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Safari Experiences Crafted Just for You
              </h2>
              <p className="text-xl text-gray-700 max-w-3xl mx-auto">
                From family adventures to luxury escapes, we create unforgettable journeys
                that connect you with Africa's most spectacular wildlife and cultures.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
              {featuredServices.map((service) => (
                <ServiceCard
                  key={service.id}
                  service={service}
                  locale={locale}
                />
              ))}
            </div>

            <div className="text-center">
              <Button asChild variant="outline" size="lg">
                <Link href={`/${locale}/services`}>
                  View All Safari Packages
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Destinations Section */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 items-center mb-12">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                  Discover Eastern Africa
                </h2>
                <p className="text-lg text-gray-700 mb-6">
                  Kenya is home to the world-famous Maasai Mara, where the awe-inspiring Great Wildebeest
                  Migration takes center stage each year. Explore Amboseli, renowned for its large-tusked
                  elephants and stunning views of Mount Kilimanjaro.
                </p>
                <p className="text-lg text-gray-700 mb-8">
                  From the vast plains of the Maasai Mara to Tanzania's Serengeti, Rwanda's mountain gorillas,
                  and the pristine beaches of Zanzibar - we craft journeys to Africa's most iconic destinations.
                </p>

                <Button asChild size="lg" className="bg-amber-600 hover:bg-amber-700">
                  <Link href={`/${locale}/destinations`}>
                    Explore All Destinations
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

            <div className="grid md:grid-cols-2 gap-8">
              {featuredDestinations.map((destination) => (
                <DestinationCard
                  key={destination.id}
                  destination={destination}
                  locale={locale}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                What Our Travelers Say
              </h2>
              <p className="text-xl text-gray-700">
                Discover why travelers choose Por Africa Safaris for their African adventures
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {testimonials.map((testimonial) => (
                <TestimonialCard
                  key={testimonial.id}
                  testimonial={testimonial}
                />
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-amber-600 text-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready for Your African Adventure?
            </h2>
            <p className="text-xl mb-8 max-w-3xl mx-auto">
              Let us craft your perfect African adventure with our 15+ years of expertise
              in bilingual safari planning across Eastern Africa.
            </p>
            <Button asChild size="lg" variant="outline" className="border-white text-amber-600 bg-white hover:bg-gray-100">
              <Link href={`/${locale}/contact`}>
                Start Planning Your Journey
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
