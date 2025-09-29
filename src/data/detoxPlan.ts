import { DetoxDay, DetoxRecipe, Chapter, DetoxPlan } from '@/types/detox';
import { recipeImages } from '@/utils/imageImports';

// Plano principal de 21 dias
export const mainDetoxPlan: DetoxPlan = {
  title: "Detox Perfeito 21 Dias",
  description: "Um programa completo de renovação total baseado nas melhores práticas de desintoxicação natural",
  duration: 21,
  difficulty: "Intermediário",
  benefits: [
    "Aumento de energia e disposição",
    "Melhora na digestão",
    "Pele mais clara e saudável",
    "Redução do inchaço",
    "Melhora do sono",
    "Clareza mental",
    "Fortalecimento do sistema imunológico"
  ],
  warnings: [
    "Consulte seu médico se estiver grávida ou amamentando",
    "Pessoas com doenças crônicas devem buscar orientação médica",
    "Interrompa se sentir mal-estar severo",
    "Beba muita água durante todo o processo"
  ]
};

// Dados dos 21 dias do desafio (divididos em 3 semanas)
export const detox21Days: DetoxDay[] = [
  // SEMANA 1: Introdução e Adaptação (Dias 1-7)
  {
    day: 1,
    week: 1,
    title: "Bem-vindo ao Detox Perfeito!",
    description: "Primeiro dia de renovação total. Vamos começar com suavidade.",
    focus: "Hidratação e preparação",
    totalPoints: 50,
    tasks: [
      {
        id: "day1_morning",
        title: "Água com Limão ao Acordar",
        description: "Beba um copo grande de água morna com meio limão espremido",
        type: "hydration",
        timeOfDay: "manhã",
        duration: 5,
        points: 10,
        completed: false
      },
      {
        id: "day1_afternoon",
        title: "Suco Verde Básico",
        description: "Prepare seu primeiro suco detox do programa",
        type: "recipe",
        timeOfDay: "tarde",
        duration: 15,
        points: 10,
        recipeId: "receita_01_suco_verde_basico",
        completed: false
      },
      {
        id: "day1_night",
        title: "Caminhada Leve",
        description: "10 minutos de caminhada ao ar livre ou em local ventilado",
        type: "exercise",
        timeOfDay: "noite",
        duration: 10,
        points: 10,
        completed: false
      }
    ]
  },
  {
    day: 2,
    week: 1,
    title: "Fortalecendo os Hábitos",
    description: "Continuamos com o ritmo suave, mas constante.",
    focus: "Consistência e hidratação",
    totalPoints: 50,
    tasks: [
      {
        id: "day2_morning",
        title: "Chá de Gengibre",
        description: "Uma xícara de chá de gengibre fresco para despertar o metabolismo",
        type: "recipe",
        timeOfDay: "manhã",
        duration: 10,
        points: 10,
        recipeId: "receita_02_cha_gengibre",
        completed: false
      },
      {
        id: "day2_afternoon", 
        title: "Suco de Cenoura Energizante",
        description: "Suco rico em betacaroteno para energia",
        type: "recipe",
        timeOfDay: "tarde",
        duration: 15,
        points: 10,
        recipeId: "receita_03_suco_cenoura",
        completed: false
      },
      {
        id: "day2_night",
        title: "Respiração Consciente",
        description: "5 minutos de respiração profunda antes de dormir",
        type: "meditation",
        timeOfDay: "noite",
        duration: 5,
        points: 10,
        completed: false
      }
    ]
  },
  {
    day: 3,
    week: 1,
    title: "Energia Natural",
    description: "Sentindo os primeiros efeitos do detox. Continue firme!",
    focus: "Energia e vitalidade",
    totalPoints: 50,
    tasks: [
      {
        id: "day3_morning",
        title: "Água Saborizada de Pepino",
        description: "Água refrescante com pepino e hortelã",
        type: "recipe",
        timeOfDay: "manhã",
        duration: 5,
        points: 10,
        recipeId: "receita_05_agua_pepino_hortela",
        completed: false
      },
      {
        id: "day3_afternoon",
        title: "Suco de Beterraba Purificador",
        description: "Suco purificador para limpeza do sangue",
        type: "recipe",
        timeOfDay: "tarde",
        duration: 20,
        points: 10,
        recipeId: "receita_04_suco_beterraba",
        completed: false
      },
      {
        id: "day3_night",
        title: "Alongamento Suave",
        description: "15 minutos de alongamentos para relaxar",
        type: "exercise",
        timeOfDay: "noite",
        duration: 15,
        points: 10,
        completed: false
      }
    ]
  },
  {
    day: 4,
    week: 1,
    title: "Limpeza Profunda",
    description: "Intensificando a desintoxicação com ingredientes poderosos.",
    focus: "Purificação orgânica",
    totalPoints: 50,
    tasks: [
      {
        id: "day4_morning",
        title: "Água Detox Termogênica",
        description: "Água com limão e gengibre para acelerar o metabolismo",
        type: "recipe",
        timeOfDay: "manhã",
        duration: 5,
        points: 10,
        recipeId: "receita_08_agua_limao_gengibre",
        completed: false
      },
      {
        id: "day4_afternoon",
        title: "Suco de Abacaxi Digestivo",
        description: "Suco rico em enzimas digestivas",
        type: "recipe",
        timeOfDay: "tarde",
        duration: 10,
        points: 10,
        recipeId: "receita_06_suco_abacaxi_hortela",
        completed: false
      },
      {
        id: "day4_night",
        title: "Meditação Guiada",
        description: "10 minutos de meditação para equilíbrio mental",
        type: "meditation",
        timeOfDay: "noite",
        duration: 10,
        points: 10,
        completed: false
      }
    ]
  },
  {
    day: 5,
    week: 1,
    title: "Revitalização Completa",
    description: "Meio da primeira semana! Seu corpo já está respondendo.",
    focus: "Energia sustentada",
    totalPoints: 50,
    tasks: [
      {
        id: "day5_morning",
        title: "Chá Dourado de Cúrcuma",
        description: "Poderoso anti-inflamatório para começar o dia",
        type: "recipe",
        timeOfDay: "manhã",
        duration: 10,
        points: 10,
        recipeId: "receita_11_cha_curcuma",
        completed: false
      },
      {
        id: "day5_afternoon",
        title: "Suco Verde de Maçã e Aipo",
        description: "Limpeza hepática com sabor refrescante",
        type: "recipe",
        timeOfDay: "tarde",
        duration: 15,
        points: 10,
        recipeId: "receita_07_suco_maca_aipo",
        completed: false
      },
      {
        id: "day5_night",
        title: "Yoga Restaurativa",
        description: "20 minutos de posturas relaxantes",
        type: "exercise",
        timeOfDay: "noite",
        duration: 20,
        points: 10,
        completed: false
      }
    ]
  },
  {
    day: 6,
    week: 1,
    title: "Hidratação Intensa",
    description: "Focando na hidratação profunda e eliminação de toxinas.",
    focus: "Hidratação e eliminação",
    totalPoints: 50,
    tasks: [
      {
        id: "day6_morning",
        title: "Água Alcalina Natural",
        description: "Água com limão para equilibrar o pH corporal",
        type: "hydration",
        timeOfDay: "manhã",
        duration: 5,
        points: 10,
        completed: false
      },
      {
        id: "day6_afternoon",
        title: "Suco de Melancia Purificador",
        description: "Hidratação intensa com propriedades diuréticas",
        type: "recipe",
        timeOfDay: "tarde",
        duration: 8,
        points: 10,
        recipeId: "receita_09_suco_melancia",
        completed: false
      },
      {
        id: "day6_night",
        title: "Banho Detox",
        description: "Banho relaxante com sal marinho",
        type: "hydration",
        timeOfDay: "noite",
        duration: 15,
        points: 10,
        completed: false
      }
    ]
  },
  {
    day: 7,
    week: 1,
    title: "Conquista da Primeira Semana!",
    description: "Parabéns! Você completou sua primeira semana de transformação.",
    focus: "Celebração e renovação",
    totalPoints: 50,
    tasks: [
      {
        id: "day7_morning",
        title: "Smoothie Verde Celebrativo",
        description: "Smoothie especial para comemorar sua conquista",
        type: "recipe",
        timeOfDay: "manhã",
        duration: 10,
        points: 10,
        recipeId: "receita_10_smoothie_verde_coco",
        completed: false
      },
      {
        id: "day7_afternoon",
        title: "Avaliação Semanal",
        description: "Reflita sobre suas conquistas e progressos",
        type: "meditation",
        timeOfDay: "tarde",
        duration: 15,
        points: 10,
        completed: false
      },
      {
        id: "day7_night",
        title: "Relaxamento Total",
        description: "Sessão de relaxamento para preparar a próxima semana",
        type: "meditation",
        timeOfDay: "noite",
        duration: 20,
        points: 10,
        completed: false
      }
    ]
  },

  // SEMANA 2: Intensificação e Aprofundamento (Dias 8-14)
  {
    day: 8,
    week: 2,
    title: "Nova Semana, Novo Nível!",
    description: "Iniciando a segunda semana com mais determinação.",
    focus: "Intensificação gradual",
    totalPoints: 50,
    tasks: [
      {
        id: "day8_morning",
        title: "Chá Verde com Hortelã",
        description: "Antioxidantes poderosos para energizar seu dia",
        type: "recipe",
        timeOfDay: "manhã",
        duration: 8,
        points: 10,
        recipeId: "receita_19_cha_verde_hortela",
        completed: false
      },
      {
        id: "day8_afternoon",
        title: "Suco de Brócolis Nutritivo",
        description: "Rico em nutrientes essenciais",
        type: "recipe",
        timeOfDay: "tarde",
        duration: 15,
        points: 10,
        recipeId: "receita_14_suco_brocolis_maca",
        completed: false
      },
      {
        id: "day8_night",
        title: "Caminhada Energética",
        description: "15 minutos de caminhada em ritmo moderado",
        type: "exercise",
        timeOfDay: "noite",
        duration: 15,
        points: 10,
        completed: false
      }
    ]
  },
  {
    day: 9,
    week: 2,
    title: "Força e Resistência",
    description: "Desenvolvendo resistência física e mental.",
    focus: "Fortalecimento corporal",
    totalPoints: 50,
    tasks: [
      {
        id: "day9_morning",
        title: "Chá de Hibisco Energizante",
        description: "Rico em antioxidantes e vitamina C",
        type: "recipe",
        timeOfDay: "manhã",
        duration: 10,
        points: 10,
        recipeId: "receita_17_cha_hibisco",
        completed: false
      },
      {
        id: "day9_afternoon",
        title: "Suco de Espinafre e Pera",
        description: "Ferro natural para energia duradoura",
        type: "recipe",
        timeOfDay: "tarde",
        duration: 12,
        points: 10,
        recipeId: "receita_15_suco_espinafre_pera",
        completed: false
      },
      {
        id: "day9_night",
        title: "Exercícios de Respiração",
        description: "Técnicas avançadas de respiração",
        type: "meditation",
        timeOfDay: "noite",
        duration: 10,
        points: 10,
        completed: false
      }
    ]
  },
  {
    day: 10,
    week: 2,
    title: "Equilíbrio Perfeito",
    description: "Encontrando o equilíbrio entre corpo e mente.",
    focus: "Harmonização total",
    totalPoints: 50,
    tasks: [
      {
        id: "day10_morning",
        title: "Água com Pepino e Lima",
        description: "Hidratação alcalinizante para o dia",
        type: "recipe",
        timeOfDay: "manhã",
        duration: 5,
        points: 10,
        recipeId: "receita_12_agua_pepino_lima",
        completed: false
      },
      {
        id: "day10_afternoon",
        title: "Suco de Repolho Roxo",
        description: "Antioxidantes poderosos para proteção celular",
        type: "recipe",
        timeOfDay: "tarde",
        duration: 15,
        points: 10,
        recipeId: "receita_16_suco_repolho_roxo",
        completed: false
      },
      {
        id: "day10_night",
        title: "Alongamento Completo",
        description: "Sequência completa de alongamentos",
        type: "exercise",
        timeOfDay: "noite",
        duration: 25,
        points: 10,
        completed: false
      }
    ]
  },
  {
    day: 11,
    week: 2,
    title: "Purificação Avançada",
    description: "Aprofundando o processo de limpeza interna.",
    focus: "Limpeza profunda",
    totalPoints: 50,
    tasks: [
      {
        id: "day11_morning",
        title: "Chá de Dente-de-Leão",
        description: "Desintoxicação hepática natural",
        type: "recipe",
        timeOfDay: "manhã",
        duration: 12,
        points: 10,
        recipeId: "receita_18_cha_dente_leao",
        completed: false
      },
      {
        id: "day11_afternoon",
        title: "Suco de Funcho e Laranja",
        description: "Digestivo natural com sabor cítrico",
        type: "recipe",
        timeOfDay: "tarde",
        duration: 10,
        points: 10,
        recipeId: "receita_13_suco_funcho_laranja",
        completed: false
      },
      {
        id: "day11_night",
        title: "Meditação Profunda",
        description: "15 minutos de meditação para limpeza mental",
        type: "meditation",
        timeOfDay: "noite",
        duration: 15,
        points: 10,
        completed: false
      }
    ]
  },
  {
    day: 12,
    week: 2,
    title: "Renovação Celular",
    description: "Estimulando a regeneração celular do organismo.",
    focus: "Regeneração natural",
    totalPoints: 50,
    tasks: [
      {
        id: "day12_morning",
        title: "Chá de Alcachofra",
        description: "Proteção e regeneração hepática",
        type: "recipe",
        timeOfDay: "manhã",
        duration: 15,
        points: 10,
        recipeId: "receita_20_cha_alcachofra",
        completed: false
      },
      {
        id: "day12_afternoon",
        title: "Suco de Salsa e Limão",
        description: "Rico em vitaminas e minerais essenciais",
        type: "recipe",
        timeOfDay: "tarde",
        duration: 8,
        points: 10,
        recipeId: "receita_suco_salsa_limao",
        completed: false
      },
      {
        id: "day12_night",
        title: "Hidroterapia Caseira",
        description: "Banho alternado quente e frio",
        type: "hydration",
        timeOfDay: "noite",
        duration: 10,
        points: 10,
        completed: false
      }
    ]
  },
  {
    day: 13,
    week: 2,
    title: "Energia Radiante",
    description: "Sentindo a energia radiante fluir pelo seu corpo.",
    focus: "Vitalidade máxima",
    totalPoints: 50,
    tasks: [
      {
        id: "day13_morning",
        title: "Smoothie Energético",
        description: "Mistura poderosa de frutas e vegetais",
        type: "recipe",
        timeOfDay: "manhã",
        duration: 10,
        points: 10,
        recipeId: "receita_10_smoothie_verde_coco",
        completed: false
      },
      {
        id: "day13_afternoon",
        title: "Suco de Tomate e Manjericão",
        description: "Antioxidantes naturais com sabor mediterrâneo",
        type: "recipe",
        timeOfDay: "tarde",
        duration: 12,
        points: 10,
        recipeId: "receita_suco_tomate_manjericao",
        completed: false
      },
      {
        id: "day13_night",
        title: "Exercícios Funcionais",
        description: "Movimentos que fortalecem todo o corpo",
        type: "exercise",
        timeOfDay: "noite",
        duration: 20,
        points: 10,
        completed: false
      }
    ]
  },
  {
    day: 14,
    week: 2,
    title: "Conquista da Segunda Semana!",
    description: "Incrível! Você completou duas semanas de transformação total.",
    focus: "Celebração do progresso",
    totalPoints: 50,
    tasks: [
      {
        id: "day14_morning",
        title: "Ritual Matinal Especial",
        description: "Combinação especial dos seus sucos favoritos",
        type: "recipe",
        timeOfDay: "manhã",
        duration: 15,
        points: 10,
        recipeId: "receita_01_suco_verde_basico",
        completed: false
      },
      {
        id: "day14_afternoon",
        title: "Reflexão e Gratidão",
        description: "Momento para agradecer pelas conquistas",
        type: "meditation",
        timeOfDay: "tarde",
        duration: 20,
        points: 10,
        completed: false
      },
      {
        id: "day14_night",
        title: "Preparação para a Semana Final",
        description: "Visualização para a reta final",
        type: "meditation",
        timeOfDay: "noite",
        duration: 15,
        points: 10,
        completed: false
      }
    ]
  },

  // SEMANA 3: Consolidação e Transformação Final (Dias 15-21)
  {
    day: 15,
    week: 3,
    title: "Reta Final Poderosa!",
    description: "Última semana! É hora de consolidar todas as conquistas.",
    focus: "Consolidação final",
    totalPoints: 50,
    tasks: [
      {
        id: "day15_morning",
        title: "Elixir da Transformação",
        description: "Combinação especial para a semana final",
        type: "recipe",
        timeOfDay: "manhã",
        duration: 10,
        points: 10,
        recipeId: "receita_08_agua_limao_gengibre",
        completed: false
      },
      {
        id: "day15_afternoon",
        title: "Suco da Vitória",
        description: "Seu suco preferido em celebração ao progresso",
        type: "recipe",
        timeOfDay: "tarde",
        duration: 15,
        points: 10,
        recipeId: "receita_01_suco_verde_basico",
        completed: false
      },
      {
        id: "day15_night",
        title: "Caminhada da Determinação",
        description: "20 minutos celebrando sua jornada",
        type: "exercise",
        timeOfDay: "noite",
        duration: 20,
        points: 10,
        completed: false
      }
    ]
  },
  {
    day: 16,
    week: 3,
    title: "Força Interior",
    description: "Descobrindo a força que sempre esteve dentro de você.",
    focus: "Empoderamento pessoal",
    totalPoints: 50,
    tasks: [
      {
        id: "day16_morning",
        title: "Chá do Guerreiro",
        description: "Chá fortificante para despertar sua força",
        type: "recipe",
        timeOfDay: "manhã",
        duration: 10,
        points: 10,
        recipeId: "receita_02_cha_gengibre",
        completed: false
      },
      {
        id: "day16_afternoon",
        title: "Suco da Coragem",
        description: "Nutrientes para sustentar sua determinação",
        type: "recipe",
        timeOfDay: "tarde",
        duration: 12,
        points: 10,
        recipeId: "receita_04_suco_beterraba",
        completed: false
      },
      {
        id: "day16_night",
        title: "Meditação do Guerreiro",
        description: "Conecte-se com sua força interior",
        type: "meditation",
        timeOfDay: "noite",
        duration: 15,
        points: 10,
        completed: false
      }
    ]
  },
  {
    day: 17,
    week: 3,
    title: "Clareza Mental",
    description: "Mente limpa, objetivos claros, futuro brilhante.",
    focus: "Clareza e foco",
    totalPoints: 50,
    tasks: [
      {
        id: "day17_morning",
        title: "Água da Clareza",
        description: "Hidratação para mente cristalina",
        type: "hydration",
        timeOfDay: "manhã",
        duration: 5,
        points: 10,
        completed: false
      },
      {
        id: "day17_afternoon",
        title: "Suco da Sabedoria",
        description: "Nutrientes para otimizar a função cerebral",
        type: "recipe",
        timeOfDay: "tarde",
        duration: 15,
        points: 10,
        recipeId: "receita_07_suco_maca_aipo",
        completed: false
      },
      {
        id: "day17_night",
        title: "Yoga Mental",
        description: "Exercícios para fortalecer a mente",
        type: "meditation",
        timeOfDay: "noite",
        duration: 20,
        points: 10,
        completed: false
      }
    ]
  },
  {
    day: 18,
    week: 3,
    title: "Vitalidade Plena",
    description: "Sentindo toda a vitalidade que o detox proporcionou.",
    focus: "Energia abundante",
    totalPoints: 50,
    tasks: [
      {
        id: "day18_morning",
        title: "Smoothie da Vitalidade",
        description: "Explosão de energia natural",
        type: "recipe",
        timeOfDay: "manhã",
        duration: 10,
        points: 10,
        recipeId: "receita_10_smoothie_verde_coco",
        completed: false
      },
      {
        id: "day18_afternoon",
        title: "Suco da Energia",
        description: "Combustível natural para seu corpo",
        type: "recipe",
        timeOfDay: "tarde",
        duration: 12,
        points: 10,
        recipeId: "receita_03_suco_cenoura",
        completed: false
      },
      {
        id: "day18_night",
        title: "Dança da Alegria",
        description: "15 minutos dançando sua música favorita",
        type: "exercise",
        timeOfDay: "noite",
        duration: 15,
        points: 10,
        completed: false
      }
    ]
  },
  {
    day: 19,
    week: 3,
    title: "Preparação para o Novo Você",
    description: "Preparando-se para emergir como uma nova versão de si mesmo.",
    focus: "Transformação final",
    totalPoints: 50,
    tasks: [
      {
        id: "day19_morning",
        title: "Ritual de Renovação",
        description: "Cerimônia pessoal de renovação",
        type: "meditation",
        timeOfDay: "manhã",
        duration: 15,
        points: 10,
        completed: false
      },
      {
        id: "day19_afternoon",
        title: "Suco da Transformação",
        description: "Celebrando sua metamorfose",
        type: "recipe",
        timeOfDay: "tarde",
        duration: 15,
        points: 10,
        recipeId: "receita_09_suco_melancia",
        completed: false
      },
      {
        id: "day19_night",
        title: "Relaxamento Profundo",
        description: "Preparando corpo e mente para a finalização",
        type: "meditation",
        timeOfDay: "noite",
        duration: 25,
        points: 10,
        completed: false
      }
    ]
  },
  {
    day: 20,
    week: 3,
    title: "Véspera da Conquista",
    description: "Último dia antes da grande conquista. Você está quase lá!",
    focus: "Preparação final",
    totalPoints: 50,
    tasks: [
      {
        id: "day20_morning",
        title: "Elixir da Conquista",
        description: "Preparação especial para o dia final",
        type: "recipe",
        timeOfDay: "manhã",
        duration: 10,
        points: 10,
        recipeId: "receita_11_cha_curcuma",
        completed: false
      },
      {
        id: "day20_afternoon",
        title: "Reflexão da Jornada",
        description: "Revisitando toda sua jornada de transformação",
        type: "meditation",
        timeOfDay: "tarde",
        duration: 20,
        points: 10,
        completed: false
      },
      {
        id: "day20_night",
        title: "Preparação Cerimonial",
        description: "Preparando-se para a cerimônia de conclusão",
        type: "meditation",
        timeOfDay: "noite",
        duration: 15,
        points: 10,
        completed: false
      }
    ]
  },
  {
    day: 21,
    week: 3,
    title: "CONQUISTA TOTAL - DETOX MASTER!",
    description: "PARABÉNS! Você completou os 21 dias e se tornou um DETOX MASTER!",
    focus: "VITÓRIA COMPLETA! 🏆",
    totalPoints: 50,
    tasks: [
      {
        id: "day21_morning",
        title: "Celebração Matinal do Campeão",
        description: "Smoothie especial de celebração da sua conquista",
        type: "recipe",
        timeOfDay: "manhã",
        duration: 15,
        points: 10,
        recipeId: "receita_10_smoothie_verde_coco",
        completed: false
      },
      {
        id: "day21_afternoon",
        title: "Cerimônia de Conclusão",
        description: "Momento solene para celebrar sua transformação completa",
        type: "meditation",
        timeOfDay: "tarde",
        duration: 30,
        points: 10,
        completed: false
      },
      {
        id: "day21_night",
        title: "Planos para o Futuro",
        description: "Definindo como manter seus novos hábitos saudáveis",
        type: "meditation",
        timeOfDay: "noite",
        duration: 20,
        points: 10,
        completed: false
      }
    ]
  }
];

// 20 Receitas detox completas extraídas do ebook
export const detoxRecipes: DetoxRecipe[] = [
  {
    id: "receita_01_suco_verde_basico",
    title: "Suco de Salsa e Limão Detox",
    description: "Rico em vitaminas e minerais essenciais para desintoxicação",
    category: "Suco",
    prepTime: 8,
    difficulty: "Fácil",
    image: recipeImages['suco-salsa-limao'],
    ingredients: [
      { name: "Salsa fresca", amount: "1 maço pequeno" },
      { name: "Limão", amount: "2 unidades" },
      { name: "Água filtrada", amount: "200ml" },
      { name: "Gengibre", amount: "1cm (opcional)" }
    ],
    instructions: [
      "Lave bem a salsa e o limão",
      "Esprema o suco dos limões",
      "Bata a salsa com a água no liquidificador",
      "Coe e misture com o suco de limão",
      "Adicione gengibre se desejar",
      "Sirva gelado imediatamente"
    ],
    benefits: [
      "Rico em vitamina C e ferro",
      "Propriedades diuréticas naturais",
      "Ajuda na eliminação de toxinas",
      "Fortalece o sistema imunológico"
    ]
  },
  {
    id: "receita_02_cha_gengibre",
    title: "Chá de Gengibre Detox",
    description: "Poderoso anti-inflamatório e termogênico natural",
    category: "Chá",
    prepTime: 10,
    difficulty: "Fácil",
    image: recipeImages['cha-gengibre'],
    ingredients: [
      { name: "Gengibre fresco", amount: "3cm" },
      { name: "Água", amount: "500ml" },
      { name: "Limão", amount: "1/2 unidade" },
      { name: "Mel", amount: "1 colher de chá (opcional)" }
    ],
    instructions: [
      "Lave e descasque o gengibre",
      "Corte em fatias finas",
      "Ferva a água com o gengibre por 10 minutos",
      "Coe e adicione o suco de limão",
      "Adoce com mel se desejar",
      "Sirva quente"
    ],
    benefits: [
      "Acelera o metabolismo",
      "Propriedades anti-inflamatórias",
      "Melhora a digestão",
      "Fortalece a imunidade"
    ]
  },
  {
    id: "receita_03_suco_cenoura",
    title: "Suco de Cenoura Purificador",
    description: "Rico em betacaroteno e vitaminas essenciais",
    category: "Suco",
    prepTime: 8,
    difficulty: "Fácil",
    image: recipeImages['suco-cenoura'],
    ingredients: [
      { name: "Cenoura média", amount: "4 unidades" },
      { name: "Água filtrada", amount: "200ml" },
      { name: "Limão", amount: "1/2 unidade" },
      { name: "Gengibre", amount: "1cm" }
    ],
    instructions: [
      "Lave e descasque as cenouras",
      "Corte em pedaços pequenos",
      "Bata no liquidificador com água",
      "Coe se preferir",
      "Adicione limão e gengibre",
      "Sirva gelado imediatamente"
    ],
    benefits: [
      "Rico em betacaroteno",
      "Melhora a visão",
      "Fortalece a pele",
      "Antioxidante natural"
    ]
  },
  {
    id: "receita_04_suco_beterraba",
    title: "Suco de Beterraba Energético",
    description: "Energia natural e desintoxicação hepática",
    category: "Suco",
    prepTime: 10,
    difficulty: "Médio",
    image: recipeImages['suco-beterraba'],
    ingredients: [
      { name: "Beterraba média", amount: "2 unidades" },
      { name: "Maçã", amount: "1 unidade" },
      { name: "Limão", amount: "1 unidade" },
      { name: "Água", amount: "150ml" }
    ],
    instructions: [
      "Lave e descasque a beterraba",
      "Corte a beterraba e maçã em cubos",
      "Bata no liquidificador com água",
      "Coe bem o suco",
      "Adicione o suco de limão",
      "Consuma fresco"
    ],
    benefits: [
      "Rica em nitratos naturais",
      "Melhora performance física",
      "Desintoxica o fígado",
      "Combate a anemia"
    ]
  },
  {
    id: "receita_05_agua_pepino_hortela",
    title: "Água Saborizada Pepino e Hortelã",
    description: "Hidratação refrescante com propriedades diuréticas",
    category: "Água Saborizada",
    prepTime: 5,
    difficulty: "Fácil",
    image: recipeImages['agua-pepino-hortela'],
    ingredients: [
      { name: "Pepino médio", amount: "1/2 unidade" },
      { name: "Hortelã fresca", amount: "8 folhas" },
      { name: "Água gelada", amount: "500ml" },
      { name: "Limão", amount: "1/2 unidade" }
    ],
    instructions: [
      "Lave o pepino e corte em fatias",
      "Lave as folhas de hortelã",
      "Coloque pepino e hortelã na água",
      "Adicione o suco de limão",
      "Deixe na geladeira por 2 horas",
      "Sirva gelado"
    ],
    benefits: [
      "Hidratação intensa",
      "Propriedades diuréticas",
      "Baixíssimo em calorias",
      "Refrescante natural"
    ]
  },
  {
    id: "receita_06_suco_abacaxi_hortela",
    title: "Suco de Abacaxi com Hortelã",
    description: "Digestivo natural com enzimas poderosas",
    category: "Suco",
    prepTime: 8,
    difficulty: "Fácil",
    image: recipeImages['suco-abacaxi-hortela'],
    ingredients: [
      { name: "Abacaxi fresco", amount: "3 fatias grossas" },
      { name: "Hortelã", amount: "10 folhas" },
      { name: "Água de coco", amount: "200ml" },
      { name: "Gelo", amount: "A gosto" }
    ],
    instructions: [
      "Descasque e corte o abacaxi",
      "Lave bem a hortelã",
      "Bata tudo no liquidificador",
      "Coe se desejar",
      "Adicione gelo",
      "Sirva imediatamente"
    ],
    benefits: [
      "Rico em bromelina",
      "Melhora digestão",
      "Anti-inflamatório",
      "Rico em vitamina C"
    ]
  },
  {
    id: "receita_07_suco_maca_aipo",
    title: "Suco Verde de Maçã e Aipo",
    description: "Limpeza hepática com sabor suave e refrescante",
    category: "Suco",
    prepTime: 12,
    difficulty: "Médio",
    image: recipeImages['suco-maca-aipo'],
    ingredients: [
      { name: "Maçã verde", amount: "2 unidades" },
      { name: "Aipo", amount: "3 talos" },
      { name: "Limão", amount: "1 unidade" },
      { name: "Gengibre", amount: "1cm" },
      { name: "Água", amount: "150ml" }
    ],
    instructions: [
      "Lave bem maçã e aipo",
      "Corte a maçã em pedaços",
      "Pique o aipo grosseiramente",
      "Bata tudo com água no liquidificador",
      "Coe bem o suco",
      "Adicione limão e gengibre",
      "Consuma fresco"
    ],
    benefits: [
      "Desintoxica o fígado",
      "Rico em fibras solúveis",
      "Hidratação celular",
      "Vitaminas A e C"
    ]
  },
  {
    id: "receita_08_agua_limao_gengibre",
    title: "Água Detox de Limão e Gengibre",
    description: "Acelera metabolismo e elimina toxinas",
    category: "Água Saborizada",
    prepTime: 5,
    difficulty: "Fácil",
    image: recipeImages['agua-limao-gengibre'],
    ingredients: [
      { name: "Limão", amount: "1 unidade" },
      { name: "Gengibre", amount: "2cm" },
      { name: "Água morna", amount: "500ml" },
      { name: "Mel", amount: "1 colher de chá (opcional)" }
    ],
    instructions: [
      "Esprema o limão",
      "Rale o gengibre finamente",
      "Misture na água morna",
      "Adoce com mel se desejar",
      "Mexa bem",
      "Beba em jejum"
    ],
    benefits: [
      "Acelera metabolismo",
      "Melhora digestão",
      "Fortalece imunidade",
      "Elimina toxinas"
    ]
  },
  {
    id: "receita_09_suco_melancia",
    title: "Suco de Melancia Purificador",
    description: "Hidratação máxima com propriedades diuréticas",
    category: "Suco",
    prepTime: 5,
    difficulty: "Fácil",
    image: recipeImages['suco-melancia'],
    ingredients: [
      { name: "Melancia", amount: "4 fatias grossas" },
      { name: "Limão", amount: "1/2 unidade" },
      { name: "Hortelã", amount: "5 folhas" },
      { name: "Gelo", amount: "A gosto" }
    ],
    instructions: [
      "Retire as sementes da melancia",
      "Corte em cubos",
      "Bata no liquidificador",
      "Adicione limão e hortelã",
      "Coe se preferir",
      "Sirva gelado com gelo"
    ],
    benefits: [
      "Hidratação intensa",
      "Diurético natural",
      "Rico em licopeno",
      "Baixo em calorias"
    ]
  },
  {
    id: "receita_10_smoothie_verde_coco",
    title: "Smoothie Verde de Coco",
    description: "Cremoso e nutritivo com sabor tropical",
    category: "Smoothie",
    prepTime: 8,
    difficulty: "Fácil",
    image: recipeImages['smoothie-verde-coco'],
    ingredients: [
      { name: "Espinafre baby", amount: "1 xícara" },
      { name: "Água de coco", amount: "300ml" },
      { name: "Banana", amount: "1/2 unidade" },
      { name: "Abacaxi", amount: "2 fatias" },
      { name: "Coco ralado", amount: "2 colheres de sopa" }
    ],
    instructions: [
      "Lave bem o espinafre",
      "Descasque banana e abacaxi",
      "Bata tudo no liquidificador",
      "Adicione gelo se desejar",
      "Sirva cremoso",
      "Decore com coco ralado"
    ],
    benefits: [
      "Rico em ferro e folato",
      "Energia sustentada",
      "Hidratação celular",
      "Sabor tropical delicioso"
    ]
  },
  {
    id: "receita_11_cha_curcuma",
    title: "Chá Dourado de Cúrcuma",
    description: "Poderoso anti-inflamatório com propriedades curativas",
    category: "Chá",
    prepTime: 12,
    difficulty: "Médio",
    image: recipeImages['cha-curcuma'],
    ingredients: [
      { name: "Cúrcuma em pó", amount: "1 colher de chá" },
      { name: "Gengibre fresco", amount: "1cm" },
      { name: "Leite de coco", amount: "200ml" },
      { name: "Água", amount: "200ml" },
      { name: "Pimenta preta", amount: "1 pitada" },
      { name: "Mel", amount: "1 colher de chá" }
    ],
    instructions: [
      "Ferva a água com gengibre",
      "Adicione a cúrcuma e pimenta",
      "Cozinhe por 5 minutos",
      "Adicione o leite de coco",
      "Coe e adoce com mel",
      "Sirva quente"
    ],
    benefits: [
      "Potente anti-inflamatório",
      "Melhora digestão",
      "Fortalece imunidade",
      "Propriedades antioxidantes"
    ]
  },
  {
    id: "receita_12_suco_salsa_limao",
    title: "Suco Verde Básico - Salsa e Limão",
    description: "Base perfeita para iniciantes no detox",
    category: "Suco",
    prepTime: 8,
    difficulty: "Fácil",
    image: recipeImages['suco-salsa-limao'],
    ingredients: [
      { name: "Salsa fresca", amount: "1 maço" },
      { name: "Limão", amount: "2 unidades" },
      { name: "Água filtrada", amount: "250ml" },
      { name: "Maçã verde", amount: "1/2 unidade" }
    ],
    instructions: [
      "Lave bem a salsa",
      "Esprema os limões",
      "Corte a maçã em pedaços",
      "Bata tudo no liquidificador",
      "Coe bem",
      "Sirva gelado"
    ],
    benefits: [
      "Rico em clorofila",
      "Vitamina C concentrada",
      "Purifica o sangue",
      "Fácil digestão"
    ]
  },
  {
    id: "receita_13_suco_repolho_roxo",
    title: "Suco de Repolho Roxo Antioxidante",
    description: "Poderoso antioxidante com cor vibrante",
    category: "Suco",
    prepTime: 10,
    difficulty: "Médio",
    image: recipeImages['suco-repolho-roxo'],
    ingredients: [
      { name: "Repolho roxo", amount: "2 folhas grandes" },
      { name: "Maçã", amount: "1 unidade" },
      { name: "Limão", amount: "1 unidade" },
      { name: "Gengibre", amount: "1cm" },
      { name: "Água", amount: "200ml" }
    ],
    instructions: [
      "Lave bem o repolho",
      "Pique grosseiramente",
      "Corte a maçã em pedaços",
      "Bata tudo com água",
      "Coe bem o suco",
      "Adicione limão e gengibre"
    ],
    benefits: [
      "Rico em antocianinas",
      "Potente antioxidante",
      "Anti-inflamatório",
      "Fortalece imunidade"
    ]
  },
  {
    id: "receita_14_suco_brocolis_maca",
    title: "Suco de Brócolis com Maçã",
    description: "Nutritivo e rico em vitaminas essenciais",
    category: "Suco",
    prepTime: 12,
    difficulty: "Médio",
    image: recipeImages['suco-brocolis-maca'],
    ingredients: [
      { name: "Brócolis", amount: "1 xícara de floretes" },
      { name: "Maçã verde", amount: "2 unidades" },
      { name: "Limão", amount: "1/2 unidade" },
      { name: "Água", amount: "200ml" }
    ],
    instructions: [
      "Lave bem o brócolis",
      "Corte em floretes pequenos",
      "Descasque e corte as maçãs",
      "Bata tudo no liquidificador",
      "Coe muito bem",
      "Adicione limão e sirva"
    ],
    benefits: [
      "Rico em vitamina K",
      "Fortalece ossos",
      "Anti-câncer natural",
      "Rico em fibras"
    ]
  },
  {
    id: "receita_15_suco_espinafre_pera",
    title: "Suco de Espinafre com Pera",
    description: "Ferro natural com sabor adocicado",
    category: "Suco",
    prepTime: 8,
    difficulty: "Fácil",
    image: recipeImages['suco-espinafre-pera'],
    ingredients: [
      { name: "Espinafre baby", amount: "2 xícaras" },
      { name: "Pera madura", amount: "2 unidades" },
      { name: "Limão", amount: "1/2 unidade" },
      { name: "Água", amount: "150ml" }
    ],
    instructions: [
      "Lave bem o espinafre",
      "Descasque e corte as peras",
      "Bata tudo no liquidificador",
      "Coe se preferir",
      "Adicione limão",
      "Sirva fresco"
    ],
    benefits: [
      "Rico em ferro natural",
      "Combate anemia",
      "Vitaminas A e C",
      "Fácil absorção"
    ]
  },
  {
    id: "receita_16_cha_dente_leao",
    title: "Chá de Dente-de-Leão",
    description: "Depurativo natural para fígado e rins",
    category: "Chá",
    prepTime: 15,
    difficulty: "Fácil",
    image: recipeImages['cha-dente-leao'],
    ingredients: [
      { name: "Folhas de dente-de-leão", amount: "2 colheres de sopa" },
      { name: "Água", amount: "500ml" },
      { name: "Limão", amount: "1/2 unidade" },
      { name: "Mel", amount: "A gosto" }
    ],
    instructions: [
      "Ferva a água",
      "Adicione as folhas secas",
      "Deixe em infusão por 10 minutos",
      "Coe bem",
      "Adicione limão e mel",
      "Sirva morno"
    ],
    benefits: [
      "Depura fígado e rins",
      "Diurético natural",
      "Rico em vitaminas",
      "Melhora digestão"
    ]
  },
  {
    id: "receita_17_cha_hibisco",
    title: "Chá de Hibisco Energizante",
    description: "Antioxidante poderoso com sabor refrescante",
    category: "Chá",
    prepTime: 8,
    difficulty: "Fácil",
    image: recipeImages['cha-hibisco'],
    ingredients: [
      { name: "Flores de hibisco secas", amount: "2 colheres de sopa" },
      { name: "Água", amount: "500ml" },
      { name: "Canela em pau", amount: "1 pedaço pequeno" },
      { name: "Limão", amount: "1/2 unidade" }
    ],
    instructions: [
      "Ferva a água com canela",
      "Adicione o hibisco",
      "Deixe em infusão por 5 minutos",
      "Coe e deixe esfriar",
      "Adicione limão",
      "Sirva gelado"
    ],
    benefits: [
      "Rico em vitamina C",
      "Acelera metabolismo",
      "Combate radicais livres",
      "Sabor refrescante"
    ]
  },
  {
    id: "receita_18_agua_pepino_lima",
    title: "Água Detox Pepino e Lima",
    description: "Hidratação alcalinizante e refrescante",
    category: "Água Saborizada",
    prepTime: 5,
    difficulty: "Fácil",
    image: recipeImages['agua-pepino-lima'],
    ingredients: [
      { name: "Pepino", amount: "1/2 unidade" },
      { name: "Lima", amount: "1 unidade" },
      { name: "Água gelada", amount: "500ml" },
      { name: "Hortelã", amount: "5 folhas" }
    ],
    instructions: [
      "Corte o pepino em fatias",
      "Corte a lima em rodelas",
      "Coloque tudo na água",
      "Adicione hortelã",
      "Deixe descansar por 1 hora",
      "Sirva gelado"
    ],
    benefits: [
      "Hidratação alcalina",
      "Baixíssimo em calorias",
      "Rico em eletrólitos",
      "Sabor refrescante"
    ]
  },
  {
    id: "receita_19_cha_verde_hortela",
    title: "Chá Verde com Hortelã",
    description: "Antioxidantes potentes com frescor natural",
    category: "Chá",
    prepTime: 8,
    difficulty: "Fácil",
    image: recipeImages['cha-verde-hortela'],
    ingredients: [
      { name: "Chá verde", amount: "1 sachê ou 1 colher de chá" },
      { name: "Hortelã fresca", amount: "8 folhas" },
      { name: "Água", amount: "300ml" },
      { name: "Limão", amount: "1/4 unidade" }
    ],
    instructions: [
      "Aqueça a água até quase ferver (80°C)",
      "Adicione o chá verde",
      "Deixe por 3 minutos",
      "Adicione a hortelã",
      "Coe e adicione limão",
      "Sirva morno"
    ],
    benefits: [
      "Rico em catequinas",
      "Acelera metabolismo",
      "Antioxidante poderoso",
      "Melhora concentração"
    ]
  },
  {
    id: "receita_20_suco_funcho_laranja",
    title: "Suco de Funcho com Laranja",
    description: "Digestivo natural com sabor cítrico",
    category: "Suco",
    prepTime: 10,
    difficulty: "Médio",
    image: recipeImages['suco-funcho-laranja'],
    ingredients: [
      { name: "Funcho (erva-doce)", amount: "1 bulbo pequeno" },
      { name: "Laranja", amount: "2 unidades" },
      { name: "Água", amount: "150ml" },
      { name: "Gengibre", amount: "1cm" }
    ],
    instructions: [
      "Lave e corte o funcho",
      "Esprema as laranjas",
      "Bata o funcho com água",
      "Coe bem",
      "Misture com suco de laranja",
      "Adicione gengibre ralado"
    ],
    benefits: [
      "Melhora digestão",
      "Rico em vitamina C",
      "Propriedades calmantes",
      "Sabor único e refrescante"
    ]
  },
  {
    id: "receita_21_cha_alcachofra",
    title: "Chá de Alcachofra Detox",
    description: "Depurativo hepático com propriedades digestivas",
    category: "Chá",
    prepTime: 12,
    difficulty: "Fácil",
    image: recipeImages['cha-alcachofra'],
    ingredients: [
      { name: "Folhas de alcachofra secas", amount: "2 colheres de sopa" },
      { name: "Água", amount: "500ml" },
      { name: "Limão", amount: "1/2 unidade" },
      { name: "Mel", amount: "A gosto" }
    ],
    instructions: [
      "Ferva a água",
      "Adicione as folhas de alcachofra",
      "Deixe cozinhar por 8 minutos",
      "Coe bem o chá",
      "Adicione limão e mel",
      "Sirva morno"
    ],
    benefits: [
      "Desintoxica o fígado",
      "Melhora digestão",
      "Rico em antioxidantes",
      "Propriedades diuréticas"
    ]
  },
  {
    id: "receita_suco_tomate_manjericao",
    title: "Suco de Tomate com Manjericão",
    description: "Antioxidantes naturais com sabor mediterrâneo",
    category: "Suco",
    prepTime: 12,
    difficulty: "Fácil",
    image: recipeImages['suco-tomate-manjericao'],
    ingredients: [
      { name: "Tomate maduro", amount: "4 unidades grandes" },
      { name: "Manjericão fresco", amount: "10 folhas" },
      { name: "Limão", amount: "1/2 unidade" },
      { name: "Sal marinho", amount: "1 pitada" },
      { name: "Pimenta-do-reino", amount: "1 pitada" }
    ],
    instructions: [
      "Lave os tomates e retire a pele se desejar",
      "Corte os tomates em pedaços",
      "Lave as folhas de manjericão",
      "Bata tudo no liquidificador",
      "Tempere com sal e pimenta",
      "Coe se preferir textura mais lisa",
      "Sirva gelado com folhas de manjericão"
    ],
    benefits: [
      "Rico em licopeno antioxidante",
      "Propriedades anti-inflamatórias", 
      "Hidratação natural",
      "Baixo teor calórico"
    ]
  }
];

// Capítulos do ebook (resumidos)
export const detoxChapters: Chapter[] = [
  {
    id: "introducao",
    title: "📖 Introdução ao Detox Perfeito",
    content: `Hoje em dia existe praticamente um dilúvio de conservantes na comida que comemos. Nossa consciência sobre estilo de vida saudável, particularmente alimentação saudável, começou no auge do alvoroço sobre o uso de organismos geneticamente modificados.

As pessoas estão começando a se conscientizar mais sobre a ingestão de alimentos, se informando e pesquisando sobre alimentação e a necessidade do detox.

A desintoxicação é o processo de remoção de substâncias tóxicas do corpo. A desintoxicação corporal também pode se referir ao uso de dietas, ervas e outros métodos para remover toxinas do corpo para a saúde geral.

Adote um estilo de vida não tóxico. Isso significa buscar alimentos naturais, beber muitos líquidos, especialmente água, praticar exercícios regularmente e evitar alimentos tóxicos, alimentos enlatados e outros alimentos processados.`,
    summary: "Introdução aos conceitos básicos de desintoxicação natural e seus benefícios para a saúde.",
    tips: [
      "Comece gradualmente",
      "Beba muita água", 
      "Ouça seu corpo",
      "Mantenha-se positivo",
      "Aprecie a natureza e exercite-se ao ar livre"
    ],
    order: 1
  },
  {
    id: "capitulo1",
    title: "🥗 Mantendo seu corpo em forma por meio de uma alimentação adequada",
    content: `A alimentação adequada é a base fundamental de qualquer programa de desintoxicação bem-sucedido. Nosso corpo é uma máquina complexa que precisa de combustível de qualidade para funcionar de forma eficiente.

Uma alimentação balanceada deve incluir uma variedade de nutrientes essenciais: vitaminas, minerais, proteínas, carboidratos complexos e gorduras saudáveis. Quando fornecemos ao nosso organismo os nutrientes corretos, ele tem a capacidade natural de se desintoxicar e se regenerar.

Os alimentos processados, ricos em conservantes, corantes artificiais e açúcares refinados, sobrecarregam nosso sistema digestivo e prejudicam os processos naturais de eliminação de toxinas. Por isso, é fundamental priorizar alimentos naturais e orgânicos sempre que possível.`,
    summary: "Como manter o corpo saudável através de escolhas alimentares inteligentes e nutritivas.",
    tips: [
      "Prefira alimentos orgânicos quando possível",
      "Inclua vegetais de cores variadas em suas refeições",
      "Mastigue bem os alimentos",
      "Evite alimentos ultraprocessados",
      "Mantenha horários regulares para as refeições"
    ],
    order: 2
  },
  {
    id: "capitulo2", 
    title: "🧘‍♀️ Desintoxicação do corpo: O processo para purificar sua vida, mente e alma",
    content: `A desintoxicação vai muito além da alimentação - é um processo holístico que envolve corpo, mente e espírito. Quando falamos em purificação, estamos nos referindo à eliminação não apenas de toxinas físicas, mas também de pensamentos negativos, emoções tóxicas e padrões mentais prejudiciais.

O estresse crônico, por exemplo, pode ser tão prejudicial quanto uma dieta rica em alimentos processados. Ele libera hormônios como o cortisol, que podem prejudicar o sistema imunológico e interferir nos processos naturais de desintoxicação do corpo.

A prática de mindfulness, meditação e exercícios de respiração são ferramentas poderosas para apoiar o processo de desintoxicação. Elas ajudam a reduzir o estresse, melhorar a qualidade do sono e promover um estado de bem-estar geral.`,
    summary: "A importância de uma abordagem integrada que considera aspectos físicos, mentais e espirituais.",
    tips: [
      "Pratique meditação diariamente",
      "Reduza a exposição a notícias negativas",
      "Cultive relacionamentos saudáveis",
      "Dedique tempo para atividades prazerosas",
      "Pratique a gratidão regularmente"
    ],
    order: 3
  },
  {
    id: "capitulo3",
    title: "⚡ Um plano de desintoxicação corporal rejuvenescedor para mantê-lo ativo",
    content: `Um plano de desintoxicação eficaz deve ser estruturado e progressivo, permitindo que o corpo se adapte gradualmente às mudanças. A chave está em encontrar o equilíbrio entre a intensidade do programa e a sustentabilidade a longo prazo.

O plano rejuvenescedor deve incluir fases distintas: preparação, desintoxicação ativa e manutenção. Durante a fase de preparação, eliminamos gradualmente alimentos tóxicos e introduzimos hábitos saudáveis. Na fase ativa, intensificamos o processo com sucos detox, chás purificadores e práticas de bem-estar.

A fase de manutenção é crucial para garantir que os benefícios obtidos sejam duradouros. Ela envolve a incorporação permanente de hábitos saudáveis na rotina diária, criando um estilo de vida naturalmente desintoxicante.`,
    summary: "Estratégias para criar um plano personalizado que mantém a energia e vitalidade.",
    tips: [
      "Estabeleça metas realistas",
      "Monitore seus progressos diariamente",
      "Adapte o plano às suas necessidades",
      "Mantenha um diário alimentar",
      "Celebre pequenas conquistas"
    ],
    order: 4
  },
  {
    id: "capitulo4",
    title: "🌿 Desintoxicação corporal totalmente natural",
    content: `A natureza nos oferece uma farmácia completa de ingredientes desintoxicantes. Plantas, ervas, frutas e vegetais contêm compostos bioativos que apoiam os órgãos de eliminação do corpo: fígado, rins, intestinos, pulmões e pele.

O fígado é nosso principal órgão de desintoxicação, responsável por processar e neutralizar toxinas. Alimentos como brócolis, couve, alho e cúrcuma contêm compostos que apoiam a função hepática. Os rins filtram as toxinas do sangue, e alimentos diuréticos naturais como pepino, melancia e salsa ajudam nesse processo.

O sistema digestivo também desempenha um papel crucial na eliminação de toxinas. Fibras solúveis e insolúveis ajudam a "varrer" o intestino, enquanto probióticos naturais encontrados em alimentos fermentados promovem uma flora intestinal saudável.`,
    summary: "Como usar o poder da natureza para apoiar os processos naturais de desintoxicação do corpo.",
    tips: [
      "Use ervas frescas em suas receitas",
      "Inclua alimentos fermentados na dieta",
      "Beba chás desintoxicantes regularmente",
      "Consuma alimentos ricos em antioxidantes",
      "Aproveite o poder curativo das plantas"
    ],
    order: 5
  },
  {
    id: "capitulo5",
    title: "🍹 Alimentação saudável com receitas de desintoxicação para o seu corpo",
    content: `As receitas detox são mais do que simples bebidas - são fórmulas cuidadosamente elaboradas para fornecer nutrientes específicos que apoiam a desintoxicação. Cada ingrediente é escolhido por suas propriedades terapêuticas e sinergias nutritivas.

Os sucos verdes, por exemplo, são ricos em clorofila, que ajuda a oxigenar o sangue e tem propriedades alcalinizantes. Ingredientes como gengibre e limão estimulam a digestão e têm propriedades anti-inflamatórias. Vegetais crucíferos como couve e brócolis contêm compostos sulfurosos que apoiam a segunda fase da desintoxicação hepática.

A preparação adequada é fundamental para preservar os nutrientes. Sucos devem ser consumidos frescos, de preferência com estômago vazio, para maximizar a absorção. A combinação de ingredientes deve considerar não apenas o sabor, mas também a compatibilidade nutricional.`,
    summary: "Receitas práticas e deliciosas que transformam a desintoxicação em uma experiência prazerosa.",
    tips: [
      "Consuma sucos imediatamente após o preparo",
      "Varie os ingredientes para obter nutrientes diversos",
      "Use ingredientes orgânicos quando possível",
      "Experimente diferentes combinações de sabores",
      "Inclua uma fonte de gordura saudável ocasionalmente"
    ],
    order: 6
  },
  {
    id: "capitulo6",
    title: "🔄 Procedimentos realizados para a desintoxicação do corpo natural",
    content: `Além da alimentação, existem diversos procedimentos naturais que podem potencializar o processo de desintoxicação. Essas práticas milenares têm sido utilizadas por diferentes culturas ao redor do mundo e hoje são validadas pela ciência moderna.

A hidroterapia, por exemplo, utiliza a água em diferentes temperaturas para estimular a circulação e promover a eliminação de toxinas através da pele. Banhos de contraste (alternando água quente e fria) ativam o sistema linfático e melhoram a circulação sanguínea.

A respiração consciente é outra ferramenta poderosa. Os pulmões são responsáveis pela eliminação de toxinas gasosas, e técnicas específicas de respiração podem aumentar significativamente a capacidade de desintoxicação pulmonar. Exercícios físicos regulares também são fundamentais, pois estimulam todos os sistemas de eliminação do corpo.`,
    summary: "Métodos complementares que aceleram e potencializam os resultados da desintoxicação.",
    tips: [
      "Pratique exercícios de respiração profunda",
      "Inclua atividade física regular",
      "Experimente banhos detoxificantes",
      "Faça massagens para estimular a circulação",
      "Use saunas ou banhos de vapor quando disponível"
    ],
    warnings: [
      "Consulte um profissional antes de procedimentos intensivos",
      "Hidrate-se adequadamente durante os procedimentos",
      "Interrompa se sentir desconforto excessivo"
    ],
    order: 7
  },
  {
    id: "capitulo7",
    title: "💎 Purifique o Corpo para a Saúde e Longevidade",
    content: `A purificação corporal não é apenas uma questão de aparência ou bem-estar momentâneo - é um investimento na saúde e longevidade. Quando mantemos nosso corpo livre de toxinas, estamos criando as condições ideais para um envelhecimento saudável e uma vida mais longa e vibrante.

O acúmulo de toxinas ao longo dos anos está relacionado a diversos problemas de saúde, incluindo inflamação crônica, disfunções hormonais e maior suscetibilidade a doenças degenerativas. Um programa regular de desintoxicação ajuda a prevenir esses problemas e promove a regeneração celular.

A longevidade saudável depende de múltiplos fatores: alimentação adequada, exercícios regulares, sono de qualidade, gerenciamento do estresse e, fundamentalmente, a manutenção de sistemas de eliminação funcionando eficientemente. A desintoxicação regular é como uma manutenção preventiva para nosso organismo.`,
    summary: "Como a desintoxicação regular contribui para uma vida mais longa e saudável.",
    tips: [
      "Estabeleça rotinas de desintoxicação regulares",
      "Monitore sua energia e vitalidade",
      "Invista em prevenção, não apenas tratamento",
      "Mantenha exames de saúde em dia",
      "Cultive hábitos anti-aging naturais"
    ],
    order: 8
  },
  {
    id: "capitulo8",
    title: "🏃‍♂️ Programas naturais de desintoxicação para perda de peso",
    content: `A desintoxicação e a perda de peso estão intimamente relacionadas. Quando o corpo está sobrecarregado de toxinas, o metabolismo desacelera e a queima de gordura torna-se menos eficiente. Um programa de desintoxicação bem estruturado pode reiniciar o metabolismo e promover a perda de peso saudável.

As toxinas tendem a se acumular no tecido adiposo, criando um ciclo vicioso onde a presença de toxinas dificulta a queima de gordura. Ao eliminar essas toxinas, o corpo recupera sua capacidade natural de regular o peso e acelerar o metabolismo.

Um programa de desintoxicação para perda de peso deve combinar alimentação detox, hidratação adequada, exercícios que promovam a sudoração e práticas que reduzam o estresse. O cortisol elevado, hormônio do estresse, pode promover o acúmulo de gordura abdominal, tornando o gerenciamento do estresse crucial para o sucesso.`,
    summary: "Estratégias específicas para usar a desintoxicação como ferramenta de emagrecimento saudável.",
    tips: [
      "Combine desintoxicação com exercícios cardiovasculares",
      "Mantenha-se hidratado durante todo o processo",
      "Inclua alimentos termogênicos naturais",
      "Pratique jejum intermitente responsavelmente",
      "Monitore o progresso além da balança"
    ],
    warnings: [
      "Não faça dietas muito restritivas por períodos prolongados",
      "Consulte um profissional para programas intensivos",
      "Mantenha o foco na saúde, não apenas no peso"
    ],
    order: 9
  }
];