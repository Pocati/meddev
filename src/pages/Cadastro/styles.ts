import styled from 'styled-components';

export const CadastroContainer = styled.div`
  display: flex;
  height: 100vh;
  width: 100vw;
  overflow: hidden;
`;

export const LeftSide = styled.div`
  flex: 1;
  background: linear-gradient(rgba(15, 23, 42, 0.85), rgba(15, 23, 42, 0.95)), 
              url('https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=1000') no-repeat center center;
  background-size: cover;
  display: flex;
  align-items: center;
  padding: 4rem;

  .overlay {
    color: white;
    max-width: 500px;
    h1 { font-size: 3rem; margin-bottom: 1rem; span { color: #1F8CC6; } }
    p { font-size: 1.2rem; color: #cbd5e1; line-height: 1.6; }
  }

  @media (max-width: 900px) {
    display: none;
  }
`;

export const RightSide = styled.div`
  width: 480px;
  background-color: #ffffff;
  display: flex;
  align-items: flex-start; /* Ancorado no topo */
  justify-content: center;
  padding: 0.5rem 2.5rem 2.5rem 2.5rem; /* Menor padding para caber os 4 inputs confortavelmente */
  flex-shrink: 0;

  @media (max-width: 900px) {
    width: 100%;
    padding-top: 2rem;
  }
`;

export const CadastroForm = styled.form`
  width: 100%;
  max-width: 380px;

  h2 { font-size: 1.8rem; color: ${props => props.theme?.colors?.secondary || '#0C2E5C'}; margin-bottom: 0.5rem; }
  p { font-size: 0.95rem; color: ${props => props.theme?.colors?.lightText || '#707070'}; margin-bottom: 1.5rem; }

  .cadastro-button {
    width: 100%;
    background-color: ${props => props.theme?.colors?.primary || '#1F8CC6'};
    color: white;
    border: none;
    padding: 0.85rem;
    border-radius: 8px;
    font-size: 1rem;
    font-weight: 600;
    cursor: pointer;
    margin-top: 1rem;
    transition: background 0.2s;
    &:hover { background-color: ${props => props.theme?.colors?.primaryHover || '#0E76B5'}; }
  }

  .footer-links {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.75rem;
    margin-top: 1.5rem;
    font-size: 0.9rem;
    a { color: ${props => props.theme?.colors?.primary || '#1F8CC6'}; text-decoration: none; font-weight: 500; }
  }
`;

export const InputGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
  margin-bottom: 1.1rem; /* Margens compactadas para o layout respirar sem scroll na maioria dos monitores */

  label { font-size: 0.9rem; font-weight: 500; color: #334155; }
  
  input {
    padding: 0.75rem 1rem;
    border: 1px solid ${props => props.theme?.colors?.border || '#A0A0A0'};
    border-radius: 8px;
    font-size: 0.95rem;
    outline: none;
    transition: border-color 0.2s;
    &:focus { border-color: ${props => props.theme?.colors?.primary || '#1F8CC6'}; }
  }
`;

export const ErrorMessage = styled.div`
  background-color: rgba(255, 77, 77, 0.1);
  color: #ff4d4d;
  padding: 0.8rem 1rem;
  border-radius: 8px;
  font-size: 0.9rem;
  font-weight: 500;
  margin-bottom: 1.2rem;
  border: 1px solid rgba(255, 77, 77, 0.2);
  text-align: center;
`;