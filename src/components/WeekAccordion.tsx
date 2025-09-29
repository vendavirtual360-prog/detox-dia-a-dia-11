import { ChevronDown, Trophy, Star, Calendar } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  AccordionContent, 
  AccordionItem, 
  AccordionTrigger 
} from '@/components/ui/accordion';
import { TestDayCard } from './TestDayCard';
import { DetoxDay } from '@/types/detox';
import { useDetoxProgress } from '@/hooks/useDetoxProgress';
import { cn } from '@/lib/utils';

interface WeekAccordionProps {
  weekNumber: number;
  days: DetoxDay[];
  title: string;
  description: string;
}

const weekColors = {
  1: {
    gradient: 'from-emerald-500 to-teal-500',
    bg: 'bg-emerald-50 dark:bg-emerald-950/20',
    border: 'border-emerald-200 dark:border-emerald-800',
    badge: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-100'
  },
  2: {
    gradient: 'from-blue-500 to-cyan-500',
    bg: 'bg-blue-50 dark:bg-blue-950/20',
    border: 'border-blue-200 dark:border-blue-800',
    badge: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-100'
  },
  3: {
    gradient: 'from-purple-500 to-pink-500',
    bg: 'bg-purple-50 dark:bg-purple-950/20',
    border: 'border-purple-200 dark:border-purple-800',
    badge: 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-100'
  }
};

const motivationalMessages = [
  "Conclua o dia de hoje para desbloquear novas conquistas 🚀",
  "Finalize a etapa atual e prepare-se para a próxima vitória 💪",
  "Continue, você está prestes a desbloquear algo incrível 🎉",
  "Mais um passo em direção à sua transformação total ✨",
  "Seu progresso está sendo incrível! Continue assim 🌟"
];

export function WeekAccordion({ weekNumber, days, title, description }: WeekAccordionProps) {
  const { progress } = useDetoxProgress();
  const colors = weekColors[weekNumber as keyof typeof weekColors];
  
  const completedDays = days.filter(day => progress.completedDays.includes(day.day)).length;
  const totalDays = days.length;
  const weekProgress = totalDays > 0 ? (completedDays / totalDays) * 100 : 0;
  
  const isWeekCompleted = completedDays === totalDays;
  const hasStartedWeek = completedDays > 0;

  return (
    <AccordionItem value={`week-${weekNumber}`} className="border-none">
      <Card className={cn(
        "overflow-hidden mb-4",
        colors.bg,
        colors.border,
        isWeekCompleted && "ring-2 ring-success/50"
      )}>
        <AccordionTrigger className="hover:no-underline p-0">
          <div className="w-full">
            {/* Header com gradiente */}
            <div className={cn(
              "bg-gradient-to-r p-4 text-white relative",
              colors.gradient
            )}>
              <div className="absolute inset-0 bg-black/10" />
              <div className="relative flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-white/20 rounded-full">
                    {isWeekCompleted ? (
                      <Trophy className="w-5 h-5" />
                    ) : hasStartedWeek ? (
                      <Star className="w-5 h-5" />
                    ) : (
                      <Calendar className="w-5 h-5" />
                    )}
                  </div>
                  <div className="text-left">
                    <h3 className="font-bold text-lg">
                      Semana {weekNumber} - {title}
                    </h3>
                    <p className="text-white/90 text-sm">
                      {description}
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center gap-3">
                  {isWeekCompleted && (
                    <Badge className="bg-success text-success-foreground">
                      ✅ Completa
                    </Badge>
                  )}
                  <div className="text-right">
                    <div className="font-bold">
                      {completedDays}/{totalDays}
                    </div>
                    <div className="text-xs text-white/80">
                      dias
                    </div>
                  </div>
                  <ChevronDown className="w-4 h-4 transition-transform" />
                </div>
              </div>
            </div>

            {/* Barra de progresso da semana */}
            <div className="p-4 pb-2">
              <div className="w-full bg-muted rounded-full h-2 mb-2">
                <div 
                  className={cn(
                    "h-2 rounded-full transition-all duration-500 bg-gradient-to-r",
                    colors.gradient
                  )}
                  style={{ width: `${weekProgress}%` }}
                />
              </div>
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>Progresso da semana</span>
                <span>{Math.round(weekProgress)}%</span>
              </div>
            </div>
          </div>
        </AccordionTrigger>
        
        <AccordionContent className="pt-0">
          <div className="p-4 pt-0">
            {/* Mensagem motivacional se há dias não completados */}
            {!isWeekCompleted && (
              <div className="mb-4 p-3 bg-gradient-to-r from-primary/10 to-secondary/10 rounded-lg border border-primary/20">
                <p className="text-sm text-center font-medium text-primary">
                  {motivationalMessages[Math.floor(Math.random() * motivationalMessages.length)]}
                </p>
              </div>
            )}

            {/* Dias da semana */}
            <div className="space-y-3">
              {days.map((day) => (
                <TestDayCard 
                  key={day.day} 
                  day={day}
                />
              ))}
            </div>

            {/* Badge de conquista semanal */}
            {isWeekCompleted && (
              <div className="mt-4 p-4 bg-gradient-to-r from-success/20 to-success/10 rounded-lg border border-success/30 text-center">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <Trophy className="w-6 h-6 text-success" />
                  <h4 className="font-bold text-success text-lg">
                    Semana {weekNumber} Conquistada! 🎉
                  </h4>
                </div>
                <p className="text-sm text-success/80">
                  Parabéns por completar todos os {totalDays} dias desta semana!
                </p>
              </div>
            )}
          </div>
        </AccordionContent>
      </Card>
    </AccordionItem>
  );
}