import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
    LoginContainer,
    LeftSide,
    RightSide,
    LoginForm,
    InputGroup,
    ErrorMessage
} from './styles';

export const Login: React.FC = () => {
    const navigate = useNavigate();
    const [tipoUsuario, setTipoUsuario] = useState<'paciente' | 'medico'>('paciente');
    const [email, setEmail] = useState('');
    const [senha, setSenha] = useState('');
    const [erro, setErro] = useState('');

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        setErro('');

        if (!email || !senha) {
            setErro('Por favor, preencha todos os campos.');
            return;
        }

        if (tipoUsuario === 'medico') {
            // Credenciais simuladas para o Médico
            if (email === 'medico@med.com' && senha === '123456') {
                localStorage.setItem(
                    '@medAgende:usuarioLogado',
                    JSON.stringify({ tipo: 'medico', id: '1', nome: 'Dra. Ana Beatriz' })
                );
                navigate('/dashboard-medico');
            } else {
                setErro('Credenciais de médico incorretas. Use medico@med.com e 123456.');
            }
        } else {
            // Fluxo do Paciente
            if (senha.length < 6) {
                setErro('A senha deve ter pelo menos 6 caracteres.');
                return;
            }

            const perfilSalvo = localStorage.getItem('@medAgende:perfilPaciente');
            const nomePaciente = perfilSalvo ? JSON.parse(perfilSalvo).nome : 'Paciente Padrão';

            localStorage.setItem(
                '@medAgende:usuarioLogado',
                JSON.stringify({ tipo: 'paciente', nome: nomePaciente })
            );
            navigate('/dashboard');
        }
    };

    return (
        <LoginContainer>
            <LeftSide>
                <div className="overlay">
                    <h1>Med<span>Agende</span></h1>
                    <p>Sua saúde em dia com apenas alguns cliques.</p>
                </div>
            </LeftSide>

            <RightSide>
                <LoginForm onSubmit={handleLogin}>
                    <h2>Acessar Painel</h2>
                    <p>Selecione seu perfil de acesso</p>

                    <div style={{ display: 'flex', gap: '1rem', margin: '1rem 0 1.5rem 0' }}>
                        <button
                            type="button"
                            onClick={() => setTipoUsuario('paciente')}
                            style={{
                                flex: 1,
                                padding: '0.6rem',
                                borderBottom: tipoUsuario === 'paciente' ? '2px solid #0070f3' : '2px solid transparent',
                                color: tipoUsuario === 'paciente' ? '#0070f3' : '#666',
                                background: 'none',
                                fontWeight: tipoUsuario === 'paciente' ? '600' : '400',
                                cursor: 'pointer'
                            }}
                        >
                            Sou Paciente
                        </button>
                        <button
                            type="button"
                            onClick={() => setTipoUsuario('medico')}
                            style={{
                                flex: 1,
                                padding: '0.6rem',
                                borderBottom: tipoUsuario === 'medico' ? '2px solid #0070f3' : '2px solid transparent',
                                color: tipoUsuario === 'medico' ? '#0070f3' : '#666',
                                background: 'none',
                                fontWeight: tipoUsuario === 'medico' ? '600' : '400',
                                cursor: 'pointer'
                            }}
                        >
                            Sou Médico
                        </button>
                    </div>

                    {erro && <ErrorMessage>{erro}</ErrorMessage>}

                    <InputGroup>
                        <label>E-mail</label>
                        <input
                            type="email"
                            placeholder={tipoUsuario === 'medico' ? 'medico@med.com' : 'seu@email.com'}
                            value={email}
                            onChange={e => setEmail(e.target.value)}
                        />
                    </InputGroup>

                    <InputGroup>
                        <label>Senha</label>
                        <input
                            type="password"
                            placeholder="••••••••"
                            value={senha}
                            onChange={e => setSenha(e.target.value)}
                        />
                    </InputGroup>

                    <button type="submit" className="login-button">
                        Entrar como {tipoUsuario === 'paciente' ? 'Paciente' : 'Médico'}
                    </button>

                    <div className="footer-links">
                        {tipoUsuario === 'paciente' && (
                            <Link to="/cadastro">Ainda não tem conta? Cadastre-se</Link>
                        )}
                        <Link to="/">Voltar para a Home</Link>
                    </div>
                </LoginForm>
            </RightSide>
        </LoginContainer>
    );
};