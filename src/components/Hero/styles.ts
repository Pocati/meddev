import styled, { keyframes } from 'styled-components';

// Animação suave para fazer o card flutuante se mover para cima e para baixo
const float = keyframes`
  0% { transform: translateY(0px); }
  50% { transform: translateY(-10px); }
  100% { transform: translateY(0px); }
`;

export const HeroContainer = styled.section`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 4rem;
  padding: 5rem 10%;
  min-height: calc(100vh - 80px); /* Ocupa a tela quase toda descontando a navbar */

  @media (max-width: ${props => props.theme.breakpoints.mobile}) {
    flex-direction: column-reverse; /* No celular, a imagem fica em cima do texto */
    text-align: center;
    padding: 3rem 5%;
    gap: 2rem;
  }
`;

export const HeroContent = styled.div`
  flex: 1;
  max-width: 600px;
`;

export const HeroTitle = styled.h2`
  font-size: 3rem;
  font-weight: 800;
  line-height: 1.2;
  color: ${props => props.theme.colors.secondary};
  margin-bottom: 1.5rem;

  span {
    color: ${props => props.theme.colors.primary};
  }

  @media (max-width: ${props => props.theme.breakpoints.mobile}) {
    font-size: 2.2rem;
  }
`;

export const HeroSubtitle = styled.p`
  font-size: 1.125rem;
  line-height: 1.6;
  color: ${props => props.theme.colors.lightText};
  margin-bottom: 2.5rem;
`;

export const HeroCTA = styled.button`
  background-color: ${props => props.theme.colors.primary};
  color: ${props => props.theme.colors.white};
  font-size: 1.1rem;
  font-weight: 600;
  padding: 1rem 2.5rem;
  border-radius: 50px; /* Botão com as bordas bem arredondadas, estilo moderno */
  box-shadow: 0 10px 20px rgba(0, 112, 243, 0.2);
  transition: all 0.3s ease;

  &:hover {
    background-color: ${props => props.theme.colors.primaryHover};
    transform: translateY(-2px);
    box-shadow: 0 15px 25px rgba(0, 112, 243, 0.3);
  }

  &:active {
    transform: translateY(0);
  }
`;

export const ImageContainer = styled.div`
  flex: 1;
  display: flex;
  justify-content: center;
  position: relative;

  img {
    width: 100%;
    max-width: 480px;
    height: auto;
    border-radius: 24px;
    box-shadow: 0 20px 40px rgba(0,0,0,0.1);
    object-fit: cover;
  }

  /* O Card flutuante interativo */
  .floating-card {
    position: absolute;
    bottom: 20px;
    left: -20px;
    background-color: ${props => props.theme.colors.white};
    padding: 1rem;
    border-radius: 16px;
    box-shadow: 0 10px 30px rgba(0,0,0,0.08);
    animation: ${float} 3s ease-in-out infinite;

    span {
      font-weight: 700;
      color: #ffb800;
    }

    p {
      font-size: 0.85rem;
      font-weight: 500;
      color: ${props => props.theme.colors.lightText};
      margin-top: 0.2rem;
    }

    @media (max-width: ${props => props.theme.breakpoints.mobile}) {
      left: 20px;
    }
  }
`;