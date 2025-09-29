import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Clock, Users, AlertTriangle, Lightbulb, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { detoxRecipes } from '@/data/detoxPlan';
import { cn } from '@/lib/utils';

const difficultyColors = {
  'Fácil': 'bg-green-500 text-white',
  'Médio': 'bg-yellow-500 text-white',
  'Avançado': 'bg-red-500 text-white',
};

const categoryColors = {
  'Suco': 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300',
  'Chá': 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-300',
  'Smoothie': 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300',
  'Água Saborizada': 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300',
};

export default function RecipeDetails() {
  const { recipeId } = useParams<{ recipeId: string }>();
  const navigate = useNavigate();

  const recipe = detoxRecipes.find(r => r.id === recipeId);

  if (!recipe) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-2">Receita não encontrada</h1>
          <Button onClick={() => navigate('/receitas')}>
            Voltar às receitas
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-primary/5 pb-20">
      {/* Header */}
      <div className="bg-gradient-primary text-primary-foreground p-6 pt-12">
        <div className="max-w-md mx-auto">
          <div className="flex items-center gap-3 mb-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate('/receitas')}
              className="text-primary-foreground hover:bg-primary-foreground/20 p-2"
            >
              <ArrowLeft size={20} />
            </Button>
            <Badge className={cn("text-xs", categoryColors[recipe.category])}>
              {recipe.category}
            </Badge>
          </div>

          <h1 className="text-2xl font-bold mb-2">
            {recipe.title}
          </h1>
          <p className="text-primary-foreground/90 mb-4">
            {recipe.description}
          </p>

          <div className="flex items-center gap-4 text-sm">
            <div className="flex items-center gap-1">
              <Clock size={16} />
              <span>{recipe.prepTime} min</span>
            </div>
            <Badge className={cn("text-xs", difficultyColors[recipe.difficulty])}>
              {recipe.difficulty}
            </Badge>
          </div>
        </div>
      </div>

      <div className="max-w-md mx-auto px-4 -mt-6 relative z-10">
        {/* Recipe image */}
        {recipe.image && (
          <Card className="mb-6 overflow-hidden">
            <img 
              src={recipe.image} 
              alt={recipe.title}
              className="w-full h-48 object-cover"
            />
          </Card>
        )}

        {/* Warnings */}
        {recipe.warnings && recipe.warnings.length > 0 && (
          <Alert className="mb-6 border-orange-200 bg-orange-50 dark:border-orange-800 dark:bg-orange-900/20">
            <AlertTriangle className="h-4 w-4 text-orange-600" />
            <AlertDescription>
              <div className="font-medium mb-2">⚠️ Atenção:</div>
              <ul className="space-y-1 text-sm">
                {recipe.warnings.map((warning, index) => (
                  <li key={index}>• {warning}</li>
                ))}
              </ul>
            </AlertDescription>
          </Alert>
        )}

        {/* Ingredients */}
        <Card className="mb-6">
          <div className="p-4">
            <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <Users size={20} className="text-primary" />
              Ingredientes
            </h2>
            <div className="space-y-3">
              {recipe.ingredients.map((ingredient, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2 shrink-0" />
                  <div className="flex-1">
                    <div className="font-medium">
                      {ingredient.name}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {ingredient.amount}
                    </div>
                    {ingredient.substitutes && ingredient.substitutes.length > 0 && (
                      <div className="text-xs text-accent mt-1">
                        Substitutos: {ingredient.substitutes.join(', ')}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Card>

        {/* Instructions */}
        <Card className="mb-6">
          <div className="p-4">
            <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <CheckCircle size={20} className="text-primary" />
              Modo de Preparo
            </h2>
            <div className="space-y-3">
              {recipe.instructions.map((instruction, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-bold shrink-0">
                    {index + 1}
                  </div>
                  <p className="text-sm pt-1">
                    {instruction}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Card>

        {/* Benefits */}
        <Card className="mb-6">
          <div className="p-4">
            <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <Lightbulb size={20} className="text-primary" />
              Benefícios
            </h2>
            <div className="grid grid-cols-1 gap-2">
              {recipe.benefits.map((benefit, index) => (
                <div key={index} className="flex items-start gap-2 p-2 bg-success/10 rounded-lg">
                  <CheckCircle size={16} className="text-success mt-0.5 shrink-0" />
                  <span className="text-sm">{benefit}</span>
                </div>
              ))}
            </div>
          </div>
        </Card>

        {/* Action button */}
        <Card className="p-4 text-center">
          <h3 className="font-semibold mb-2">Gostou desta receita?</h3>
          <p className="text-sm text-muted-foreground mb-4">
            Experimente hoje mesmo e sinta os benefícios do detox natural!
          </p>
          <Button 
            className="w-full"
            onClick={() => navigate('/')}
          >
            Voltar ao Desafio
          </Button>
        </Card>
      </div>
    </div>
  );
}