import styled from "styled-components";

declare module "styled-components" {
  export interface DefaultTheme {
    colors: {
      cyanLight: string;
      primaryHover: string;
      lightText: string;
      primary: string;
      secondary: string;
      background: string;
      white: string;
      text: string;
      border: string;
    };
    breakpoints: {
      mobile: string;
    };
  }
}

export const Nav = styled.nav`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 10%;
  height: 80px; /* Define uma altura fixa saudável para o seu Navbar */
  background-color: ${props => props.theme?.colors?.secondary || '#FFFFFF'};
  border-bottom: 1px solid ${props => props.theme?.colors?.border || '#e2e8f0'};
`;

export const Logo = styled.div`
  display: flex;
  align-items: center;
  height: 100%;

  img {
    max-height: 120px;
    width: auto;
    object-fit: contain; 
    
    transition: transform 0.2s;
  }
`;

export const NavLinks = styled.div`
  display: flex;
  gap: 2rem;
  align-items: center;

  @media (max-width: ${props => props.theme.breakpoints.mobile}) {
    display: none;
  }
`;

export const NavLink = styled.a`
  color: ${props => props.theme.colors.white};
  text-decoration: none;
  font-size: 1.25rem;
  font-weight: 500;
  transition: color 0.2s;

  &:hover {
    color: ${props => props.theme.colors.primary};
  }
`;

export const NavButton = styled.button`
  background-color: ${props => props.theme.colors.primary};
  color: ${props => props.theme.colors.white};
  padding: 0.75rem 1.5rem;
  border-radius: 8px;
  font-weight: 600;
  transition: background-color 0.2s, transform 0.1s;

  &:hover {
    background-color: ${props => props.theme.colors.primary};
  }

  &:active {
    transform: scale(0.98);
  }
`;
