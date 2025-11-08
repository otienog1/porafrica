"use client";

import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { Footer } from '@/components/Footer';
import { ContactForm } from '@/components/ContactForm';
import { ContactCard } from '@/components/ContactCard';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { useParams } from 'next/navigation';


export default function ContactPage() {
  const params = useParams();
  const locale = params.locale as string;

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1">
        <Hero
          title="Get in Touch"
          subtitle="Your Safari Specialist is Here to Help"
          description="Have questions? Need a custom itinerary? Larry 'El Rey' and our team are here to help you plan a seamless, unforgettable East African adventure."
          backgroundImage="/images/about/larry-guide.jpg"
          showCTAs={false}
        />

        <section className="py-16 lg:py-24">
          <div className="container mx-auto px-4 max-w-7xl">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
              <div>
                <h2 className="text-3xl lg:text-4xl font-bold mb-8 text-gray-900">
                  Contact Information
                </h2>

                <div className="space-y-6 mb-8">
                  <ContactCard
                    icon="phone"
                    title="Call Us"
                    details={[
                      "+254 722 708 513",
                      "+254 412 241 944",
                    ]}
                    links={[
                      "tel:+254722708513",
                      "tel:+254412241944",
                    ]}
                  />

                  <ContactCard
                    icon="email"
                    title="Email Us"
                    details={[
                      "info@porafricasafaris.com",
                    ]}
                    links={[
                      "mailto:info@porafricasafaris.com",
                    ]}
                  />

                  <ContactCard
                    icon="clock"
                    title="Business Hours"
                    details={[
                      "Monday - Friday: 8:00 AM - 6:00 PM",
                      "Saturday: 9:00 AM - 2:00 PM",
                      "Sunday: Available for emergencies"
                    ]}
                  />

                  <ContactCard
                    icon="location"
                    title="Office Location"
                    details={[
                      "P.O BOX 51773 – 00200",
                      "Nairobi, Kenya",
                      "Serving East Africa"
                    ]}
                  />
                </div>

                <div className="bg-amber-50 p-8 rounded-lg">
                  <h3 className="text-xl font-bold mb-4 text-gray-900">
                    Planning Your East African Safari?
                  </h3>
                  <p className="text-gray-700 mb-6 leading-relaxed">
                    Our safari specialists are ready to help you create the perfect East African adventure. Whether you're interested in wildlife safaris, cultural experiences, or beach combinations, we'll craft a personalized itinerary just for you.
                  </p>
                  <div className="space-y-3">
                    <div className="flex items-start space-x-3">
                      <div className="flex-shrink-0 w-2 h-2 bg-amber-600 rounded-full mt-3"></div>
                      <p className="text-gray-700">Free consultation and trip planning</p>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="flex-shrink-0 w-2 h-2 bg-amber-600 rounded-full mt-3"></div>
                      <p className="text-gray-700">Custom itinerary design</p>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="flex-shrink-0 w-2 h-2 bg-amber-600 rounded-full mt-3"></div>
                      <p className="text-gray-700">15+ years of East African expertise</p>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="flex-shrink-0 w-2 h-2 bg-amber-600 rounded-full mt-3"></div>
                      <p className="text-gray-700">Bilingual support (English & Spanish)</p>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="flex-shrink-0 w-2 h-2 bg-amber-600 rounded-full mt-3"></div>
                      <p className="text-gray-700">Sustainable and ethical tourism</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white p-8 rounded-lg shadow-lg border border-gray-200">
                <h2 className="text-2xl lg:text-3xl font-bold mb-6 text-gray-900">
                  Send Us a Message
                </h2>
                <ContactForm />
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 lg:py-24 bg-gray-50">
          <div className="container mx-auto px-4 text-center max-w-6xl">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-8 lg:mb-12 text-gray-900">
              Frequently Asked Questions
            </h2>

            <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
              <div className="bg-white p-8 rounded-lg shadow-sm text-left border border-gray-200 hover:shadow-md transition-shadow">
                <h3 className="text-xl font-bold mb-4 text-gray-900">
                  How far in advance should I book my safari?
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  We recommend booking 3-6 months in advance for the best selection of accommodations and to ensure availability during peak seasons like the Great Migration in the Maasai Mara.
                </p>
              </div>

              <div className="bg-white p-8 rounded-lg shadow-sm text-left border border-gray-200 hover:shadow-md transition-shadow">
                <h3 className="text-xl font-bold mb-4 text-gray-900">
                  Do you provide guidance in Spanish?
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  Yes! Larry "El Rey" is fully bilingual and provides expert guidance in both English and Spanish, making your East African adventure accessible and meaningful in your preferred language.
                </p>
              </div>

              <div className="bg-white p-8 rounded-lg shadow-sm text-left border border-gray-200 hover:shadow-md transition-shadow">
                <h3 className="text-xl font-bold mb-4 text-gray-900">
                  Can you help with visa requirements?
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  Absolutely! We provide visa processing assistance and guidance on entry requirements for Kenya, Tanzania, Rwanda, Uganda, and Zanzibar.
                </p>
              </div>

              <div className="bg-white p-8 rounded-lg shadow-sm text-left border border-gray-200 hover:shadow-md transition-shadow">
                <h3 className="text-xl font-bold mb-4 text-gray-900">
                  What's included in your safari packages?
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  Our packages typically include accommodation, meals, game drives, transfers, and professional bilingual guide services. We'll provide a detailed breakdown for your specific itinerary.
                </p>
              </div>

              <div className="bg-white p-8 rounded-lg shadow-sm text-left border border-gray-200 hover:shadow-md transition-shadow">
                <h3 className="text-xl font-bold mb-4 text-gray-900">
                  Do you offer group discounts?
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  Yes, we offer competitive group rates for parties of 6 or more. We also specialize in family adventures and group expeditions with special pricing and services.
                </p>
              </div>

              <div className="bg-white p-8 rounded-lg shadow-sm text-left border border-gray-200 hover:shadow-md transition-shadow">
                <h3 className="text-xl font-bold mb-4 text-gray-900">
                  What makes Por Africa Safaris different?
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  With 15+ years of experience and KATO certification, we focus on bilingual excellence, conservation-focused travel, and authentic cultural experiences that support local communities across East Africa.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 lg:py-24 bg-amber-600 text-white">
          <div className="container mx-auto px-4 text-center max-w-6xl">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-8">
              Ready to Start Planning?
            </h2>
            <p className="text-lg text-amber-100 mb-8 max-w-3xl mx-auto">
              Don't wait to create memories that will last a lifetime. Our expert safari specialists are ready to craft your perfect East African adventure with bilingual guidance and local expertise.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" variant="outline" className="border-white text-amber-600 bg-white hover:bg-gray-100">
                <Link href={`/${locale}/destinations`}>
                  Explore Destinations
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                <Link href={`/${locale}/services`}>
                  View Our Services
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