import { createGlobalStyle } from 'styled-components';

export const GlobalStyles = createGlobalStyle`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  body {
    font-family: ${props => (props as any).meuTema?.fonts?.main || 'sans-serif'};
    background-color: ${props => (props as any).meuTema?.colors?.background || '#F2F2F2'};
    color: ${props => (props as any).meuTema?.colors?.text || '#132F55'};
    -webkit-font-smoothing: antialiased;
    overflow-x: hidden;
  }

  a {
    text-decoration: none;
    color: inherit;
  }

  button {
    cursor: pointer;
    border: none;
    background: none;
    font-family: inherit;
  }
`;