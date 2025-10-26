interface PortfolioCardProps {
  image: string;
  title: string;
  category: string;
  onClick?: () => void;
}

export default function PortfolioCard({ image, title, category, onClick }: PortfolioCardProps) {
  return (
    <div 
      className="group relative overflow-hidden rounded-lg cursor-pointer hover-elevate transition-all"
      onClick={onClick}
      data-testid={`card-portfolio-${title.toLowerCase().replace(/\s+/g, '-')}`}
    >
      <div className="aspect-square overflow-hidden">
        <img 
          src={image} 
          alt={title}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end">
        <div className="p-6 w-full">
          <p className="text-xs uppercase tracking-wider text-muted-foreground mb-1">{category}</p>
          <h3 className="font-serif text-xl font-semibold">{title}</h3>
        </div>
      </div>
    </div>
  );
}
