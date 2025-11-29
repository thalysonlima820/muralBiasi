import { Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { AuthProviderProps } from '../interfaces/AuthProviderProps'; 
const PrivateRoute = ({ children }: AuthProviderProps) => {
    
    const { user } = useAuth();

    // Priva as rotas para fazer so com login

    if (!user) {
      return <Navigate to="/login" />;
    }

  return children;
}

export default PrivateRoute