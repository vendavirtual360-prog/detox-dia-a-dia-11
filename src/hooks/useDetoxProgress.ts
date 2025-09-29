import { useLocalStorage } from './useLocalStorage';
import { UserProgress, Badge } from '@/types/detox';
import { useToast } from './use-toast';

const initialProgress: UserProgress = {
  currentDay: 1,
  completedDays: [],
  completedTasks: [],
  totalPoints: 0,
  badges: [],
  startDate: undefined,
  lastActivity: undefined,
};

const initialTestMode = false;

const availableBadges: Omit<Badge, 'unlockedAt'>[] = [
  {
    id: 'primeira_tarefa',
    title: '🌟 Primeiro Passo',
    description: 'Completou sua primeira tarefa do detox',
    icon: '🌟',
    category: 'inicio'
  },
  {
    id: 'primeiro_dia',
    title: '🎯 Dia Completo',
    description: 'Completou todas as tarefas de um dia',
    icon: '🎯',
    category: 'inicio'
  },
  {
    id: 'primeira_semana',
    title: '🏆 Semana Detox',
    description: 'Completou sua primeira semana de detox',
    icon: '🏆',
    category: 'semana'
  },
  {
    id: 'colecionador_receitas',
    title: '🥤 Colecionador de Receitas',
    description: 'Experimentou 5 receitas diferentes',
    icon: '🥤',
    category: 'receita'
  },
  {
    id: 'constancia',
    title: '💪 Constância',
    description: 'Manteve a sequência por 7 dias seguidos',
    icon: '💪',
    category: 'habito'
  },
  {
    id: 'detox_master',
    title: '👑 Detox Master',
    description: 'Completou o desafio de 21 dias',
    icon: '👑',
    category: 'habito'
  }
];

export function useDetoxProgress() {
  const [progress, setProgress] = useLocalStorage<UserProgress>('detox-progress', initialProgress);
  const [testMode, setTestMode] = useLocalStorage<boolean>('detox-test-mode', initialTestMode);
  const { toast } = useToast();

  const startDetox = () => {
    if (!progress.startDate) {
      setProgress({
        ...progress,
        startDate: new Date(),
        lastActivity: new Date()
      });
      toast({
        title: "🎉 Detox Iniciado!",
        description: "Bem-vindo ao seu programa de 21 dias de renovação total!",
      });
    }
  };

  const completeTask = (taskId: string, points: number) => {
    if (progress.completedTasks.includes(taskId)) {
      return; // Tarefa já completada
    }

    const newCompletedTasks = [...progress.completedTasks, taskId];
    const newTotalPoints = progress.totalPoints + points;
    const newProgress = {
      ...progress,
      completedTasks: newCompletedTasks,
      totalPoints: newTotalPoints,
      lastActivity: new Date()
    };

    // Verificar badges
    const newBadges = checkForNewBadges(newProgress);
    if (newBadges.length > 0) {
      newProgress.badges = [...progress.badges, ...newBadges];
      
      // Mostrar toast para cada novo badge
      newBadges.forEach(badge => {
        toast({
          title: `🎉 Novo Badge Desbloqueado!`,
          description: `${badge.icon} ${badge.title}: ${badge.description}`,
        });
      });
    }

    setProgress(newProgress);
    
    toast({
      title: "✅ Tarefa Completada!",
      description: `+${points} pontos adicionados. Total: ${newTotalPoints} pontos`,
    });
  };

  const completeDay = (day: number) => {
    if (progress.completedDays.includes(day)) {
      return;
    }

    const newCompletedDays = [...progress.completedDays, day].sort((a, b) => a - b);
    const bonusPoints = 20; // Bônus por completar o dia todo
    
    const newProgress = {
      ...progress,
      completedDays: newCompletedDays,
      totalPoints: progress.totalPoints + bonusPoints,
      currentDay: Math.max(progress.currentDay, day + 1),
      lastActivity: new Date()
    };

    const newBadges = checkForNewBadges(newProgress);
    if (newBadges.length > 0) {
      newProgress.badges = [...progress.badges, ...newBadges];
    }

    setProgress(newProgress);

    toast({
      title: "🎊 Dia Completado!",
      description: `Parabéns! Dia ${day} concluído com sucesso. +${bonusPoints} pontos bônus!`,
    });
  };

  const checkForNewBadges = (currentProgress: UserProgress): Badge[] => {
    const newBadges: Badge[] = [];
    const existingBadgeIds = currentProgress.badges.map(b => b.id);

    // Primeira tarefa
    if (currentProgress.completedTasks.length >= 1 && !existingBadgeIds.includes('primeira_tarefa')) {
      const badge = availableBadges.find(b => b.id === 'primeira_tarefa');
      if (badge) {
        newBadges.push({ ...badge, unlockedAt: new Date() });
      }
    }

    // Primeiro dia completo
    if (currentProgress.completedDays.length >= 1 && !existingBadgeIds.includes('primeiro_dia')) {
      const badge = availableBadges.find(b => b.id === 'primeiro_dia');
      if (badge) {
        newBadges.push({ ...badge, unlockedAt: new Date() });
      }
    }

    // Primeira semana
    if (currentProgress.completedDays.length >= 7 && !existingBadgeIds.includes('primeira_semana')) {
      const badge = availableBadges.find(b => b.id === 'primeira_semana');
      if (badge) {
        newBadges.push({ ...badge, unlockedAt: new Date() });
      }
    }

    // Detox Master (21 dias)
    if (currentProgress.completedDays.length >= 21 && !existingBadgeIds.includes('detox_master')) {
      const badge = availableBadges.find(b => b.id === 'detox_master');
      if (badge) {
        newBadges.push({ ...badge, unlockedAt: new Date() });
      }
    }

    return newBadges;
  };

  const resetProgress = () => {
    setProgress(initialProgress);
    toast({
      title: "🔄 Progresso Resetado",
      description: "Seu progresso foi limpo. Você pode começar novamente!",
    });
  };

  const getDayProgress = (day: number) => {
    const isDayCompleted = progress.completedDays.includes(day);
    const dayTasks = progress.completedTasks.filter(taskId => taskId.startsWith(`day${day}_`));
    return {
      isCompleted: isDayCompleted,
      completedTasks: dayTasks.length,
      isAvailable: testMode ? true : day <= progress.currentDay
    };
  };

  const toggleTestMode = () => {
    setTestMode(!testMode);
    toast({
      title: testMode ? "🔒 Modo Normal Ativado" : "🧪 Modo Teste Ativado",
      description: testMode 
        ? "Liberação sequencial de dias ativada" 
        : "Todos os dias liberados para teste",
    });
  };

  const completeAllDayTasks = (dayNumber: number, dayTasks: any[]) => {
    if (progress.completedDays.includes(dayNumber)) {
      toast({
        title: "⚠️ Dia já concluído",
        description: `O dia ${dayNumber} já foi completado anteriormente.`,
      });
      return;
    }

    // Marcar todas as tarefas como concluídas
    const taskIds = dayTasks.map(task => task.id);
    const newCompletedTasks = [...progress.completedTasks, ...taskIds.filter(id => !progress.completedTasks.includes(id))];
    
    // Calcular pontos (+10 por tarefa + 20 bônus do dia)
    const taskPoints = taskIds.length * 10;
    const dayBonus = 20;
    const totalPoints = taskPoints + dayBonus;
    
    const newProgress = {
      ...progress,
      completedTasks: newCompletedTasks,
      completedDays: [...progress.completedDays, dayNumber].sort((a, b) => a - b),
      totalPoints: progress.totalPoints + totalPoints,
      currentDay: Math.max(progress.currentDay, dayNumber + 1),
      lastActivity: new Date()
    };

    // Verificar badges
    const newBadges = checkForNewBadges(newProgress);
    if (newBadges.length > 0) {
      newProgress.badges = [...progress.badges, ...newBadges];
      
      newBadges.forEach(badge => {
        toast({
          title: `🎉 Novo Badge Desbloqueado!`,
          description: `${badge.icon} ${badge.title}: ${badge.description}`,
        });
      });
    }

    setProgress(newProgress);

    toast({
      title: "🚀 Dia Completado Rapidamente!",
      description: `Dia ${dayNumber} concluído com ${taskIds.length} tarefas. +${totalPoints} pontos!`,
    });
  };

  return {
    progress,
    startDetox,
    completeTask,
    completeDay,
    resetProgress,
    getDayProgress,
    availableBadges,
    testMode,
    toggleTestMode,
    completeAllDayTasks
  };
}