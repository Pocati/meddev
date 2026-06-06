import styled from 'styled-components';

export const FooterContainer = styled.footer`
  background-color: ${props => props.theme?.colors?.secondary || '#0C2E5C'};
  color: ${props => props.theme?.colors?.white || '#ffffff'};
  
  /* Reduzimos o padding vertical drasticamente de 4rem para 2rem */
  padding: 2rem 10% 1.5rem 10%;

  @media (max-width: ${props => props.theme?.breakpoints?.mobile || '768px'}) {
    padding: 2rem 5% 1.5rem 5%;
  }
`;

export const FooterContent = styled.div`
  display: grid;
  grid-template-columns: 2fr 1fr 1fr;
  
  /* Diminuímos o espaçamento entre as colunas de 4rem para 2rem */
  gap: 2rem;
  
  /* Reduzimos a distância para a barra de direitos autorais de 3rem para 1.5rem */
  margin-bottom: 1.5rem;

  @media (max-width: ${props => props.theme?.breakpoints?.mobile || '768px'}) {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }
`;

export const FooterColumn = styled.div`
  display: flex;
  flex-direction: column;
  
  /* Reduzimos o gap interno vertical entre os textos de 1rem para 0.5rem */
  gap: 0.5rem;

  h3 {
    font-size: 1.3rem; /* Reduzido de 1.5rem */
    color: ${props => props.theme?.colors?.cyanLight || '#2EC2D6'}; /* Ajustado para o novo tom turquesa claro */
    span { color: #ffffff; }
    margin-bottom: 0.25rem;
  }

  h4 {
    font-size: 1rem; /* Reduzido de 1.1rem */
    font-weight: 600;
    margin-bottom: 0.25rem;
    position: relative;
    
    &::after {
      content: '';
      position: absolute;
      left: 0;
      bottom: -4px;
      width: 20px;
      height: 2px;
      background-color: ${props => props.theme?.colors?.primary || '#1F8CC6'};
    }
  }

  p {
    font-size: 0.9rem; /* Reduzido de 0.95rem */
    color: rgba(255, 255, 255, 0.7);
    line-height: 1.4; /* Reduzido de 1.6 */
  }

  a {
    font-size: 0.9rem; /* Reduzido de 0.95rem */
    color: rgba(255, 255, 255, 0.7);
    text-decoration: none;
    transition: color 0.2s;

    &:hover {
      color: ${props => props.theme?.colors?.cyanLight || '#2EC2D6'};
    }
  }
`;

export const FooterBottom = styled.div`
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  
  /* Diminuímos o recuo superior de 2rem para 1rem */
  padding-top: 1rem;
  
  text-align: center;
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 0.75rem;

  p {
    font-size: 0.8rem; /* Reduzido de 0.85rem */
    color: rgba(255, 255, 255, 0.4);
  }

  @media (max-width: ${props => props.theme?.breakpoints?.mobile || '768px'}) {
    flex-direction: column;
    align-items: center;
    gap: 0.5rem;
  }
`;