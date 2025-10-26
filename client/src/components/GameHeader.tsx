import { Button } from "@/components/ui/button";
import { Trees, Mountain, Apple, Sparkles, Settings, Moon, Sun, Menu } from "lucide-react";
import { useState, useEffect } from "react";

interface GameHeaderProps {
  kingdomName: string;
  level: number;
  resources: {
    wood: number;
    stone: number;
    food: number;
    magic: number;
  };
  onMenuToggle?: () => void;
}

export default function GameHeader({ kingdomName, level, resources, onMenuToggle }: GameHeaderProps) {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const isDark = document.documentElement.classList.contains('dark');
    setDarkMode(isDark);
  }, []);

  const toggleDarkMode = () => {
    document.documentElement.classList.toggle('dark');
    setDarkMode(!darkMode);
  };

  const resourceConfig = [
    { name: 'wood', icon: Trees, amount: resources.wood, color: 'text-amber-700 dark:text-amber-500' },
    { name: 'stone', icon: Mountain, amount: resources.stone, color: 'text-slate-600 dark:text-slate-400' },
    { name: 'food', icon: Apple, amount: resources.food, color: 'text-red-600 dark:text-red-500' },
    { name: 'magic', icon: Sparkles, amount: resources.magic, color: 'text-blue-500 dark:text-blue-400' },
  ];

  return (
    <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="flex items-center justify-between gap-4 p-3 md:p-4">
        <div className="flex items-center gap-3">
          <Button 
            size="icon" 
            variant="ghost" 
            className="md:hidden"
            onClick={onMenuToggle}
            data-testid="button-menu-toggle"
          >
            <Menu className="w-5 h-5" />
          </Button>
          <div>
            <h1 className="text-lg md:text-xl font-serif font-bold" data-testid="text-kingdom-name">{kingdomName}</h1>
            <p className="text-xs text-muted-foreground">Level {level}</p>
          </div>
        </div>

        <div className="flex items-center gap-2 md:gap-4">
          <div className="hidden sm:flex items-center gap-3 md:gap-4">
            {resourceConfig.map(({ name, icon: Icon, amount, color }) => (
              <div key={name} className="flex items-center gap-1.5" data-testid={`header-resource-${name}`}>
                <Icon className={`w-4 h-4 ${color}`} />
                <span className="text-sm font-mono font-semibold">{amount.toLocaleString()}</span>
              </div>
            ))}
          </div>

          <div className="flex items-center gap-1">
            <Button 
              size="icon" 
              variant="ghost"
              onClick={toggleDarkMode}
              data-testid="button-theme-toggle"
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </Button>
            <Button 
              size="icon" 
              variant="ghost"
              data-testid="button-settings"
            >
              <Settings className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
