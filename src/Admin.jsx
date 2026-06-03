import { useState } from 'react'
import './App.css'
import { Link } from 'react-router-dom'
function Admin({ filmes, setFilmes }) {


function criarFilme(e) {
  e.preventDefault()

  const novoFilme = {
    nome,
    descricao
  }

  setFilmes([...filmes, novoFilme])
  setNome('')
  setDescricao('')
}

const [nome, setNome] = useState('')
const [descricao, setDescricao] = useState('')

const [mostrar, setMostrar] =
useState(false)


const [editando, setEditando] = useState(null)

function editarFilme(index) {
  setNome(filmes[index].nome)
  setDescricao(filmes[index].descricao)

  setEditando(index)
}

  function atualizarFilme(e) {
  e.preventDefault()

  const copia = [...filmes]

  copia[editando] = {
    ...copia[editando],
    nome,
    descricao
  }

  setFilmes(copia)

  setEditando(null)

  setNome('')
  setDescricao('')
}

function excluirFilme(index) {
  const novaLista = filmes.filter(
    (_, i) => i !== index
  )

  setFilmes(novaLista)
}

return (
<>

<Link
to="/"
className='botao-principal'>
Página inicial
</Link>

<h1 className="topoh1"> Área administrativa </h1>

<div>
    <h2 className='w_style'> Cadastro de filmes </h2>

<form
  onSubmit={
    editando !== null
      ? atualizarFilme
      : criarFilme
  }
>

<input type="text" placeholder="Nome do filme"
value={nome} className='campos' onChange={(e) => setNome(e.target.value)}
/>

<textarea
placeholder="Descrição" value={descricao} className='campos'
onChange={(e) => setDescricao(e.target.value)}
/>

<button
  className='botao-admin-enviar'
  type="submit"
>
  {editando !== null
    ? 'Atualizar'
    : 'Cadastrar'}
</button>

</form>
</div>

<div>

<button className='botao-admin'onClick={() => setMostrar(!mostrar)}>
Listar filmes
</button>

</div>

{mostrar &&
  filmes.map((filme, index) => (
    <div key={index}>
      <h3>{filme.nome}</h3>
      <p>{filme.descricao}</p>

      <button
        onClick={() => editarFilme(index)}
      >
        Editar
      </button>

      <button
  onClick={() => excluirFilme(index)}
>
  Excluir

</button>
    </div>
    
  ))

}

</>
)
}


export default Admin
