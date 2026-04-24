import styled from 'styled-components'
import CardProduto from '../CardProduto'

// ── Dados dos produtos — extraídos do index.html original ──────────────────
const produtos = [
  {
    id: 1,
    nome: 'Caminha Confort',
    preco: 129.90,
    descricao: 'Macia, lavável e disponível em várias cores.',
    emoji: '🛏️',
  },
  {
    id: 2,
    nome: 'Brinquedo Interativo',
    preco: 49.90,
    descricao: 'Estimula a mente e diverte por horas.',
    emoji: '🧸',
  },
  {
    id: 3,
    nome: 'Coleira Premium',
    preco: 69.90,
    descricao: 'Ajustável e com design moderno.',
    emoji: '📿',
  },
  {
    id: 4,
    nome: 'Comedouro Automático',
    preco: 399.90,
    descricao: 'Prática para alimentar seu pet com segurança.',
    emoji: '🍲',
  },
]

// ── Estilos da seção ───────────────────────────────────────────────────────
const SecaoWrapper = styled.section`
  max-width: 1152px;
  margin: 0 auto;
  padding: 3rem 1.5rem;
`

const SecaoTitulo = styled.h3`
  font-size: 24px;
  font-weight: 700;
  color: #111827;
`

const SecaoSubtitulo = styled.p`
  margin-top: 6px;
  font-size: 15px;
  color: #6b7280;
`

const Grid = styled.div`
  margin-top: 1.5rem;
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;

  @media (min-width: 640px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (min-width: 1024px) {
    grid-template-columns: repeat(4, 1fr);
  }
`

function Produtos() {
  return (
    <SecaoWrapper id="produtos">
      <SecaoTitulo>Nossos Produtos</SecaoTitulo>
      <SecaoSubtitulo>Seleção de produtos pensados para conforto e estilo.</SecaoSubtitulo>

      <Grid>
        {produtos.map((produto) => (
          <CardProduto
            key={produto.id}
            nome={produto.nome}
            preco={produto.preco}
            descricao={produto.descricao}
            emoji={produto.emoji}
          />
        ))}
      </Grid>
    </SecaoWrapper>
  )
}

export default Produtos
