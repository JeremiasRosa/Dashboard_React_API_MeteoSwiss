export const manejarError = (error) => {

    if(!error.response){
        return 'No se pudo conectar con el servidor.Verifica tu conexión';
    }

    const {status, data} = error.response

    switch (status) {
        case 400:
            return (
                data?.message || 
                'Los datos enviados no son validos'
            );
        case 401:
            return (
                data?.message ||
                'Sesión expirada o sin permisos de acción'
            );
        case 403:
            return data?.message ||'No tienes permisos para realizar esta acción';
         case 404:
            return (
                data?.message ||'El recurso  solicitado no fue encontrado');
         case 500:
            return (
                data?.message ||
                'Ocurrio un error en el servidor. Intenta de nuevo más tarde'
            );
        
            default:
                return data?.message || 'Ocurrio un error inesperado';

    }
};