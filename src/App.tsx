import { Route, Routes, Link, useLocation, useNavigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
// css
import './App.css';
import 'react-toastify/dist/ReactToastify.css';
import '../public/css/login.css';
import '../public/css/Loadin.css';
import '../public/css/Aviso.css';
import '../public/css/Lista.css';

import Home from './pages/admin/Home';
import Login from './pages/Login';
import PrivateRoute from './components/PrivateRoute';
import { useAuth } from './contexts/AuthContext';
import { useEffect, useState } from 'react';
import Edicao from './pages/admin/Edicao';
import Ranking from './pages/admin/Ranking';


function App() {
  const { user, logout } = useAuth();

  const location = useLocation();
  const navconfig = location.pathname.startsWith('/aviso') ? 'aviso' : null;

  const getFormattedDate = (): string => {
    const date = new Date();

    const daysOfWeek = [
      'Domingo',
      'Segunda-feira',
      'Terça-feira',
      'Quarta-feira',
      'Quinta-feira',
      'Sexta-feira',
      'Sábado',
    ];
    const months = [
      'Janeiro',
      'Fevereiro',
      'Março',
      'Abril',
      'Maio',
      'Junho',
      'Julho',
      'Agosto',
      'Setembro',
      'Outubro',
      'Novembro',
      'Dezembro',
    ];

    const dayName = daysOfWeek[date.getDay()];
    const day = date.getDate();
    const month = months[date.getMonth()];
    const year = date.getFullYear();

    return `${dayName}, ${day} de ${month} de ${year}`;
  };

  const [hora, setHora] = useState({
    hora: '00',
    minuto: '00',
    segundo: '00',
  });

  useEffect(() => {
    const atualizarHora = () => {
      const date = new Date();
      setHora({
        hora: String(date.getHours()).padStart(2, '0'),
        minuto: String(date.getMinutes()).padStart(2, '0'),
        segundo: String(date.getSeconds()).padStart(2, '0'),
      });
    };
    const interval = setInterval(atualizarHora, 1000);
    return () => clearInterval(interval);
  }, []);

  const navigate = useNavigate();

  useEffect(() => {
    let timer: number;

    const ciclo = () => {
      if (location.pathname === '/') {
        timer = window.setTimeout(() => navigate('/ranking'), 60 * 1000);
      } else if (location.pathname === '/ranking') {
        timer = window.setTimeout(() => navigate('/'), 30 * 1000);
      }
    };

    ciclo();
    return () => window.clearTimeout(timer);
  }, [location.pathname, navigate]);


  return (
    <div className='main'>

      <main className="main-content">
        <header className="content-header">
          <div className="nav1">
            <h1 className="welcome-message">Bem-vindo {user?.nome}</h1>
          </div>
          <div className="date-time">{getFormattedDate()}, <span className='spanHora'>{hora.hora}:{hora.minuto}:{hora.segundo}</span> {user && <button className='btnSair' onClick={() => logout()}>Sair</button>} </div>
          <div className='subpaginas'>
            {navconfig === 'aviso' && (
              <>
                <Link to="/aviso" className={`linkContainer ${location.pathname === '/aviso' ? 'active' : ''}`}>
                  <h3>Editar Avisos</h3>
                </Link>
              </>
            )}
            {navconfig === null && (<></>)}
          </div>
        </header>
        <div className='content-area'>
          <Routes>
            <Route path='/login' element={<Login />} />
            <Route path='/' element={<Home />} />
            <Route path='/ranking' element={<Ranking />} />
            <Route
              path='/aviso'
              element={
                <PrivateRoute>
                  <Edicao />
                </PrivateRoute>
              }
            />
          </Routes>
        </div>
      </main>

      <ToastContainer
        position='top-center'
        autoClose={1000}
        hideProgressBar={false}
        closeOnClick
        pauseOnFocusLoss
        pauseOnHover
      />
    </div >
  );
}

export default App;
