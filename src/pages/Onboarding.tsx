import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Sparkles, Target, Trophy, AlertTriangle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { useDetoxProgress } from '@/hooks/useDetoxProgress';
import { mainDetoxPlan } from '@/data/detoxPlan';
import logoDetoxPerfeito from '@/assets/logo-detox-perfeito.png';

const onboardingSteps = [
  {
    id: 1,
    title: 'Bem-vindo ao Detox Perfeito 21! 🌟',
    description: 'Um programa completo de 21 dias para renovar seu corpo, mente e energia de forma natural e saudável.',
    icon: Sparkles,
    content: (
      <div className="space-y-4">
        <div className="bg-gradient-hero text-white p-6 rounded-lg text-center">
          <h2 className="text-xl font-bold mb-2">21 Dias de Transformação</h2>
          <p className="text-white/90">
            Baseado nas melhores práticas de desintoxicação natural
          </p>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div className="text-center p-3 bg-secondary/50 rounded-lg">
            <div className="text-2xl mb-1">🥤</div>
            <div className="text-sm font-medium">20 Receitas</div>
          </div>
          <div className="text-center p-3 bg-secondary/50 rounded-lg">
            <div className="text-2xl mb-1">📚</div>
            <div className="text-sm font-medium">8 Capítulos</div>
          </div>
        </div>
      </div>
    )
  },
  {
    id: 2,
    title: 'Como Funciona o Desafio? 🎯',
    description: 'Seu programa está dividido em 3 semanas progressivas, cada uma com foco específico.',
    icon: Target,
    content: (
      <div className="space-y-4">
        <div className="space-y-3">
          <Card className="p-4 border-l-4 border-l-emerald-500">
            <h3 className="font-semibold text-sm mb-1">Semana 1: Adaptação</h3>
            <p className="text-xs text-muted-foreground">
              Introdução suave aos hábitos detox
            </p>
          </Card>
          <Card className="p-4 border-l-4 border-l-blue-500">
            <h3 className="font-semibold text-sm mb-1">Semana 2: Aprofundamento</h3>
            <p className="text-xs text-muted-foreground">
              Intensificação do processo de limpeza
            </p>
          </Card>
          <Card className="p-4 border-l-4 border-l-purple-500">
            <h3 className="font-semibold text-sm mb-1">Semana 3: Manutenção</h3>
            <p className="text-xs text-muted-foreground">
              Consolidação dos novos hábitos
            </p>
          </Card>
        </div>
        <div className="bg-accent/20 p-4 rounded-lg">
          <p className="text-sm text-center">
            <strong>Cada dia:</strong> 3 tarefas simples (manhã, tarde, noite)
          </p>
        </div>
      </div>
    )
  },
  {
    id: 3,
    title: 'Sistema de Pontos e Badges 🏆',
    description: 'Ganhe pontos e desbloqueie conquistas ao completar suas tarefas diárias.',
    icon: Trophy,
    content: (
      <div className="space-y-4">
        <div className="bg-gradient-primary text-primary-foreground p-4 rounded-lg">
          <h3 className="font-bold mb-2">Como Ganhar Pontos:</h3>
          <ul className="space-y-1 text-sm">
            <li>• Tarefa completa: +10 a +25 pontos</li>
            <li>• Dia completo: +20 pontos bônus</li>
            <li>• Semana completa: Badge especial</li>
          </ul>
        </div>
        <div className="flex flex-wrap gap-2">
          <Badge variant="outline">🌟 Primeiro Passo</Badge>
          <Badge variant="outline">🎯 Dia Completo</Badge>
          <Badge variant="outline">🏆 Semana Detox</Badge>
          <Badge variant="outline">👑 Detox Master</Badge>
        </div>
      </div>
    )
  }
];

export default function Onboarding() {
  const [currentStep, setCurrentStep] = useState(0);
  const navigate = useNavigate();
  const { startDetox } = useDetoxProgress();

  const handleNext = () => {
    if (currentStep < onboardingSteps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      // Finalizar onboarding e iniciar detox
      startDetox();
      navigate('/');
    }
  };

  const handleSkip = () => {
    startDetox();
    navigate('/');
  };

  const step = onboardingSteps[currentStep];
  const Icon = step.icon;

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-primary/10 flex items-center justify-center p-4 pb-safe">
      <div className="max-w-md w-full">
        {/* Logo centralizada */}
        <div className="text-center mb-8">
          <img 
            src={logoDetoxPerfeito} 
            alt="Detox Perfeito 21" 
            className="w-32 h-32 mx-auto mb-6 drop-shadow-xl animate-fade-in"
          />
          <h1 className="text-3xl font-bold text-foreground mb-2">
            Detox Perfeito 21
          </h1>
          <p className="text-muted-foreground">
            Desafio de Renovação Total
          </p>
        </div>

        {/* Progress indicators */}
        <div className="flex justify-center mb-8">
          <div className="flex space-x-2">
            {onboardingSteps.map((_, index) => (
              <div
                key={index}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  index <= currentStep 
                    ? 'bg-primary' 
                    : 'bg-muted'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Content Card */}
        <Card className="p-6 shadow-strong animate-fade-in">
          <div className="text-center mb-6">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Icon className="text-primary" size={24} />
            </div>
            <h1 className="text-xl font-bold text-foreground mb-2">
              {step.title}
            </h1>
            <p className="text-muted-foreground text-sm">
              {step.description}
            </p>
          </div>

          <div className="mb-8">
            {step.content}
          </div>

          {/* Safety Warning */}
          {currentStep === onboardingSteps.length - 1 && (
            <Alert className="mb-6">
              <AlertTriangle className="h-4 w-4" />
              <AlertDescription className="text-xs">
                <strong>Importante:</strong> Consulte seu médico se estiver grávida, 
                amamentando ou com condições de saúde específicas antes de iniciar.
              </AlertDescription>
            </Alert>
          )}

          <div className="flex gap-3">
            {currentStep > 0 && (
              <Button 
                variant="outline" 
                onClick={() => setCurrentStep(currentStep - 1)}
                className="flex-1"
              >
                Voltar
              </Button>
            )}
            
            <Button 
              onClick={handleNext}
              className="flex-1"
            >
              {currentStep === onboardingSteps.length - 1 ? (
                <>
                  Começar Detox 
                  <Sparkles size={16} className="ml-1" />
                </>
              ) : (
                <>
                  Próximo 
                  <ArrowRight size={16} className="ml-1" />
                </>
              )}
            </Button>
          </div>

          {/* Skip option */}
          <div className="text-center pt-4">
            <button 
              onClick={handleSkip}
              className="text-xs text-muted-foreground hover:text-foreground transition-colors"
            >
              Pular introdução
            </button>
          </div>
        </Card>

        {/* Benefits preview */}
        <div className="mt-6 text-center">
          <p className="text-xs text-muted-foreground mb-2">
            Benefícios do programa:
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            {mainDetoxPlan.benefits.slice(0, 4).map((benefit, index) => (
              <Badge 
                key={index} 
                variant="secondary" 
                className="text-xs"
              >
                {benefit}
              </Badge>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}