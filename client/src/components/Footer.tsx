export default function Footer() {
  return (
    <footer className="w-full bg-black text-white py-[60px] px-4 md:px-[120px]">
      <div className="max-w-[1200px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 border-t border-white/10 pt-16">
          <div className="flex flex-col gap-4">
            <span className="text-white text-xl font-bold font-['Golos_Text']">Travel Agency</span>
            <p className="text-white text-xs opacity-60">Your trusted partner for unforgettable travel experiences.</p>
          </div>
          <div className="flex flex-col gap-4">
            <h3 className="text-white text-base font-bold font-['Golos_Text']">Quick Links</h3>
            <div className="flex flex-col gap-2">
              <a href="/tours" className="text-white text-xs opacity-60 hover:opacity-100 transition-opacity">Tours</a>
              <a href="/destinations" className="text-white text-xs opacity-60 hover:opacity-100 transition-opacity">Destinations</a>
              <a href="/about" className="text-white text-xs opacity-60 hover:opacity-100 transition-opacity">About Us</a>
              <a href="/contact" className="text-white text-xs opacity-60 hover:opacity-100 transition-opacity">Contact</a>
            </div>
          </div>
          <div className="flex flex-col gap-4">
            <h3 className="text-white text-base font-bold font-['Golos_Text']">Company</h3>
            <div className="flex flex-col gap-2">
              <a href="#" className="text-white text-xs opacity-60 hover:opacity-100 transition-opacity">Blog</a>
              <a href="#" className="text-white text-xs opacity-60 hover:opacity-100 transition-opacity">Careers</a>
              <a href="#" className="text-white text-xs opacity-60 hover:opacity-100 transition-opacity">Privacy Policy</a>
              <a href="#" className="text-white text-xs opacity-60 hover:opacity-100 transition-opacity">Terms</a>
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
  );
}
