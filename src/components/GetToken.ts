import { useAuth } from '../contexts/AuthContext';

const GetToken = () => {
    // Pegando a função de logout do contexto de autenticação
    const { logout } = useAuth();

    // Função para pegar o token do localStorage
    const getToken = () => {
        try {
            const userData = localStorage.getItem('loginAdm');
            if (userData) {
                const parsedData = JSON.parse(userData); // Converte o JSON string em um objeto
                return parsedData.chave; // Retorna o token armazenado no campo "chave"
            } else {
                logout();
                return null;
            }
        } catch (error) {
            console.error('Erro ao obter o token:', error);
            logout();
            return null;
        }
    };

    return getToken;
}

export default GetToken;
