/*export const Encabezado = ({ usuarioActivo }) => {
  return (
    <header>
      <h1>Coed Santiago de La Frontera - Sistema de Gestión</h1>

      <p>Usuario activo: {usuarioActivo}</p>
    </header>
  );
};*/
import styles from './Encabezado.module.css';

export const Encabezado = ({ usuarioActivo }) => {
  return (
    <header className={styles.encabezado}>
      <h1 className={styles.titulo}>Coed Santiago de La Frontera - Sistema de Gestión</h1>

      <p className={styles.usuario}>Usuario activo: {usuarioActivo}</p>
    </header>
  );
};
