import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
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
import { CheckCircle, Clock, Trophy, Lock, Target } from 'lucide-react';
import { DetoxDay } from '@/types/detox';
import { useDetoxProgress } from '@/hooks/useDetoxProgress';
import { cn } from '@/lib/utils';

interface TestDayCardProps {
  day: DetoxDay;
}

export function TestDayCard({ day }: TestDayCardProps) {
  const navigate = useNavigate();
  const { progress, getDayProgress, completeAllDayTasks, getNextUnlockInfo } = useDetoxProgress();
  
  const dayProgress = getDayProgress(day.day);
  const nextUnlockInfo = getNextUnlockInfo();
  const completedTasks = day.tasks.filter(task => 
    progress.completedTasks.includes(task.id)
  ).length;
  const totalTasks = day.tasks.length;
  const progressPercentage = totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0;

  // Verificar se é um dia bloqueado e por quê
  const isBlocked = !dayProgress.isAvailable;
  const isSecondWeekOrLater = day.day > 7;
  const needsToCompleteDay = nextUnlockInfo?.dayToComplete;
  
  // Mensagem de bloqueio personalizada
  const getBlockedMessage = () => {
    if (!isBlocked) return null;
    
    if (isSecondWeekOrLater && needsToCompleteDay) {
      return `Complete o Dia ${needsToCompleteDay} para desbloquear`;
    }
    
    return "Dia bloqueado";
  };

  const weekColors = {
    1: 'border-emerald-200 bg-emerald-50 dark:border-emerald-800 dark:bg-emerald-950/20',
    2: 'border-blue-200 bg-blue-50 dark:border-blue-800 dark:bg-blue-950/20', 
    3: 'border-purple-200 bg-purple-50 dark:border-purple-800 dark:bg-purple-950/20'
  };

  const weekBadgeColors = {
    1: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-100',
    2: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-100',
    3: 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-100'
  };

  return (
    <AccordionItem value={`day-${day.day}`} className="border-none">
      <Card className={cn(
        weekColors[day.week],
        dayProgress.isCompleted && 'ring-2 ring-success/50 bg-success/5',
        isBlocked && 'opacity-60'
      )}>
        <AccordionTrigger className="hover:no-underline p-0" disabled={isBlocked}>
          <div className="flex items-center justify-between w-full p-4 relative">
            {/* Overlay de bloqueio no header */}
            {isBlocked && (
              <div className="absolute inset-0 bg-black/10 rounded-t-lg flex items-center justify-center">
                <div className="bg-white/90 dark:bg-black/90 rounded-lg px-3 py-1 flex items-center gap-2 backdrop-blur-sm">
                  <Lock size={14} className="text-muted-foreground" />
                  <span className="text-xs font-medium text-muted-foreground">
                    {getBlockedMessage()}
                  </span>
                </div>
              </div>
            )}
            
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2">
                {dayProgress.isCompleted ? (
                  <CheckCircle className="w-6 h-6 text-success" />
                ) : isBlocked ? (
                  <Lock className="w-6 h-6 text-muted-foreground" />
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
                <div className="flex items-center gap-1">
                  <Target size={12} />
                  <span>{day.focus}</span>
                </div>
                <span>{day.totalPoints}pts</span>
              </div>
            </div>

            {/* Description */}
            <p className="text-sm text-muted-foreground mb-4">
              {day.description}
            </p>

            {/* Bloqueio Message */}
            {isBlocked && (
              <div className="mb-4 p-3 bg-muted/50 border border-border rounded-lg text-center">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <Lock size={16} className="text-muted-foreground" />
                  <span className="font-medium text-muted-foreground">Dia Bloqueado</span>
                </div>
                <p className="text-xs text-muted-foreground">
                  {getBlockedMessage()}
                </p>
              </div>
            )}

            {/* Action Buttons */}
            {!isBlocked && (
              <div className="flex gap-2 mb-4">
                <Button 
                  onClick={() => navigate(`/dia/${day.day}`)}
                  variant={dayProgress.isCompleted ? "secondary" : "default"}
                  className="flex-1"
                  size="sm"
                >
                  {dayProgress.isCompleted ? (
                    <>
                      <CheckCircle size={16} className="mr-2" />
                      Ver Detalhes
                    </>
                  ) : (
                    "Começar Dia"
                  )}
                </Button>
                
                {/* Quick Complete Button - apenas se não estiver completo */}
                {!dayProgress.isCompleted && (
                  <Button 
                    onClick={() => completeAllDayTasks(day.day, day.tasks)}
                    variant="outline"
                    size="sm"
                    className="border-dashed border-primary/50 hover:border-primary"
                  >
                    🚀 Concluir Rápido
                  </Button>
                )}
              </div>
            )}

            {/* Day Completed Badge */}
            {dayProgress.isCompleted && (
              <div className="flex items-center justify-center gap-2 p-3 bg-success/20 text-success rounded-lg mb-4">
                <Trophy className="w-4 h-4" />
                <span className="text-sm font-medium">Dia Completado!</span>
              </div>
            )}

            {/* Tasks Preview */}
            {!isBlocked && (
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
            )}
          </div>
        </AccordionContent>
      </Card>
    </AccordionItem>
  );
}