
export interface AuthContextType {
  user: any | null;
  login: (nome: string, senha: string) => Promise<void>;
  logout: () => void;
  load: boolean;
}


