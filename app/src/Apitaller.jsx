
// https://randomuser.me/api/?results=10

// Importa React y los hooks useEffect y useState
import React, { useEffect, useState } from "react";
import "./Apitaller.css";

function Apitaller() {

    const [usuarios, setUsuarios] = useState([]);


    useEffect(() => {

        fetch('https://randomuser.me/api/?results=10')
            .then(res => res.json())
            .then(data => setUsuarios(data.results));
    }, []);


    return (
        <div>

            <h1>Lista de usuarios</h1>

            <div className="tarjetas-grid">
                {usuarios.map((persona) => (

                    <div className="tarjeta-usuario" >

                        <img src={persona.picture.large} className="tarjeta-avatar" />

                        <div className="tarjeta-info">

                            <div className="tarjeta-nombre">{persona.name.title} {persona.name.first} {persona.name.last}</div>

                            <div className="tarjeta-email">{persona.email}</div>

                            <div className="tarjeta-pais">{persona.location.country}</div>

                            <div className="tarjeta-telefono">{persona.phone}</div>
                            
                            <div className="tarjeta-edad">Edad: {persona.dob.age} años</div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Apitaller;