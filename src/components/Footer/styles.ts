import styled from 'styled-components';

export const FooterContainer = styled.footer`
  background-color: ${props => props.theme?.colors?.secondary || '#0f172a'};
  color: ${props => props.theme?.colors?.white || '#ffffff'};
  padding: 4rem 10% 2rem 10%;

  @media (max-width: ${props => props.theme?.breakpoints?.mobile || '768px'}) {
    padding: 3rem 5% 2rem 5%;
  }
`;

export const FooterContent = styled.div`
  display: grid;
  grid-template-columns: 2fr 1fr 1fr;
  gap: 4rem;
  margin-bottom: 3rem;

  @media (max-width: ${props => props.theme?.breakpoints?.mobile || '768px'}) {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
`;

export const FooterColumn = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;

  h3 {
    font-size: 1.5rem;
    color: ${props => props.theme?.colors?.primary || '#0070f3'};
    span { color: #ffffff; }
  }

  h4 {
    font-size: 1.1rem;
    font-weight: 600;
    margin-bottom: 0.5rem;
    position: relative;
    
    &::after {
      content: '';
      position: absolute;
      left: 0;
      bottom: -6px;
      width: 30px;
      height: 2px;
      background-color: ${props => props.theme?.colors?.primary || '#0070f3'};
    }
  }

  p {
    font-size: 0.95rem;
    color: rgba(255, 255, 255, 0.7);
    line-height: 1.6;
  }

  a {
    font-size: 0.95rem;
    color: rgba(255, 255, 255, 0.7);
    text-decoration: none;
    transition: color 0.2s;

    &:hover {
      color: ${props => props.theme?.colors?.primary || '#0070f3'};
    }
  }
`;

export const FooterBottom = styled.div`
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  padding-top: 2rem;
  text-align: center;
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 1rem;

  p {
    font-size: 0.85rem;
    color: rgba(255, 255, 255, 0.5);
  }

  @media (max-width: ${props => props.theme?.breakpoints?.mobile || '768px'}) {
    flex-direction: column;
    align-items: center;
  }
`;