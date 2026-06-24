import { useState } from 'react' 
import Logo from './Components/Logo'
import Cadastro from './Components/Cadastro'
import Formu from './Components/Formu'
import Listaproduct from './Components/Listaproduct'
import './App.css'

function App() {
  const [liistar, setListar] = useState([]);


  function adicionarproduto(novoProduto) {
    const produtoComId = { ...novoProduto, id: Date.now() };
    setListar([...liistar, produtoComId]);
  }


  function editarProdutoNoEstado(id, produtoAtualizado) {
    setListar(
      liistar.map((item) => (item.id === id ? { ...item, ...produtoAtualizado } : item))
    );
  }


  function deletarProdutoNoEstado(idParaDeletar) {
    const novaLista = liistar.filter((item) => item.id !== idParaDeletar);
    setListar(novaLista);
  }

  return (
    <>
       <Logo/>
        <h3>Requisitos</h3>
        <p>O Gerenciamento de estoque deve conter a identificação dos Produtos,Quantidade,valor.</p>

       <Formu adicionarproduto={adicionarproduto} />

     
       <Listaproduct 
          liistar={liistar} 
          atualizarProduto={editarProdutoNoEstado} 
          deletarProduto={deletarProdutoNoEstado} 
       />
    </>
  )
}

export default App
