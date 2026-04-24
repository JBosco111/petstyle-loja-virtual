import styled from 'styled-components'

const HeaderWrapper = styled.header`
  background: #ffffff;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
  position: sticky;
  top: 0;
  z-index: 100;
`

const HeaderInner = styled.div`
  max-width: 1152px;
  margin: 0 auto;
  padding: 1rem 1.5rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
`

const Logo = styled.a`
  display: flex;
  align-items: center;
  gap: 10px;
`

const LogoEmoji = styled.span`
  font-size: 2rem;
  line-height: 1;
`

const LogoTexto = styled.div`
  h1 {
    font-size: 16px;
    font-weight: 700;
    color: #111827;
    line-height: 1.2;
  }
  p {
    font-size: 11px;
    color: #6b7280;
  }
`

const Nav = styled.nav`
  display: flex;
  align-items: center;
  gap: 1.5rem;

  a {
    font-size: 14px;
    color: #374151;
    transition: color 0.15s;

    &:hover {
      color: #2563eb;
    }
  }
`

const BotaoComprar = styled.button`
  background: #2563eb;
  color: #ffffff;
  border: none;
  border-radius: 6px;
  padding: 8px 18px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s;

  &:hover {
    background: #1d4ed8;
  }
`

function Header() {
  return (
    <HeaderWrapper>
      <HeaderInner>
        <Logo href="#">
          <LogoEmoji>🐾</LogoEmoji>
          <LogoTexto>
            <h1>Pet&amp;Style</h1>
            <p>Produtos com estilo para seu pet</p>
          </LogoTexto>
        </Logo>

        <Nav>
          <a href="#produtos">Produtos</a>
          <a href="#depoimentos">Depoimentos</a>
          <a href="#contato">Contato</a>
          <BotaoComprar>Comprar</BotaoComprar>
        </Nav>
      </HeaderInner>
    </HeaderWrapper>
  )
}

export default Header
