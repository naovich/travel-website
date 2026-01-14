import { Button } from "@/components/ui/button";
import { Star, MapPin, Calendar, Users, ArrowRight } from "lucide-react";

export default function Tours() {
  const tours = [
    {
      id: 1,
      title: "Mountain Adventure in the Alps",
      description: "Experience breathtaking mountain landscapes and hiking trails",
      image: "/images/EGpYQUx0uh0l.jpg",
      duration: "7 days",
      price: "$1,299",
      rating: 4.8,
      reviews: 45,
      difficulty: "Moderate",
    },
    {
      id: 2,
      title: "Tropical Paradise Beach Resort",
      description: "Relax on pristine beaches with crystal clear waters",
      image: "/images/Bh2ZIV4YbasI.jpg",
      duration: "5 days",
      price: "$899",
      rating: 4.9,
      reviews: 62,
      difficulty: "Easy",
    },
    {
      id: 3,
      title: "Luxury Island Escape",
      description: "Exclusive resort experience with world-class amenities",
      image: "/images/3pghBviGZTro.jpg",
      duration: "6 days",
      price: "$2,499",
      rating: 5.0,
      reviews: 38,
      difficulty: "Easy",
    },
    {
      id: 4,
      title: "Hiking & Trekking Expedition",
      description: "Challenge yourself with guided mountain trekking",
      image: "/images/J5HbOPMlmodA.jpg",
      duration: "10 days",
      price: "$1,599",
      rating: 4.7,
      reviews: 51,
      difficulty: "Hard",
    },
    {
      id: 5,
      title: "Desert Safari Adventure",
      description: "Explore vast desert landscapes and ancient ruins",
      image: "/images/7xyLZhLvufii.jpg",
      duration: "4 days",
      price: "$799",
      rating: 4.6,
      reviews: 28,
      difficulty: "Moderate",
    },
    {
      id: 6,
      title: "Luxury Mountain Resort",
      description: "Premium accommodation with stunning mountain views",
      image: "/images/kSEy5e2xR4e2.jpg",
      duration: "5 days",
      price: "$1,899",
      rating: 4.9,
      reviews: 44,
      difficulty: "Easy",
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
            <a href="/tours" className="text-black text-xl font-bold font-['Golos_Text']">Tours</a>
            <a href="/destinations" className="text-black text-xl font-medium font-['Golos_Text'] hover:font-bold">Destinations</a>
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
      <section className="w-full bg-gradient-to-r from-blue-600 to-blue-400 py-20 px-4">
        <div className="max-w-[1200px] mx-auto text-center text-white">
          <h1 className="text-5xl font-bold font-['Golos_Text'] mb-4">Explore Our Tours</h1>
          <p className="text-xl opacity-90 max-w-2xl mx-auto">
            Discover amazing travel experiences curated by our expert team. From mountain adventures to beach escapes, find your perfect tour.
          </p>
        </div>
      </section>

      {/* Filter Section */}
      <section className="w-full max-w-[1440px] px-4 md:px-[120px] py-12 flex flex-wrap gap-4 justify-center">
        <Button variant="outline" className="rounded-full">All Tours</Button>
        <Button variant="outline" className="rounded-full">Adventure</Button>
        <Button variant="outline" className="rounded-full">Beach</Button>
        <Button variant="outline" className="rounded-full">Mountain</Button>
        <Button variant="outline" className="rounded-full">Luxury</Button>
      </section>

      {/* Tours Grid */}
      <section className="w-full max-w-[1440px] px-4 md:px-[120px] py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {tours.map((tour) => (
            <div key={tour.id} className="bg-white rounded-[20px] overflow-hidden shadow-lg hover:shadow-xl transition-shadow group cursor-pointer">
              {/* Image */}
              <div className="h-[250px] relative overflow-hidden">
                <img 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
                  src={tour.image} 
                  alt={tour.title}
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
                <div className="absolute top-4 right-4 bg-black px-3 py-1 rounded-lg">
                  <span className="text-white text-xs font-bold">{tour.duration}</span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 flex flex-col gap-4">
                <div>
                  <h3 className="text-black text-lg font-bold font-['Golos_Text'] mb-2">{tour.title}</h3>
                  <p className="text-black text-sm opacity-60">{tour.description}</p>
                </div>

                {/* Rating */}
                <div className="flex items-center gap-2">
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${i < Math.floor(tour.rating) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`}
                      />
                    ))}
                  </div>
                  <span className="text-black text-xs opacity-60">({tour.reviews} reviews)</span>
                </div>

                {/* Details */}
                <div className="flex items-center gap-4 text-xs text-black opacity-60">
                  <div className="flex items-center gap-1">
                    <Users className="w-4 h-4" />
                    <span>{tour.difficulty}</span>
                  </div>
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                  <div>
                    <span className="text-black text-xs opacity-60">From</span>
                    <div className="text-black text-xl font-bold font-['Golos_Text']">{tour.price}</div>
                  </div>
                  <Button className="bg-black hover:bg-gray-800 text-white rounded-lg px-4 py-2">
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="w-full max-w-[1200px] mx-auto my-[60px] px-4 md:px-0">
        <div className="bg-gradient-to-r from-blue-600 to-blue-400 rounded-[30px] p-12 text-center text-white">
          <h2 className="text-4xl font-bold font-['Golos_Text'] mb-4">Ready for Your Next Adventure?</h2>
          <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
            Book your tour today and get 15% off your first booking with code TRAVEL15
          </p>
          <Button className="bg-white text-blue-600 hover:bg-gray-100 font-bold px-8 py-3 rounded-lg">
            Browse All Tours
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="w-full bg-black text-white py-[60px] px-4 md:px-[120px]">
        <div className="max-w-[1200px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 border-t border-white/10 pt-16">
            <div className="flex flex-col gap-4">
              <span className="text-white text-xl font-bold font-['Golos_Text']">Travel Agency</span>
              <p className="text-white text-xs opacity-60">Your trusted partner for unforgettable travel experiences.</p>
            </div>
            <div className="flex flex-col gap-4">
              <h3 className="text-white text-base font-bold font-['Golos_Text']">Tours</h3>
              <div className="flex flex-col gap-2">
                <a href="#" className="text-white text-xs opacity-60 hover:opacity-100">Adventure Tours</a>
                <a href="#" className="text-white text-xs opacity-60 hover:opacity-100">Beach Resorts</a>
                <a href="#" className="text-white text-xs opacity-60 hover:opacity-100">Mountain Trekking</a>
                <a href="#" className="text-white text-xs opacity-60 hover:opacity-100">Luxury Escapes</a>
              </div>
            </div>
            <div className="flex flex-col gap-4">
              <h3 className="text-white text-base font-bold font-['Golos_Text']">Company</h3>
              <div className="flex flex-col gap-2">
                <a href="/about" className="text-white text-xs opacity-60 hover:opacity-100">About Us</a>
                <a href="#" className="text-white text-xs opacity-60 hover:opacity-100">Blog</a>
                <a href="#" className="text-white text-xs opacity-60 hover:opacity-100">Careers</a>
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
