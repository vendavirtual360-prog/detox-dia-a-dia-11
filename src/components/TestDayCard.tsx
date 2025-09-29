import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { TaskCard } from '@/components/TaskCard';
import { 
  AccordionContent, 
  AccordionItem, 
  AccordionTrigger 
} from '@/components/ui/accordion';
import { CheckCircle, Clock, Trophy } from 'lucide-react';
import { DetoxDay } from '@/types/detox';
import { useDetoxProgress } from '@/hooks/useDetoxProgress';

interface TestDayCardProps {
  day: DetoxDay;
}

export function TestDayCard({ day }: TestDayCardProps) {
  const { progress, getDayProgress, completeAllDayTasks } = useDetoxProgress();
  
  const dayProgress = getDayProgress(day.day);
  const completedTasks = day.tasks.filter(task => 
    progress.completedTasks.includes(task.id)
  ).length;
  const totalTasks = day.tasks.length;
  const progressPercentage = totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0;

  const weekColors = {
    1: 'border-emerald-200 bg-emerald-50',
    2: 'border-blue-200 bg-blue-50', 
    3: 'border-purple-200 bg-purple-50'
  };

  const weekBadgeColors = {
    1: 'bg-emerald-100 text-emerald-800',
    2: 'bg-blue-100 text-blue-800',
    3: 'bg-purple-100 text-purple-800'
  };

  return (
    <AccordionItem value={`day-${day.day}`} className="border-none">
      <Card className={`${weekColors[day.week]} ${dayProgress.isCompleted ? 'ring-2 ring-green-500/20' : ''}`}>
        <AccordionTrigger className="hover:no-underline p-0">
          <div className="flex items-center justify-between w-full p-4">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2">
                {dayProgress.isCompleted ? (
                  <CheckCircle className="w-6 h-6 text-green-600" />
                ) : (
                  <Clock className="w-6 h-6 text-muted-foreground" />
                )}
                <div className="text-left">
                  <h3 className="font-semibold text-base">
                    Dia {day.day}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {day.title}
                  </p>
                </div>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <Badge className={weekBadgeColors[day.week]}>
                Semana {day.week}
              </Badge>
              <div className="text-right">
                <div className="text-sm font-medium">
                  {completedTasks}/{totalTasks}
                </div>
                <div className="text-xs text-muted-foreground">
                  tarefas
                </div>
              </div>
            </div>
          </div>
        </AccordionTrigger>
        
        <AccordionContent className="pt-0">
          <div className="px-4 pb-4">
            {/* Progress Bar */}
            <div className="mb-4">
              <Progress value={progressPercentage} className="h-2 mb-2" />
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>{day.focus}</span>
                <span>{day.totalPoints}pts</span>
              </div>
            </div>

            {/* Description */}
            <p className="text-sm text-muted-foreground mb-4">
              {day.description}
            </p>

            {/* Quick Complete Button */}
            {!dayProgress.isCompleted && (
              <Button 
                onClick={() => completeAllDayTasks(day.day, day.tasks)}
                variant="outline"
                className="w-full mb-4 border-dashed border-primary/50 hover:border-primary"
              >
                🚀 Concluir Todas as Etapas Rapidamente
              </Button>
            )}

            {/* Day Completed Badge */}
            {dayProgress.isCompleted && (
              <div className="flex items-center justify-center gap-2 p-3 bg-green-100 text-green-800 rounded-lg mb-4">
                <Trophy className="w-4 h-4" />
                <span className="text-sm font-medium">Dia Completado!</span>
              </div>
            )}

            {/* Tasks */}
            <div className="space-y-3">
              <h4 className="font-medium text-sm">Tarefas do Dia:</h4>
              {day.tasks.map((task) => (
                <TaskCard 
                  key={task.id} 
                  task={task}
                  compact
                />
              ))}
            </div>
          </div>
        </AccordionContent>
      </Card>
    </AccordionItem>
  );
}