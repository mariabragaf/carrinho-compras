import styles from './Carrinho.module.css'

function Carrinho({ itens }) {
  const valorTotal = itens.reduce(
    (acumulador, itemAtual) => acumulador + itemAtual.preco * itemAtual.quantidade,
    0,
  )

  const formatarMoeda = (valor) =>
    valor.toLocaleString('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    })

  return (
    <section className={styles.containerCarrinho}>
      <h2>Resumo do Pedido</h2>

      <div className={styles.listaProdutos}>
        {itens.map((item) => {
          const subtotal = item.preco * item.quantidade

          return (
            <article key={item.id} className={styles.cardItem}>
              <img
                src={item.imagem}
                alt={item.nome}
                className={styles.fotoProduto}
              />

              <div className={styles.infoProduto}>
                <h3>{item.nome}</h3>
                <p>Quantidade: {item.quantidade}</p>
              </div>

              <div className={styles.precoBox}>{formatarMoeda(subtotal)}</div>
            </article>
          )
        })}
      </div>

      <hr className={styles.linhaDivisoria} />

      <div className={styles.totalBox}>
        <h3>Total da Compra:</h3>
        <span className={styles.valorDestaque}>{formatarMoeda(valorTotal)}</span>
      </div>

      <button type="button" className={styles.botaoFinalizar}>
        Finalizar Compra
      </button>
    </section>
  )
}

export default Carrinho