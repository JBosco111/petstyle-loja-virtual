import { useState } from 'react'
import {
  CardContainer,
  CardImagem,
  CardCorpo,
  CardNome,
  CardDescricao,
  CardRodape,
  CardPreco,
  BotaoCarrinho,
} from './styles'

/**
 * CardProduto
 *
 * Props:
 *  - nome        (string)  Nome do produto
 *  - preco       (number)  Preço em reais
 *  - descricao   (string)  Descrição curta
 *  - emoji       (string)  Ícone/emoji do produto (substitui imagem para fins de exercício)
 */
function CardProduto({ nome, preco, descricao, emoji }) {
  const [adicionado, setAdicionado] = useState(false)

  return (
    <CardContainer>
      {/* Área de imagem do produto */}
      <CardImagem aria-hidden="true">{emoji}</CardImagem>

      <CardCorpo>
        {/* Informações do produto */}
        <CardNome>{nome}</CardNome>
        <CardDescricao>{descricao}</CardDescricao>

        <CardRodape>
          <CardPreco>R$ {preco.toFixed(2)}</CardPreco>

          {/* Botão com cor dinâmica via prop adicionado */}
          <BotaoCarrinho
            adicionado={adicionado}
            onClick={() => setAdicionado((prev) => !prev)}
            aria-pressed={adicionado}
          >
            {adicionado ? '✓ Adicionado' : 'Adicionar'}
          </BotaoCarrinho>
        </CardRodape>
      </CardCorpo>
    </CardContainer>
  )
}

export default CardProduto
