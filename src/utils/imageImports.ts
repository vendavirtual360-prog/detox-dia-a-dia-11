// Import all recipe images
import sucoverdebasico from '@/assets/suco-verde-basico.jpg';
import chagengibre from '@/assets/cha-gengibre.jpg';
import sucocenoura from '@/assets/suco-cenoura.jpg';
import sucobeterraba from '@/assets/suco-beterraba.jpg';
import aguapepinohortela from '@/assets/agua-pepino-hortela.jpg';
import sucoabacaxihortela from '@/assets/suco-abacaxi-hortela.jpg';
import sucomacaaipo from '@/assets/suco-maca-aipo.jpg';
import agualimaolengibre from '@/assets/agua-limao-gengibre.jpg';
import sucomelancia from '@/assets/suco-melancia.jpg';
import smoothieverdecoco from '@/assets/smoothie-verde-coco.jpg';
import chacurcuma from '@/assets/cha-curcuma.jpg';
import sucosalsalimao from '@/assets/suco-salsa-limao.jpg';
import sucorepolhoroxo from '@/assets/suco-repolho-roxo.jpg';
import chaverdehortela from '@/assets/cha-verde-hortela.jpg';
import sucoespinafrepera from '@/assets/suco-espinafre-pera.jpg';
import chadentelao from '@/assets/cha-dente-leao.jpg';
import aguapepinolima from '@/assets/agua-pepino-lima.jpg';
import sucotomatemanjericao from '@/assets/suco-tomate-manjericao.jpg';
import sucobrocolicacao from '@/assets/suco-brocolis-maca.jpg';
import chahibisco from '@/assets/cha-hibisco.jpg';
import sucofuncholaranja from '@/assets/suco-funcho-laranja.jpg';
import chaalcachofra from '@/assets/cha-alcachofra.jpg';

export const recipeImages = {
  'suco-verde-basico': sucoverdebasico,
  'cha-gengibre': chagengibre,
  'suco-cenoura': sucocenoura,
  'suco-beterraba': sucobeterraba,
  'agua-pepino-hortela': aguapepinohortela,
  'suco-abacaxi-hortela': sucoabacaxihortela,
  'suco-maca-aipo': sucomacaaipo,
  'agua-limao-gengibre': agualimaolengibre,
  'suco-melancia': sucomelancia,
  'smoothie-verde-coco': smoothieverdecoco,
  'cha-curcuma': chacurcuma,
  'suco-salsa-limao': sucosalsalimao,
  'suco-repolho-roxo': sucorepolhoroxo,
  'cha-verde-hortela': chaverdehortela,
  'suco-espinafre-pera': sucoespinafrepera,
  'cha-dente-leao': chadentelao,
  'agua-pepino-lima': aguapepinolima,
  'suco-tomate-manjericao': sucotomatemanjericao,
  'suco-brocolis-maca': sucobrocolicacao,
  'cha-hibisco': chahibisco,
  'suco-funcho-laranja': sucofuncholaranja,
  'cha-alcachofra': chaalcachofra,
} as const;

export type RecipeImageKey = keyof typeof recipeImages;