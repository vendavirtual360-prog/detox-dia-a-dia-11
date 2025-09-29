import { useState } from 'react';
import { Check, Clock, Droplets, Utensils, Dumbbell, Brain, Bed } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { DayTask } from '@/types/detox';
import { cn } from '@/lib/utils';
import { useDetoxProgress } from '@/hooks/useDetoxProgress';

interface TaskCardProps {
  task: DayTask;
  onTaskComplete?: (taskId: string) => void;
  compact?: boolean;
}

const taskIcons = {
  recipe: Utensils,
  exercise: Dumbbell,
  meditation: Brain,
  hydration: Droplets,
  sleep: Bed,
};

const timeColors = {
  manhã: 'bg-gradient-to-r from-yellow-100 to-orange-100 dark:from-yellow-900/20 dark:to-orange-900/20',
  tarde: 'bg-gradient-to-r from-blue-100 to-cyan-100 dark:from-blue-900/20 dark:to-cyan-900/20',
  noite: 'bg-gradient-to-r from-purple-100 to-indigo-100 dark:from-purple-900/20 dark:to-indigo-900/20',
};

export function TaskCard({ task, onTaskComplete, compact = false }: TaskCardProps) {
  const { progress, completeTask } = useDetoxProgress();
  const [isCompleting, setIsCompleting] = useState(false);
  
  const Icon = taskIcons[task.type];
  const isCompleted = progress.completedTasks.includes(task.id);

  const handleComplete = async () => {
    if (isCompleted) return;
    
    setIsCompleting(true);
    
    // Pequena animação
    await new Promise(resolve => setTimeout(resolve, 500));
    
    completeTask(task.id, task.points);
    onTaskComplete?.(task.id);
    
    setIsCompleting(false);
  };

  return (
    <Card className={cn(
      "relative overflow-hidden transition-all duration-300 hover:shadow-medium",
      isCompleted && "ring-2 ring-success/50 bg-success/5",
      timeColors[task.timeOfDay]
    )}>
      <div className="p-4">
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-3">
            <div className={cn(
              "p-2 rounded-lg",
              isCompleted ? "bg-success text-success-foreground" : "bg-primary/10 text-primary"
            )}>
              {isCompleted ? (
                <Check size={18} />
              ) : (
                <Icon size={18} />
              )}
            </div>
            <div>
              <h3 className="font-medium text-foreground leading-tight">
                {task.title}
              </h3>
              <p className="text-sm text-muted-foreground mt-1">
                {task.description}
              </p>
            </div>
          </div>
          
          <Badge variant="secondary" className="shrink-0">
            +{task.points}pts
          </Badge>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4 text-xs text-muted-foreground">
            <div className="flex items-center gap-1">
              <Clock size={14} />
              <span className="capitalize">{task.timeOfDay}</span>
            </div>
            {task.duration && (
              <div className="flex items-center gap-1">
                <span>{task.duration} min</span>
              </div>
            )}
          </div>

          <Button
            variant={isCompleted ? "secondary" : "default"}
            size="sm"
            onClick={handleComplete}
            disabled={isCompleted || isCompleting}
            className={cn(
              "transition-all duration-200",
              isCompleting && "animate-bounce-in"
            )}
          >
            {isCompleting ? (
              <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
            ) : isCompleted ? (
              "Concluído"
            ) : (
              "Completar"
            )}
          </Button>
        </div>
      </div>
      
      {isCompleted && (
        <div className="absolute top-2 right-2">
          <div className="w-6 h-6 bg-success rounded-full flex items-center justify-center animate-bounce-in">
            <Check size={14} className="text-success-foreground" />
          </div>
        </div>
      )}
    </Card>
  );
}