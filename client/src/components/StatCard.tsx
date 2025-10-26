interface StatCardProps {
  number: string;
  label: string;
}

export default function StatCard({ number, label }: StatCardProps) {
  return (
    <div className="text-center" data-testid={`stat-${label.toLowerCase().replace(/\s+/g, '-')}`}>
      <div className="text-5xl md:text-6xl font-bold font-serif text-primary mb-2" data-testid={`text-stat-number-${label.toLowerCase().replace(/\s+/g, '-')}`}>
        {number}
      </div>
      <div className="text-sm md:text-base text-muted-foreground uppercase tracking-wider">
        {label}
      </div>
    </div>
  );
}
