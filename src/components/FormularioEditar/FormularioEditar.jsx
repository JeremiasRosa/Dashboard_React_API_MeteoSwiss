import { useState, useEffect } from 'react';
import { actualizarAlumno } from '../../services/alumnosService';
import { manejarError } from '../../utils/manejarError';
import { validarCampos } from '../../utils/validarCampos';
import styles from './FormularioEditar.module.css';

const estadoInicial = {
  nombre: '',
  apellido: '',
  grado: '',
  seccion: '',
};

export const FormularioEditar = ({ alumnoEditar, onGuardado, onCancelar }) => {
  const [campos, setCampos] = useState(estadoInicial);
  const [errores, setErrores] = useState({});

  useEffect(() => {
    setCampos({
      nombre: alumnoEditar?.nombre ?? '',
      apellido: alumnoEditar?.apellido ?? '',
      grado: alumnoEditar?.grado ?? '',
      seccion: alumnoEditar?.seccion ?? ''
    });
  }, [alumnoEditar]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setCampos((anterior) => ({ ...anterior, [name]: value }));

    if (errores[name]) {
      setErrores((anterior) => ({ ...anterior, [name]: null }));
    }
  };

  const handleGuardar = async () => {
    const erroresEncontrado = validarCampos(campos);

    if (Object.keys(erroresEncontrado).length > 0) {
      setErrores(erroresEncontrado);

      return;
    }

    try {
      await actualizarAlumno(alumnoEditar.id, campos);
      onGuardado();
    } catch (error) {
      console.error('Error al momento de guardar un alumno');
      manejarError(error);
    }
  };

  return (
    <div className={styles.formulario}>
      <h2 className={styles.titulo}>Actualizar alumno</h2>

      <div className={styles.campo}>
        <label className={styles.etiqueta}>Nombre</label>
        <input
          type='text'
          name='nombre'
          value={campos.nombre}
          onChange={handleChange}
          placeholder='Ej: Jeremias'
          className={`${styles.entrada} ${errores.nombre ? styles.entradaError : ''}`}
        />

        {errores.nombre && <p className={styles.mensajeError}>{errores.nombre}</p>}
      </div>

      <div className={styles.campo}>
        <label className={styles.etiqueta}>Apellido</label>
        <input
          type='text'
          name='apellido'
          value={campos.apellido}
          onChange={handleChange}
          placeholder='Ej: Passasin'
          className={`${styles.entrada} ${errores.apellido ? styles.entradaError : ''}`}
        />

        {errores.apellido && <p className={styles.mensajeError}>{errores.apellido}</p>}
      </div>

      <div className={styles.campo}>
        <label className={styles.etiqueta}>Grado</label>
        <select
          name='grado'
          value={campos.grado}
          onChange={handleChange}
          className={`${styles.selector} ${errores.grado ? styles.selectorError : ''}`}
        >
          <option>Selecciona un grado</option>
          <option value='7to'>7to</option>
          <option value='8to'>8to</option>
          <option value='9to'>9to</option>
        </select>

        {errores.grado && <p className={styles.mensajeError}>{errores.grado}</p>}
      </div>

      <div className={styles.campo}>
        <label className={styles.etiqueta}>Seccion</label>
        <select
          name='seccion'
          value={campos.seccion}
          onChange={handleChange}
          className={`${styles.selector} ${errores.seccion ? styles.selectorError : ''}`}
        >
          <option>Selecciona una seccion</option>
          <option value='A'>A</option>
          <option value='B'>B</option>
        </select>

        {errores.seccion && <p className={styles.mensajeError}>{errores.seccion}</p>}
      </div>

      <div className={styles.acciones}>
        <button className={styles.botonGuardar} onClick={handleGuardar}>
          Actualizar alumno
        </button>

        <button className={styles.botonCancelar} onClick={onCancelar}>
          Cancelar
        </button>
      </div>
    </div>
  );
};
