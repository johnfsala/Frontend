import TarjetaUsuario from "./TarjetaUsuario";
function ListaUsuarios({usuario}){

    return (
        <div>
        {usuario.map((user)=>(
            <TarjetaUsuario nombre={user.nombre} edad={user.edad} direccion={user.direccion}></TarjetaUsuario>
            
        ))}
   
        </div>
    )
}
export default ListaUsuarios;