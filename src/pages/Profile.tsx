import { Trophy, Calendar, Target, Award, RotateCcw, Download } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { ProgressBar } from '@/components/ProgressBar';
import { useDetoxProgress } from '@/hooks/useDetoxProgress';
import { useToast } from '@/hooks/use-toast';
import { mainDetoxPlan } from '@/data/detoxPlan';

export default function Profile() {
  const { progress, resetProgress, availableBadges, testMode, toggleTestMode } = useDetoxProgress();
  const { toast } = useToast();

  const handleReset = () => {
    if (confirm('Tem certeza que deseja resetar todo o seu progresso? Esta ação não pode ser desfeita.')) {
      resetProgress();
    }
  };

  const handleExportProgress = () => {
    const progressData = {
      programa: 'Detox Perfeito 21',
      iniciadoEm: progress.startDate,
      diasCompletos: progress.completedDays.length,
      totalPontos: progress.totalPoints,
      badges: progress.badges.length,
      ultimaAtividade: progress.lastActivity,
      conquistasDesbloqueadas: progress.badges.map(b => ({
        titulo: b.title,
        descricao: b.description,
        desbloqueadoEm: b.unlockedAt
      }))
    };

    const dataStr = JSON.stringify(progressData, null, 2);
    const dataBlob = new Blob([dataStr], {type: 'application/json'});
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'detox-progresso.json';
    link.click();
    URL.revokeObjectURL(url);

    toast({
      title: "📁 Progresso Exportado!",
      description: "Seu progresso foi salvo em um arquivo JSON.",
    });
  };

  const overallProgress = (progress.completedDays.length / 21) * 100;
  const daysSinceStart = progress.startDate 
    ? Math.floor((new Date().getTime() - new Date(progress.startDate).getTime()) / (1000 * 60 * 60 * 24))
    : 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-primary/5 pb-nav-safe">
      {/* Header */}
      <div className="bg-gradient-hero text-white p-6 pt-12">
        <div className="max-w-md mx-auto text-center">
          <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <Trophy size={32} />
          </div>
          <h1 className="text-2xl font-bold mb-2">
            Seu Progresso 📊
          </h1>
          <p className="text-white/90">
            Acompanhe sua jornada de renovação total
          </p>
        </div>
      </div>

      <div className="max-w-md mx-auto px-4 -mt-6 relative z-10">
        {/* Main stats */}
        <Card className="mb-6 overflow-hidden">
          <div className="p-6">
            <div className="text-center mb-6">
              <div className="text-3xl font-bold text-primary mb-1">
                {progress.completedDays.length}/21
              </div>
              <div className="text-sm text-muted-foreground">
                Dias Completados
              </div>
            </div>

            <ProgressBar 
              progress={overallProgress}
              showText
              className="mb-6"
            />

            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <div className="text-xl font-bold text-foreground">
                  {progress.totalPoints}
                </div>
                <div className="text-xs text-muted-foreground">
                  Pontos
                </div>
              </div>
              <div>
                <div className="text-xl font-bold text-foreground">
                  {progress.badges.length}
                </div>
                <div className="text-xs text-muted-foreground">
                  Badges
                </div>
              </div>
              <div>
                <div className="text-xl font-bold text-foreground">
                  {daysSinceStart}
                </div>
                <div className="text-xs text-muted-foreground">
                  Dias Ativo
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* Program info */}
        <Card className="mb-6">
          <div className="p-4">
            <div className="flex items-center gap-2 mb-3">
              <Calendar className="text-primary" size={20} />
              <h2 className="font-semibold">Informações do Programa</h2>
            </div>
            
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Programa:</span>
                <span className="font-medium">{mainDetoxPlan.title}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Duração:</span>
                <span className="font-medium">{mainDetoxPlan.duration} dias</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Iniciado em:</span>
                <span className="font-medium">
                  {progress.startDate 
                    ? new Date(progress.startDate).toLocaleDateString('pt-BR')
                    : 'Não iniciado'
                  }
                </span>
              </div>
              {progress.lastActivity && (
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Última atividade:</span>
                  <span className="font-medium">
                    {new Date(progress.lastActivity).toLocaleDateString('pt-BR')}
                  </span>
                </div>
              )}
            </div>
          </div>
        </Card>

        {/* Badges */}
        <Card className="mb-6">
          <div className="p-4">
            <div className="flex items-center gap-2 mb-4">
              <Award className="text-primary" size={20} />
              <h2 className="font-semibold">Conquistas</h2>
            </div>
            
            <div className="grid grid-cols-2 gap-3">
              {availableBadges.map((badge) => {
                const isUnlocked = progress.badges.some(b => b.id === badge.id);
                const unlockedBadge = progress.badges.find(b => b.id === badge.id);
                
                return (
                  <div
                    key={badge.id}
                    className={`p-3 rounded-lg border text-center transition-all ${
                      isUnlocked 
                        ? 'bg-success/10 border-success/20' 
                        : 'bg-muted/30 border-muted opacity-50'
                    }`}
                  >
                    <div className="text-2xl mb-1">{badge.icon}</div>
                    <div className="text-xs font-medium mb-1">
                      {badge.title}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {badge.description}
                    </div>
                    {isUnlocked && unlockedBadge && (
                      <div className="text-xs text-success mt-1">
                        {new Date(unlockedBadge.unlockedAt).toLocaleDateString('pt-BR')}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </Card>

        {/* Actions */}
        <Card className="mb-6">
          <div className="p-4">
            <div className="flex items-center gap-2 mb-4">
              <Target className="text-primary" size={20} />
              <h2 className="font-semibold">Ações</h2>
            </div>
            
            <div className="space-y-3">
              <Button
                variant="outline"
                className="w-full"
                onClick={handleExportProgress}
              >
                <Download size={16} className="mr-2" />
                Exportar Progresso
              </Button>
              
              <Button
                variant="outline"
                className="w-full text-orange-600 border-orange-200 hover:bg-orange-50"
                onClick={handleReset}
              >
                <RotateCcw size={16} className="mr-2" />
                Resetar Progresso
              </Button>

              {/* Botão de Modo Teste */}
              <div className="pt-3 border-t">
                <Button 
                  onClick={toggleTestMode} 
                  variant={testMode ? "default" : "outline"}
                  className="w-full"
                >
                  {testMode ? "🧪 Modo Teste Ativo" : "🔒 Ativar Modo Teste"}
                </Button>
                <p className="text-xs text-muted-foreground mt-2 text-center">
                  {testMode 
                    ? "Todos os dias liberados + conclusão rápida disponível" 
                    : "Modo normal: liberação sequencial de dias"
                  }
                </p>
              </div>
            </div>
          </div>
        </Card>

        {/* Motivation */}
        <Card className="mb-6 bg-gradient-primary text-primary-foreground">
          <div className="p-4 text-center">
            <h3 className="font-bold mb-2">
              {progress.completedDays.length === 0 
                ? "Comece sua jornada hoje! 🌟"
                : progress.completedDays.length < 7
                ? "Você está indo muito bem! 💪"
                : progress.completedDays.length < 14
                ? "Já na metade do caminho! 🚀"
                : progress.completedDays.length < 21
                ? "Quase lá! Continue firme! 🔥"
                : "Parabéns! Detox completo! 🎉"
              }
            </h3>
            <p className="text-sm opacity-90">
              {progress.completedDays.length === 21
                ? "Você completou todos os 21 dias! Que conquista incrível!"
                : `Faltam apenas ${21 - progress.completedDays.length} dias para completar sua transformação.`
              }
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
}