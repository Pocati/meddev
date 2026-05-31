import React from 'react';
import { FooterContainer, FooterContent, FooterColumn, FooterBottom } from './styles';

export const Footer: React.FC = () => {
    const anoAtual = new Date().getFullYear();

    return (
        <FooterContainer>
            <FooterContent>
                <FooterColumn>
                    <h3>Med<span>Agende</span></h3>
                    <p>Facilitando o acesso à saúde de qualidade através da tecnologia e do cuidado humanizado.</p>
                </FooterColumn>

                <FooterColumn>
                    <h4>Navegação</h4>
                    <a href="#inicio">Início</a>
                    <a href="#especialidades">Especialidades</a>
                    <a href="#sobre">Sobre Nós</a>
                </FooterColumn>

                <FooterColumn>
                    <h4>Contato</h4>
                    <p>📞 (11) 4003-1234</p>
                    <p>✉️ contato@medagende.com.br</p>
                    <p>📍 Av. Pipipi pipi pipipi, 1000 - Piripipi/PI</p>
                </FooterColumn>
            </FooterContent>

            <FooterBottom>
                <p>&copy; {anoAtual} MedAgende Sistema de Agendamentos Médicos Ltda.</p>
                <p>Todos os direitos reservados. CNPJ: 00.000.000/0001-00</p>
            </FooterBottom>
        </FooterContainer>
    );
};