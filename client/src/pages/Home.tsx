import { useState, useRef } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function Home() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const topTours = [
    {
      id: 1,
      title: "France - 5 days in Paris, Nice",
      image: "/images/b4BGCc8h6Kwu.jpg",
      badge: "Special offer"
    },
    {
      id: 2,
      title: "UAE - 7 days in Abu Dhabi, Dubai",
      image: "/images/3pghBviGZTro.jpg",
      badge: null
    },
    {
      id: 3,
      title: "Greece - 5 days in Santorini",
      image: "/images/ZczmI8ymIZzW.jpg",
      badge: "20% off"
    },
    {
      id: 4,
      title: "Spain - 6 days in Barcelona, Madrid",
      image: "/images/b4BGCc8h6Kwu.jpg",
      badge: null
    },
    {
      id: 5,
      title: "Italy - 7 days in Rome, Venice, Florence",
      image: "/images/3pghBviGZTro.jpg",
      badge: "15% off"
    },
    {
      id: 6,
      title: "Portugal - 5 days in Lisbon, Porto",
      image: "/images/ZczmI8ymIZzW.jpg",
      badge: null
    }
  ];

  const itemsPerView = 3;
  const maxIndex = Math.max(0, topTours.length - itemsPerView);

  const handlePrev = () => {
    setCurrentIndex(prev => Math.max(0, prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex(prev => Math.min(maxIndex, prev + 1));
  };

  return (
    <div className="min-h-screen bg-white flex flex-col items-center overflow-x-hidden font-['Inter']">
      <Header />

      {/* Hero Section */}
      <section className="w-full bg-gradient-to-r from-teal-500 to-teal-400 py-12 md:py-24 px-4">
        <div className="max-w-[1200px] mx-auto">
          <div className="rounded-[20px] md:rounded-[30px] bg-gradient-to-r from-teal-600 to-teal-500 p-6 md:p-12 lg:p-20 text-white relative overflow-hidden">
            <div className="relative z-10">
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold font-['Golos_Text'] mb-4 md:mb-6 leading-tight">
                Live your dream destinations.
              </h1>
              <p className="text-sm sm:text-base md:text-lg opacity-90 mb-6 md:mb-8 max-w-2xl">
                Odio eu consectetur ornare congue non enim pellentesque eleifend ipsum.
              </p>
            </div>

            {/* Search Bar */}
            <div className="relative z-20 mt-8 md:mt-12 bg-white rounded-[15px] md:rounded-[20px] p-4 md:p-6 flex flex-col gap-3 md:gap-4 md:flex-row md:items-end shadow-lg">
              <div className="flex-1">
                <label className="text-black text-xs md:text-sm font-semibold block mb-2">Location</label>
                <input 
                  type="text" 
                  placeholder="Where are you going?" 
                  className="w-full text-black text-sm md:text-base placeholder-gray-400 focus:outline-none"
                />
              </div>
              <div className="flex-1">
                <label className="text-black text-xs md:text-sm font-semibold block mb-2">Date</label>
                <input 
                  type="date" 
                  className="w-full text-black text-sm md:text-base focus:outline-none"
                />
              </div>
              <div className="flex-1">
                <label className="text-black text-xs md:text-sm font-semibold block mb-2">Guests</label>
                <select className="w-full text-black text-sm md:text-base focus:outline-none bg-white">
                  <option>2 guests, 1 room</option>
                  <option>3 guests, 1 room</option>
                  <option>4 guests, 2 rooms</option>
                </select>
              </div>
              <a href="/tours" className="contents">
                <Button className="w-full md:w-auto bg-black hover:bg-gray-800 text-white px-6 md:px-8 py-3 rounded-lg font-semibold text-sm md:text-base">
                  Search
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Destinations Section */}
      <section className="w-full max-w-[1440px] px-4 sm:px-8 md:px-[120px] py-8 md:py-[60px]">
        <div className="text-center mb-8 md:mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold font-['Golos_Text'] mb-4">Popular Destinations</h2>
          <p className="text-black opacity-60 max-w-2xl mx-auto text-sm md:text-base">
            Facilisi vulputate malesuada libero vitae fusce placerat dignissim blandit. Duis risus sagittis praesent velit quis egestas.
          </p>
        </div>

        <div className="flex flex-col gap-4 md:gap-6 w-full">
          {/* Row 1 */}
          <div className="flex flex-col md:flex-row gap-4 md:gap-6">
            <div className="flex-1 h-[200px] sm:h-[220px] md:h-[248px] rounded-[15px] md:rounded-[20px] overflow-hidden relative group cursor-pointer">
              <img className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" src="/images/YXnYY0anuS9L.jpg" alt="Egypt" />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
              <span className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white text-2xl font-bold font-['Golos_Text']">Egypt</span>
              <div className="absolute top-4 right-4 bg-black px-3 py-1 rounded-lg">
                <span className="text-white text-xs font-medium">5 tours</span>
              </div>
            </div>
            <div className="flex-1 h-[200px] sm:h-[220px] md:h-[248px] rounded-[15px] md:rounded-[20px] overflow-hidden relative group cursor-pointer">
              <img className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" src="/images/ZUxffcaBsxRU.jpg" alt="USA" />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
              <span className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white text-2xl font-bold font-['Golos_Text']">USA</span>
              <div className="absolute top-4 right-4 bg-black px-3 py-1 rounded-lg">
                <span className="text-white text-xs font-medium">7 tours</span>
              </div>
            </div>
            <div className="flex-1 h-[200px] sm:h-[220px] md:h-[248px] rounded-[15px] md:rounded-[20px] overflow-hidden relative group cursor-pointer">
              <img className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" src="/images/NadbAkwA9Amo.jpg" alt="Turkey" />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
              <span className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white text-2xl font-bold font-['Golos_Text']">Turkey</span>
              <div className="absolute top-4 right-4 bg-black px-3 py-1 rounded-lg">
                <span className="text-white text-xs font-medium">6 tours</span>
              </div>
            </div>
          </div>

          {/* Row 2 */}
          <div className="flex flex-col md:flex-row gap-4 md:gap-6">
            <div className="flex-1 h-[200px] sm:h-[220px] md:h-[248px] rounded-[15px] md:rounded-[20px] overflow-hidden relative group cursor-pointer">
              <img className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" src="/images/5nCJpqKWzZAg.jpg" alt="Australia" />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
              <span className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white text-2xl font-bold font-['Golos_Text']">Australia</span>
              <div className="absolute top-4 right-4 bg-black px-3 py-1 rounded-lg">
                <span className="text-white text-xs font-medium">7 tours</span>
              </div>
            </div>
            <div className="flex-1 h-[200px] sm:h-[220px] md:h-[248px] rounded-[15px] md:rounded-[20px] overflow-hidden relative group cursor-pointer">
              <img className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" src="/images/b4BGCc8h6Kwu.jpg" alt="France" />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
              <span className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white text-2xl font-bold font-['Golos_Text']">France</span>
              <div className="absolute top-4 right-4 bg-black px-3 py-1 rounded-lg">
                <span className="text-white text-xs font-medium">5 tours</span>
              </div>
            </div>
            <div className="flex-1 h-[200px] sm:h-[220px] md:h-[248px] rounded-[15px] md:rounded-[20px] overflow-hidden relative group cursor-pointer">
              <img className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" src="/images/ZczmI8ymIZzW.jpg" alt="Greece" />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
              <span className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white text-2xl font-bold font-['Golos_Text']">Greece</span>
              <div className="absolute top-4 right-4 bg-black px-3 py-1 rounded-lg">
                <span className="text-white text-xs font-medium">6 tours</span>
              </div>
            </div>
          </div>
        </div>

        <div className="text-center mt-12">
          <a href="/destinations" className="text-black font-bold font-['Golos_Text'] hover:opacity-70 transition-opacity">
            All Destinations →
          </a>
        </div>
      </section>

      {/* Top Tours Carousel */}
      <section className="w-full max-w-[1440px] px-4 sm:px-8 md:px-[120px] py-8 md:py-[60px]">
        <div className="mb-8 md:mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold font-['Golos_Text'] mb-2">Top Tours</h2>
          <p className="text-black opacity-60 text-sm md:text-base">Discover our most popular travel packages</p>
        </div>

        <div className="flex items-center gap-4 md:gap-6">
          {/* Previous Button */}
          <button 
            onClick={handlePrev}
            disabled={currentIndex === 0}
            className="flex-shrink-0 w-10 h-10 md:w-[42px] md:h-[42px] bg-[#f3f2f2] rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            aria-label="Previous tours"
          >
            <ChevronLeft className="w-5 h-5 md:w-6 md:h-6 text-gray-600" />
          </button>

          {/* Carousel Container */}
          <div 
            ref={scrollContainerRef}
            className="flex-1 overflow-hidden"
          >
            <div 
              className="flex gap-4 md:gap-6 transition-transform duration-300 ease-out"
              style={{
                transform: `translateX(-${currentIndex * (100 / itemsPerView)}%)`
              }}
            >
              {topTours.map((tour) => (
                <div 
                  key={tour.id}
                  className="flex-shrink-0 w-full sm:w-1/2 lg:w-1/3 h-[300px] sm:h-[400px] md:h-[500px] rounded-[15px] md:rounded-[20px] overflow-hidden relative group"
                >
                  <img 
                    className="w-full h-full object-cover" 
                    src={tour.image} 
                    alt={tour.title} 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  {tour.badge && (
                    <div className="absolute top-4 md:top-6 right-4 md:right-6 bg-black px-3 py-1 rounded-lg">
                      <span className="text-white text-xs font-medium">{tour.badge}</span>
                    </div>
                  )}
                  <div className="absolute bottom-6 md:bottom-8 left-6 md:left-8 text-white">
                    <h3 className="text-lg sm:text-xl md:text-2xl font-bold font-['Golos_Text'] leading-tight">
                      {tour.title}
                    </h3>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Next Button */}
          <button 
            onClick={handleNext}
            disabled={currentIndex === maxIndex}
            className="flex-shrink-0 w-10 h-10 md:w-[42px] md:h-[42px] bg-[#f3f2f2] rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            aria-label="Next tours"
          >
            <ChevronRight className="w-5 h-5 md:w-6 md:h-6 text-gray-600" />
          </button>
        </div>

        <div className="text-center mt-8 md:mt-12">
          <a href="/tours" className="text-black font-bold font-['Golos_Text'] hover:opacity-70 transition-opacity">
            All Tours →
          </a>
        </div>
      </section>

      {/* Why Book With Us Section */}
      <section className="w-full bg-gray-50 py-8 md:py-[60px] px-4">
        <div className="max-w-[1200px] mx-auto">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold font-['Golos_Text'] text-center mb-8 md:mb-16">Luxury Tours & Travel</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            <div className="bg-white rounded-[20px] p-6 md:p-8 text-center shadow-sm hover:shadow-md transition-shadow">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🔒</span>
              </div>
              <h3 className="text-lg md:text-xl font-bold font-['Golos_Text'] mb-3">Book With Confidence</h3>
              <p className="text-black opacity-60 text-sm md:text-base">Senectus commodo morbi aliquet eget quis gravida. Ut vel curabitur ut a id tempor.</p>
            </div>

            <div className="bg-white rounded-[20px] p-6 md:p-8 text-center shadow-sm hover:shadow-md transition-shadow">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">😌</span>
              </div>
              <h3 className="text-lg md:text-xl font-bold font-['Golos_Text'] mb-3">Stress-free experience</h3>
              <p className="text-black opacity-60 text-sm md:text-base">Senectus commodo morbi aliquet eget quis gravida. Ut vel curabitur ut a id tempor.</p>
            </div>

            <div className="bg-white rounded-[20px] p-6 md:p-8 text-center shadow-sm hover:shadow-md transition-shadow">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">✨</span>
              </div>
              <h3 className="text-lg md:text-xl font-bold font-['Golos_Text'] mb-3">Flexible tour options</h3>
              <p className="text-black opacity-60 text-sm md:text-base">Viverra non commodo vel ac aliquet. Ac euismod tincidunt sed quam pharetra laoreet.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="w-full max-w-[1440px] px-4 sm:px-8 md:px-[120px] py-8 md:py-[60px] text-center">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold font-['Golos_Text'] mb-4 md:mb-6">Ready to Explore?</h2>
        <p className="text-black opacity-60 mb-6 md:mb-8 text-sm md:text-base">Start your journey today and discover amazing destinations around the world.</p>
        <a href="/tours" className="contents">
          <Button className="bg-black hover:bg-gray-800 text-white px-8 py-3 rounded-lg font-semibold">
            Browse Tours
          </Button>
        </a>
      </section>

      <Footer />
    </div>
  );
}
