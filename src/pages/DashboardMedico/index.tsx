import React, { useState } from 'react';
import type { Consulta } from '../../types/appointment';
import { DashboardContainer, Sidebar, MainContent, AppointmentSection, ConsultasTable } from './styles';

export const DashboardMedico: React.FC = () => {
    // O médico lê todas as consultas do sistema para filtrar as dele
    const [consultas] = useState<Consulta[]>(() => {
        const salvas = localStorage.getItem('@medAgende:consultas');
        return salvas ? JSON.parse(salvas) : [];
    });

    // Filtra as consultas cujo medicoId pertence a este médico logado (Dra. Ana Beatriz = ID '1')
    const minhasConsultas = consultas.filter(c => c.medicoId === '1');

    return (
        <DashboardContainer>
            <Sidebar>
                <h2>Med<span>Doctor</span></h2>
                <nav>
                    <a href="#" className="active">Minha Agenda</a>
                    <a href="/" className="logout">Sair</a>
                </nav>
            </Sidebar>

            <MainContent>
                <header>
                    <h1>Olá, Dra. Ana Beatriz</h1>
                    <p>Abaixo está a listagem de pacientes e horários marcados com você.</p>
                </header>

                <AppointmentSection>
                    <h2>Pacientes Agendados</h2>

                    {minhasConsultas.length === 0 ? (
                        <p style={{ marginTop: '1.5rem', color: '#666' }}>Nenhum paciente agendou horário com você ainda.</p>
                    ) : (
                        <ConsultasTable>
                            <thead>
                                <tr>
                                    <th>Paciente</th>
                                    <th>Data</th>
                                    <th>Horário Atendimento</th>
                                </tr>
                            </thead>
                            <tbody>
                                {minhasConsultas.map((consulta) => (
                                    <tr key={consulta.id}>
                                        <td style={{ fontWeight: 600 }}>{consulta.nomePaciente}</td>
                                        <td>{consulta.data}</td>
                                        <td><span className="time-badge">{consulta.horario}</span></td>
                                    </tr>
                                ))}
                            </tbody>
                        </ConsultasTable>
                    )}
                </AppointmentSection>
            </MainContent>
        </DashboardContainer>
    );
};