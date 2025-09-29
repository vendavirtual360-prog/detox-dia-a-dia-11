import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Target, Calendar, Trophy, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Accordion } from '@/components/ui/accordion';
import { DayCard } from '@/components/DayCard';
import { WeekAccordion } from '@/components/WeekAccordion';
import { ProgressBar } from '@/components/ProgressBar';
import { useDetoxProgress } from '@/hooks/useDetoxProgress';
import { detox21Days } from '@/data/detoxPlan';

import logoDetoxPerfeito from '@/assets/logo-detox-perfeito.png';

const Index = () => {
  const navigate = useNavigate();
  const { progress, startDetox, getNextUnlockInfo } = useDetoxProgress();

  // Verificar se é primeira vez e redirecionar para onboarding
  useEffect(() => {
    if (!progress.startDate) {
      navigate('/onboarding');
    }
  }, [progress.startDate, navigate]);

  if (!progress.startDate) {
    return null; // Evita flash antes do redirect
  }

  const currentDayData = detox21Days.find(day => day.day === progress.currentDay);
  const overallProgress = (progress.completedDays.length / 21) * 100;
  const daysUntilComplete = 21 - progress.completedDays.length;
  
  // Organizar dias por semana
  const week1Days = detox21Days.filter(day => day.week === 1);
  const week2Days = detox21Days.filter(day => day.week === 2);
  const week3Days = detox21Days.filter(day => day.week === 3);

  // Status motivacional baseado no progresso
  const getMotivationalMessage = () => {
    const completed = progress.completedDays.length;
    if (completed === 0) return "Bem-vindo ao seu programa Detox Perfeito 21! 🌟";
    if (completed < 7) return `Você está no Dia ${progress.currentDay} do Programa – continue firme, você está arrasando! 🎉`;
    if (completed < 14) return `Incrível! Você já completou ${completed} dias. Semana 2 em progresso! 💪`;
    if (completed < 21) return `Você é um guerreiro! ${completed} dias conquistados. Reta final! 🚀`;
    return "PARABÉNS! Você é oficialmente um DETOX MASTER! 👑";
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-secondary/30 to-primary/10 pb-nav-safe">
      {/* Header com saudação */}
      <div className="bg-gradient-hero text-white p-6 pt-12">
        <div className="max-w-md mx-auto">
          {/* Logo pequeno no header */}
          <div className="flex items-center gap-3 mb-4">
            <img 
              src={logoDetoxPerfeito} 
              alt="Detox Perfeito 21" 
              className="w-12 h-12 drop-shadow-md"
            />
            <div>
              <h1 className="text-2xl font-bold">
                Olá! 👋
              </h1>
              <p className="text-white/90 text-sm leading-relaxed">
                {getMotivationalMessage()}
              </p>
            </div>
          </div>
          
          <Card className="bg-white/10 border-white/20 backdrop-blur-sm mt-4">
            <div className="p-4">
              <div className="flex items-center justify-between mb-3">
                <span className="text-white/90 text-sm">Progresso Geral</span>
                <div className="flex items-center gap-2">
                  {progress.completedDays.length === 21 && (
                    <Trophy className="w-4 h-4 text-yellow-300" />
                  )}
                  <span className="text-white font-medium">
                    {progress.completedDays.length}/21 dias
                  </span>
                </div>
              </div>
              <ProgressBar 
                progress={overallProgress}
                className="mb-2"
              />
              <div className="flex items-center justify-between text-xs text-white/80">
                <span>{progress.totalPoints} pontos</span>
                <span>
                  {daysUntilComplete > 0 ? `${daysUntilComplete} dias restantes` : 'PROGRAMA COMPLETO! 🎉'}
                </span>
              </div>
            </div>
          </Card>
        </div>
      </div>

      <div className="max-w-md mx-auto px-4 -mt-6 relative z-10">
        {/* Dia atual em destaque */}
        {currentDayData && progress.completedDays.length < 21 && (
          <div className="mb-6">
            <div className="flex items-center gap-2 mb-3">
              <Target className="text-primary" size={20} />
              <h2 className="text-lg font-semibold text-foreground">
                Seu Desafio de Hoje
              </h2>
            </div>
            <DayCard 
              day={currentDayData} 
              onClick={() => navigate(`/dia/${currentDayData.day}`)}
            />
          </div>
        )}

        {/* Informações de próximo desbloqueio */}
        {(() => {
          const nextUnlock = getNextUnlockInfo();
          if (nextUnlock && nextUnlock.requiresCompletion && nextUnlock.nextDay <= 21) {
            return (
              <Card className="mb-6 p-4 bg-gradient-to-r from-primary/10 to-secondary/10 border-primary/20">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-primary/20 rounded-full">
                    <Star className="w-5 h-5 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-primary mb-1">
                      🚀 Próximo Desbloqueio
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      Complete o Dia {nextUnlock.dayToComplete} para desbloquear o Dia {nextUnlock.nextDay}
                    </p>
                  </div>
                </div>
              </Card>
            );
          }
          return null;
        })()}

        {/* Programa completo - Celebração */}
        {progress.completedDays.length === 21 && (
          <div className="mb-6">
            <Card className="p-6 text-center bg-gradient-to-r from-yellow-50 to-orange-50 dark:from-yellow-950/20 dark:to-orange-950/20 border-yellow-200 dark:border-yellow-800">
              <div className="flex justify-center mb-4">
                <div className="p-4 bg-yellow-100 dark:bg-yellow-900/30 rounded-full">
                  <Trophy className="w-12 h-12 text-yellow-600 dark:text-yellow-400" />
                </div>
              </div>
              <h2 className="text-2xl font-bold text-yellow-800 dark:text-yellow-200 mb-2">
                DETOX MASTER! 👑
              </h2>
              <p className="text-yellow-700 dark:text-yellow-300 mb-4">
                Parabéns! Você completou os 21 dias de transformação total!
              </p>
              <Badge className="bg-yellow-500 text-white text-lg px-4 py-2">
                Programa 100% Completo ✨
              </Badge>
            </Card>
          </div>
        )}

        {/* Programa por semanas */}
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-4">
            <Calendar className="text-primary" size={20} />
            <h2 className="text-lg font-semibold text-foreground">
              Programa de 21 Dias
            </h2>
          </div>
          
          <Accordion type="multiple" defaultValue={["week-1"]} className="space-y-0">
            <WeekAccordion 
              weekNumber={1}
              days={week1Days}
              title="Introdução e Adaptação"
              description="Primeiros passos da sua jornada de transformação"
            />
            <WeekAccordion 
              weekNumber={2}
              days={week2Days}
              title="Intensificação e Aprofundamento"
              description="Aprofundando os benefícios do detox"
            />
            <WeekAccordion 
              weekNumber={3}
              days={week3Days}
              title="Consolidação e Transformação Final"
              description="Reta final para se tornar um Detox Master"
            />
          </Accordion>
        </div>

        {/* Stats rápidas */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <Card className="p-4 text-center bg-gradient-success text-success-foreground">
            <div className="text-2xl font-bold mb-1">
              {progress.completedDays.length}
            </div>
            <div className="text-xs opacity-90">
              Dias Completos
            </div>
          </Card>
          
          <Card className="p-4 text-center bg-gradient-primary text-primary-foreground">
            <div className="text-2xl font-bold mb-1">
              {progress.totalPoints}
            </div>
            <div className="text-xs opacity-90">
              Pontos Totais
            </div>
          </Card>
        </div>

        {/* Acesso rápido às receitas */}
        <Card className="p-4 mb-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-medium text-foreground mb-1">
                Explore as Receitas
              </h3>
              <p className="text-sm text-muted-foreground">
                20 receitas detox incríveis te esperando
              </p>
            </div>
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => navigate('/receitas')}
            >
              <Plus size={16} className="mr-1" />
              Ver
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Index;
