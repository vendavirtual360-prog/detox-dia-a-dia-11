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

// Função para calcular dias desbloqueados
const getUnlockedDays = (completedDays: number[], startDate?: Date): number => {
  // Primeira semana (dias 1-7) sempre liberada
  if (completedDays.length < 7) {
    return 7; // Permite acesso aos 7 primeiros dias
  }
  
  // A partir do dia 8, desbloqueio progressivo
  const maxCompletedDay = Math.max(...completedDays, 0);
  return Math.min(maxCompletedDay + 1, 21);
};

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

  // Função para gerar mensagens motivacionais
  const getMotivationalMessage = (completedDay: number, totalCompleted: number) => {
    const messages: { [key: number]: { title: string; description: string } } = {
      1: {
        title: "🌟 Primeiro Dia Conquistado!",
        description: "Parabéns! Amanhã você vai conhecer um suco energizante especial!"
      },
      2: {
        title: "💪 Segundo Dia Completo!",
        description: "Você está criando um hábito incrível! Prepare-se para algo refrescante amanhã!"
      },
      3: {
        title: "🔥 Três Dias de Sucesso!",
        description: "Sua energia já está aumentando! Um suco purificador te espera amanhã!"
      },
      7: {
        title: "🏆 Primeira Semana Concluída!",
        description: "Incrível! Prepare-se, a Semana 2 traz novos desafios e receitas poderosas!"
      },
      14: {
        title: "⚡ Duas Semanas de Poder!",
        description: "Você está na reta final! A Semana 3 será épica - transformação total!"
      },
      21: {
        title: "👑 DETOX MASTER CONQUISTADO!",
        description: "PARABÉNS! Você completou 21 dias de transformação total! Você é incrível!"
      }
    };

    // Mensagens especiais para marcos
    if (messages[completedDay]) {
      return messages[completedDay];
    }

    // Mensagens genéricas baseadas na semana
    if (completedDay <= 7) {
      return {
        title: "🌱 Progresso Incrível!",
        description: "Cada dia que passa você fica mais forte! Continue assim!"
      };
    } else if (completedDay <= 14) {
      return {
        title: "🚀 Energia em Alta!",
        description: "Semana 2 em andamento! Você está arrasando nessa jornada!"
      };
    } else {
      return {
        title: "💎 Reta Final!",
        description: "Você está quase lá! Cada dia te aproxima do título de Detox Master!"
      };
    }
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

    // Mensagem motivacional baseada no dia completado
    const motivationalMessage = getMotivationalMessage(day, newCompletedDays.length);
    
    toast({
      title: "🎊 Dia Completado!",
      description: `Parabéns! Dia ${day} concluído com sucesso. +${bonusPoints} pontos bônus!`,
    });

    // Toast adicional com spoiler motivacional após 2 segundos
    setTimeout(() => {
      if (motivationalMessage) {
        toast({
          title: motivationalMessage.title,
          description: motivationalMessage.description,
        });
      }
    }, 2000);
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
    const unlockedDays = getUnlockedDays(progress.completedDays, progress.startDate);
    
    return {
      isCompleted: isDayCompleted,
      completedTasks: dayTasks.length,
      isAvailable: day <= unlockedDays
    };
  };

  const getNextUnlockInfo = () => {
    const unlockedDays = getUnlockedDays(progress.completedDays, progress.startDate);
    
    if (unlockedDays >= 21) {
      return null; // Todos os dias desbloqueados
    }
    
    const nextDay = unlockedDays + 1;
    
    // Se ainda está na primeira semana, todos os dias estão liberados
    if (nextDay <= 7) {
      return null;
    }
    
    // Precisa completar o dia anterior para desbloquear o próximo
    const dayToComplete = nextDay - 1;
    const isDayCompleted = progress.completedDays.includes(dayToComplete);
    
    return {
      nextDay,
      requiresCompletion: !isDayCompleted,
      dayToComplete
    };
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

    // Mensagem motivacional
    const motivationalMessage = getMotivationalMessage(dayNumber, newProgress.completedDays.length);
    setTimeout(() => {
      if (motivationalMessage) {
        toast({
          title: motivationalMessage.title,
          description: motivationalMessage.description,
        });
      }
    }, 2000);
  };

  return {
    progress,
    startDetox,
    completeTask,
    completeDay,
    resetProgress,
    getDayProgress,
    getNextUnlockInfo,
    availableBadges,
    completeAllDayTasks
  };
}