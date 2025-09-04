//https://fakestoreapi.com/products

import { useEffect } from "react";
import { useState } from "react";

    function Api() {
        const [productos, setProductos] = useState([]);
        useEffect(() => {
            llamarapi();
        }, []);

        function llamarapi() {
            fetch("https://fakestoreapi.com/products")
            .then((response) => response.json())
                .then((data) => {
                    setProductos(data);
                })
        }
        return (
            <div>
                <table border={1}>
                    <thead>
                        <tr>
                            <th>titulo</th>
                            <th>precio</th>
                            <th>descripcion</th>
                            <th>imagen</th>
                        </tr>
                    </thead>
                    <tbody>
                        {productos.map((producto) => (
                            <tr   >
                                <td>{producto.title}</td>
                                <td>{producto.price}</td>
                                <td>{producto.description}</td>
                                <td><img src={producto.image}  style={{width: '50px'}} /></td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        )
    }
export default Api