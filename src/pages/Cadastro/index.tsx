import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { LoginContainer, LeftSide, RightSide, LoginForm, InputGroup, ErrorMessage } from '../Login/styles';
import styled from 'styled-components';

const ImageUpload = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 1rem;

  .preview {
    width: 80px;
    height: 80px;
    border-radius: 50%;
    object-fit: cover;
    border: 2px dashed ${props => props.theme.colors.border};
  }
  input { display: none; }
  label { 
    font-size: 0.85rem; 
    color: ${props => props.theme.colors.primary}; 
    cursor: pointer;
    font-weight: 600;
  }
`;

export const Cadastro: React.FC = () => {
    const navigate = useNavigate();
    const [nome, setNome] = useState('');
    const [email, setEmail] = useState('');
    const [telefone, setTelefone] = useState('');
    const [senha, setSenha] = useState('');
    const [foto, setFoto] = useState('https://via.placeholder.com/150');
    const [erro, setErro] = useState('');

    // Transforma a foto enviada em string para salvar no localStorage
    const handleFotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const reader = new FileReader();
            reader.onload = (event) => {
                if (event.target?.result) setFoto(event.target.result as string);
            };
            reader.readAsDataURL(e.target.files[0]);
        }
    };

    const handleCadastro = (e: React.FormEvent) => {
        e.preventDefault();
        if (!nome || !email || !telefone || !senha) {
            setErro('Preencha todos os campos.');
            return;
        }

        const dadosPaciente = { nome, email, telefone, foto };
        localStorage.setItem('@medAgende:perfilPaciente', JSON.stringify(dadosPaciente));

        // Simula login automático pós-cadastro
        localStorage.setItem('@medAgende:usuarioLogado', JSON.stringify({ tipo: 'paciente', nome }));

        navigate('/dashboard');
    };

    return (
        <LoginContainer>
            <LeftSide><div className="overlay"><h1>Crie sua conta</h1><p>Comece a agendar suas consultas em minutos.</p></div></LeftSide>
            <RightSide>
                <LoginForm onSubmit={handleCadastro}>
                    <h2>Cadastrar-se</h2>
                    <p>Preencha seus dados de saúde</p>
                    {erro && <ErrorMessage>{erro}</ErrorMessage>}

                    <ImageUpload>
                        <img src={foto} alt="Preview" className="preview" />
                        <label htmlFor="file-upload">Selecionar Foto de Perfil</label>
                        <input id="file-upload" type="file" accept="image/*" onChange={handleFotoChange} />
                    </ImageUpload>

                    <InputGroup><label>Nome Completo</label><input type="text" value={nome} onChange={e => setNome(e.target.value)} /></InputGroup>
                    <InputGroup><label>E-mail</label><input type="email" value={email} onChange={e => setEmail(e.target.value)} /></InputGroup>
                    <InputGroup><label>Telefone</label><input type="tel" placeholder="(11) 99999-9999" value={telefone} onChange={e => setTelefone(e.target.value)} /></InputGroup>
                    <InputGroup><label>Senha</label><input type="password" value={senha} onChange={e => setSenha(e.target.value)} /></InputGroup>

                    <button type="submit" className="login-button">Criar Minha Conta</button>
                    <div className="footer-links"><Link to="/login">Já tem conta? Entrar</Link></div>
                </LoginForm>
            </RightSide>
        </LoginContainer>
    );
};