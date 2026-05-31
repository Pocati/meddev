import styled from "styled-components";

export const Nav = styled.nav`
    display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.5rem 10%;
  background-color: ${props => props.theme.colors.secondary};
  box-shadow: 0 2px 4px rgba(0,0,0,0.05);
  position: sticky;
  top: 0;
  z-index: 100;
`;

export const Logo = styled.h1`
  font-size: 1.5rem;
  color: ${props => props.theme.colors.primary};
  font-weight: 700;
  
  span {
    color: ${props => props.theme.colors.background};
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
  color: white;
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
