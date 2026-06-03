import './App.css';
import Carrinho from './Carrinho';
import Admin from './Admin'
import aifilme from './assets/ai_filme.jpg';
import fightC from './assets/fightclub.jpg';
import central from './assets/centralb.jpg';
import battleafter from './assets/battle.jpg';
import parasita from './assets/parasita.jpg';
import split from './assets/split.jpg';
import johnWick from './assets/john_wick.jpg';
import dontLookUp from './assets/dontlookup.jpg';
import departed from './assets/departed.jpg';
import luther from './assets/luther.jpg';
import redeOdio from './assets/redeodio.jpg';
import aindaEstouAqui from './assets/aindaestouaqui.jpg';
import { useState } from 'react'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';

function App() {

  const [carrinho, setCarrinho] = useState([])

  function adicionarCarrinho(nomeFilme) {
  setCarrinho([
    ...carrinho,
    nomeFilme
  ])
}

const noticia = [
{
  titulo: "Clássico dos anos 80 de volta aos cinemas",
  texto: "Top Gun, clássico dos anos 80 estrelando Tom Cruise, está de volta aos cinemas! Confira detalhes em: ",
  link: "https://www.cnnbrasil.com.br/entretenimento/top-gun-ases-indomaveis-retorna-aos-cinemas-40-anos-apos-o-lancamento/"
},

{
    titulo: "Steven Spielberg revela ressalvas com uso de IA em produções cinematográficas",
    texto: "O cineasta Steven Spielberg, 79, falou em entrevista sua opinião sobre o uso de IA na produção de filmes. O diretor de Jurassic Park, Tubarão e outros clássicos divulgou seu novo filme de ficção científica, Dia D, que estreia no dia 11 de junho.",
    link: "https://www.cnnbrasil.com.br/entretenimento/steven-spielberg-revela-ressalvas-com-uso-de-ia-na-producao-cinematografica/"
    
},
{
titulo: "Universidade de Alagoas cria streaming gratuito dedicado ao cinema brasileiro",
texto: "Em projeto pioneiro, estudantes viram a necessidade da valorização do cinema nacional e desenvolveram streaming que se tornou programa do Governo Federal",
link: "https://g1.globo.com/al/alagoas/noticia/2026/05/29/tela-brasil-governo-lanca-streaming-gratuito-com-mais-de-500-filmes-nacionais.ghtml"
}
]
const [filmes, setFilmes] =  useState([
  {
    nome: "Uma Batalha Após a Outra",
    imagem: battleafter,
    descricao: "Um confronto intenso onde escolhas moldam destinos."
  },
  {
    nome: "Central do Brasil",
    imagem: central,
    descricao: "Clássico do cinema nacional mostra uma jornada emocionante pelo Brasil."
  },
  {
    nome: "Clube da Luta",
    imagem: fightC,
    descricao: "Um homem entediado encontra propósito de vida em um clube secreto."
  },
  {
    nome: "Parasita",
    imagem: parasita,
    descricao: "Uma família se infiltra na vida de ricos em um jogo social perigoso."
  },
  {
    nome: "Fragmentado",
    imagem: split,
    descricao: "Um homem com múltiplas personalidades revela ser uma pessoa sombria."
  },
  {
    nome: "John Wick",
    imagem: johnWick,
    descricao: "Um assassino lendário volta à ativa em busca de vingança."
  },
  {
    nome: "Não Olhe para Cima",
    imagem: dontLookUp,
    descricao: "Cientistas tentam alertar o mundo sobre uma ameaça ignorada por todos."
  },
  {
    nome: "Os Infiltrados",
    imagem: departed,
    descricao: "Policial e criminoso vivem vidas duplas em um jogo mortal."
  },
  {
    nome: "Luther",
    imagem: luther,
    descricao: "Um detetive brilhante enfrenta um serial killer em um jogo psicológico."
  },
  {
    nome: "Rede de Ódio",
    imagem: redeOdio,
    descricao: "A ascensão de um jovem em meio à manipulação e ao extremismo digital."
  },
  {
    nome: "Ainda Estou Aqui",
    imagem: aindaEstouAqui,
    descricao: "Uma história sensível sobre os horrores da ditadura militar."
  },
  {
    nome: "AI",
    imagem: aifilme,
    descricao: "Um robô criança busca entender o amor em um mundo humano complexo."
  }
]);

return (
      <BrowserRouter>
      <Routes>

<Route
path="/"
element={
<>  
      <h1 className='topoh1'> Locadora Newton Loc </h1>

  <Link
to="/admin"
className="botao-principal"
>
Página do administrador
</Link>

<Link
to="/carrinho"
className='botao-principal'>
Carrinho

</Link>

  <div className='container'>
    {filmes.map((filme) => (
      <div className ='card' key={filme.nome}>

<h2 className='titulo-filme'>
{filme.nome} </h2>

        <img 
          src={filme.imagem}
          alt={filme.nome}
          width="250"
          className = "cardimg"
        />

        <p className='desc'>{filme.descricao}</p>

    <button className='botao-carrinho'
    onClick={() => adicionarCarrinho(filme)}>
    Adicionar ao carrinho
  </button>

      </div>
      
    ))}
 
    </div>

    <h2 className="w_style"> Notícias </h2>
    <section className="noticias">

            {noticia.map((noticias) => (
    <div key={noticias.titulo}>
  
  <p className='noticia-titulo'>
    {noticias.titulo}
  </p>
  

  <p className='w_style'>
    {noticias.texto}
  </p>

        <a
      href={noticias.link}
      target="_blank"
      rel="noreferrer"
    >
      Confira a notícia completa aqui
    </a>
    </div>
    
            ))}
    
    </section>    
</>
}
/>
<Route
path="/admin"
element={
<Admin
filmes={filmes}
setFilmes={setFilmes}
/>
}
/>

<Route
  path="/carrinho"
  element={
    <Carrinho
      carrinho={carrinho}
      setCarrinho={setCarrinho}
    />
  }
/>

</Routes>

</BrowserRouter>

);
}

export default App
