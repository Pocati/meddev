import React from 'react';
import { Sidebar as SidebarContainer } from './styles';

interface SidebarProps {
    abaAtiva: 'inicio' | 'perfil';
    setAbaAtiva: (aba: 'inicio' | 'perfil') => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ abaAtiva, setAbaAtiva }) => {
    const handleLogout = () => {
        localStorage.removeItem('@medAgende:usuarioLogado');
    };

    return (
        <SidebarContainer>
            <h2>Med<span>Agende</span></h2>
            <nav>
                <button
                    onClick={() => setAbaAtiva('inicio')}
                    className={abaAtiva === 'inicio' ? 'active' : ''}
                >
                    📅 Início / Agendar
                </button>
                <button
                    onClick={() => setAbaAtiva('perfil')}
                    className={abaAtiva === 'perfil' ? 'active' : ''}
                >
                    👤 Meu Perfil
                </button>
                <a href="/" className="logout" onClick={handleLogout}>
                    🚪 Sair da Conta
                </a>
            </nav>
        </SidebarContainer>
    );
};