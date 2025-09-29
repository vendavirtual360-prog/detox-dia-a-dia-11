import { Trophy, RotateCcw, Award, Target } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Accordion } from '@/components/ui/accordion';
import { TestDayCard } from '@/components/TestDayCard';
import { useDetoxProgress } from '@/hooks/useDetoxProgress';
import { detox21Days } from '@/data/detoxPlan';
import { useToast } from '@/hooks/use-toast';

export default function TestView() {
  const { progress, resetProgress, toggleTestMode } = useDetoxProgress();
  const { toast } = useToast();

  const handleReset = () => {
    if (confirm('Tem certeza que deseja resetar todo o progresso? Esta ação não pode ser desfeita.')) {
      resetProgress();
    }
  };

  const overallProgress = (progress.completedDays.length / 21) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-primary/5 pb-nav-safe">
      {/* Header com resumo */}
      <div className="bg-gradient-hero text-white p-6 pt-12 sticky top-0 z-10 shadow-lg">
        <div className="max-w-2xl mx-auto">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-2xl font-bold mb-1">
                🧪 Modo Teste - Detox 21 Dias
              </h1>
              <p className="text-white/90 text-sm">
                Todos os dias liberados para validação
              </p>
            </div>
            <Button 
              onClick={toggleTestMode}
              variant="secondary"
              size="sm"
              className="bg-white/20 hover:bg-white/30 text-white border-white/30"
            >
              Sair do Teste
            </Button>
          </div>

          {/* Stats resumo */}
          <div className="grid grid-cols-4 gap-4">
            <Card className="bg-white/10 border-white/20 backdrop-blur-sm p-3">
              <div className="text-center">
                <div className="text-lg font-bold">
                  {progress.completedDays.length}
                </div>
                <div className="text-xs text-white/80">
                  Dias
                </div>
              </div>
            </Card>
            
            <Card className="bg-white/10 border-white/20 backdrop-blur-sm p-3">
              <div className="text-center">
                <div className="text-lg font-bold">
                  {progress.totalPoints}
                </div>
                <div className="text-xs text-white/80">
                  Pontos
                </div>
              </div>
            </Card>
            
            <Card className="bg-white/10 border-white/20 backdrop-blur-sm p-3">
              <div className="text-center">
                <div className="text-lg font-bold">
                  {progress.badges.length}
                </div>
                <div className="text-xs text-white/80">
                  Badges
                </div>
              </div>
            </Card>
            
            <Card className="bg-white/10 border-white/20 backdrop-blur-sm p-3">
              <div className="text-center">
                <div className="text-lg font-bold">
                  {Math.round(overallProgress)}%
                </div>
                <div className="text-xs text-white/80">
                  Completo
                </div>
              </div>
            </Card>
          </div>

          {/* Ações rápidas */}
          <div className="flex gap-2 mt-4">
            <Button 
              onClick={handleReset}
              variant="secondary"
              size="sm"
              className="bg-red-500/20 hover:bg-red-500/30 text-white border-red-300/30"
            >
              <RotateCcw className="w-4 h-4 mr-1" />
              Resetar
            </Button>
            
            {progress.badges.length > 0 && (
              <Badge variant="secondary" className="bg-yellow-500/20 text-white border-yellow-300/30">
                <Award className="w-3 h-3 mr-1" />
                {progress.badges.length} conquistas
              </Badge>
            )}
          </div>
        </div>
      </div>

      {/* Lista de todos os dias */}
      <div className="max-w-2xl mx-auto px-4 py-6">
        <div className="mb-6">
          <h2 className="text-lg font-semibold mb-2">
            Todos os 21 Dias do Programa
          </h2>
          <p className="text-sm text-muted-foreground">
            Clique em qualquer dia para expandir e ver as tarefas. Use os botões de conclusão rápida para testar.
          </p>
        </div>

        <Accordion type="multiple" className="space-y-4">
          {detox21Days.map((day) => (
            <TestDayCard key={day.day} day={day} />
          ))}
        </Accordion>

        {/* Footer com badges desbloqueados */}
        {progress.badges.length > 0 && (
          <Card className="mt-8 p-4">
            <h3 className="font-semibold mb-3 flex items-center gap-2">
              <Trophy className="w-4 h-4 text-yellow-500" />
              Conquistas Desbloqueadas
            </h3>
            <div className="flex flex-wrap gap-2">
              {progress.badges.map((badge) => (
                <Badge 
                  key={badge.id}
                  variant="outline"
                  className="flex items-center gap-1 px-2 py-1"
                >
                  <span>{badge.icon}</span>
                  <span className="text-xs">{badge.title}</span>
                </Badge>
              ))}
            </div>
          </Card>
        )}

        {/* Instruções */}
        <Card className="mt-6 p-4 bg-blue-50 border-blue-200">
          <div className="flex items-start gap-2">
            <Target className="w-4 h-4 text-blue-600 mt-0.5" />
            <div>
              <h4 className="font-medium text-blue-900 mb-1">
                Como usar o Modo Teste
              </h4>
              <ul className="text-sm text-blue-800 space-y-1">
                <li>• Clique em qualquer dia para expandir</li>
                <li>• Use "Concluir Todas as Etapas" para teste rápido</li>
                <li>• Ou complete tarefas individualmente</li>
                <li>• Pontos e badges funcionam normalmente</li>
                <li>• Use "Resetar" para limpar e testar novamente</li>
              </ul>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}