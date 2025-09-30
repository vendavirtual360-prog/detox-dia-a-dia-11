import { useNavigate } from 'react-router-dom';
import { Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useDetoxProgress } from '@/hooks/useDetoxProgress';
import logoDetoxPerfeito from '@/assets/logo-detox-perfeito.png';

export default function Onboarding() {
  const navigate = useNavigate();
  const { startDetox } = useDetoxProgress();

  const handleStart = () => {
    startDetox();
    navigate('/');
  };

  const handleSkip = () => {
    startDetox();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5 flex items-center justify-center p-6 pb-safe">
      <div className="max-w-lg w-full space-y-8 animate-fade-in">
        
        {/* Logo */}
        <div className="text-center animate-[fade-in_0.6s_ease-out]">
          <img 
            src={logoDetoxPerfeito} 
            alt="Detox Perfeito 21" 
            className="w-28 h-28 mx-auto mb-4 drop-shadow-2xl"
          />
        </div>

        {/* Título Principal */}
        <div className="text-center space-y-2 animate-[fade-in_0.8s_ease-out]">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground">
            Bem-vindo ao Detox Perfeito 21!
          </h1>
          <p className="text-lg text-muted-foreground">
            21 dias para renovar corpo, mente e energia
          </p>
        </div>

        {/* Bloco de Destaque */}
        <div className="bg-gradient-to-r from-primary/90 to-primary text-primary-foreground p-6 rounded-2xl text-center shadow-lg animate-[fade-in_1s_ease-out]">
          <h2 className="text-xl font-bold mb-3">🌀 21 Dias de Transformação</h2>
          <p className="text-sm opacity-95 leading-relaxed">
            📌 "Aceite o desafio: conquiste saúde, vitalidade e novas conquistas a cada dia"
          </p>
        </div>

        {/* Cards Informativos */}
        <div className="grid grid-cols-2 gap-4 animate-[fade-in_1.2s_ease-out]">
          <div className="bg-card border border-border rounded-xl p-5 text-center shadow-sm">
            <div className="text-3xl mb-2">🍹</div>
            <h3 className="font-bold text-foreground mb-1">20 Receitas</h3>
            <p className="text-xs text-muted-foreground">
              opções detox fáceis e deliciosas
            </p>
          </div>
          
          <div className="bg-card border border-border rounded-xl p-5 text-center shadow-sm">
            <div className="text-3xl mb-2">📖</div>
            <h3 className="font-bold text-foreground mb-1">8 Capítulos</h3>
            <p className="text-xs text-muted-foreground">
              conteúdo prático e direto ao ponto
            </p>
          </div>
        </div>

        {/* CTA Button */}
        <div className="space-y-4 animate-[fade-in_1.4s_ease-out] pb-8">
          <Button 
            onClick={handleStart}
            size="lg"
            className="w-full h-14 text-lg font-semibold shadow-lg hover:shadow-xl transition-all"
          >
            Começar minha jornada
            <Sparkles className="ml-2" size={20} />
          </Button>

          {/* Skip Link */}
          <div className="text-center">
            <button 
              onClick={handleSkip}
              className="text-sm text-muted-foreground hover:text-foreground transition-colors underline-offset-4 hover:underline"
            >
              Pular introdução
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}