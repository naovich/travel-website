import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";

export default function Home() {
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
            <div className="flex-1 h-[248px] rounded-[20px] overflow-hidden relative group cursor-pointer">
              <img className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" src="/images/ZUxffcaBsxRU.jpg" alt="USA" />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
              <span className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white text-2xl font-bold font-['Golos_Text']">USA</span>
              <div className="absolute top-4 right-4 bg-black px-3 py-1 rounded-lg">
                <span className="text-white text-xs font-medium">7 tours</span>
              </div>
            </div>
            <div className="flex-1 h-[248px] rounded-[20px] overflow-hidden relative group cursor-pointer">
              <img className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" src="/images/Y3ZcWqcRR691.jpg" alt="Turkey" />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
              <span className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white text-2xl font-bold font-['Golos_Text']">Turkey</span>
              <div className="absolute top-4 right-4 bg-black px-3 py-1 rounded-lg">
                <span className="text-white text-xs font-medium">6 tours</span>
              </div>
            </div>
          </div>

          {/* Row 2 */}
          <div className="flex flex-col md:flex-row gap-6">
            <div className="flex-1 h-[248px] rounded-[20px] overflow-hidden relative group cursor-pointer">
              <img className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" src="/images/9k7uuitfo1dm.jpg" alt="Australia" />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
              <span className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white text-2xl font-bold font-['Golos_Text']">Australia</span>
              <div className="absolute top-4 right-4 bg-black px-3 py-1 rounded-lg">
                <span className="text-white text-xs font-medium">7 tours</span>
              </div>
            </div>
            <div className="flex-1 h-[248px] rounded-[20px] overflow-hidden relative group cursor-pointer">
              <img className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" src="/images/b4BGCc8h6Kwu.jpg" alt="France" />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
              <span className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white text-2xl font-bold font-['Golos_Text']">France</span>
              <div className="absolute top-4 right-4 bg-black px-3 py-1 rounded-lg">
                <span className="text-white text-xs font-medium">5 tours</span>
              </div>
            </div>
            <div className="flex-1 h-[248px] rounded-[20px] overflow-hidden relative group cursor-pointer">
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
      <section className="w-full max-w-[1440px] px-4 md:px-[120px] py-[60px]">
        <div className="mb-12">
          <h2 className="text-4xl font-bold font-['Golos_Text'] mb-2">Top Tours</h2>
          <p className="text-black opacity-60">Discover our most popular travel packages</p>
        </div>

        <div className="flex items-center gap-6">
          <button className="w-[42px] h-[42px] bg-[#f3f2f2] rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors">
            <img className="w-[9px] opacity-60" src="/5-130.svg" alt="prev" />
          </button>

          <div className="flex gap-6 overflow-x-auto pb-4 md:pb-0 scrollbar-hide flex-1">
            {/* Card 1 */}
            <div className="min-w-[300px] md:min-w-[384px] h-[500px] rounded-[20px] overflow-hidden relative group">
              <img className="w-full h-full object-cover" src="/images/b4BGCc8h6Kwu.jpg" alt="France" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute top-6 right-6 bg-black px-3 py-1 rounded-lg">
                <span className="text-white text-xs font-medium">Special offer</span>
              </div>
              <div className="absolute bottom-8 left-8 text-white">
                <h3 className="text-2xl font-bold font-['Golos_Text'] leading-tight">France - 5 days in<br/>Paris, Nice</h3>
              </div>
            </div>

            {/* Card 2 */}
            <div className="min-w-[300px] md:min-w-[384px] h-[500px] rounded-[20px] overflow-hidden relative group">
              <img className="w-full h-full object-cover" src="/images/3pghBviGZTro.jpg" alt="UAE" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-8 left-8 text-white">
                <h3 className="text-2xl font-bold font-['Golos_Text'] leading-tight">UAE - 7 days in<br/>Abu Dhabi, Dubai</h3>
              </div>
            </div>

            {/* Card 3 */}
            <div className="min-w-[300px] md:min-w-[384px] h-[500px] rounded-[20px] overflow-hidden relative group">
              <img className="w-full h-full object-cover" src="/images/ZczmI8ymIZzW.jpg" alt="Greece" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute top-6 right-6 bg-black px-3 py-1 rounded-lg">
                <span className="text-white text-xs font-medium">20% off</span>
              </div>
              <div className="absolute bottom-8 left-8 text-white">
                <h3 className="text-2xl font-bold font-['Golos_Text'] leading-tight">Greece - 5 days<br/>in Santorini</h3>
              </div>
            </div>
          </div>

          <button className="w-[42px] h-[42px] bg-[#f3f2f2] rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors rotate-180">
            <img className="w-[9px] opacity-60" src="/5-130.svg" alt="next" />
          </button>
        </div>

        <div className="text-center mt-12">
          <a href="/tours" className="text-black font-bold font-['Golos_Text'] hover:opacity-70 transition-opacity">
            All Tours →
          </a>
        </div>
      </section>

      {/* Why Book With Us Section */}
      <section className="w-full bg-gray-50 py-[60px] px-4">
        <div className="max-w-[1200px] mx-auto">
          <h2 className="text-4xl font-bold font-['Golos_Text'] text-center mb-16">Luxury Tours & Travel</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-[20px] p-8 text-center shadow-sm hover:shadow-md transition-shadow">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🔒</span>
              </div>
              <h3 className="text-xl font-bold font-['Golos_Text'] mb-3">Book With Confidence</h3>
              <p className="text-black opacity-60">Senectus commodo morbi aliquet eget quis gravida. Ut vel curabitur ut a id tempor.</p>
            </div>

            <div className="bg-white rounded-[20px] p-8 text-center shadow-sm hover:shadow-md transition-shadow">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">😌</span>
              </div>
              <h3 className="text-xl font-bold font-['Golos_Text'] mb-3">Stress-free experience</h3>
              <p className="text-black opacity-60">Senectus commodo morbi aliquet eget quis gravida. Ut vel curabitur ut a id tempor.</p>
            </div>

            <div className="bg-white rounded-[20px] p-8 text-center shadow-sm hover:shadow-md transition-shadow">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">✨</span>
              </div>
              <h3 className="text-xl font-bold font-['Golos_Text'] mb-3">Flexible tour options</h3>
              <p className="text-black opacity-60">Viverra non commodo vel ac aliquet. Ac euismod tincidunt sed quam pharetra laoreet.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="w-full max-w-[1200px] mx-auto my-[60px] px-4 md:px-0">
        <div className="bg-gradient-to-r from-blue-600 to-blue-400 rounded-[30px] p-12 text-center text-white">
          <h2 className="text-4xl font-bold font-['Golos_Text'] mb-4">Ready to Explore?</h2>
          <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
            Start your journey today and discover amazing destinations around the world.
          </p>
          <a href="/tours">
            <Button className="bg-white text-blue-600 hover:bg-gray-100 font-bold px-8 py-3 rounded-lg">
              Browse Tours
            </Button>
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
}
