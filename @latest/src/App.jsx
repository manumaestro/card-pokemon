import Card from './components/Card'
import './App.css'

import ponyta from './ponyta.png'
import charmander from './charmander.png'
import squirtle from './squirtle.png'
import bulbasaur from './bulbasaur.png'

function App() {
  const Pokemons = [
    { id: 1, nome: "Ponyta", tipo: "Fogo", imagem: ponyta },
    { id: 2, nome: "Charmander", tipo: "Fogo", imagem: charmander },
    { id: 3, nome: "Squirtle", tipo: "Água", imagem: squirtle },
    { id: 4, nome: "Bulbasaur", tipo: "Planta", imagem: bulbasaur },
  ]

  return (
    <div className="container">
      <h1>✨ Pokédex da Manu 💖</h1>

      <div className="cards">
        {Pokemons.map((pokemon) => (
          <Card key={pokemon.id} {...pokemon} />
        ))}
      </div>
    </div>
  )
}

export default App