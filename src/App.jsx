//import { useState } from 'react'
import { useState } from 'react';
import reactLogo from './assets/react.svg';
import viteLogo from './assets/vite.svg';
import heroImg from './assets/hero.png';
//import { CampoTexto } from './components/CampoTexto';
//import { MensajeBienvenida } from './components/MensajeBienvenida';
import {Encabezado} from './components/Encabezado';
import {ListaAlumnos} from './components/ListaAlumnos';
import {DetalleAlumno} from './components/DetalleAlumno';
import './App.css';
 
function App() {
  const [idAlumnoSeleccionado, setIdAlumnoSeleccionado] = useState(null);
  const nombreEstudiante = 'Jeremías Rosa';
  const horaActual = new Date().getHours();
 
  //console.log('id alumno seleccionado:', idAlumnoSeleccionado);
  return (
    <>
      <Encabezado usuarioActivo={'Jeremías Rosa'} />

      <ListaAlumnos onSeleccionarAlumno={setIdAlumnoSeleccionado} />


      {idAlumnoSeleccionado && (
        <DetalleAlumno idAlumno={idAlumnoSeleccionado} />
      )}
    </>
  );
}
 
export default App;
