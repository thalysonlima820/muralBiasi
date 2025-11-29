// Login.tsx
import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';

const Login = () => {
  const [nome, setNome] = useState('');
  const [senha, setSenha] = useState('');
  const { login, load } = useAuth();

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    await login(nome, senha);
  };

  return (
    <div className="login-container">
      <h1 className="login-title">LOGIN</h1>
      <form onSubmit={handleLogin} className="login-form">
        <input
          type="text"
          placeholder="Nome"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          className="login-input"
          autoComplete="username"
        />
        <input
          type="password"
          placeholder="Senha"
          value={senha}
          onChange={(e) => setSenha(e.target.value)}
          className="login-input"
          autoComplete="current-password"
        />
        <br />
        <button type="submit" className="login-button" disabled={load}>
          {load ? 'Entrando…' : 'Login'}
        </button>
      </form>
    </div>
  );
};

export default Login;
