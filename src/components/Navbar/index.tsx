import React from 'react';
import { Nav, Logo, NavLinks, NavLink, NavButton } from './styles';
import { useNavigate } from 'react-router-dom';

export const Navbar: React.FC = () => {
    const navigate = useNavigate();
    return (
        <Nav>
            <Logo>Med<span>Agende</span></Logo>
            <NavLinks>
                <NavLink href="#inicio">Início</NavLink>
                <NavLink href="#especialidades">Especialidades</NavLink>
                <NavLink href="#sobre">Sobre Nós</NavLink>
                <NavButton onClick={() => navigate('/login')}>Entrar / Agendar</NavButton>
            </NavLinks>
        </Nav>
    );
};