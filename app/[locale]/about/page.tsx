"use client";

import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Link from 'next/link';
import { ArrowRight, CheckCircle, Users, Award, Globe, Heart, Shield, Star } from 'lucide-react';
import { useParams } from 'next/navigation';


export default function AboutPage() {
  const params = useParams();
  const locale = params.locale as string;

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1">
        <Hero
          title="About Por Africa Safaris"
          subtitle="15+ Years of African Safari Excellence"
          description="Discover our story, meet our team, and learn about our commitment to creating meaningful African experiences while supporting conservation and communities."
          backgroundImage="/images/about/larry-guide.jpg"
          showCTAs={false}
        />

        {/* Our Story Section */}
        <section className="py-16 lg:py-20">
          <div className="container mx-auto px-4 max-w-6xl">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8 leading-tight">
                  Our Story
                </h2>

                <div className="space-y-6 text-lg text-gray-700 leading-relaxed">
                  <p>
                    Founded in 2008, Por Africa Safaris was born from a deep passion for East Africa's untamed wilderness and rich cultural heritage. What started as a vision to share authentic African experiences has evolved into Kenya's most trusted bilingual safari specialist.
                  </p>

                  <p>
                    We don't just sell destinations – we share our home. Every journey we craft tells a story of conservation, community empowerment, and the transformative power of authentic travel experiences across Kenya, Tanzania, Rwanda, Uganda, and Zanzibar.
                  </p>

                  <p>
                    From the vast savannas of the Maasai Mara to the pristine beaches of Zanzibar, from intimate wildlife encounters to seamless family adventures, we've spent over 15 years perfecting the art of African hospitality in both English and Spanish.
                  </p>
                </div>

                <div className="mt-8">
                  <Button asChild size="lg" className="bg-amber-600 hover:bg-amber-700">
                    <Link href={`/${locale}/contact`}>
                      Start Planning Your Journey
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </div>

              <div className="relative">
                <div
                  className="aspect-[4/5] rounded-lg bg-cover bg-center shadow-lg"
                  style={{
                    backgroundImage: `url('/images/about/larry-guide.jpg')`,
                  }}
                />
                <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-lg shadow-lg">
                  <p className="text-2xl font-bold text-amber-600">Larry "El Rey"</p>
                  <p className="text-gray-600">Your Expert Bilingual Guide</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* What Makes Us Different */}
        <section className="py-16 lg:py-20 bg-gray-50">
          <div className="container mx-auto px-4 max-w-6xl">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 leading-tight">
                The Por Africa Difference
              </h2>
              <p className="text-xl text-gray-700 max-w-3xl mx-auto">
                We don't just plan trips – we craft transformative journeys that connect you to Africa's soul
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-16">
              <div>
                <h3 className="text-3xl font-bold mb-8 text-gray-900">Our Expertise</h3>
                <div className="space-y-6">
                  <div className="border-l-4 border-amber-600 pl-6">
                    <h4 className="text-xl font-semibold mb-3 text-gray-900">Tailor-Made Safaris</h4>
                    <p className="text-gray-700">Bespoke safari experiences across Eastern Africa, designed around your interests, pace, and dreams in English or Spanish.</p>
                  </div>

                  <div className="border-l-4 border-amber-600 pl-6">
                    <h4 className="text-xl font-semibold mb-3 text-gray-900">Family Adventures</h4>
                    <p className="text-gray-700">Educational wildlife encounters perfect for all ages, creating lifelong memories for the entire family.</p>
                  </div>

                  <div className="border-l-4 border-amber-600 pl-6">
                    <h4 className="text-xl font-semibold mb-3 text-gray-900">Romantic Escapes</h4>
                    <p className="text-gray-700">Honeymoon and couples packages featuring intimate luxury accommodations and unforgettable moments.</p>
                  </div>

                  <div className="border-l-4 border-amber-600 pl-6">
                    <h4 className="text-xl font-semibold mb-3 text-gray-900">Group Expeditions</h4>
                    <p className="text-gray-700">Perfect for friends, clubs, or corporate groups seeking shared African adventures with expert guidance.</p>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-3xl font-bold mb-8 text-gray-900">Our Specialties</h3>
                <div className="grid gap-6">
                  <Card className="border-none shadow-sm bg-white">
                    <CardContent className="p-6">
                      <h4 className="text-lg font-semibold mb-2 text-gray-900">Bilingual Excellence</h4>
                      <p className="text-gray-600">Professional guidance in both English and Spanish, making your African adventure accessible and meaningful.</p>
                    </CardContent>
                  </Card>

                  <Card className="border-none shadow-sm bg-white">
                    <CardContent className="p-6">
                      <h4 className="text-lg font-semibold mb-2 text-gray-900">Local Expertise</h4>
                      <p className="text-gray-600">Over 15 years of accumulated knowledge of East Africa's hidden gems and wildlife hotspots.</p>
                    </CardContent>
                  </Card>

                  <Card className="border-none shadow-sm bg-white">
                    <CardContent className="p-6">
                      <h4 className="text-lg font-semibold mb-2 text-gray-900">Cultural Immersion</h4>
                      <p className="text-gray-600">Authentic cultural experiences that respect and support local communities across East Africa.</p>
                    </CardContent>
                  </Card>

                  <Card className="border-none shadow-sm bg-white">
                    <CardContent className="p-6">
                      <h4 className="text-lg font-semibold mb-2 text-gray-900">Conservation Focus</h4>
                      <p className="text-gray-600">Every journey supports wildlife conservation and community empowerment initiatives.</p>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Our Values */}
        <section className="py-16 lg:py-20">
          <div className="container mx-auto px-4 max-w-6xl">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 leading-tight">
                Our Core Values
              </h2>
              <p className="text-xl text-gray-700 max-w-3xl mx-auto">
                The principles that guide every decision and shape every journey we create
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              <Card className="text-center border-none shadow-md bg-white">
                <CardHeader>
                  <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Shield className="h-8 w-8 text-amber-600" />
                  </div>
                  <CardTitle className="text-2xl text-gray-900">Integrity</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">Honesty and transparency in every interaction, building trust through authentic relationships and ethical practices.</p>
                </CardContent>
              </Card>

              <Card className="text-center border-none shadow-md bg-white">
                <CardHeader>
                  <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Star className="h-8 w-8 text-amber-600" />
                  </div>
                  <CardTitle className="text-2xl text-gray-900">Excellence</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">We offer and deliver nothing but the best, continuously raising the bar for African travel experiences.</p>
                </CardContent>
              </Card>

              <Card className="text-center border-none shadow-md bg-white">
                <CardHeader>
                  <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Globe className="h-8 w-8 text-amber-600" />
                  </div>
                  <CardTitle className="text-2xl text-gray-900">Sustainability</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">Protecting Africa's environment and wildlife while empowering local communities through responsible tourism.</p>
                </CardContent>
              </Card>

              <Card className="text-center border-none shadow-md bg-white">
                <CardHeader>
                  <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Heart className="h-8 w-8 text-amber-600" />
                  </div>
                  <CardTitle className="text-2xl text-gray-900">Passion</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">We love Africa deeply, and this passion shines through in every detail of our work and service.</p>
                </CardContent>
              </Card>

              <Card className="text-center border-none shadow-md bg-white">
                <CardHeader>
                  <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Users className="h-8 w-8 text-amber-600" />
                  </div>
                  <CardTitle className="text-2xl text-gray-900">Community</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">Building meaningful connections between travelers and local communities, creating mutual understanding and respect.</p>
                </CardContent>
              </Card>

              <Card className="text-center border-none shadow-md bg-white">
                <CardHeader>
                  <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Award className="h-8 w-8 text-amber-600" />
                  </div>
                  <CardTitle className="text-2xl text-gray-900">Experience</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">Over 15 years of guiding excellence led by Larry "El Rey" and our team of expert safari guides.</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Our Impact */}
        <section className="py-16 lg:py-20 bg-gray-50">
          <div className="container mx-auto px-4 max-w-6xl">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 leading-tight">
                Our Impact
              </h2>
              <p className="text-xl text-gray-700 max-w-3xl mx-auto">
                We believe travel should leave the world better than we found it. Every journey creates positive change.
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-12 items-start">
              <div className="space-y-8">
                <div className="flex items-start space-x-4">
                  <div className="w-3 h-3 bg-amber-600 rounded-full mt-3 flex-shrink-0"></div>
                  <div>
                    <h4 className="text-xl font-semibold mb-3 text-gray-900">Wildlife Conservation</h4>
                    <p className="text-gray-700">Partnering with conservation organizations to protect endangered species and preserve Africa's natural heritage for future generations.</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-3 h-3 bg-amber-600 rounded-full mt-3 flex-shrink-0"></div>
                  <div>
                    <h4 className="text-xl font-semibold mb-3 text-gray-900">Cultural Preservation</h4>
                    <p className="text-gray-700">Showcasing and respecting East Africa's rich traditions while ensuring local cultures benefit from and maintain control over their heritage.</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-3 h-3 bg-amber-600 rounded-full mt-3 flex-shrink-0"></div>
                  <div>
                    <h4 className="text-xl font-semibold mb-3 text-gray-900">Community Empowerment</h4>
                    <p className="text-gray-700">Creating sustainable economic opportunities for local people through tourism, ensuring communities are partners in and beneficiaries of our success.</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-3 h-3 bg-amber-600 rounded-full mt-3 flex-shrink-0"></div>
                  <div>
                    <h4 className="text-xl font-semibold mb-3 text-gray-900">Transformative Experiences</h4>
                    <p className="text-gray-700">Creating authentic experiences of Africa that change perspectives, build connections, and inspire lifelong conservation advocates.</p>
                  </div>
                </div>
              </div>

              <div>
                <Card className="border-none shadow-lg bg-white">
                  <CardContent className="p-8">
                    <blockquote className="text-2xl font-light italic text-gray-700 mb-6 leading-relaxed">
                      "Travel is the only thing you buy that makes you richer. At Por Africa Safaris, we ensure that richness extends to the communities and wildlife that make East Africa extraordinary."
                    </blockquote>
                    <div className="text-center">
                      <div className="w-16 h-px bg-gray-400 mx-auto mb-4"></div>
                      <p className="text-gray-600 font-medium">The Por Africa Promise</p>
                    </div>
                  </CardContent>
                </Card>

                <div className="mt-8 p-6 bg-amber-50 rounded-lg">
                  <h4 className="font-semibold text-amber-800 mb-4">Our Achievements</h4>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <CheckCircle className="h-5 w-5 text-amber-600" />
                      <span className="text-gray-700">15+ Years of Safari Excellence</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <CheckCircle className="h-5 w-5 text-amber-600" />
                      <span className="text-gray-700">500+ Happy Travelers</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <CheckCircle className="h-5 w-5 text-amber-600" />
                      <span className="text-gray-700">Bilingual Excellence (English & Spanish)</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <CheckCircle className="h-5 w-5 text-amber-600" />
                      <span className="text-gray-700">KATO Certified</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="text-center mt-16">
              <Button asChild size="lg" className="bg-amber-600 hover:bg-amber-700">
                <Link href={`/${locale}/contact`}>
                  Start Your Journey With Us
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