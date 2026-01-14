import { Button } from "@/components/ui/button";
import { Award, Users, Globe, Heart } from "lucide-react";

export default function About() {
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
            <a href="/destinations" className="text-black text-xl font-medium font-['Golos_Text'] hover:font-bold">Destinations</a>
            <a href="/about" className="text-black text-xl font-bold font-['Golos_Text']">About Us</a>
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
      <section className="w-full bg-gradient-to-r from-purple-600 to-purple-400 py-20 px-4">
        <div className="max-w-[1200px] mx-auto text-center text-white">
          <h1 className="text-5xl font-bold font-['Golos_Text'] mb-4">About Travel Agency</h1>
          <p className="text-xl opacity-90 max-w-2xl mx-auto">
            Creating unforgettable travel experiences since 2010. We believe travel transforms lives.
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="w-full max-w-[1200px] px-4 md:px-[120px] py-[60px]">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <img 
              className="w-full h-[400px] object-cover rounded-[20px]" 
              src="/images/EGpYQUx0uh0l.jpg" 
              alt="Our Story"
            />
          </div>
          <div className="flex flex-col gap-6">
            <h2 className="text-4xl font-bold font-['Golos_Text']">Our Story</h2>
            <p className="text-black opacity-70 leading-relaxed">
              Founded in 2010, Travel Agency started with a simple mission: to make world travel accessible and unforgettable for everyone. What began as a small team of passionate travel enthusiasts has grown into a leading travel company serving thousands of travelers annually.
            </p>
            <p className="text-black opacity-70 leading-relaxed">
              We've built our reputation on personalized service, attention to detail, and a deep commitment to creating authentic travel experiences. Our team of expert travel consultants works tirelessly to ensure every journey is perfectly tailored to your desires and expectations.
            </p>
            <p className="text-black opacity-70 leading-relaxed">
              Today, we operate in over 50 countries and have helped more than 100,000 travelers discover the world's most beautiful destinations.
            </p>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="w-full bg-gray-50 py-[60px] px-4">
        <div className="max-w-[1200px] mx-auto">
          <h2 className="text-4xl font-bold font-['Golos_Text'] text-center mb-16">Our Values</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white rounded-[20px] p-8 text-center shadow-sm hover:shadow-md transition-shadow">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Globe className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold font-['Golos_Text'] mb-3">Global Reach</h3>
              <p className="text-black opacity-60">We connect travelers to destinations across the globe with local expertise and international standards.</p>
            </div>

            <div className="bg-white rounded-[20px] p-8 text-center shadow-sm hover:shadow-md transition-shadow">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl font-bold font-['Golos_Text'] mb-3">Passion</h3>
              <p className="text-black opacity-60">We are passionate about travel and dedicated to sharing that passion with every client.</p>
            </div>

            <div className="bg-white rounded-[20px] p-8 text-center shadow-sm hover:shadow-md transition-shadow">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-bold font-['Golos_Text'] mb-3">Excellence</h3>
              <p className="text-black opacity-60">We strive for excellence in every aspect of our service, from planning to execution.</p>
            </div>

            <div className="bg-white rounded-[20px] p-8 text-center shadow-sm hover:shadow-md transition-shadow">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-orange-600" />
              </div>
              <h3 className="text-xl font-bold font-['Golos_Text'] mb-3">Community</h3>
              <p className="text-black opacity-60">We believe in supporting local communities and sustainable travel practices.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="w-full max-w-[1200px] px-4 md:px-[120px] py-[60px]">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-5xl font-bold font-['Golos_Text'] text-blue-600 mb-2">100K+</div>
            <p className="text-black opacity-60">Happy Travelers</p>
          </div>
          <div>
            <div className="text-5xl font-bold font-['Golos_Text'] text-green-600 mb-2">50+</div>
            <p className="text-black opacity-60">Countries</p>
          </div>
          <div>
            <div className="text-5xl font-bold font-['Golos_Text'] text-purple-600 mb-2">500+</div>
            <p className="text-black opacity-60">Tours & Experiences</p>
          </div>
          <div>
            <div className="text-5xl font-bold font-['Golos_Text'] text-orange-600 mb-2">14</div>
            <p className="text-black opacity-60">Years of Excellence</p>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="w-full bg-gray-50 py-[60px] px-4">
        <div className="max-w-[1200px] mx-auto">
          <h2 className="text-4xl font-bold font-['Golos_Text'] text-center mb-16">Our Team</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "Sarah Johnson", role: "Founder & CEO", image: "/images/P3MvYi0cMsu9.jpg" },
              { name: "Michael Chen", role: "Head of Tours", image: "/images/J5HbOPMlmodA.jpg" },
              { name: "Emma Williams", role: "Customer Experience", image: "/images/Bh2ZIV4YbasI.jpg" },
            ].map((member, idx) => (
              <div key={idx} className="bg-white rounded-[20px] overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                <img 
                  className="w-full h-[300px] object-cover" 
                  src={member.image} 
                  alt={member.name}
                />
                <div className="p-6 text-center">
                  <h3 className="text-xl font-bold font-['Golos_Text'] mb-1">{member.name}</h3>
                  <p className="text-black opacity-60">{member.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="w-full max-w-[1200px] mx-auto my-[60px] px-4 md:px-0">
        <div className="bg-gradient-to-r from-purple-600 to-purple-400 rounded-[30px] p-12 text-center text-white">
          <h2 className="text-4xl font-bold font-['Golos_Text'] mb-4">Join Our Community</h2>
          <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
            Start your journey with us today and become part of a global community of travelers.
          </p>
          <Button className="bg-white text-purple-600 hover:bg-gray-100 font-bold px-8 py-3 rounded-lg">
            Get Started
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="w-full bg-black text-white py-[60px] px-4 md:px-[120px]">
        <div className="max-w-[1200px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 border-t border-white/10 pt-16">
            <div className="flex flex-col gap-4">
              <span className="text-white text-xl font-bold font-['Golos_Text']">Travel Agency</span>
              <p className="text-white text-xs opacity-60">Making travel dreams come true since 2010.</p>
            </div>
            <div className="flex flex-col gap-4">
              <h3 className="text-white text-base font-bold font-['Golos_Text']">Company</h3>
              <div className="flex flex-col gap-2">
                <a href="/about" className="text-white text-xs opacity-60 hover:opacity-100">About Us</a>
                <a href="#" className="text-white text-xs opacity-60 hover:opacity-100">Careers</a>
                <a href="#" className="text-white text-xs opacity-60 hover:opacity-100">Press</a>
                <a href="#" className="text-white text-xs opacity-60 hover:opacity-100">Blog</a>
              </div>
            </div>
            <div className="flex flex-col gap-4">
              <h3 className="text-white text-base font-bold font-['Golos_Text']">Resources</h3>
              <div className="flex flex-col gap-2">
                <a href="/tours" className="text-white text-xs opacity-60 hover:opacity-100">Tours</a>
                <a href="/destinations" className="text-white text-xs opacity-60 hover:opacity-100">Destinations</a>
                <a href="#" className="text-white text-xs opacity-60 hover:opacity-100">Travel Guide</a>
                <a href="#" className="text-white text-xs opacity-60 hover:opacity-100">FAQ</a>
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
