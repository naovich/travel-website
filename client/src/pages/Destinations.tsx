import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import DestinationCard from "@/components/DestinationCard";
import { MapPin, Users, TrendingUp } from "lucide-react";

export default function Destinations() {
  const destinations = [
    {
      id: 1,
      name: "Egypt",
      description: "Explore ancient wonders and desert landscapes",
      image: "/images/YXnYY0anuS9L.jpg",
      tours: 12,
      rating: 4.8,
      bestTime: "Oct - Apr",
    },
    {
      id: 2,
      name: "USA",
      description: "Experience diverse landscapes from coast to coast",
      image: "/images/ZUxffcaBsxRU.jpg",
      tours: 18,
      rating: 4.7,
      bestTime: "May - Sep",
    },
    {
      id: 3,
      name: "Turkey",
      description: "Discover hot air balloons and ancient history",
      image: "/images/Y3ZcWqcRR691.jpg",
      tours: 15,
      rating: 4.9,
      bestTime: "Apr - Oct",
    },
    {
      id: 4,
      name: "Australia",
      description: "Adventure in the land down under",
      image: "/images/9k7uuitfo1dm.jpg",
      tours: 14,
      rating: 4.8,
      bestTime: "Sep - May",
    },
    {
      id: 5,
      name: "France",
      description: "Romance and culture in the City of Light",
      image: "/images/b4BGCc8h6Kwu.jpg",
      tours: 20,
      rating: 4.9,
      bestTime: "Apr - Oct",
    },
    {
      id: 6,
      name: "Greece",
      description: "Island paradise with white and blue architecture",
      image: "/images/ZczmI8ymIZzW.jpg",
      tours: 16,
      rating: 5.0,
      bestTime: "May - Sep",
    },
  ];

  return (
    <div className="min-h-screen bg-white flex flex-col items-center overflow-x-hidden font-['Inter']">
      <Header />

      {/* Hero Section */}
      <HeroSection 
        title="Popular Destinations"
        description="Discover the world's most beautiful and exciting travel destinations. Each location offers unique experiences and unforgettable memories."
        bgColor="bg-gradient-to-r from-emerald-600 to-emerald-400"
      />

      {/* Destinations Grid */}
      <section className="w-full max-w-[1440px] px-4 sm:px-8 md:px-[120px] py-8 md:py-[60px]">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8">
          {destinations.map((destination) => (
            <a key={destination.id} href="/tours" className="contents">
              <DestinationCard {...destination} />
            </a>
          ))}
        </div>
      </section>

      {/* Info Section */}
      <section className="w-full bg-gray-50 py-[60px] px-4">
        <div className="max-w-[1200px] mx-auto">
          <h2 className="text-4xl font-bold font-['Golos_Text'] text-center mb-16">Why Choose Our Destinations?</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-[20px] p-8 text-center shadow-sm hover:shadow-md transition-shadow">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold font-['Golos_Text'] mb-3">Carefully Curated</h3>
              <p className="text-black opacity-60">Each destination is handpicked by our travel experts to ensure authentic and memorable experiences.</p>
            </div>

            <div className="bg-white rounded-[20px] p-8 text-center shadow-sm hover:shadow-md transition-shadow">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl font-bold font-['Golos_Text'] mb-3">Expert Guides</h3>
              <p className="text-black opacity-60">Our experienced local guides provide insider knowledge and personalized attention throughout your journey.</p>
            </div>

            <div className="bg-white rounded-[20px] p-8 text-center shadow-sm hover:shadow-md transition-shadow">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-bold font-['Golos_Text'] mb-3">Best Value</h3>
              <p className="text-black opacity-60">We offer competitive pricing without compromising on quality, comfort, or the overall travel experience.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="w-full max-w-[1200px] mx-auto my-[60px] px-4 md:px-0">
        <div className="bg-gradient-to-r from-emerald-600 to-emerald-400 rounded-[30px] p-12 text-center text-white">
          <h2 className="text-4xl font-bold font-['Golos_Text'] mb-4">Start Planning Your Adventure</h2>
          <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
            Contact our travel specialists to create a customized itinerary for your dream destination.
          </p>
          <a href="/contact">
            <Button className="bg-white text-emerald-600 hover:bg-gray-100 font-bold px-8 py-3 rounded-lg">
              Contact Us Today
            </Button>
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
}
