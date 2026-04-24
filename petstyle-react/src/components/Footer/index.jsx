import styled from 'styled-components'

const FooterWrapper = styled.footer`
  background: #ffffff;
  border-top: 1px solid #e5e7eb;
  margin-top: 3rem;
`

const FooterInner = styled.div`
  max-width: 1152px;
  margin: 0 auto;
  padding: 1.5rem;
  text-align: center;
  font-size: 13px;
  color: #9ca3af;
`

function Footer() {
  return (
    <FooterWrapper>
      <FooterInner>© 2026 Pet&amp;Style — Todos os direitos reservados</FooterInner>
    </FooterWrapper>
  )
}

export default Footer
