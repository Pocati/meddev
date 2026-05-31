import React, { useState } from 'react';
import type { Medico, Consulta } from '../../types/appointment';
import { DashboardContainer } from './styles';
import { Sidebar } from './Sidebar';
import { MainContent } from './MainContent';

const MEDICOS_MOCK: Medico[] = [
    {
        id: '1',
        nome: 'Dra. Ana Beatriz',
        especialidade: 'Cardiologia',
        crm: 'CRM/SP 123456',
        foto: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=300',
        horariosDisponiveis: ['09:00', '10:30', '14:00']
    },
    {
        id: '2',
        nome: 'Dr. Carlos Eduardo',
        especialidade: 'Pediatria',
        crm: 'CRM/SP 654321',
        foto: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=300',
        horariosDisponiveis: ['08:00', '11:00', '15:30']
    },
    {
        id: '3',
        nome: 'Dr. Roberto Alves',
        especialidade: 'Cardiologia',
        crm: 'CRM/SP 789101',
        foto: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=300',
        horariosDisponiveis: ['13:00', '16:00', '17:30']
    }
];

export const Dashboard: React.FC = () => {
    const [step, setStep] = useState<number>(1);
    const [abaAtiva, setAbaAtiva] = useState<'inicio' | 'perfil'>('inicio');
    const [especialidadeFiltrada, setEspecialidadeFiltrada] = useState<string>('Todos');

    // Carrega os dados reais do perfil cadastrado ou usa dados mockados se entrou direto
    const [perfil] = useState(() => {
        const salvo = localStorage.getItem('@medAgende:perfilPaciente');
        return salvo ? JSON.parse(salvo) : {
            nome: 'Paciente Demonstrativo',
            email: 'paciente@medagende.com',
            telefone: '(11) 99999-9999',
            foto: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200'
        };
    });

    // Estado de Consultas carregando do banco local
    const [consultas, setConsultas] = useState<Consulta[]>(() => {
        const salvas = localStorage.getItem('@medAgende:consultas');
        return salvas ? JSON.parse(salvas) : [];
    });

    // Filtro dinâmico de médicos
    const medicosFiltrados = especialidadeFiltrada === 'Todos'
        ? MEDICOS_MOCK
        : MEDICOS_MOCK.filter(m => m.especialidade === especialidadeFiltrada);

    const handleAgendar = (medico: Medico, horario: string) => {
        const novaConsulta: Consulta = {
            id: String(Date.now()),
            medicoId: medico.id,
            nomeMedico: medico.nome,
            especialidade: medico.especialidade,
            fotoMedico: medico.foto,
            data: '02/06/2026', // Simulando agendamento para uma data futura próxima
            horario,
            nomePaciente: perfil.nome // Gravando o nome do paciente logado para o médico poder ler
        };

        const listaAtualizada = [...consultas, novaConsulta];
        setConsultas(listaAtualizada);
        localStorage.setItem('@medAgende:consultas', JSON.stringify(listaAtualizada));

        // Reseta estados para voltar à listagem principal
        setStep(1);
        setEspecialidadeFiltrada('Todos');
    };

    const cancelarConsulta = (id: string) => {
        const listaFiltrada = consultas.filter(c => c.id !== id);
        setConsultas(listaFiltrada);
        localStorage.setItem('@medAgende:consultas', JSON.stringify(listaFiltrada));
    };

    return (
        <DashboardContainer>
            <Sidebar abaAtiva={abaAtiva} setAbaAtiva={setAbaAtiva} />

            <MainContent
                abaAtiva={abaAtiva}
                perfil={perfil}
                consultas={consultas}
                cancelarConsulta={cancelarConsulta}
                step={step}
                setStep={setStep}
                especialidadeFiltrada={especialidadeFiltrada}
                setEspecialidadeFiltrada={setEspecialidadeFiltrada}
                medicosFiltrados={medicosFiltrados}
                handleAgendar={handleAgendar}
            />
        </DashboardContainer>
    );
};