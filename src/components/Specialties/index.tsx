import React from 'react';
import { useNavigate } from 'react-router-dom';
import { SpecialtiesSection, SectionTitle, Grid, Card } from './styles';

// Lista de especialidades com ícones em texto (emojis) para simplificar,
// mas você pode substituir por ícones do 'react-icons' depois!
const ESPECIALIDADES = [
    { id: '1', nome: 'Cardiologia', desc: 'Cuidados com o seu coração e sistema circulatório.' },
    { id: '2', nome: 'Pediatria', desc: 'Atendimento especializado para bebês e crianças.' },
    { id: '3', nome: 'Ortopedia', desc: 'Tratamento de lesões ósseas, musculares e articulares.' },
    { id: '4', nome: 'Dermatologia', desc: 'Cuidados com a saúde e a estética da sua pele.' },
];

export const Specialties: React.FC = () => {
    const navigate = useNavigate();

    return (
        <SpecialtiesSection id="especialidades">
            <SectionTitle>
                Nossas <span>Especialidades</span>
                <p>Conheça algumas das áreas médicas disponíveis para agendamento imediato</p>
            </SectionTitle>

            <Grid>
                {ESPECIALIDADES.map((esp) => (
                    <Card key={esp.id} onClick={() => navigate('/login')}>
                        <h3>{esp.nome}</h3>
                        <p>{esp.desc}</p>
                        <span>Agendar horário →</span>
                    </Card>
                ))}
            </Grid>
        </SpecialtiesSection>
    );
};