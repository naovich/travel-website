import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";
import MobileMenu from "./MobileMenu";

export default function Header() {
  const [location] = useLocation();

  const isActive = (path: string) => location === path;

  return (
    <header className="w-full max-w-[1440px] px-4 md:px-[120px] py-8 flex justify-between items-center mx-auto">
      <a href="/" className="flex items-center gap-1 hover:opacity-80 transition-opacity">
        <span className="text-black text-2xl font-bold font-['Golos_Text']">Travel</span>
        <span className="text-black text-2xl font-bold">✈</span>
      </a>
      
      <nav className="hidden md:flex items-center gap-12">
        <div className="flex items-center gap-6">
          <a 
            href="/" 
            className={`text-black text-xl font-['Golos_Text'] transition-all ${
              isActive('/') ? 'font-bold' : 'font-medium hover:font-bold'
            }`}
          >
            Home
          </a>
          <a 
            href="/tours" 
            className={`text-black text-xl font-['Golos_Text'] transition-all ${
              isActive('/tours') ? 'font-bold' : 'font-medium hover:font-bold'
            }`}
          >
            Tours
          </a>
          <a 
            href="/destinations" 
            className={`text-black text-xl font-['Golos_Text'] transition-all ${
              isActive('/destinations') ? 'font-bold' : 'font-medium hover:font-bold'
            }`}
          >
            Destinations
          </a>
          <a 
            href="/about" 
            className={`text-black text-xl font-['Golos_Text'] transition-all ${
              isActive('/about') ? 'font-bold' : 'font-medium hover:font-bold'
            }`}
          >
            About Us
          </a>
          <a 
            href="/contact" 
            className={`text-black text-xl font-['Golos_Text'] transition-all ${
              isActive('/contact') ? 'font-bold' : 'font-medium hover:font-bold'
            }`}
          >
            Contact
          </a>
        </div>
      </nav>

      <div className="flex items-center gap-6">
        <div className="hidden md:flex items-center gap-6">
          <span className="text-black text-xl font-medium font-['Golos_Text'] cursor-pointer hover:opacity-70 transition-opacity">
            Log in
          </span>
          <Button className="h-10 px-6 bg-black rounded-xl hover:bg-gray-800 text-white text-xl font-medium font-['Golos_Text']">
            Sign up
          </Button>
        </div>
        <MobileMenu />
      </div>
    </header>
  );
}
