// dependencia en useeffect=> usuario va escribir un nombre y muestra el valor del input actualizado
import { useEffect, useState } from "react";
function Dependencias() {
    const [nombre, setNombre] = useState("");
    //useeffect
    useEffect(() => {
        alert("el nombre se actualizo a: " + nombre);
    }, [nombre]); 

    return (
        <div>
            <form>
                <label htmlFor="nombre">Nombre:</label>
                <input id="nombre" type="text" placeholder="escriba su nombre" value={nombre} onChange={e => setNombre(e.target.value)}
                />
            </form>
        </div>
    );
}

export default Dependencias;
