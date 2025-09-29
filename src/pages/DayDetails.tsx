import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Calendar, Target, Trophy } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { TaskCard } from '@/components/TaskCard';
import { ProgressBar } from '@/components/ProgressBar';
import { useDetoxProgress } from '@/hooks/useDetoxProgress';
import { detox21Days } from '@/data/detoxPlan';
import { useToast } from '@/hooks/use-toast';
import { useEffect } from 'react';

export default function DayDetails() {
  const { dayNumber } = useParams<{ dayNumber: string }>();
  const navigate = useNavigate();
  const { progress, getDayProgress, completeDay, testMode, completeAllDayTasks } = useDetoxProgress();
  const { toast } = useToast();

  const dayNum = parseInt(dayNumber || '1');
  const dayData = detox21Days.find(day => day.day === dayNum);
  const dayProgress = getDayProgress(dayNum);

  // Verificar se todas as tarefas foram completadas
  const allTasksCompleted = dayData?.tasks.every(task => 
    progress.completedTasks.includes(task.id)
  ) || false;

  // Auto-completar dia quando todas as tarefas estão completas
  useEffect(() => {
    if (allTasksCompleted && !dayProgress.isCompleted) {
      const timer = setTimeout(() => {
        completeDay(dayNum);
      }, 1000); // Pequeno delay para a animação
      
      return () => clearTimeout(timer);
    }
  }, [allTasksCompleted, dayProgress.isCompleted, dayNum, completeDay]);

  if (!dayData) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-2">Dia não encontrado</h1>
          <Button onClick={() => navigate('/')}>
            Voltar ao início
          </Button>
        </div>
      </div>
    );
  }

  if (!dayProgress.isAvailable) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-2">Dia ainda não disponível</h1>
          <p className="text-muted-foreground mb-4">
            Complete os dias anteriores para desbloquear este desafio
          </p>
          <Button onClick={() => navigate('/')}>
            Voltar ao início
          </Button>
        </div>
      </div>
    );
  }

  const totalTasks = dayData.tasks.length;
  const progressPercentage = totalTasks > 0 ? (dayProgress.completedTasks / totalTasks) * 100 : 0;

  const weekColors = {
    1: 'from-emerald-500 to-teal-500',
    2: 'from-blue-500 to-cyan-500', 
    3: 'from-purple-500 to-pink-500'
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-primary/5 pb-nav-safe">
      {/* Header */}
      <div className={`bg-gradient-to-r ${weekColors[dayData.week]} text-white p-6 pt-12`}>
        <div className="max-w-md mx-auto">
          <div className="flex items-center gap-3 mb-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate('/')}
              className="text-white hover:bg-white/20 p-2"
            >
              <ArrowLeft size={20} />
            </Button>
            <div className="flex items-center gap-2">
              <Calendar size={16} />
              <span className="text-sm font-medium opacity-90">
                Semana {dayData.week}
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-2xl font-bold mb-1">
                Dia {dayData.day}
              </h1>
              <h2 className="text-lg text-white/90">
                {dayData.title}
              </h2>
            </div>
            
            {dayProgress.isCompleted && (
              <div className="p-3 bg-white/20 rounded-full animate-bounce-in">
                <Trophy size={24} />
              </div>
            )}
          </div>

          <p className="text-white/80 mb-4">
            {dayData.description}
          </p>

          <Card className="bg-white/10 border-white/20 backdrop-blur-sm">
            <div className="p-4">
              <div className="flex items-center gap-2 mb-3">
                <Target size={16} />
                <span className="text-white/90 text-sm">Foco de Hoje</span>
              </div>
              <Badge variant="secondary" className="mb-3">
                {dayData.focus}
              </Badge>
              
              <ProgressBar 
                progress={progressPercentage}
                showText
                className="mb-2"
              />
              
              <div className="flex items-center justify-between text-xs text-white/80">
                <span>
                  {dayProgress.completedTasks}/{totalTasks} tarefas
                </span>
                <span>
                  {dayData.totalPoints}pts total
                </span>
              </div>

              {/* Botão de Conclusão Rápida - Modo Teste */}
              {testMode && !dayProgress.isCompleted && (
                <Button 
                  onClick={() => completeAllDayTasks(dayNum, dayData.tasks)}
                  variant="secondary"
                  size="sm"
                  className="w-full mt-3 bg-white/20 hover:bg-white/30 text-white border-white/30"
                >
                  🚀 Concluir Todas as Etapas (Teste)
                </Button>
              )}
            </div>
          </Card>
        </div>
      </div>

      {/* Tasks */}
      <div className="max-w-md mx-auto px-4 -mt-6 relative z-10">
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-foreground mb-4">
            Suas Tarefas de Hoje
          </h3>
          
          {dayData.tasks.map((task) => (
            <TaskCard 
              key={task.id} 
              task={task}
              onTaskComplete={(taskId) => {
                // Feedback adicional quando tarefa é completada
                toast({
                  title: "🎉 Ótimo trabalho!",
                  description: "Você está cada vez mais próximo do seu objetivo.",
                });
              }}
            />
          ))}
        </div>

        {/* Day completion celebration */}
        {allTasksCompleted && !dayProgress.isCompleted && (
          <Card className="mt-6 p-6 text-center bg-gradient-success text-success-foreground animate-bounce-in">
            <Trophy size={32} className="mx-auto mb-3" />
            <h3 className="text-lg font-bold mb-2">
              Parabéns! Dia Completado! 🎉
            </h3>
            <p className="text-sm opacity-90 mb-3">
              Você concluiu todas as tarefas do dia {dayData.day}
            </p>
            <div className="text-2xl font-bold">
              +{dayData.totalPoints + 20} pontos
            </div>
            <div className="text-xs opacity-80">
              ({dayData.totalPoints} tarefas + 20 bônus)
            </div>
          </Card>
        )}

        {dayProgress.isCompleted && (
          <Card className="mt-6 p-6 text-center border-success/50 bg-success/5">
            <Trophy size={32} className="mx-auto mb-3 text-success" />
            <h3 className="text-lg font-bold mb-2">
              Dia Já Completado! ✅
            </h3>
            <p className="text-sm text-muted-foreground">
              Você já concluiu este desafio. Continue firme!
            </p>
          </Card>
        )}
      </div>
    </div>
  );
}