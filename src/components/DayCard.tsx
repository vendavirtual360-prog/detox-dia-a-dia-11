import { Calendar, Target, Trophy } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ProgressBar } from './ProgressBar';
import { DetoxDay } from '@/types/detox';
import { useDetoxProgress } from '@/hooks/useDetoxProgress';
import { cn } from '@/lib/utils';

interface DayCardProps {
  day: DetoxDay;
  onClick?: () => void;
  compact?: boolean;
}

export function DayCard({ day, onClick, compact = false }: DayCardProps) {
  const { getDayProgress } = useDetoxProgress();
  const dayProgress = getDayProgress(day.day);
  
  const totalTasks = day.tasks.length;
  const progressPercentage = totalTasks > 0 ? (dayProgress.completedTasks / totalTasks) * 100 : 0;
  
  const weekColors = {
    1: 'from-emerald-500 to-teal-500',
    2: 'from-blue-500 to-cyan-500', 
    3: 'from-purple-500 to-pink-500'
  };

  return (
    <Card className={cn(
      "overflow-hidden transition-all duration-300 hover:shadow-medium cursor-pointer",
      "hover:scale-[1.02] active:scale-[0.98]",
      dayProgress.isCompleted && "ring-2 ring-success/50 bg-success/5",
      !dayProgress.isAvailable && "opacity-50 cursor-not-allowed"
    )}
    onClick={dayProgress.isAvailable ? onClick : undefined}
    >
      <div className="relative">
        {/* Header com gradiente da semana */}
        <div className={cn(
          "h-20 bg-gradient-to-r relative overflow-hidden",
          weekColors[day.week]
        )}>
          <div className="absolute inset-0 bg-black/20" />
          <div className="relative p-4 flex items-center justify-between text-white">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <Calendar size={16} />
                <span className="text-xs font-medium opacity-90">
                  Semana {day.week}
                </span>
              </div>
              <h2 className="text-lg font-bold">Dia {day.day}</h2>
            </div>
            
            {dayProgress.isCompleted && (
              <div className="p-2 bg-white/20 rounded-full animate-bounce-in">
                <Trophy size={20} />
              </div>
            )}
          </div>
        </div>

        {/* Conteúdo */}
        <div className="p-4">
          <div className="mb-3">
            <h3 className="font-semibold text-foreground mb-1 leading-tight">
              {day.title}
            </h3>
            {!compact && (
              <p className="text-sm text-muted-foreground line-clamp-2">
                {day.description}
              </p>
            )}
          </div>

          <div className="mb-4">
            <Badge variant="outline" className="mb-2">
              <Target size={12} className="mr-1" />
              {day.focus}
            </Badge>
            
            <ProgressBar 
              progress={progressPercentage}
              className="mb-2"
            />
            
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>
                {dayProgress.completedTasks}/{totalTasks} tarefas
              </span>
              <span>
                {day.totalPoints}pts total
              </span>
            </div>
          </div>

          {!compact && (
            <Button 
              variant={dayProgress.isCompleted ? "secondary" : "default"}
              className="w-full"
              disabled={!dayProgress.isAvailable}
            >
              {dayProgress.isCompleted 
                ? "Dia Concluído" 
                : dayProgress.isAvailable 
                  ? "Começar Dia" 
                  : "Bloqueado"
              }
            </Button>
          )}
        </div>
      </div>
    </Card>
  );
}