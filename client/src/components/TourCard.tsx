import { Button } from "@/components/ui/button";
import { Star, Users, ArrowRight } from "lucide-react";

interface TourCardProps {
  title: string;
  description: string;
  image: string;
  duration: string;
  price: string;
  rating: number;
  reviews: number;
  difficulty: string;
}

export default function TourCard({
  title,
  description,
  image,
  duration,
  price,
  rating,
  reviews,
  difficulty,
}: TourCardProps) {
  return (
    <div className="bg-white rounded-[20px] overflow-hidden shadow-lg hover:shadow-xl transition-shadow group cursor-pointer">
      {/* Image */}
      <div className="h-[250px] relative overflow-hidden">
        <img 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
          src={image} 
          alt={title}
        />
        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
        <div className="absolute top-4 right-4 bg-black px-3 py-1 rounded-lg">
          <span className="text-white text-xs font-bold">{duration}</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col gap-4">
        <div>
          <h3 className="text-black text-lg font-bold font-['Golos_Text'] mb-2">{title}</h3>
          <p className="text-black text-sm opacity-60">{description}</p>
        </div>

        {/* Rating */}
        <div className="flex items-center gap-2">
          <div className="flex gap-1">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-4 h-4 ${i < Math.floor(rating) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`}
              />
            ))}
          </div>
          <span className="text-black text-xs opacity-60">({reviews} reviews)</span>
        </div>

        {/* Details */}
        <div className="flex items-center gap-4 text-xs text-black opacity-60">
          <div className="flex items-center gap-1">
            <Users className="w-4 h-4" />
            <span>{difficulty}</span>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-4 border-t border-gray-200">
          <div>
            <span className="text-black text-xs opacity-60">From</span>
            <div className="text-black text-xl font-bold font-['Golos_Text']">{price}</div>
          </div>
          <Button className="bg-black hover:bg-gray-800 text-white rounded-lg px-4 py-2">
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
