import { useNavigate } from 'react-router-dom';
import styles from './BotonCerrarSesion.module.css';

export const BotonCerrarSesion = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('usuario');
    navigate('/login');
  };

  return (
    <button className={styles.botonSalir} onClick={handleLogout}>
      Cerrar Sesion
    </button>
  );
};