import { useNavigate } from 'react-router-dom';
import styles from './Encabezado.module.css';
 
export const Encabezado = () => {
  const navigate = useNavigate();
  const usuarioGuardado = localStorage.getItem('usuario');
  const usuario = usuarioGuardado ? JSON.parse(usuarioGuardado) : null;
 
  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('usuario');
 
    navigate('/login');
  };
 
  return (
    
    <header className={styles.encabezado}>
      <h1 className={styles.titulo}>COED Santiago de La Frontera- Sistema de Gestion</h1>
 
      <p className={styles.usuario}>Usuario activo: {usuario.nombre}</p>
     
    </header>
    
  );
};
/*import styles from './Encabezado.module.css';

export const Encabezado = ({ usuarioActivo }) => {
  return (
    <header className={styles.encabezado}>
      <h1 className={styles.titulo}>Coed Santiago de La Frontera - Sistema de Gestión</h1>

      <p className={styles.usuario}>Usuario activo: {usuarioActivo}</p>
    </header>
  );
};*/
