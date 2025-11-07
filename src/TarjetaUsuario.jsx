import Saludo from "../Saludo";

function TarjetaUsuario({nombre,edad,ciudad}){
   
    return(
        <div>
           
            <Saludo ></Saludo>
            <h2>{nombre}</h2>
            <p>Edad: {edad}</p>
            <p>Ciudad: {ciudad}</p>
        </div>
    )

}
export default TarjetaUsuario;