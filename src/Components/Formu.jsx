import { useState } from "react";

function Formu({ adicionarproduto }) {
  const [product, setProduct] = useState("");
  const [quant, setQuant] = useState("");
  const [validade, setValidade] = useState(""); 
  const [total, setTotal] = useState(""); 

  function salvarproduto(evento) {
    evento.preventDefault();

    if (!product || !quant || !total) {
      alert("Preencha o nome, a quantidade e o valor do produto!");
      return;
    }

    const valorCalculadoTotal = Number(total) * Number(quant);

    const novoProduto = { 
      product: product, 
      quant: Number(quant),
      validade: validade || "Não informada",
      total: valorCalculadoTotal 
    };

    adicionarproduto(novoProduto);

    setProduct("");
    setQuant("");
    setValidade("");
    setTotal("");
  }

  return (
    <form onSubmit={salvarproduto} className="formulario-cadastro">
      <h2>Cadastrar Novo Produto</h2>

      <input 
        type="text"
        value={product}
        placeholder="Nome do produto"
        onChange={(e) => setProduct(e.target.value)} 
      />

      <input 
        type="number" 
        value={quant}
        placeholder="Quantidade"
        onChange={(e) => setQuant(e.target.value)}
      />

      <input 
        type="text" 
        value={validade}
        placeholder="Validade (ex: 10/10/2030)"
        onChange={(e) => setValidade(e.target.value)}
      />

      <input 
        type="number" 
        value={total}
        placeholder="Preço Unitário (R$)" 
        onChange={(e) => setTotal(e.target.value)}
      />
      
      <button type="submit">Salvar Produto</button>
    </form>
  );
}

export default Formu;
