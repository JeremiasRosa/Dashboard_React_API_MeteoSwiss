import {useState, useEffect} from 'react';

export const MensajeBienvenida = () => {
  const [mensaje, setMensaje] = useState('Cargando...');
  
    useEffect(() => {
        console.log('useEffect se ejecuto al montar el componente');
        //setMensaje('Bienvenido al sistema');
        /*setTimeout(() => {
            setMensaje('Bienvenido al sistema, disfruta tu estadía');
        }, 3000);*/
        setMensaje('Bienvenido al sistema, disfruta tu estadía');
    }, []);

    return (
        <div>
            <p>{mensaje}</p>
        </div>
    );
};