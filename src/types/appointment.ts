export interface Medico {
    id: string;
    nome: string;
    especialidade: string;
    crm: string;
    foto: string;
    horariosDisponiveis: string[];
}

export interface Especialidade {
    id: string;
    nome: string;
    icone: string;
}

export interface Consulta {
    id: string;
    medicoId: string;
    nomeMedico: string;
    especialidade: string;
    fotoMedico: string;
    data: string;
    horario: string;
}

export interface Paciente {
    nome: string;
    email: string;
    telefone: string;
    foto: string;
}

export interface UsuarioLogado {
    tipo: 'paciente' | 'medico';
    id: string;
    nome: string;
}

export interface Consulta {
    id: string;
    medicoId: string;
    nomeMedico: string;
    especialidade: string;
    fotoMedico: string;
    data: string;
    horario: string;
    nomePaciente: string;
}