import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import TourCard from "@/components/TourCard";
import { useState, useMemo } from "react";

type TourCategory = "all" | "adventure" | "beach" | "mountain" | "luxury";

interface Tour {
  id: number;
  title: string;
  description: string;
  image: string;
  duration: string;
  price: string;
  rating: number;
  reviews: number;
  difficulty: string;
  category: TourCategory;
}

export default function Tours() {
  const [activeFilter, setActiveFilter] = useState<TourCategory>("all");

  const tours: Tour[] = [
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
      category: "mountain",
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
      category: "beach",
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
      category: "luxury",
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
      category: "adventure",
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
      category: "adventure",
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
      category: "luxury",
    },
    {
      id: 7,
      title: "Caribbean Beach Getaway",
      description: "Discover tropical islands and white sand beaches",
      image: "/images/Bh2ZIV4YbasI.jpg",
      duration: "7 days",
      price: "$1,199",
      rating: 4.8,
      reviews: 56,
      difficulty: "Easy",
      category: "beach",
    },
    {
      id: 8,
      title: "Amazon Jungle Adventure",
      description: "Explore the world's largest rainforest ecosystem",
      image: "/images/EGpYQUx0uh0l.jpg",
      duration: "8 days",
      price: "$1,499",
      rating: 4.7,
      reviews: 33,
      difficulty: "Hard",
      category: "adventure",
    },
    {
      id: 9,
      title: "Swiss Alps Luxury Retreat",
      description: "Five-star mountain experience with gourmet dining",
      image: "/images/kSEy5e2xR4e2.jpg",
      duration: "6 days",
      price: "$3,299",
      rating: 5.0,
      reviews: 29,
      difficulty: "Easy",
      category: "luxury",
    },
  ];

  // Filtrer les tours en fonction du filtre actif
  const filteredTours = useMemo(() => {
    if (activeFilter === "all") {
      return tours;
    }
    return tours.filter((tour) => tour.category === activeFilter);
  }, [activeFilter]);

  const filterButtons: { label: string; value: TourCategory }[] = [
    { label: "All Tours", value: "all" },
    { label: "Adventure", value: "adventure" },
    { label: "Beach", value: "beach" },
    { label: "Mountain", value: "mountain" },
    { label: "Luxury", value: "luxury" },
  ];

  return (
    <div className="min-h-screen bg-white flex flex-col items-center overflow-x-hidden font-['Inter']">
      <Header />

      {/* Hero Section */}
      <HeroSection 
        title="Explore Our Tours"
        description="Discover amazing travel experiences curated by our expert team. From mountain adventures to beach escapes, find your perfect tour."
        bgColor="bg-gradient-to-r from-blue-600 to-blue-400"
      />

      {/* Filter Section */}
      <section className="w-full max-w-[1440px] px-4 sm:px-8 md:px-[120px] py-6 md:py-12 flex flex-wrap gap-2 md:gap-4 justify-center">
        {filterButtons.map((filter) => (
          <button
            key={filter.value}
            onClick={() => setActiveFilter(filter.value)}
            className={`px-4 md:px-6 py-2 text-sm md:text-base rounded-full font-semibold transition-all ${
              activeFilter === filter.value
                ? "bg-blue-600 text-white shadow-lg"
                : "bg-gray-200 text-black hover:bg-gray-300"
            }`}
          >
            {filter.label}
          </button>
        ))}      </section>

      {/* Tours Count */}
      <section className="w-full max-w-[1440px] px-4 md:px-[120px] py-4">
        <p className="text-black opacity-60 text-sm">
          Showing {filteredTours.length} tour{filteredTours.length !== 1 ? "s" : ""}
        </p>
      </section>

      {/* Tours Grid */}
      <section className="w-full max-w-[1440px] px-4 sm:px-8 md:px-[120px] py-6 md:py-12">
        {filteredTours.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8">
            {filteredTours.map((tour) => (
              <TourCard key={tour.id} {...tour} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-black opacity-60 text-lg">No tours found in this category.</p>
          </div>
        )}
      </section>

      {/* CTA Section */}
      <section className="w-full max-w-[1200px] mx-auto my-[60px] px-4 md:px-0">
        <div className="bg-gradient-to-r from-blue-600 to-blue-400 rounded-[30px] p-12 text-center text-white">
          <h2 className="text-4xl font-bold font-['Golos_Text'] mb-4">Ready for Your Next Adventure?</h2>
          <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
            Book your tour today and get 15% off your first booking with code TRAVEL15
          </p>
          <a href="/contact">
            <Button className="bg-white text-blue-600 hover:bg-gray-100 font-bold px-8 py-3 rounded-lg">
              Contact Us
            </Button>
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
}
