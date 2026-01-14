import { useState } from "react";
import { useLocation } from "wouter";
import { Menu, X } from "lucide-react";

export default function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const [location] = useLocation();

  const isActive = (path: string) => location === path;

  const menuItems = [
    { label: "Home", path: "/" },
    { label: "Tours", path: "/tours" },
    { label: "Destinations", path: "/destinations" },
    { label: "About Us", path: "/about" },
    { label: "Contact", path: "/contact" },
  ];

  return (
    <div className="md:hidden">
      {/* Menu Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        aria-label="Toggle menu"
      >
        {isOpen ? (
          <X className="w-6 h-6 text-black" />
        ) : (
          <Menu className="w-6 h-6 text-black" />
        )}
      </button>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="absolute top-20 left-0 right-0 bg-white border-b border-gray-200 shadow-lg z-50">
          <nav className="flex flex-col p-4 gap-2">
            {menuItems.map((item) => (
              <a
                key={item.path}
                href={item.path}
                onClick={() => setIsOpen(false)}
                className={`px-4 py-3 rounded-lg transition-all ${
                  isActive(item.path)
                    ? "bg-black text-white font-bold"
                    : "text-black font-medium hover:bg-gray-100"
                }`}
              >
                {item.label}
              </a>
            ))}
            <div className="border-t border-gray-200 mt-2 pt-2">
              <button className="w-full px-4 py-3 text-black font-medium hover:bg-gray-100 rounded-lg transition-colors text-left">
                Log in
              </button>
              <button className="w-full px-4 py-3 mt-2 bg-black text-white font-bold rounded-lg hover:bg-gray-800 transition-colors">
                Sign up
              </button>
            </div>
          </nav>
        </div>
      )}
    </div>
  );
}
