import './App.css'
import { Link } from 'react-router-dom'

function Carrinho({ carrinho, setCarrinho }) {

  function limparCarrinho() {
    setCarrinho([])
  }

  return (
    <>
      <h1 className='topoh1'>Carrinho</h1>

  <div className="carrinho-container">

    <Link
      to="/"
      className='botao-carrinho'
    >
      Página inicial
    </Link>
</div>

 {carrinho.length > 0 ? (
  <>
    {carrinho.map((item, index) => (
      <div key={index}>
        <h3>{item.nome}</h3>
        <p>{item.descricao}</p>
      </div>
    ))}

    <p>Total de itens: {carrinho.length}</p>

    <button
      className='botao-principal'
      onClick={limparCarrinho}
    >
      Limpar carrinho
    </button>
  </>
) : (
  <p>Carrinho vazio</p>
)}
</>
  )
}


export default Carrinho