import styled from 'styled-components'

const depoimentos = [
  { id: 1, texto: '"A caminha é incrível — meu gato dorme o dia todo!"', autor: 'Camila, cliente satisfeita' },
  { id: 2, texto: '"O brinquedo é super resistente. Recomendo!"', autor: 'João, tutor do Thor' },
  { id: 3, texto: '"Atendimento rápido e produto com ótimo acabamento."', autor: 'Ana, apaixonada por pets' },
]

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

const Grid = styled.div`
  margin-top: 1.5rem;
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;

  @media (min-width: 768px) {
    grid-template-columns: repeat(3, 1fr);
  }
`

const DepoimentoCard = styled.blockquote`
  background: #ffffff;
  border-radius: 8px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
  padding: 1.5rem;
`

const DepoimentoTexto = styled.p`
  font-size: 14px;
  color: #374151;
  line-height: 1.6;
  font-style: italic;
`

const DepoimentoAutor = styled.footer`
  margin-top: 1rem;
  font-size: 13px;
  color: #9ca3af;
`

function Depoimentos() {
  return (
    <SecaoWrapper id="depoimentos">
      <SecaoTitulo>O que nossos clientes dizem</SecaoTitulo>
      <Grid>
        {depoimentos.map((d) => (
          <DepoimentoCard key={d.id}>
            <DepoimentoTexto>{d.texto}</DepoimentoTexto>
            <DepoimentoAutor>— {d.autor}</DepoimentoAutor>
          </DepoimentoCard>
        ))}
      </Grid>
    </SecaoWrapper>
  )
}

export default Depoimentos
