interface HeroSectionProps {
  title: string;
  description: string;
  bgColor: string;
}

export default function HeroSection({ title, description, bgColor }: HeroSectionProps) {
  return (
    <section className={`w-full ${bgColor} py-20 px-4`}>
      <div className="max-w-[1200px] mx-auto text-center text-white">
        <h1 className="text-5xl font-bold font-['Golos_Text'] mb-4">{title}</h1>
        <p className="text-xl opacity-90 max-w-2xl mx-auto">
          {description}
        </p>
      </div>
    </section>
  );
}
