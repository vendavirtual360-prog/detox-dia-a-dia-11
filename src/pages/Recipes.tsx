import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Filter, Clock, Star } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { detoxRecipes } from '@/data/detoxPlan';
import { DetoxRecipe } from '@/types/detox';
import { cn } from '@/lib/utils';

const categoryColors = {
  'Suco': 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300',
  'Chá': 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-300',
  'Smoothie': 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300',
  'Água Saborizada': 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300',
};

const difficultyColors = {
  'Fácil': 'bg-green-500',
  'Médio': 'bg-yellow-500',
  'Avançado': 'bg-red-500',
};

export default function Recipes() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = ['all', ...Array.from(new Set(detoxRecipes.map(r => r.category)))];
  
  const filteredRecipes = detoxRecipes.filter(recipe => {
    const matchesSearch = recipe.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         recipe.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || recipe.category === selectedCategory;
    
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-primary/5 pb-nav-safe">
      {/* Header */}
      <div className="bg-gradient-primary text-primary-foreground p-6 pt-12">
        <div className="max-w-md mx-auto">
          <h1 className="text-2xl font-bold mb-2">
            Receitas Detox 🥤
          </h1>
          <p className="text-primary-foreground/90 mb-4">
            20 receitas deliciosas para sua jornada de renovação
          </p>
          
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" size={16} />
            <Input
              placeholder="Buscar receitas..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 bg-white/10 border-white/20 placeholder:text-white/60 text-white"
            />
          </div>
        </div>
      </div>

      <div className="max-w-md mx-auto px-4 -mt-6 relative z-10">
        {/* Category filters */}
        <Card className="p-4 mb-6">
          <div className="flex items-center gap-2 mb-3">
            <Filter size={16} className="text-muted-foreground" />
            <span className="text-sm font-medium">Filtrar por categoria</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory(category)}
                className="text-xs"
              >
                {category === 'all' ? 'Todas' : category}
              </Button>
            ))}
          </div>
        </Card>

        {/* Recipes grid */}
        <div className="space-y-4">
          {filteredRecipes.length === 0 ? (
            <Card className="p-8 text-center">
              <p className="text-muted-foreground">
                Nenhuma receita encontrada com esses filtros
              </p>
            </Card>
          ) : (
            filteredRecipes.map((recipe) => (
              <RecipeCard
                key={recipe.id}
                recipe={recipe}
                onClick={() => navigate(`/receita/${recipe.id}`)}
              />
            ))
          )}
        </div>
      </div>
    </div>
  );
}

interface RecipeCardProps {
  recipe: DetoxRecipe;
  onClick: () => void;
}

function RecipeCard({ recipe, onClick }: RecipeCardProps) {
  return (
    <Card 
      className="overflow-hidden cursor-pointer transition-all duration-300 hover:shadow-medium hover:scale-[1.02] active:scale-[0.98]"
      onClick={onClick}
    >
      {recipe.image && (
        <div className="h-32 bg-gradient-secondary relative overflow-hidden">
          <img 
            src={recipe.image} 
            alt={recipe.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/20" />
        </div>
      )}
      
      <div className="p-4">
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1">
            <h3 className="font-semibold text-foreground mb-1 leading-tight">
              {recipe.title}
            </h3>
            <p className="text-sm text-muted-foreground line-clamp-2">
              {recipe.description}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 mb-3">
          <Badge className={cn("text-xs", categoryColors[recipe.category])}>
            {recipe.category}
          </Badge>
          
          <div className="flex items-center gap-1">
            <div 
              className={cn("w-2 h-2 rounded-full", difficultyColors[recipe.difficulty])}
            />
            <span className="text-xs text-muted-foreground">
              {recipe.difficulty}
            </span>
          </div>
        </div>

        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <div className="flex items-center gap-1">
            <Clock size={12} />
            <span>{recipe.prepTime} min</span>
          </div>
          
          <div className="flex items-center gap-1">
            <Star size={12} className="text-accent" />
            <span>{recipe.benefits.length} benefícios</span>
          </div>
        </div>
      </div>
    </Card>
  );
}