import { Button } from "@/components/ui/button";
import { MapPin } from "lucide-react";

interface DestinationCardProps {
  name: string;
  description: string;
  image: string;
  tours: number;
  rating: number;
  bestTime: string;
}

export default function DestinationCard({
  name,
  description,
  image,
  tours,
  rating,
  bestTime,
}: DestinationCardProps) {
  return (
    <div className="rounded-[20px] overflow-hidden shadow-lg hover:shadow-xl transition-all group cursor-pointer">
      {/* Image */}
      <div className="h-[300px] relative overflow-hidden">
        <img 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
          src={image} 
          alt={name}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        
        {/* Content Overlay */}
        <div className="absolute inset-0 flex flex-col justify-between p-6">
          <div className="text-right">
            <div className="inline-block bg-white/20 backdrop-blur-sm px-3 py-1 rounded-lg">
              <span className="text-white text-xs font-bold">{tours} Tours</span>
            </div>
          </div>
          
          <div className="text-white">
            <h3 className="text-4xl font-bold font-['Golos_Text'] mb-2">{name}</h3>
            <p className="text-sm opacity-90">{description}</p>
          </div>
        </div>
      </div>

      {/* Info Footer */}
      <div className="bg-white p-6 flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-yellow-400">★</span>
            <span className="text-black font-bold">{rating}</span>
          </div>
          <div className="flex items-center gap-2 text-black text-sm opacity-60">
            <MapPin className="w-4 h-4" />
            <span>{bestTime}</span>
          </div>
        </div>
        <Button className="w-full bg-black hover:bg-gray-800 text-white rounded-lg py-2">
          Explore Tours
        </Button>
      </div>
    </div>
  );
}
