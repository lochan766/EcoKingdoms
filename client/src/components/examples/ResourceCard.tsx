import ResourceCard from '../ResourceCard';
import { Trees, Mountain, Apple, Sparkles } from 'lucide-react';

export default function ResourceCardExample() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 p-6">
      <ResourceCard name="Wood" amount={1250} icon={Trees} trend={45} color="text-amber-700 dark:text-amber-500" />
      <ResourceCard name="Stone" amount={890} icon={Mountain} trend={22} color="text-slate-600 dark:text-slate-400" />
      <ResourceCard name="Food" amount={2100} icon={Apple} trend={-15} color="text-red-600 dark:text-red-500" />
      <ResourceCard name="Magic" amount={340} icon={Sparkles} trend={8} color="text-blue-500 dark:text-blue-400" />
    </div>
  );
}
