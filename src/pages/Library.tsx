import { useState } from 'react';
import { Book, ChevronRight, Search, Lightbulb, AlertTriangle } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { detoxChapters, mainDetoxPlan } from '@/data/detoxPlan';

export default function Library() {
  const [searchTerm, setSearchTerm] = useState('');
  const [openChapters, setOpenChapters] = useState<string[]>([]);

  const filteredChapters = detoxChapters.filter(chapter =>
    chapter.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    chapter.content.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const toggleChapter = (chapterId: string) => {
    setOpenChapters(prev =>
      prev.includes(chapterId)
        ? prev.filter(id => id !== chapterId)
        : [...prev, chapterId]
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-primary/5 pb-nav-safe">
      {/* Header */}
      <div className="bg-gradient-secondary text-secondary-foreground p-6 pt-12">
        <div className="max-w-md mx-auto">
          <h1 className="text-2xl font-bold mb-2 flex items-center gap-2">
            <Book size={24} />
            Biblioteca Detox 📚
          </h1>
          <p className="text-secondary-foreground/80 mb-4">
            Todo o conhecimento sobre desintoxicação natural em suas mãos
          </p>
          
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" size={16} />
            <Input
              placeholder="Buscar nos capítulos..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>
      </div>

      <div className="max-w-md mx-auto px-4 -mt-6 relative z-10">
        {/* Program overview */}
        <Card className="mb-6 overflow-hidden">
          <div className="bg-gradient-hero text-white p-4">
            <h2 className="text-lg font-bold mb-2">
              {mainDetoxPlan.title}
            </h2>
            <p className="text-white/90 text-sm">
              {mainDetoxPlan.description}
            </p>
          </div>
          <div className="p-4">
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">
                  {mainDetoxPlan.duration}
                </div>
                <div className="text-xs text-muted-foreground">Dias</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">
                  {mainDetoxPlan.benefits.length}
                </div>
                <div className="text-xs text-muted-foreground">Benefícios</div>
              </div>
            </div>
            
            <Badge variant="outline" className="mb-3">
              Nível: {mainDetoxPlan.difficulty}
            </Badge>

            {/* Key benefits */}
            <div className="space-y-2">
              <h3 className="font-medium text-sm">Principais Benefícios:</h3>
              <div className="grid grid-cols-1 gap-1">
                {mainDetoxPlan.benefits.slice(0, 4).map((benefit, index) => (
                  <div key={index} className="flex items-center gap-2 text-xs">
                    <div className="w-1.5 h-1.5 bg-success rounded-full" />
                    <span>{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Card>

        {/* Safety warnings */}
        <Alert className="mb-6 border-orange-200 bg-orange-50 dark:border-orange-800 dark:bg-orange-900/20">
          <AlertTriangle className="h-4 w-4 text-orange-600" />
          <AlertDescription>
            <div className="font-medium mb-2">⚠️ Avisos Importantes:</div>
            <ul className="space-y-1 text-sm">
              {mainDetoxPlan.warnings.map((warning, index) => (
                <li key={index}>• {warning}</li>
              ))}
            </ul>
          </AlertDescription>
        </Alert>

        {/* Chapters */}
        <div className="space-y-4">
          <h2 className="text-lg font-semibold flex items-center gap-2">
            <Book size={20} className="text-primary" />
            Capítulos do E-book
          </h2>
          
          {filteredChapters.length === 0 ? (
            <Card className="p-8 text-center">
              <p className="text-muted-foreground">
                Nenhum capítulo encontrado com essa busca
              </p>
            </Card>
          ) : (
            filteredChapters.map((chapter) => (
              <ChapterCard
                key={chapter.id}
                chapter={chapter}
                isOpen={openChapters.includes(chapter.id)}
                onToggle={() => toggleChapter(chapter.id)}
              />
            ))
          )}
        </div>
      </div>
    </div>
  );
}

interface ChapterCardProps {
  chapter: any;
  isOpen: boolean;
  onToggle: () => void;
}

function ChapterCard({ chapter, isOpen, onToggle }: ChapterCardProps) {
  return (
    <Card className="overflow-hidden">
      <Collapsible open={isOpen} onOpenChange={onToggle}>
        <CollapsibleTrigger className="w-full">
          <div className="p-4 flex items-center justify-between hover:bg-secondary/50 transition-colors">
            <div className="text-left">
              <h3 className="font-semibold text-foreground mb-1">
                {chapter.title}
              </h3>
              {chapter.subtitle && (
                <p className="text-sm text-muted-foreground">
                  {chapter.subtitle}
                </p>
              )}
              <p className="text-xs text-muted-foreground mt-1">
                {chapter.summary}
              </p>
            </div>
            <ChevronRight 
              size={20} 
              className={`text-muted-foreground transition-transform ${
                isOpen ? 'rotate-90' : ''
              }`} 
            />
          </div>
        </CollapsibleTrigger>
        
        <CollapsibleContent>
          <div className="px-4 pb-4 border-t border-border">
            <div className="pt-4 space-y-4">
              {/* Content */}
              <div className="prose prose-sm max-w-none text-foreground">
                {chapter.content.split('\n\n').map((paragraph: string, index: number) => (
                  <p key={index} className="text-sm leading-relaxed mb-3">
                    {paragraph}
                  </p>
                ))}
              </div>

              {/* Tips */}
              {chapter.tips && chapter.tips.length > 0 && (
                <div className="bg-accent/10 p-3 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Lightbulb size={16} className="text-accent" />
                    <span className="font-medium text-sm">Dicas Importantes:</span>
                  </div>
                  <ul className="space-y-1">
                    {chapter.tips.map((tip: string, index: number) => (
                      <li key={index} className="text-sm flex items-start gap-2">
                        <div className="w-1.5 h-1.5 bg-accent rounded-full mt-2 shrink-0" />
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Warnings */}
              {chapter.warnings && chapter.warnings.length > 0 && (
                <div className="bg-orange-50 dark:bg-orange-900/20 p-3 rounded-lg border border-orange-200 dark:border-orange-800">
                  <div className="flex items-center gap-2 mb-2">
                    <AlertTriangle size={16} className="text-orange-600" />
                    <span className="font-medium text-sm">Cuidados:</span>
                  </div>
                  <ul className="space-y-1">
                    {chapter.warnings.map((warning: string, index: number) => (
                      <li key={index} className="text-sm flex items-start gap-2">
                        <div className="w-1.5 h-1.5 bg-orange-600 rounded-full mt-2 shrink-0" />
                        <span>{warning}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </CollapsibleContent>
      </Collapsible>
    </Card>
  );
}