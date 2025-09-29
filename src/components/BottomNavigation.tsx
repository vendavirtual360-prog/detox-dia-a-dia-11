import { useLocation, useNavigate } from 'react-router-dom';
import { Home, BookOpen, Coffee, User } from 'lucide-react';
import { cn } from '@/lib/utils';

const navItems = [
  {
    path: '/',
    icon: Home,
    label: 'Início',
  },
  {
    path: '/receitas',
    icon: Coffee,
    label: 'Receitas',
  },
  {
    path: '/biblioteca',
    icon: BookOpen,
    label: 'Biblioteca',
  },
  {
    path: '/perfil',
    icon: User,
    label: 'Perfil',
  },
];

export function BottomNavigation() {
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <>
      {/* Safe area background - fills system bar area */}
      <div className="fixed bottom-0 left-0 right-0 h-safe-area-inset-bottom bg-background z-40" />
      
      {/* Navigation bar positioned above safe area */}
      <nav className="fixed bottom-0 left-0 right-0 z-50">
        {/* Navigation content with proper safe area padding */}
        <div className="bg-card/95 backdrop-blur-sm border-t border-border pb-safe-area-inset-bottom">
          <div className="flex items-center justify-around h-16 max-w-md mx-auto px-4 py-3">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              
              return (
                <button
                  key={item.path}
                  onClick={() => navigate(item.path)}
                  className={cn(
                    "flex flex-col items-center justify-center p-2 rounded-lg transition-all duration-200",
                    "hover:bg-secondary/80 active:scale-95 min-h-[44px] min-w-[44px]",
                    isActive 
                      ? "text-primary font-medium" 
                      : "text-muted-foreground"
                  )}
                >
                  <Icon 
                    size={22} 
                    className={cn(
                      "mb-1 transition-all duration-200",
                      isActive && "scale-110"
                    )} 
                  />
                  <span className="text-xs leading-tight">{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </nav>
    </>
  );
}