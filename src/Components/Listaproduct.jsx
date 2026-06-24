import { useState } from "react";

// Subcomponente que controla cada cartão individualmente
// 1. RECEBE A PROP: Agora aceita "deletarProduto" vinda do componente pai
function CardProduto({ item, atualizarProduto, deletarProduto }) {
  const [isEditing, setIsEditing] = useState(false);

  // Estados locais para guardar o texto digitado durante a edição
  const [editProduct, setEditProduct] = useState(item.product);
  const [editQuant, setEditQuant] = useState(item.quant);
  const [editValidade, setEditValidade] = useState(item.validade || "");
  
  // O estado agora guarda o Valor Unitário que veio do formulário
  const precoUnitarioInicial = item.total && item.quant ? (item.total / item.quant) : 0;
  const [editPrecoUnitario, setEditPrecoUnitario] = useState(precoUnitarioInicial);

  function lidarComSalvar() {
    const novoValorTotal = Number(editPrecoUnitario) * Number(editQuant);

    atualizarProduto(item.id, { 
      product: editProduct, 
      quant: Number(editQuant),
      validade: editValidade,
      total: novoValorTotal 
    });
    setIsEditing(false); 
  }

  
  function lidarComExclusao() {
    const confirmou = window.confirm(`Tem certeza que deseja excluir o produto "${item.product}"?`);
    if (confirmou && deletarProduto) {
      deletarProduto(item.id);
    }
  }

  const precoUnitarioAtual = item.total && item.quant ? (item.total / item.quant) : 0;

  return (
    <div className="card">
      {isEditing ? (
        <div className="edit-mode">
          <label>Nome do Produto:</label>
          <input 
            type="text" 
            value={editProduct} 
            onChange={(e) => setEditProduct(e.target.value)} 
          />
          
          <label>Quantidade:</label>
          <input 
            type="number" 
            value={editQuant} 
            onChange={(e) => setEditQuant(e.target.value)} 
          />

          <label>Validade:</label>
          <input 
            type="text" 
            value={editValidade} 
            onChange={(e) => setEditValidade(e.target.value)} 
          />

          <label>Preço do Item (R$):</label>
          <input 
            type="number" 
            value={editPrecoUnitario} 
            onChange={(e) => setEditPrecoUnitario(e.target.value)} 
          />

          <button className="btn-save" onClick={lidarComSalvar}>Salvar</button>
          <button className="btn-cancel" onClick={() => setIsEditing(false)} style={{ marginLeft: "8px" }}>
            Cancelar
          </button>
        </div>
      ) : (
       
        <div className="view-mode">
          <h3>Produto: {item.product}</h3>
          <p>Quantidade: {item.quant}</p>
          <p>Validade: {item.validade || "Não informada"}</p>
          
          <p>Preço do Item: R$ {precoUnitarioAtual.toFixed(2).replace('.', ',')}</p>
          <p><strong>Valor Total: R$ {(item.total || 0).toFixed(2).replace('.', ',')}</strong></p>
          
          <div className="actions" style={{ marginTop: "12px", display: "flex", gap: "8px" }}>
            <button className="btn-edit" onClick={() => setIsEditing(true)}>Editar</button>
            
            
            <button 
              className="btn-delete" 
              onClick={lidarComExclusao}
              style={{ backgroundColor: "#dc3545", color: "white", border: "none", padding: "6px 12px", borderRadius: "4px", cursor: "pointer" }}
            >
              Excluir
            </button>
          </div>
        </div>
      )}
    </div>
  );
}


function Listaproduct({ liistar, atualizarProduto, deletarProduto }) {
  return (
    <section className="lista">
      <h2>Produtos Cadastrados</h2>
      {liistar.map((item, index) => (
        <CardProduto 
          key={item.id || index} 
          item={item} 
          atualizarProduto={atualizarProduto} 
          deletarProduto={deletarProduto} 
        />
      ))}
    </section>
  );
}

export default Listaproduct;
