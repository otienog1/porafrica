import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Link from 'next/link';
import { ArrowRight, MapPin, Calendar, Camera, Users } from 'lucide-react';
import { notFound } from 'next/navigation';
import contentData from '@/data/content.json';

// Destination detail content based on docs
const destinationDetails = {
  kenya: {
    name: 'Kenya',
    tagline: 'The Heart of Safari Adventure',
    description: `The Maasai Mara national reserve forms the northern part of the vast Serengeti ecosystem. Located to the Southwest of Nairobi and forming the border with Tanzania, it spreads over 1510km square of rolling plains, sudden rocky outcrops and green winding rivers. It is arguably Kenya's most popular game sanctuary boasting of the world's annual migration of wildebeests, zebras and gazelles to and from the Serengeti plains across the Tanzania border and the Mara river to reach the Maasai Mara grazing fields.`,
    image: '/images/destinations/kenya.jpg',
    attractions: [
      'Witness the Great Wildebeest Migration in Maasai Mara',
      'See large-tusked elephants with Mount Kilimanjaro views in Amboseli',
      'Marvel at millions of flamingoes at Lake Nakuru',
      'Explore the red elephants of Tsavo National Parks',
      'Experience hot air balloon safaris over the Mara',
      'Visit Ol Pejeta Conservancy for rhino conservation'
    ],
    bestTimeToVisit: [
      'July-October: Great Migration and dry season game viewing',
      'January-March: Calving season and fewer crowds',
      'November-December: Short rains, green landscapes'
    ],
    highlights: [
      'Maasai Mara - Great Migration',
      'Amboseli - Elephant herds & Mt. Kilimanjaro',
      'Lake Nakuru - Flamingo spectacle',
      'Tsavo - Red elephants & Mzima Springs'
    ],
    sampleItinerary: 'Experience Kenya\'s wildlife diversity from the iconic Maasai Mara to the elephant herds of Amboseli in this comprehensive safari adventure.'
  },
  tanzania: {
    name: 'Tanzania',
    tagline: 'Where Safari Legends Were Born',
    description: `The Serengeti National Park covers an area of 14,763 square kilometres. Its name is a Maasai word meaning 'endless plains'. The park is bordered to the east by the Ngorongoro volcanoes and to the west by Lake Victoria and various rivers flow through it, like Grumeti, Seronera and Orangi rivers. In the middle of this true 'sea of grass' are those rock islands called Kopjes, which are a refuge for many leopards and lions.`,
    image: '/images/destinations/tanzania.jpg',
    attractions: [
      'Experience the Great Migration in Serengeti National Park',
      'Descend into the Ngorongoro Crater - Africa\'s Eden',
      'Witness large elephant herds in Tarangire National Park',
      'Marvel at the baobab trees dotting the landscape',
      'See all Big Five in one of the world\'s most famous parks',
      'Visit Lake Manyara for tree-climbing lions'
    ],
    bestTimeToVisit: [
      'June-October: Dry season, best game viewing',
      'December-March: Calving season in Serengeti',
      'January-February: Best weather for crater visits'
    ],
    highlights: [
      'Serengeti - Endless plains & migration',
      'Ngorongoro Crater - UNESCO World Heritage',
      'Tarangire - Elephant herds & baobabs',
      'Lake Manyara - Tree-climbing lions'
    ],
    sampleItinerary: 'Journey through Tanzania\'s legendary parks from the endless Serengeti to the spectacular Ngorongoro Crater.'
  },
  rwanda: {
    name: 'Rwanda',
    tagline: 'Land of a Thousand Hills',
    description: `Rwanda is often referred to as 'le pays des mille collines', in french: land of a thousand hills. The country is synonymous with gorilla trekking in the famous Volcanoes National Park located in the north, near Ruhengeri, at the border with the Democratic Republic of Congo and Uganda. In Rwanda's misty mountain forests, magic happens - intimate encounters with mountain gorillas in their natural habitat.`,
    image: '/images/destinations/rwanda.jpg',
    attractions: [
      'Trek mountain gorillas in Volcanoes National Park',
      'Track golden monkeys in bamboo forests',
      'Visit the Dian Fossey Research Center',
      'Explore Kigali\'s inspiring transformation story',
      'Experience Rwanda\'s rich cultural heritage',
      'Enjoy the scenic beauty of Lake Kivu'
    ],
    bestTimeToVisit: [
      'June-September: Dry season, easier trekking',
      'December-February: Short dry season',
      'March-May: Long rains, lush landscapes'
    ],
    highlights: [
      'Volcanoes National Park - Mountain gorillas',
      'Kigali - Modern African city',
      'Cultural experiences with local communities',
      'Conservation success stories'
    ],
    sampleItinerary: 'Embark on a life-changing gorilla trekking adventure in Rwanda\'s misty mountain forests.'
  },
  uganda: {
    name: 'Uganda',
    tagline: 'The Pearl of Africa',
    description: `Uganda is known as the Pearl Of Africa and is famous for gorilla tracking deep in the impenetrable rain forests of Bwindi National Park. The River Nile sundowner cruises from the misty banks of the Nile in Murchison falls is a perfect way to spot wildlife such as; hippos, Nile crocodiles, elephants and numerous species of birds.`,
    image: '/images/destinations/uganda.jpg',
    attractions: [
      'Track mountain gorillas in Bwindi Impenetrable Forest',
      'Follow chimpanzees in Kibale Forest',
      'Cruise the Nile River at Murchison Falls',
      'Experience diverse primate species',
      'Witness the powerful Murchison Falls',
      'Explore Queen Elizabeth National Park'
    ],
    bestTimeToVisit: [
      'June-September: Dry season, best for trekking',
      'December-February: Short dry season',
      'Year-round gorilla trekking available'
    ],
    highlights: [
      'Bwindi - Mountain gorilla trekking',
      'Kibale - Chimpanzee tracking',
      'Murchison Falls - Nile River cruises',
      'Queen Elizabeth - Wildlife diversity'
    ],
    sampleItinerary: 'Discover Uganda\'s incredible primate diversity and natural wonders in the Pearl of Africa.'
  },
  zanzibar: {
    name: 'Zanzibar',
    tagline: 'Spice Island Paradise',
    description: `The Zanzibar archipelago, locally known as Ugunja, comprises of the Zanzibar Island, Pemba Island, Mafia Island and other numerous small islands. The Spice Islands attractions are legendary. From the exotic fascinating stone town to the palm and coral bordered white fine beaches of Nungwi and Kiwengwa. Stone town built of coral Stone is the capital town of Zanzibar.`,
    image: '/images/destinations/zanzibar.jpg',
    attractions: [
      'Explore the UNESCO World Heritage Stone Town',
      'Relax on pristine white sand beaches',
      'Experience spice tours and aromatic gardens',
      'Enjoy world-class diving and snorkeling',
      'Take traditional dhow sailing trips',
      'Visit historic slave market and museums'
    ],
    bestTimeToVisit: [
      'June-October: Dry season, perfect weather',
      'December-February: Warm and sunny',
      'March-May: Long rains, fewer crowds'
    ],
    highlights: [
      'Stone Town - UNESCO World Heritage',
      'Pristine beaches - Nungwi & Kendwa',
      'Spice tours - Aromatic island history',
      'Water sports - Diving & snorkeling'
    ],
    sampleItinerary: 'Unwind on Zanzibar\'s pristine beaches after your safari adventure, exploring spice markets and historic Stone Town.'
  }
};

export async function generateStaticParams() {
  return contentData.destinations.map((destination) => ({
    slug: destination.slug,
  }));
}

export async function generateMetadata({
  params
}: {
  params: Promise<{ slug: string; locale: string }>
}) {
  const { slug } = await params;
  const destination = contentData.destinations.find(d => d.slug === slug);
  const details = destinationDetails[slug as keyof typeof destinationDetails];

  if (!destination || !details) {
    return { title: 'Destination Not Found' };
  }

  return {
    title: `${details.name} Safari Tours - Por Africa Safaris`,
    description: `${details.tagline} ${details.description.substring(0, 150)}...`,
  };
}

export default async function DestinationPage({
  params
}: {
  params: Promise<{ slug: string; locale: string }>
}) {
  const { slug, locale } = await params;
  const destination = contentData.destinations.find(d => d.slug === slug);
  const details = destinationDetails[slug as keyof typeof destinationDetails];

  if (!destination || !details) {
    notFound();
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1">
        <Hero
          title={details.name}
          subtitle={details.tagline}
          description={details.sampleItinerary}
          backgroundImage={details.image}
          showCTAs={false}
        />

        {/* Main Content */}
        <section className="py-16">
          <div className="container mx-auto px-4 max-w-6xl">
            <div className="grid lg:grid-cols-3 gap-12">
              <div className="lg:col-span-2">
                <div className="prose prose-lg max-w-none mb-12">
                  <p className="text-xl leading-relaxed text-gray-700 mb-8">
                    {details.description}
                  </p>
                </div>

                {/* Attractions & Experiences */}
                <div className="mb-12">
                  <h2 className="text-3xl font-bold mb-8 text-gray-900">
                    Top Attractions & Experiences
                  </h2>
                  <div className="grid md:grid-cols-2 gap-6">
                    {details.attractions.map((attraction, index) => (
                      <Card key={index} className="border-none shadow-sm bg-gray-50">
                        <CardContent className="p-6">
                          <div className="flex items-start space-x-3">
                            <Camera className="h-5 w-5 text-amber-600 mt-1 flex-shrink-0" />
                            <p className="text-gray-700">{attraction}</p>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>

                {/* Best Time to Visit */}
                <div className="mb-12">
                  <h2 className="text-3xl font-bold mb-8 text-gray-900">
                    Best Time to Visit
                  </h2>
                  <div className="space-y-4">
                    {details.bestTimeToVisit.map((period, index) => (
                      <div key={index} className="flex items-start space-x-4">
                        <div className="flex-shrink-0 w-3 h-3 bg-amber-600 rounded-full mt-2"></div>
                        <p className="text-gray-700">{period}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Sidebar */}
              <div className="lg:col-span-1">
                <div className="sticky top-8 space-y-8">
                  {/* Highlights */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <MapPin className="h-5 w-5 text-amber-600" />
                        Highlights
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {details.highlights.map((highlight, index) => (
                          <div key={index} className="flex items-center gap-2">
                            <div className="w-2 h-2 bg-amber-600 rounded-full"></div>
                            <span className="text-sm text-gray-700">{highlight}</span>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  {/* Quick Facts */}
                  <Card>
                    <CardHeader>
                      <CardTitle>Quick Facts</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex items-center gap-3">
                        <Calendar className="h-5 w-5 text-amber-600" />
                        <div>
                          <p className="font-semibold text-sm">Best Time</p>
                          <p className="text-sm text-gray-600">Year-round destinations</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Users className="h-5 w-5 text-amber-600" />
                        <div>
                          <p className="font-semibold text-sm">Group Size</p>
                          <p className="text-sm text-gray-600">2-8 people</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* CTA Card */}
                  <Card className="bg-amber-50 border-amber-200">
                    <CardContent className="p-6 text-center">
                      <h3 className="font-bold text-lg mb-4 text-gray-900">
                        Ready to Explore {details.name}?
                      </h3>
                      <p className="text-sm text-gray-700 mb-6">
                        Let Larry "El Rey" create a customized itinerary for your {details.name} adventure.
                      </p>
                      <Button asChild className="w-full bg-amber-600 hover:bg-amber-700">
                        <Link href={`/${locale}/contact`}>
                          Start Planning
                          <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                      </Button>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Related Destinations */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4 max-w-6xl">
            <h2 className="text-3xl font-bold mb-8 text-center text-gray-900">
              Explore More Destinations
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              {contentData.destinations
                .filter(d => d.slug !== slug)
                .slice(0, 3)
                .map((dest) => (
                  <Card key={dest.id} className="group overflow-hidden hover:shadow-lg transition-all duration-300">
                    <div className="relative h-48">
                      <div
                        className="w-full h-full bg-cover bg-center group-hover:scale-105 transition-transform duration-300"
                        style={{ backgroundImage: `url(${dest.image})` }}
                      />
                    </div>
                    <CardContent className="p-6">
                      <h3 className="font-bold text-lg mb-2">{dest.name}</h3>
                      <p className="text-gray-600 mb-4 text-sm">{dest.shortDescription}</p>
                      <Button asChild variant="outline" size="sm" className="w-full">
                        <Link href={`/${locale}/destinations/${dest.slug}`}>
                          Explore {dest.name}
                        </Link>
                      </Button>
                    </CardContent>
                  </Card>
                ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-amber-600 text-white">
          <div className="container mx-auto px-4 text-center max-w-4xl">
            <h2 className="text-3xl md:text-4xl font-bold mb-8">
              Ready to Explore {details.name}?
            </h2>
            <p className="text-xl mb-8 text-amber-100">
              Let our expert team create a customized itinerary for your {details.name} adventure.
              We'll handle every detail to ensure your journey is unforgettable.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" variant="outline" className="border-white text-amber-600 bg-white hover:bg-gray-100">
                <Link href={`/${locale}/contact`}>
                  Start Planning Your Journey
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                <Link href={`/${locale}/services`}>
                  View Safari Packages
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