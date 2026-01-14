import { Button } from "@/components/ui/button";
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
      {/* Header */}
      <header className="w-full max-w-[1440px] px-4 md:px-[120px] py-8 flex justify-between items-center">
        <a href="/" className="flex items-center gap-1 hover:opacity-80">
          <span className="text-black text-2xl font-bold font-['Golos_Text']">Travel</span>
          <span className="text-black text-2xl font-bold">✈</span>
        </a>
        
        <nav className="hidden md:flex items-center gap-12">
          <div className="flex items-center gap-6">
            <a href="/" className="text-black text-xl font-medium font-['Golos_Text'] hover:font-bold">Home</a>
            <a href="/tours" className="text-black text-xl font-medium font-['Golos_Text'] hover:font-bold">Tours</a>
            <a href="/destinations" className="text-black text-xl font-bold font-['Golos_Text']">Destinations</a>
            <a href="/about" className="text-black text-xl font-medium font-['Golos_Text'] hover:font-bold">About Us</a>
            <a href="/contact" className="text-black text-xl font-medium font-['Golos_Text'] hover:font-bold">Contact</a>
          </div>
        </nav>

        <div className="hidden md:flex items-center gap-6">
          <span className="text-black text-xl font-medium font-['Golos_Text'] cursor-pointer">Log in</span>
          <Button className="h-10 px-6 bg-black rounded-xl hover:bg-gray-800 text-white text-xl font-medium font-['Golos_Text']">
            Sign up
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="w-full bg-gradient-to-r from-emerald-600 to-emerald-400 py-20 px-4">
        <div className="max-w-[1200px] mx-auto text-center text-white">
          <h1 className="text-5xl font-bold font-['Golos_Text'] mb-4">Popular Destinations</h1>
          <p className="text-xl opacity-90 max-w-2xl mx-auto">
            Discover the world's most beautiful and exciting travel destinations. Each location offers unique experiences and unforgettable memories.
          </p>
        </div>
      </section>

      {/* Destinations Grid */}
      <section className="w-full max-w-[1440px] px-4 md:px-[120px] py-[60px]">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {destinations.map((destination) => (
            <div key={destination.id} className="rounded-[20px] overflow-hidden shadow-lg hover:shadow-xl transition-all group cursor-pointer">
              {/* Image */}
              <div className="h-[300px] relative overflow-hidden">
                <img 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
                  src={destination.image} 
                  alt={destination.name}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                
                {/* Content Overlay */}
                <div className="absolute inset-0 flex flex-col justify-between p-6">
                  <div className="text-right">
                    <div className="inline-block bg-white/20 backdrop-blur-sm px-3 py-1 rounded-lg">
                      <span className="text-white text-xs font-bold">{destination.tours} Tours</span>
                    </div>
                  </div>
                  
                  <div className="text-white">
                    <h3 className="text-4xl font-bold font-['Golos_Text'] mb-2">{destination.name}</h3>
                    <p className="text-sm opacity-90">{destination.description}</p>
                  </div>
                </div>
              </div>

              {/* Info Footer */}
              <div className="bg-white p-6 flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-yellow-400">★</span>
                    <span className="text-black font-bold">{destination.rating}</span>
                  </div>
                  <div className="flex items-center gap-2 text-black text-sm opacity-60">
                    <MapPin className="w-4 h-4" />
                    <span>{destination.bestTime}</span>
                  </div>
                </div>
                <Button className="w-full bg-black hover:bg-gray-800 text-white rounded-lg py-2">
                  Explore Tours
                </Button>
              </div>
            </div>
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
          <Button className="bg-white text-emerald-600 hover:bg-gray-100 font-bold px-8 py-3 rounded-lg">
            Contact Us Today
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="w-full bg-black text-white py-[60px] px-4 md:px-[120px]">
        <div className="max-w-[1200px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 border-t border-white/10 pt-16">
            <div className="flex flex-col gap-4">
              <span className="text-white text-xl font-bold font-['Golos_Text']">Travel Agency</span>
              <p className="text-white text-xs opacity-60">Explore the world with confidence and style.</p>
            </div>
            <div className="flex flex-col gap-4">
              <h3 className="text-white text-base font-bold font-['Golos_Text']">Destinations</h3>
              <div className="flex flex-col gap-2">
                <a href="#" className="text-white text-xs opacity-60 hover:opacity-100">Africa</a>
                <a href="#" className="text-white text-xs opacity-60 hover:opacity-100">Europe</a>
                <a href="#" className="text-white text-xs opacity-60 hover:opacity-100">Asia</a>
                <a href="#" className="text-white text-xs opacity-60 hover:opacity-100">Americas</a>
              </div>
            </div>
            <div className="flex flex-col gap-4">
              <h3 className="text-white text-base font-bold font-['Golos_Text']">Company</h3>
              <div className="flex flex-col gap-2">
                <a href="/about" className="text-white text-xs opacity-60 hover:opacity-100">About Us</a>
                <a href="/tours" className="text-white text-xs opacity-60 hover:opacity-100">Tours</a>
                <a href="#" className="text-white text-xs opacity-60 hover:opacity-100">Blog</a>
                <a href="/contact" className="text-white text-xs opacity-60 hover:opacity-100">Contact</a>
              </div>
            </div>
            <div className="flex flex-col gap-4">
              <h3 className="text-white text-base font-bold font-['Golos_Text']">Contact</h3>
              <div className="flex flex-col gap-2">
                <p className="text-white text-xs opacity-60">(858) 577-3477</p>
                <p className="text-white text-xs opacity-60">info@travelagency.com</p>
              </div>
            </div>
          </div>
          <div className="mt-16 text-center">
            <span className="text-white text-[10px] opacity-40">©Copyright Travel Agency 2024. All rights reserved.</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
