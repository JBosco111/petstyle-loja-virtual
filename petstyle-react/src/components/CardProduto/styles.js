import styled from 'styled-components'

export const CardContainer = styled.article`
  background: #ffffff;
  border-radius: 8px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  transition: box-shadow 0.2s, transform 0.2s;

  &:hover {
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.12);
    transform: translateY(-2px);
  }
`

export const CardImagem = styled.div`
  width: 100%;
  height: 160px;
  background: #f3f4f6;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 4rem;
  overflow: hidden;
`

export const CardCorpo = styled.div`
  padding: 1rem;
  display: flex;
  flex-direction: column;
  flex: 1;
`

export const CardNome = styled.h4`
  font-size: 15px;
  font-weight: 600;
  color: #111827;
  margin: 0 0 6px 0;
`

export const CardDescricao = styled.p`
  font-size: 13px;
  color: #6b7280;
  margin: 0 0 1rem 0;
  line-height: 1.5;
  flex: 1;
`

export const CardRodape = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: auto;
`

export const CardPreco = styled.span`
  font-size: 16px;
  font-weight: 700;
  color: #fb923c;
`

// =====================================================
// Botão com estilização dinâmica baseada na prop adicionado
// adicionado = false → cinza (#6c757d)
// adicionado = true  → verde (#198754)
// =====================================================
export const BotaoCarrinho = styled.button`
  border: none;
  border-radius: 6px;
  padding: 6px 14px;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  color: #ffffff;
  transition: background 0.25s, transform 0.1s;

  background: ${({ adicionado }) => (adicionado ? '#198754' : '#6c757d')};

  &:hover {
    background: ${({ adicionado }) => (adicionado ? '#146c43' : '#5c636a')};
  }

  &:active {
    transform: scale(0.96);
  }
`
