import { cn } from '@/lib/utils';

interface ProgressBarProps {
  progress: number; // 0-100
  className?: string;
  showText?: boolean;
  animated?: boolean;
}

export function ProgressBar({ 
  progress, 
  className, 
  showText = false, 
  animated = true 
}: ProgressBarProps) {
  const clampedProgress = Math.min(100, Math.max(0, progress));
  
  return (
    <div className={cn("w-full", className)}>
      <div className="flex items-center justify-between mb-1">
        {showText && (
          <span className="text-sm text-muted-foreground">Progresso</span>
        )}
        {showText && (
          <span className="text-sm font-medium text-foreground">
            {Math.round(clampedProgress)}%
          </span>
        )}
      </div>
      <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
        <div
          className={cn(
            "h-full bg-gradient-primary rounded-full transition-all duration-500 ease-out",
            animated && "animate-pulse-glow"
          )}
          style={{ width: `${clampedProgress}%` }}
        />
      </div>
    </div>
  );
}