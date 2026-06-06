import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
    CadastroContainer,
    LeftSide,
    RightSide,
    CadastroForm,
    InputGroup,
    ErrorMessage
} from './styles';
import { Navbar } from '../../components/Navbar';

export const Cadastro: React.FC = () => {
    const navigate = useNavigate();
    const [nome, setNome] = useState('');
    const [email, setEmail] = useState('');
    const [senha, setSenha] = useState('');
    const [confirmarSenha, setConfirmarSenha] = useState(''); // <-- Novo estado
    const [erro, setErro] = useState('');

    const handleCadastro = (e: React.FormEvent) => {
        e.preventDefault();
        setErro('');

        // Validação de campos vazios
        if (!nome || !email || !senha || !confirmarSenha) {
            setErro('Por favor, preencha todos os campos.');
            return;
        }

        // Validação do tamanho da senha
        if (senha.length < 6) {
            setErro('A senha deve ter pelo menos 6 caracteres.');
            return;
        }

        // Verificação se as senhas batem (Nova validação)
        if (senha !== confirmarSenha) {
            setErro('As senhas não coincidem. Digite exatamente a mesma senha.');
            return;
        }

        // Salva o perfil do paciente no localStorage simulando o banco de dados
        const novoPerfil = { nome, email };
        localStorage.setItem('@medAgende:perfilPaciente', JSON.stringify(novoPerfil));

        // Faz o login automático jogando o usuário para o estado de logado
        localStorage.setItem(
            '@medAgende:usuarioLogado',
            JSON.stringify({ tipo: 'paciente', nome: nome })
        );

        // Redireciona para o Dashboard do paciente
        navigate('/dashboard');
    };

    return (
        <>
            <Navbar />
            <CadastroContainer>
                <LeftSide>
                    <div className="overlay">
                        <h1>Med<span>Hub</span></h1>
                        <p>Crie sua conta agora e tenha acesso aos melhores especialistas de forma rápida e segura.</p>
                    </div>
                </LeftSide>

                <RightSide>
                    <CadastroForm onSubmit={handleCadastro}>
                        <h2>Criar Conta</h2>
                        <p>Preencha os dados abaixo para se cadastrar</p>

                        {erro && <ErrorMessage>{erro}</ErrorMessage>}

                        <InputGroup>
                            <label>Nome Completo</label>
                            <input
                                type="text"
                                placeholder="Seu nome completo"
                                value={nome}
                                onChange={e => setNome(e.target.value)}
                            />
                        </InputGroup>

                        <InputGroup>
                            <label>E-mail</label>
                            <input
                                type="email"
                                placeholder="seu@email.com"
                                value={email}
                                onChange={e => setEmail(e.target.value)}
                            />
                        </InputGroup>

                        <InputGroup>
                            <label>Senha</label>
                            <input
                                type="password"
                                placeholder="Mínimo 6 caracteres"
                                value={senha}
                                onChange={e => setSenha(e.target.value)}
                            />
                        </InputGroup>

                        {/* Novo Campo Adicionado */}
                        <InputGroup>
                            <label>Confirmar Senha</label>
                            <input
                                type="password"
                                placeholder="Repita a senha digitada acima"
                                value={confirmarSenha}
                                onChange={e => setConfirmarSenha(e.target.value)}
                            />
                        </InputGroup>

                        <button type="submit" className="cadastro-button">
                            Cadastrar e Entrar
                        </button>

                        <div className="footer-links">
                            <Link to="/login">Já tem uma conta? Faça Login</Link>
                            <Link to="/">Voltar para a Home</Link>
                        </div>
                    </CadastroForm>
                </RightSide>
            </CadastroContainer>
        </>
    );
};