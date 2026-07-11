import {useState} from "react";

export const TarjetaAlumno = ({ id, nombre, grado, seccion, onSeleccionarAlumno }) => {

  const [matriculaActiva, setMatriculaActiva] = useState(true);

  const toggleMatricula = () => setMatriculaActiva((prevState) => !prevState);
  
  return (
    <div>
      <h2>Nombre: {nombre}</h2>

      <p>
        Grado: {grado} / Seccion: {seccion}
      </p>

      <p>Estado de matricula: {matriculaActiva ? 'Activa' : 'Inactiva'}</p>

      <button onClick={toggleMatricula}>
        {matriculaActiva ? 'Desactivar Matrícula' : 'Activar Matrícula'}
      </button>
      <button onClick={() => onSeleccionarAlumno(id)}>Ver Detalle</button>
    </div>
  );
}