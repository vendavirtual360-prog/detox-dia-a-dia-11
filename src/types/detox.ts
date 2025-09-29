export interface DetoxRecipe {
  id: string;
  title: string;
  description: string;
  ingredients: Array<{
    name: string;
    amount: string;
    substitutes?: string[];
  }>;
  instructions: string[];
  prepTime: number; // em minutos
  difficulty: 'Fácil' | 'Médio' | 'Avançado';
  benefits: string[];
  warnings?: string[];
  category: 'Suco' | 'Chá' | 'Smoothie' | 'Água Saborizada';
  image?: string;
}

export interface DayTask {
  id: string;
  title: string;
  description: string;
  type: 'recipe' | 'exercise' | 'meditation' | 'hydration' | 'sleep';
  timeOfDay: 'manhã' | 'tarde' | 'noite';
  duration?: number; // em minutos
  points: number;
  recipeId?: string;
  completed: boolean;
}

export interface DetoxDay {
  day: number;
  week: number;
  title: string;
  description: string;
  focus: string;
  tasks: DayTask[];
  totalPoints: number;
}

export interface UserProgress {
  currentDay: number;
  completedDays: number[];
  completedTasks: string[];
  totalPoints: number;
  badges: Badge[];
  startDate?: Date;
  lastActivity?: Date;
}

export interface Badge {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlockedAt: Date;
  category: 'inicio' | 'semana' | 'receita' | 'habito';
}

export interface Chapter {
  id: string;
  title: string;
  subtitle?: string;
  content: string;
  summary: string;
  tips: string[];
  warnings?: string[];
  order: number;
}

export interface DetoxPlan {
  title: string;
  description: string;
  duration: number; // dias
  difficulty: 'Iniciante' | 'Intermediário' | 'Avançado';
  benefits: string[];
  warnings: string[];
}