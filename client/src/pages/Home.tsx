import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, MapPin, Calendar, Users, ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-white flex flex-col items-center overflow-x-hidden font-['Inter']">
      {/* Header */}
      <header className="w-full max-w-[1440px] px-4 md:px-[120px] py-8 flex justify-between items-center">
        <div className="flex items-center gap-1">
          <span className="text-black text-2xl font-bold font-['Golos_Text']">Travel</span>
          <img className="w-8 h-6 object-contain" src="/5-34.svg" alt="logo icon" />
        </div>
        
        <nav className="hidden md:flex items-center gap-12">
          <div className="flex items-center gap-6">
            <a href="#" className="text-black text-xl font-bold font-['Golos_Text']">Home</a>
            <a href="#" className="text-black text-xl font-medium font-['Golos_Text']">Tours</a>
            <a href="#" className="text-black text-xl font-medium font-['Golos_Text']">Destinations</a>
            <a href="#" className="text-black text-xl font-medium font-['Golos_Text']">About Us</a>
            <a href="#" className="text-black text-xl font-medium font-['Golos_Text']">Contact</a>
          </div>
          <img className="w-6 h-6" src="/5-46.svg" alt="menu icon" />
        </nav>

        <div className="hidden md:flex items-center gap-6">
          <span className="text-black text-xl font-medium font-['Golos_Text'] cursor-pointer">Log in</span>
          <Button className="h-10 px-6 bg-black rounded-xl hover:bg-gray-800 text-white text-xl font-medium font-['Golos_Text']">
            Sign up
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative w-full max-w-[1200px] h-[600px] mx-auto mt-4 mb-20 px-4 md:px-0">
        <div className="w-full h-[550px] rounded-[30px] overflow-hidden relative">
          <img className="w-full h-full object-cover" src="/5-54.webp" alt="Hero background" />
          {/* Removed the duplicate text overlay that was causing the visual glitch. 
              The text is already embedded in the image /5-54.webp based on the visual inspection.
              If the text is NOT in the image, we should uncomment and fix the positioning.
              However, looking at the screenshot, it seems like there's a double text issue.
              Let's assume the text IS in the image (common in Figma exports) OR we need to position it better.
              
              Wait, looking at the screenshot, the text "Live your dream destinations" appears twice slightly offset.
              This usually means the image has the text AND we are rendering text on top of it.
              OR we are rendering it twice.
              
              Let's check the original code.jsx.
              Line 25: <img ... src="...5:54" />
              There is NO text overlay in the original code.jsx for the hero title!
              The original code.jsx has the image 5-54 covering everything.
              BUT, wait, the original code.jsx DOES NOT have the text "Live your dream..." as a separate div.
              It seems the text might be part of the image 5-54 in the export?
              
              Let's look at the file list again.
              There is no separate text layer in the code.jsx for the main title.
              This strongly suggests the text is baked into the image 5-54.webp.
              
              So I should REMOVE the text overlay I added in the refactor.
          */}
        </div>

        {/* Search Bar */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[90%] md:w-[1000px] h-auto md:h-24 bg-white rounded-[20px] shadow-lg p-4 md:px-6 md:py-5 flex flex-col md:flex-row justify-between items-center gap-4 md:gap-0">
          <div className="flex flex-col md:flex-row items-center gap-4 md:gap-[134px] w-full md:w-auto">
            <div className="flex items-center gap-3 w-full md:w-auto">
              <img className="w-6 h-6 opacity-40" src="/5-62.svg" alt="location" />
              <div className="flex flex-col">
                <span className="text-black text-xl font-semibold font-['Golos_Text']">Location</span>
                <span className="text-black text-base opacity-40">Where are you going?</span>
              </div>
            </div>
            
            <div className="hidden md:block w-[1px] h-10 bg-gray-200"></div>

            <div className="flex items-center gap-3 w-full md:w-auto">
              <img className="w-6 h-6 opacity-40" src="/5-69.svg" alt="date" />
              <div className="flex flex-col">
                <span className="text-black text-xl font-semibold font-['Golos_Text']">Date</span>
                <span className="text-black text-base opacity-40">Set date</span>
              </div>
            </div>

            <div className="hidden md:block w-[1px] h-10 bg-gray-200"></div>

            <div className="flex items-center gap-3 w-full md:w-auto">
              <img className="w-6 h-6 opacity-40" src="/5-78.svg" alt="guests" />
              <div className="flex flex-col">
                <span className="text-black text-xl font-semibold font-['Golos_Text']">Guests</span>
                <span className="text-black text-base opacity-40">2 guests, 1 room</span>
              </div>
            </div>
          </div>

          <Button className="w-full md:w-auto h-10 px-5 bg-black rounded-xl hover:bg-gray-800 flex items-center gap-2">
            <img className="w-5 h-5" src="/5-88.svg" alt="search" />
            <span className="text-white text-base font-medium font-['Golos_Text']">Search</span>
          </Button>
        </div>
      </section>

      {/* Popular Destinations */}
      <section className="w-full max-w-[1440px] px-4 md:px-[120px] py-[60px] flex flex-col items-center gap-[60px]">
        <div className="flex flex-col items-center gap-5 text-center">
          <h2 className="text-black text-[40px] font-bold font-['Golos_Text']">Popular Destinations</h2>
          <p className="max-w-[800px] text-black text-base opacity-60">
            Facilisi vulputate malesuada libero vitae fusce placerat dignissim blandit. <br className="hidden md:block"/>
            Duis risus sagittis praesent velit quis egestas. Ac diam nec a amet enim odio id lectus convallis.
          </p>
          <div className="flex items-center gap-2 cursor-pointer hover:opacity-80">
            <span className="text-black text-base font-semibold font-['Golos_Text']">All Destinations</span>
            <img className="w-3 opacity-60" src="/5-98.svg" alt="arrow" />
          </div>
        </div>

        <div className="flex flex-col gap-6 w-full max-w-[1200px]">
          {/* Row 1 */}
          <div className="flex flex-col md:flex-row gap-6">
            <div className="flex-1 h-[248px] rounded-[20px] overflow-hidden relative group cursor-pointer">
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
      </section>

      {/* Top Destinations */}
      <section className="w-full max-w-[1440px] px-4 md:px-[120px] py-[60px] flex flex-col items-center gap-[60px]">
        <h2 className="text-black text-[40px] font-bold font-['Inter']">Top Destinations</h2>
        
        <div className="flex items-center gap-6 w-full justify-center">
          <button className="w-[42px] h-[42px] bg-[#f3f2f2] rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors">
            <img className="w-[9px] opacity-60" src="/5-130.svg" alt="prev" />
          </button>

          <div className="flex gap-6 overflow-x-auto pb-4 md:pb-0 scrollbar-hide">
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
              <img className="w-full h-full object-cover" src="/images/ZczmI8ymIZzW.jpg" alt="Czech Republic" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute top-6 right-6 bg-black px-3 py-1 rounded-lg">
                <span className="text-white text-xs font-medium">20% off</span>
              </div>
              <div className="absolute bottom-8 left-8 text-white">
                <h3 className="text-2xl font-bold font-['Golos_Text'] leading-tight">Czech Republic - 5 days<br/>in Prague</h3>
              </div>
            </div>
          </div>

          <button className="w-[42px] h-[42px] bg-[#f3f2f2] rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors rotate-180">
            <img className="w-[9px] opacity-60" src="/5-130.svg" alt="next" />
          </button>
        </div>

        <div className="flex items-center gap-2 cursor-pointer hover:opacity-80">
          <span className="text-black text-base font-semibold font-['Golos_Text']">All Destinations</span>
          <img className="w-3 opacity-60" src="/5-145.svg" alt="arrow" />
        </div>
      </section>

      {/* Features Section */}
      <section className="w-full max-w-[1440px] px-4 md:px-[120px] py-[60px] flex flex-col md:flex-row justify-between items-start gap-10 md:gap-0">
        <div className="flex flex-col items-center gap-5 text-center flex-1">
          <div className="w-16 h-16 relative">
            <img className="w-full h-full opacity-60" src="/5-151.svg" alt="Luxury Tours" />
          </div>
          <div className="flex flex-col gap-2">
            <h3 className="text-black text-xl font-bold font-['Golos_Text']">Luxury Tours & Travel</h3>
            <span className="text-black text-sm opacity-60">Book With Confidence</span>
            <p className="text-black text-xs opacity-40 max-w-[250px]">
              Senectus commodo morbi aliquet eget quis gravida. Ut vel curabitur ut a id tempor. Viverra non commodo...
            </p>
          </div>
        </div>

        <div className="flex flex-col items-center gap-5 text-center flex-1">
          <div className="w-16 h-16 relative">
            <img className="w-full h-full opacity-60" src="/5-160.svg" alt="Stress-free" />
          </div>
          <div className="flex flex-col gap-2">
            <h3 className="text-black text-xl font-bold font-['Golos_Text']">Luxury Tours & Travel</h3>
            <span className="text-black text-sm opacity-60">Stress-free experience</span>
            <p className="text-black text-xs opacity-40 max-w-[250px]">
              Senectus commodo morbi aliquet eget quis gravida. Ut vel curabitur ut a id tempor. Viverra non commodo...
            </p>
          </div>
        </div>

        <div className="flex flex-col items-center gap-5 text-center flex-1">
          <div className="w-16 h-16 relative">
            <img className="w-full h-full opacity-60" src="/5-169.svg" alt="Flexible" />
          </div>
          <div className="flex flex-col gap-2">
            <h3 className="text-black text-xl font-bold font-['Golos_Text']">Luxury Tours & Travel</h3>
            <span className="text-black text-sm opacity-60">Flexible tour options</span>
            <p className="text-black text-xs opacity-40 max-w-[250px]">
              Viverra non commodo vel ac aliquet. Ac euismod tincidunt sed quam pharetra laoreet nisl mollis vitae.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Destinations */}
      <section className="w-full max-w-[1440px] px-4 md:px-[120px] py-[60px] flex flex-col items-center gap-[60px]">
        <div className="text-center">
          <h2 className="text-black text-[40px] font-bold font-['Golos_Text'] mb-5">Featured Destinations</h2>
          <p className="text-black text-base opacity-60">Facilisi vulputate malesuada libero vitae fusce placerat dignissim blandit.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
          {/* Card 1 */}
          <div className="bg-white rounded-[20px] overflow-hidden shadow-sm hover:shadow-md transition-shadow">
            <div className="h-[180px] relative">
              <img className="w-full h-full object-cover" src="/5-181.webp" alt="Venice" />
              <div className="absolute top-4 right-4 bg-black px-2 py-1 rounded">
                <span className="text-white text-[10px] font-bold">20% off</span>
              </div>
            </div>
            <div className="p-4 flex flex-col gap-3">
              <h3 className="text-black text-base font-bold font-['Golos_Text']">Venice, Rome and Milan-9 Days</h3>
              <div className="flex items-center gap-2">
                <div className="flex gap-1">
                  {[1,2,3,4,5].map(i => (
                    <img key={i} className="w-3 h-3" src="/5-188.svg" alt="star" />
                  ))}
                </div>
                <span className="text-black text-[10px] opacity-60">(1 Review)</span>
              </div>
              <div className="flex items-center gap-1">
                <span className="text-black text-xs opacity-40">From</span>
                <span className="text-black text-xs opacity-40 line-through">$900</span>
                <span className="text-black text-sm font-bold">$900</span>
              </div>
            </div>
          </div>

          {/* Card 2 */}
          <div className="bg-white rounded-[20px] overflow-hidden shadow-sm hover:shadow-md transition-shadow">
            <div className="h-[180px] relative">
              <img className="w-full h-full object-cover" src="/5-202.webp" alt="Istanbul" />
            </div>
            <div className="p-4 flex flex-col gap-3">
              <h3 className="text-black text-base font-bold font-['Golos_Text']">Istanbul, Ankara and Antalya-6 Days</h3>
              <div className="flex items-center gap-2">
                <div className="flex gap-1">
                  {[1,2,3,4,5].map(i => (
                    <img key={i} className="w-3 h-3" src="/5-207.svg" alt="star" />
                  ))}
                </div>
                <span className="text-black text-[10px] opacity-60">(1 Review)</span>
              </div>
              <div className="flex items-center gap-1">
                <span className="text-black text-xs opacity-40">From</span>
                <span className="text-black text-sm font-bold">$600</span>
              </div>
            </div>
          </div>

          {/* Card 3 */}
          <div className="bg-white rounded-[20px] overflow-hidden shadow-sm hover:shadow-md transition-shadow">
            <div className="h-[180px] relative">
              <img className="w-full h-full object-cover" src="/5-219.webp" alt="Berlin" />
            </div>
            <div className="p-4 flex flex-col gap-3">
              <h3 className="text-black text-base font-bold font-['Golos_Text']">Berlin, Hamburg and Munich-5 Days</h3>
              <div className="flex items-center gap-2">
                <div className="flex gap-1">
                  {[1,2,3,4,5].map(i => (
                    <img key={i} className="w-3 h-3" src="/5-224.svg" alt="star" />
                  ))}
                </div>
                <span className="text-black text-[10px] opacity-60">(1 Review)</span>
              </div>
              <div className="flex items-center gap-1">
                <span className="text-black text-xs opacity-40">From</span>
                <span className="text-black text-sm font-bold">$650</span>
              </div>
            </div>
          </div>

          {/* Card 4 */}
          <div className="bg-white rounded-[20px] overflow-hidden shadow-sm hover:shadow-md transition-shadow">
            <div className="h-[180px] relative">
              <img className="w-full h-full object-cover" src="/5-236.webp" alt="Sydney" />
            </div>
            <div className="p-4 flex flex-col gap-3">
              <h3 className="text-black text-base font-bold font-['Golos_Text']">Sydney, Melbourne and Canberra-9 Days</h3>
              <div className="flex items-center gap-2">
                <div className="flex gap-1">
                  {[1,2,3,4,5].map(i => (
                    <img key={i} className="w-3 h-3" src="/5-241.svg" alt="star" />
                  ))}
                </div>
                <span className="text-black text-[10px] opacity-60">(1 Review)</span>
              </div>
              <div className="flex items-center gap-1">
                <span className="text-black text-xs opacity-40">From</span>
                <span className="text-black text-sm font-bold">$2200</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="w-full max-w-[1440px] px-4 md:px-[120px] py-[60px] flex flex-col items-center gap-[60px]">
        <h2 className="text-black text-[40px] font-bold font-['Golos_Text']">What our clients say about us</h2>
        
        <div className="flex flex-col items-center gap-6 max-w-[800px] text-center">
          <div className="relative">
            <div className="w-[100px] h-[100px] rounded-full overflow-hidden border-4 border-white shadow-lg">
              <img className="w-full h-full object-cover" src="/5-256.webp" alt="Kristin Krause" />
            </div>
            <div className="absolute -top-2 -right-2 bg-black rounded-full p-2">
              <img className="w-4 h-4" src="/5-259.svg" alt="quote" />
            </div>
          </div>
          
          <h3 className="text-black text-xl font-bold font-['Golos_Text']">Kristin Krause</h3>
          
          <p className="text-black text-base opacity-60 italic">
            Eu id cras morbi consectetur viverra eleifend pellentesque dui. Senectus commodo morbi aliquet eget quis gravida. Ut vel curabitur ut a id tempor. Viverra non commodo vel ac aliquet. Ac euismod tincidunt sed quam pharetra laoreet nisl mollis vitae.
          </p>

          <div className="flex gap-2">
            <div className="w-2 h-2 rounded-full bg-black opacity-20"></div>
            <div className="w-2 h-2 rounded-full bg-black"></div>
            <div className="w-2 h-2 rounded-full bg-black opacity-20"></div>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="w-full max-w-[1200px] mx-auto my-[60px] px-4 md:px-0">
        <div className="bg-white rounded-[30px] shadow-lg overflow-hidden flex flex-col md:flex-row h-auto md:h-[350px]">
          <div className="w-full md:w-1/2 h-[250px] md:h-full relative">
            <img className="w-full h-full object-cover" src="/5-267.webp" alt="Newsletter" />
          </div>
          <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center gap-6">
            <h2 className="text-black text-[32px] font-bold font-['Golos_Text'] leading-tight">
              Get special offers and more from Travel
            </h2>
            <p className="text-black text-base opacity-60">
              Facilisi vulputate malesuada libero vitae fusce placerat dignissim blandit.
            </p>
            <div className="flex items-center gap-4 bg-white border border-gray-200 rounded-xl p-2 pl-4">
              <input 
                type="email" 
                placeholder="Email address" 
                className="flex-1 outline-none text-black text-sm"
              />
              <Button className="bg-black text-white rounded-lg px-6 py-2 hover:bg-gray-800">
                Subscribe
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Blog */}
      <section className="w-full max-w-[1440px] px-4 md:px-[120px] py-[60px] flex flex-col items-center gap-[60px]">
        <div className="text-center">
          <h2 className="text-black text-[40px] font-bold font-['Golos_Text'] mb-4">News From Our Blog</h2>
          <p className="text-black text-base opacity-60">Mauris a sem ultrices varius. Hendrerit sit aliquet metus facilisis varius.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full">
          {/* Blog 1 */}
          <div className="flex flex-col gap-4 group cursor-pointer">
            <div className="h-[250px] rounded-[20px] overflow-hidden">
              <img className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" src="/5-283.webp" alt="Blog 1" />
            </div>
            <div className="flex flex-col gap-2">
              <span className="text-black text-xs opacity-60">Tours</span>
              <h3 className="text-black text-lg font-bold font-['Golos_Text']">What are the must-visit destination in Thailand?</h3>
              <div className="flex items-center gap-2 mt-2">
                <span className="text-black text-xs font-medium">Read more</span>
                <img className="w-3 opacity-60" src="/5-290.svg" alt="arrow" />
              </div>
            </div>
          </div>

          {/* Blog 2 */}
          <div className="flex flex-col gap-4 group cursor-pointer">
            <div className="h-[250px] rounded-[20px] overflow-hidden">
              <img className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" src="/5-292.webp" alt="Blog 2" />
            </div>
            <div className="flex flex-col gap-2">
              <span className="text-black text-xs opacity-60">Adventure</span>
              <h3 className="text-black text-lg font-bold font-['Golos_Text']">Istanbul welcomes more than 6 min foreign tourists</h3>
              <div className="flex items-center gap-2 mt-2">
                <span className="text-black text-xs font-medium">Read more</span>
                <img className="w-3 opacity-60" src="/5-299.svg" alt="arrow" />
              </div>
            </div>
          </div>

          {/* Blog 3 */}
          <div className="flex flex-col gap-4 group cursor-pointer">
            <div className="h-[250px] rounded-[20px] overflow-hidden">
              <img className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" src="/5-301.webp" alt="Blog 3" />
            </div>
            <div className="flex flex-col gap-2">
              <span className="text-black text-xs opacity-60">Tourism & Travel</span>
              <h3 className="text-black text-lg font-bold font-['Golos_Text']">2023 will be a record year for czech tourism</h3>
              <div className="flex items-center gap-2 mt-2">
                <span className="text-black text-xs font-medium">Read more</span>
                <img className="w-3 opacity-60" src="/5-308.svg" alt="arrow" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="w-full bg-black text-white py-[60px] px-4 md:px-[120px] relative overflow-hidden">
        {/* Background decorations */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
           <img className="absolute top-10 left-[20%] opacity-20 w-20" src="/5-310.svg" alt="decoration" />
           <img className="absolute bottom-10 right-[20%] opacity-20 w-20" src="/5-323.svg" alt="decoration" />
        </div>

        <div className="max-w-[1200px] mx-auto relative z-10">
          <div className="flex flex-col items-center gap-4 mb-16">
            <span className="text-white text-base opacity-60">Don't Know Which Destination To Choose?</span>
            <h2 className="text-white text-[32px] font-bold font-['Golos_Text']">Call Us (858) 577-3477</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 border-t border-white/10 pt-16">
            {/* Column 1 */}
            <div className="flex flex-col gap-6">
              <div className="flex items-center gap-2">
                <span className="text-white text-xl font-bold font-['Golos_Text']">Travel Agency</span>
                <img className="w-6 h-6 invert" src="/5-34.svg" alt="logo" />
              </div>
              <p className="text-white text-xs opacity-60 leading-relaxed">
                Lorem ipsum dolor sit amet consectetur. Enim nulla suscipit leo integer bibendum ultrices. Nulla sed arcu amet montes tellus sit sem quis.
              </p>
              <div className="flex gap-4">
                <img className="w-4 h-4 opacity-60 cursor-pointer hover:opacity-100" src="/5-345.svg" alt="facebook" />
                <img className="w-4 h-4 opacity-60 cursor-pointer hover:opacity-100" src="/5-348.svg" alt="twitter" />
                <img className="w-4 h-4 opacity-60 cursor-pointer hover:opacity-100" src="/5-353.svg" alt="instagram" />
              </div>
            </div>

            {/* Column 2 */}
            <div className="flex flex-col gap-4">
              <h3 className="text-white text-base font-bold font-['Golos_Text']">Destinations</h3>
              <div className="flex flex-col gap-2">
                <a href="#" className="text-white text-xs opacity-60 hover:opacity-100">Egypt</a>
                <a href="#" className="text-white text-xs opacity-60 hover:opacity-100">Turkey</a>
                <a href="#" className="text-white text-xs opacity-60 hover:opacity-100">USA</a>
                <a href="#" className="text-white text-xs opacity-60 hover:opacity-100">France</a>
                <a href="#" className="text-white text-xs opacity-60 hover:opacity-100">Greece</a>
              </div>
            </div>

            {/* Column 3 */}
            <div className="flex flex-col gap-4">
              <h3 className="text-white text-base font-bold font-['Golos_Text']">Useful Links</h3>
              <div className="flex flex-col gap-2">
                <a href="#" className="text-white text-xs opacity-60 hover:opacity-100">About Us</a>
                <a href="#" className="text-white text-xs opacity-60 hover:opacity-100">Travel Blog</a>
                <a href="#" className="text-white text-xs opacity-60 hover:opacity-100">Be Our Partner</a>
                <a href="#" className="text-white text-xs opacity-60 hover:opacity-100">F.A.Q</a>
                <a href="#" className="text-white text-xs opacity-60 hover:opacity-100">Privacy Policy</a>
              </div>
            </div>

            {/* Column 4 */}
            <div className="flex flex-col gap-4">
              <h3 className="text-white text-base font-bold font-['Golos_Text']">Contact</h3>
              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-2">
                  <span className="text-white text-xs opacity-60">(996) 675-9022</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-white text-xs opacity-60">mschwartz@icloud.com</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-white text-xs opacity-60">43 W. Wellington Road Fairhope, AL 36532</span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-16 text-center">
            <span className="text-white text-[10px] opacity-40">©Copyright Travel Agency 2023. Design by Figma.guru</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
