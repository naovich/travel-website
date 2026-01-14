import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Mail, Phone, MapPin, Clock } from "lucide-react";
import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    alert("Thank you for your message! We'll get back to you soon.");
    setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
  };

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
            <a href="/about" className="text-black text-xl font-medium font-['Golos_Text'] hover:font-bold">About Us</a>
            <a href="/contact" className="text-black text-xl font-bold font-['Golos_Text']">Contact</a>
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
      <section className="w-full bg-gradient-to-r from-red-600 to-red-400 py-20 px-4">
        <div className="max-w-[1200px] mx-auto text-center text-white">
          <h1 className="text-5xl font-bold font-['Golos_Text'] mb-4">Get In Touch</h1>
          <p className="text-xl opacity-90 max-w-2xl mx-auto">
            Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="w-full max-w-[1200px] px-4 md:px-[120px] py-[60px]">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {/* Contact Info Cards */}
          <div className="bg-white rounded-[20px] p-8 shadow-lg hover:shadow-xl transition-shadow text-center">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Phone className="w-8 h-8 text-red-600" />
            </div>
            <h3 className="text-xl font-bold font-['Golos_Text'] mb-2">Phone</h3>
            <p className="text-black opacity-60 mb-4">(858) 577-3477</p>
            <p className="text-black text-xs opacity-40">Available Mon-Fri, 9AM-6PM EST</p>
          </div>

          <div className="bg-white rounded-[20px] p-8 shadow-lg hover:shadow-xl transition-shadow text-center">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Mail className="w-8 h-8 text-blue-600" />
            </div>
            <h3 className="text-xl font-bold font-['Golos_Text'] mb-2">Email</h3>
            <p className="text-black opacity-60 mb-4">info@travelagency.com</p>
            <p className="text-black text-xs opacity-40">We'll respond within 24 hours</p>
          </div>

          <div className="bg-white rounded-[20px] p-8 shadow-lg hover:shadow-xl transition-shadow text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <MapPin className="w-8 h-8 text-green-600" />
            </div>
            <h3 className="text-xl font-bold font-['Golos_Text'] mb-2">Office</h3>
            <p className="text-black opacity-60 mb-4">43 W. Wellington Road<br/>Fairhope, AL 36532</p>
            <p className="text-black text-xs opacity-40">Visit us in person</p>
          </div>
        </div>

        {/* Contact Form */}
        <div className="bg-gray-50 rounded-[20px] p-12">
          <h2 className="text-3xl font-bold font-['Golos_Text'] mb-8">Send us a Message</h2>
          
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-black font-semibold mb-2">Full Name</label>
              <Input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Your name"
                className="w-full rounded-lg border border-gray-300 px-4 py-3"
                required
              />
            </div>

            <div>
              <label className="block text-black font-semibold mb-2">Email Address</label>
              <Input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="your@email.com"
                className="w-full rounded-lg border border-gray-300 px-4 py-3"
                required
              />
            </div>

            <div>
              <label className="block text-black font-semibold mb-2">Phone Number</label>
              <Input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="(555) 123-4567"
                className="w-full rounded-lg border border-gray-300 px-4 py-3"
              />
            </div>

            <div>
              <label className="block text-black font-semibold mb-2">Subject</label>
              <select
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                className="w-full rounded-lg border border-gray-300 px-4 py-3 bg-white"
                required
              >
                <option value="">Select a subject</option>
                <option value="tour-inquiry">Tour Inquiry</option>
                <option value="booking-question">Booking Question</option>
                <option value="general-inquiry">General Inquiry</option>
                <option value="feedback">Feedback</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div className="md:col-span-2">
              <label className="block text-black font-semibold mb-2">Message</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell us about your travel plans..."
                className="w-full rounded-lg border border-gray-300 px-4 py-3 h-32 resize-none"
                required
              />
            </div>

            <div className="md:col-span-2">
              <Button 
                type="submit"
                className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3 rounded-lg"
              >
                Send Message
              </Button>
            </div>
          </form>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="w-full bg-gray-50 py-[60px] px-4">
        <div className="max-w-[1200px] mx-auto">
          <h2 className="text-4xl font-bold font-['Golos_Text'] text-center mb-16">Frequently Asked Questions</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                q: "How far in advance should I book?",
                a: "We recommend booking at least 4-6 weeks in advance for most tours. For peak season travel, book 2-3 months ahead."
              },
              {
                q: "Do you offer group discounts?",
                a: "Yes! Groups of 10 or more receive special pricing. Contact our group travel specialists for details."
              },
              {
                q: "What's your cancellation policy?",
                a: "Cancellations made 30+ days before travel receive a full refund. Cancellations within 30 days may incur fees."
              },
              {
                q: "Can you customize tours?",
                a: "Absolutely! Our travel consultants can create custom itineraries tailored to your preferences and budget."
              },
              {
                q: "Do you offer travel insurance?",
                a: "Yes, we partner with leading travel insurance providers to protect your investment."
              },
              {
                q: "What payment methods do you accept?",
                a: "We accept all major credit cards, bank transfers, and offer flexible payment plans for larger bookings."
              },
            ].map((faq, idx) => (
              <div key={idx} className="bg-white rounded-[20px] p-6 shadow-sm hover:shadow-md transition-shadow">
                <h3 className="text-lg font-bold font-['Golos_Text'] mb-3">{faq.q}</h3>
                <p className="text-black opacity-60">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Business Hours */}
      <section className="w-full max-w-[1200px] px-4 md:px-[120px] py-[60px]">
        <div className="bg-gradient-to-r from-red-50 to-red-100 rounded-[20px] p-12">
          <div className="flex items-center gap-4 mb-8">
            <Clock className="w-8 h-8 text-red-600" />
            <h2 className="text-3xl font-bold font-['Golos_Text']">Business Hours</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-bold font-['Golos_Text'] mb-4">Monday - Friday</h3>
              <p className="text-black text-lg font-semibold">9:00 AM - 6:00 PM EST</p>
              <p className="text-black opacity-60">Phone & Email Support Available</p>
            </div>
            <div>
              <h3 className="text-lg font-bold font-['Golos_Text'] mb-4">Saturday - Sunday</h3>
              <p className="text-black text-lg font-semibold">10:00 AM - 4:00 PM EST</p>
              <p className="text-black opacity-60">Email Support Only</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="w-full bg-black text-white py-[60px] px-4 md:px-[120px]">
        <div className="max-w-[1200px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 border-t border-white/10 pt-16">
            <div className="flex flex-col gap-4">
              <span className="text-white text-xl font-bold font-['Golos_Text']">Travel Agency</span>
              <p className="text-white text-xs opacity-60">Your trusted travel partner for unforgettable adventures.</p>
            </div>
            <div className="flex flex-col gap-4">
              <h3 className="text-white text-base font-bold font-['Golos_Text']">Quick Links</h3>
              <div className="flex flex-col gap-2">
                <a href="/tours" className="text-white text-xs opacity-60 hover:opacity-100">Tours</a>
                <a href="/destinations" className="text-white text-xs opacity-60 hover:opacity-100">Destinations</a>
                <a href="/about" className="text-white text-xs opacity-60 hover:opacity-100">About Us</a>
                <a href="/contact" className="text-white text-xs opacity-60 hover:opacity-100">Contact</a>
              </div>
            </div>
            <div className="flex flex-col gap-4">
              <h3 className="text-white text-base font-bold font-['Golos_Text']">Company</h3>
              <div className="flex flex-col gap-2">
                <a href="#" className="text-white text-xs opacity-60 hover:opacity-100">Blog</a>
                <a href="#" className="text-white text-xs opacity-60 hover:opacity-100">Careers</a>
                <a href="#" className="text-white text-xs opacity-60 hover:opacity-100">Privacy Policy</a>
                <a href="#" className="text-white text-xs opacity-60 hover:opacity-100">Terms</a>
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
