
function Lista({list}){

    return(
        <div>
            {list.map((m)=>(
                <p>{m.Lista}{m.Edad}</p>
            ))}
        </div>
    )
}
export default Lista;