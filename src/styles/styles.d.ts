import 'styled-components';
import { theme } from './Theme';

// Criamos um tipo baseado no nosso objeto de tema real
type ThemeType = typeof theme;

// Estendemos o módulo padrão do Styled Components com o nosso tipo personalizado
declare module 'styled-components' {
    export interface DefaultTheme extends ThemeType { }
}