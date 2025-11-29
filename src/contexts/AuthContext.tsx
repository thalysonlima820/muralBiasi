import axios from 'axios';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import { useState, useContext, createContext } from 'react';

const Api = import.meta.env.VITE_APIADM;

interface AuthContextType {
  user: any | null;
  login: (nome: string, senha: string) => Promise<void>;
  logout: () => void;
  load: boolean;
}

interface AuthProviderProps {
  children: React.ReactNode;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const navigate = useNavigate();

  const [user, setUser] = useState(() => {
    const savedUserData = localStorage.getItem('loginAdm');
    return savedUserData ? JSON.parse(savedUserData) : null;
  });

  const [load, setLoad] = useState(false);

  const login = async (nome: string, senha: string) => {
    setLoad(true);
    try {
      const { data } = await axios.post(`${Api}/login`, { nome, senha });

      if (data) {
        toast.success('Sucesso');
        setUser(data);
        localStorage.setItem('loginAdm', JSON.stringify(data));
        navigate('/home');
      } else {
        throw new Error('Credenciais inválidas');
      }
    } catch (error) {
      toast.error('Erro');
      throw error;
    } finally {
      setLoad(false);
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('loginAdm');
    navigate('/login');
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, load }}>
      {children}
    </AuthContext.Provider>
  );
};
