import Nombre from "./src/Nombre";
import Lista from "./src/Lista";



function Saludo(){
    const lis = [
        {Lista:"john", Edad:": es mayo de edad"},
        {Lista:"Daniela", Edad:": es mayo de edad"},
        {Lista:"Nelson", Edad:": es mayo de edad"},
        {Lista:"Carlos", Edad:": es menor de edad"}

    ]
    return(
        <div>
            <h1>Hola como estas </h1>
           <Nombre name={"Juanito perez"}></Nombre>
           <Lista list={lis}></Lista>
          
        </div>
    )
}
export default Saludo;