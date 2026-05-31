import React from 'react';
import type { Medico, Consulta } from '../../types/appointment';
import {
    MainContent as MainContainer,
    AppointmentSection,
    ConsultasTable,
    MedicoGrid,
    MedicoCard
} from './styles';

interface MainContentProps {
    abaAtiva: 'inicio' | 'perfil';
    perfil: { nome: string; email: string; telefone: string; foto: string };
    consultas: Consulta[];
    cancelarConsulta: (id: string) => void;
    step: number;
    setStep: (step: number) => void;
    especialidadeFiltrada: string;
    setEspecialidadeFiltrada: (esp: string) => void;
    medicosFiltrados: Medico[];
    handleAgendar: (medico: Medico, hora: string) => void;
}

export const MainContent: React.FC<MainContentProps> = ({
    abaAtiva,
    perfil,
    consultas,
    cancelarConsulta,
    step,
    setStep,
    especialidadeFiltrada,
    setEspecialidadeFiltrada,
    medicosFiltrados,
    handleAgendar
}) => {
    return (
        <MainContainer>
            <header>
                <h1>Bem-vindo(a), {perfil.nome}</h1>
                <p>Gerencie seus compromissos médicos de forma rápida.</p>
            </header>

            {abaAtiva === 'perfil' ? (
                <AppointmentSection>
                    <h2>Dados do Perfil</h2>
                    <div style={{ display: 'flex', gap: '2rem', marginTop: '2rem', alignItems: 'center', flexWrap: 'wrap' }}>
                        <img
                            src={perfil.foto}
                            alt={perfil.nome}
                            style={{ width: '130px', height: '130px', borderRadius: '50%', objectFit: 'cover', border: '3px solid #0070f3' }}
                        />
                        <div>
                            <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>{perfil.nome}</h3>
                            <p style={{ color: '#666', fontSize: '1rem', margin: '0.3rem 0' }}>📧 <strong>E-mail:</strong> {perfil.email}</p>
                            <p style={{ color: '#666', fontSize: '1rem', margin: '0.3rem 0' }}>📞 <strong>Telefone:</strong> {perfil.telefone}</p>
                        </div>
                    </div>
                </AppointmentSection>
            ) : (
                <>
                    {step === 1 ? (
                        <AppointmentSection>
                            <div className="section-header">
                                <h2>Suas Consultas Marcadas</h2>
                                <button className="new-appointment" onClick={() => setStep(2)}>
                                    + Novo Agendamento
                                </button>
                            </div>

                            {consultas.length === 0 ? (
                                <p style={{ color: '#666', marginTop: '1rem' }}>Você não possui agendamentos ativos.</p>
                            ) : (
                                <ConsultasTable>
                                    <thead>
                                        <tr>
                                            <th>Médico</th>
                                            <th>Especialidade</th>
                                            <th>Data</th>
                                            <th>Horário</th>
                                            <th>Ações</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {consultas.map((consulta) => (
                                            <tr key={consulta.id}>
                                                <td className="doctor-info">
                                                    <img src={consulta.fotoMedico} alt={consulta.nomeMedico} />
                                                    {consulta.nomeMedico}
                                                </td>
                                                <td>{consulta.especialidade}</td>
                                                <td>{consulta.data}</td>
                                                <td><span className="time-badge">{consulta.horario}</span></td>
                                                <td>
                                                    <button className="cancel-btn" onClick={() => cancelarConsulta(consulta.id)}>
                                                        Cancelar
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </ConsultasTable>
                            )}
                        </AppointmentSection>
                    ) : (
                        <AppointmentSection>
                            <h2>Selecione um Profissional</h2>
                            <button className="back-btn" onClick={() => { setStep(1); setEspecialidadeFiltrada('Todos'); }} style={{ marginBottom: '1.5rem' }}>
                                ← Voltar para Minhas Consultas
                            </button>

                            <div style={{ display: 'flex', gap: '0.8rem', margin: '1.5rem 0', flexWrap: 'wrap' }}>
                                {['Todos', 'Cardiologia', 'Pediatria'].map((esp) => (
                                    <button
                                        key={esp}
                                        onClick={() => setEspecialidadeFiltrada(esp)}
                                        style={{
                                            background: especialidadeFiltrada === esp ? '#0070f3' : '#f0f2f5',
                                            color: especialidadeFiltrada === esp ? 'white' : '#333',
                                            border: 'none',
                                            padding: '0.6rem 1.2rem',
                                            borderRadius: '20px',
                                            fontWeight: 500,
                                            cursor: 'pointer',
                                            transition: 'all 0.2s'
                                        }}
                                    >
                                        {esp}
                                    </button>
                                ))}
                            </div>

                            <MedicoGrid>
                                {medicosFiltrados.map((medico) => (
                                    <MedicoCard key={medico.id}>
                                        <img src={medico.foto} alt={medico.nome} />
                                        <h3>{medico.nome}</h3>
                                        <span className="badge">{medico.especialidade}</span>
                                        <p className="crm">{medico.crm}</p>

                                        <div className="horarios">
                                            {medico.horariosDisponiveis.map(hora => (
                                                <button key={hora} onClick={() => handleAgendar(medico, hora)}>
                                                    {hora}
                                                </button>
                                            ))}
                                        </div>
                                    </MedicoCard>
                                ))}
                            </MedicoGrid>

                            {medicosFiltrados.length === 0 && (
                                <p style={{ textAlign: 'center', color: '#666', marginTop: '2rem' }}>
                                    Nenhum médico disponível para esta especialidade.
                                </p>
                            )}
                        </AppointmentSection>
                    )}
                </>
            )}
        </MainContainer>
    );
};  