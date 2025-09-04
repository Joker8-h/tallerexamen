import { useEffect, useState } from "react";

//https://pokeapi.co/api/v2/pokemon/ditto
function Api2() {
    const [pokemons, setPokemons] = useState([]);

    useEffect(() => {
        fetch('https://pokeapi.co/api/v2/pokemon?limit=20')
            .then(res => res.json())
            .then(data => {
                setPokemons(data.results);
            });
    }, []);


    return (
        <div>
            <h2 style={{ textAlign: 'center', margin: '24px 0', color: '#fe0808ff' }}>Lista de Pokemones</h2>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px' }}>
                {pokemons.map((pokemon, idx) => (
                    <div key={pokemon.name} style={{ border: '1px solid #e41d1dff', borderRadius: '8px', padding: '16px', width: '180px', textAlign: 'center', background: '#080808ff' }}>
                        <h3 style={{ textTransform: 'capitalize' }}>{pokemon.name}</h3>
                        <img src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${idx + 1}.png`} style={{ width: '96px', height: '96px' }} />
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Api2;