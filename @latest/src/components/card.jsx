import './Card.css'

function Card({ nome, tipo, imagem }) {
  return (
    <div className="card">
      <img src={imagem} alt={nome} />
      <h2>{nome}</h2>
      <p>{tipo}</p>
    </div>
  )
}

export default Card