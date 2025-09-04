import { useEffect } from "react";

function Alerta() {
    //useeffect
    useEffect(() => {
        mostrarAlerta();
     } ,[]); //El arreglo vacio hace que se ejecute una sola vez al montar el componente
     const mostrarAlerta = () => {
        alert("hola estoy trabajando useefect");
     }
  return (
    
    <div >
        <h1 >hola estoy trabajando useefect</h1>
    </div>
  );
}
export default Alerta