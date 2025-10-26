import StatCard from '../StatCard';

export default function StatCardExample() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 p-8 bg-muted/30">
      <StatCard number="15+" label="Years Experience" />
      <StatCard number="500+" label="Projects Completed" />
      <StatCard number="98%" label="Client Satisfaction" />
      <StatCard number="25+" label="Team Members" />
    </div>
  );
}
