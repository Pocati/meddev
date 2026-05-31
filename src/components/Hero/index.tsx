import React from 'react';
import { HeroContainer, HeroContent, HeroTitle, HeroSubtitle, HeroCTA, ImageContainer } from './styles';

import { useNavigate } from 'react-router-dom';

export const Hero: React.FC = () => {
    const navigate = useNavigate();

    return (
        <HeroContainer id="inicio">
            <HeroContent>
                <HeroTitle>
                    Cuidar da sua saúde <br />
                    <span>nunca foi tão simples.</span>
                </HeroTitle>
                <HeroSubtitle>
                    Agende suas consultas médicas online em menos de 2 minutos.
                    Sem filas, sem burocracia e com os melhores profissionais da saúde à sua disposição.
                </HeroSubtitle>
                <HeroCTA onClick={() => navigate('/login')}>Agendar Consulta Agora</HeroCTA>
            </HeroContent>

            <ImageContainer>
                <img
                    src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=600&h=500"
                    alt="Profissional de saúde sorrindo"
                />
                <div className="floating-card">
                    <span>⭐ 4.9</span>
                    <p>Mais de 10 mil pacientes atendidos</p>
                </div>
            </ImageContainer>
        </HeroContainer>
    );
};