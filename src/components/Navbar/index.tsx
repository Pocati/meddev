import React from 'react';
import { Nav, Logo, NavLinks, NavLink, NavButton } from './styles';
import { useNavigate, useLocation } from 'react-router-dom';
import medhub from '../../../public/images/medhub.jpg';

export const Navbar: React.FC = () => {
    const navigate = useNavigate();
    const location = useLocation();

    const isLoginPage = location.pathname === '/login';

    const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
        e.preventDefault();

        if (location.pathname !== '/') {
            navigate('/');
            setTimeout(() => {
                const element = document.getElementById(targetId);
                if (element) element.scrollIntoView({ behavior: 'smooth' });
            }, 100);
        } else {
            // Se já estiver na home, apenas rola suavemente
            const element = document.getElementById(targetId);
            if (element) element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <Nav>
            <Logo onClick={() => navigate('/')}>
                <img src={medhub} alt="Logo MedHub" />
            </Logo>

            <NavLinks>
                <NavLink href="#inicio" onClick={(e) => handleScrollTo(e, 'inicio')}>Início</NavLink>
                <NavLink href="#especialidades" onClick={(e) => handleScrollTo(e, 'especialidades')}>Especialidades</NavLink>
                <NavLink href="#sobre" onClick={(e) => handleScrollTo(e, 'sobre')}>Sobre Nós</NavLink>
                {!isLoginPage && (
                    <NavButton onClick={() => navigate('/login')}>Entrar / Agendar</NavButton>
                )}
            </NavLinks>
        </Nav>
    );
};