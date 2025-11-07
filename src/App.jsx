import './App.css'
import TarjetaUsuario from './TarjetaUsuario'
import Saludo from './saludo'
import ListaUsuarios from './ListaUsuarios'

function App() {
  const usuario=[
    { nombre: "carlos care culo", edad: 22, ciudad: "Popayán" },
    { nombre: "NELSON CARE CULO", edad: 25, ciudad: "Cali" },
    { nombre: "JOSECITO", edad: 17, ciudad: "Bogotá" },
  ]
  return (

    <div>
      <TarjetaUsuario  nombre="Daniela" edad="23" ciudad="Popayán" />
       <TarjetaUsuario  nombre="john" edad="28" ciudad="Popayán" />
      <Saludo></Saludo>
      <ListaUsuarios usuario={usuario} ></ListaUsuarios>
      <Saludo nombre="maria"></Saludo>
    </div>
  )
}

export default App
