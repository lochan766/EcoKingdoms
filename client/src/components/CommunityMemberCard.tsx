import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

interface Skill {
  name: string;
  level: number;
}

interface CommunityMemberCardProps {
  name: string;
  role: string;
  avatar?: string;
  status: 'working' | 'resting' | 'learning';
  skills: Skill[];
  onClick?: () => void;
}

export default function CommunityMemberCard({ name, role, avatar, status, skills, onClick }: CommunityMemberCardProps) {
  const statusColors = {
    working: 'bg-chart-1 text-white',
    resting: 'bg-chart-2 text-white',
    learning: 'bg-chart-3 text-white'
  };

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  return (
    <Card 
      className="hover-elevate active-elevate-2 cursor-pointer transition-all" 
      onClick={onClick}
      data-testid={`card-member-${name.toLowerCase().replace(/\s+/g, '-')}`}
    >
      <CardContent className="p-4">
        <div className="flex items-start gap-3">
          <Avatar className="w-12 h-12">
            <AvatarImage src={avatar} alt={name} />
            <AvatarFallback>{getInitials(name)}</AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0 space-y-2">
            <div>
              <h4 className="font-semibold text-sm truncate" data-testid={`text-member-name-${name.toLowerCase().replace(/\s+/g, '-')}`}>{name}</h4>
              <p className="text-xs text-muted-foreground">{role}</p>
            </div>
            <Badge className={statusColors[status]} variant="secondary">
              {status.charAt(0).toUpperCase() + status.slice(1)}
            </Badge>
            <div className="space-y-1.5">
              {skills.slice(0, 2).map((skill) => (
                <div key={skill.name} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">{skill.name}</span>
                    <span className="font-mono font-semibold">{skill.level}%</span>
                  </div>
                  <Progress value={skill.level} className="h-1.5" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
