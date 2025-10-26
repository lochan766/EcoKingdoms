import SustainabilityScore from '../SustainabilityScore';
import { Zap, Droplets, Trees, Leaf } from 'lucide-react';

export default function SustainabilityScoreExample() {
  const categories = [
    { name: 'Energy', score: 85, icon: Zap, color: 'text-chart-2' },
    { name: 'Water', score: 72, icon: Droplets, color: 'text-chart-3' },
    { name: 'Biodiversity', score: 90, icon: Trees, color: 'text-chart-1' },
    { name: 'Waste', score: 68, icon: Leaf, color: 'text-chart-4' },
  ];

  return (
    <div className="max-w-md p-6">
      <SustainabilityScore overallScore={79} categories={categories} />
    </div>
  );
}
