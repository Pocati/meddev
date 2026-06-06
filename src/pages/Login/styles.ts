import styled from 'styled-components';

export const LoginContainer = styled.div`
  display: flex;
  height: 100vh;
  width: 100vw;
  overflow: hidden;
  position: fixed;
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
    h1 { font-size: 3rem; margin-bottom: 1rem; span { color: #0070f3; } }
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
  align-items: flex-start;
  justify-content: center;
  
  /* Diminuímos o recuo do topo de 10% para 4rem (ou 5%, como preferir) */
  padding: 1rem 2.5rem 2.5rem 2.5rem; 
  
  flex-shrink: 0;

  @media (max-width: 900px) {
    width: 100%;
    padding-top: 3rem; /* Ajuste sutil no mobile também */
  }
`;


export const AbaBotao = styled.button<{ $ativo: boolean }>`
  flex: 1;
  padding: 1rem;
  font-size: 0.95rem;
  font-weight: 600;
  text-align: center;
  cursor: pointer;
  transition: background-color 0.2s ease-in-out, color 0.2s ease-in-out;
  
  background-color: ${props => props.$ativo ? (props.theme?.colors?.white || '#FFFFFF') : '#E5E7EB'};
  color: ${props => props.$ativo ? (props.theme?.colors?.primary || '#1F8CC6') : (props.theme?.colors?.lightText || '#707070')};
  border: 1px solid ${props => props.theme?.colors?.border || '#A0A0A0'};
  border-bottom: 1px solid ${props => props.$ativo ? (props.theme?.colors?.white || '#FFFFFF') : (props.theme?.colors?.border || '#A0A0A0')};

  &:first-child {
    border-radius: 12px 0 0 0;
  }
  
  &:last-child {
    border-radius: 0 12px 0 0;
    margin-left: -1px; 
  }
`;

export const LoginForm = styled.form`
  width: 100%;
  max-width: 380px;

  h2 { font-size: 1.8rem; color: ${props => props.theme?.colors?.secondary || '#0C2E5C'}; margin-bottom: 0.5rem; }
  p { font-size: 0.95rem; color: ${props => props.theme?.colors?.lightText || '#707070'}; margin-bottom: 1.5rem; }

  .abas-container {
    display: flex;
    width: 100%;
    margin-bottom: -1px; /* Cola perfeitamente na borda do formulário */
    position: relative;
    z-index: 2;
  }

  .inputs-wrapper {
    background-color: ${props => props.theme?.colors?.white || '#FFFFFF'};
    border: 1px solid ${props => props.theme?.colors?.border || '#A0A0A0'};
    border-radius: 0 0 12px 12px; 
    padding: 2rem 1.5rem;
    display: flex;
    flex-direction: column;
  }

  .login-button {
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
  gap: 0.5rem;
  margin-bottom: 1.25rem;

  label { font-size: 0.9rem; font-weight: 500; color: #334155; }
  
  input {
    padding: 0.75rem 1rem;
    border: 1px solid #e2e8f0;
    border-radius: 8px;
    font-size: 0.95rem;
    outline: none;
    transition: border-color 0.2s;
    &:focus { border-color: #0070f3; }
  }
`;

export const ErrorMessage = styled.div`
  background-color: rgba(255, 77, 77, 0.1);
  color: #ff4d4d;
  padding: 0.8rem 1rem;
  border-radius: 8px;
  font-size: 0.9rem;
  font-weight: 500;
  margin-bottom: 1.5rem;
  border: 1px solid rgba(255, 77, 77, 0.2);
  text-align: center;
  animation: fadeIn 0.3s ease-in-out;

  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(-5px); }
    to { opacity: 1; transform: translateY(0); }
  }
`;