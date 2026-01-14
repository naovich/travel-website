import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import TourCard from "@/components/TourCard";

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
      <Header />

      {/* Hero Section */}
      <HeroSection 
        title="Explore Our Tours"
        description="Discover amazing travel experiences curated by our expert team. From mountain adventures to beach escapes, find your perfect tour."
        bgColor="bg-gradient-to-r from-blue-600 to-blue-400"
      />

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
            <TourCard key={tour.id} {...tour} />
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

      <Footer />
    </div>
  );
}
