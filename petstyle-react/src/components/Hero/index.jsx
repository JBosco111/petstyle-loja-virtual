import styled from 'styled-components'

const HeroWrapper = styled.section`
  max-width: 1152px;
  margin: 0 auto;
  padding: 3rem 1.5rem;
  display: flex;
  flex-direction: column-reverse;
  align-items: center;
  gap: 2rem;

  @media (min-width: 768px) {
    flex-direction: row;
  }
`

const HeroTexto = styled.div`
  @media (min-width: 768px) {
    width: 50%;
  }
`

const HeroTitulo = styled.h2`
  font-size: clamp(1.75rem, 4vw, 2.5rem);
  font-weight: 800;
  color: #111827;
  line-height: 1.2;
`

const HeroSubtitulo = styled.p`
  margin-top: 1rem;
  font-size: 16px;
  color: #6b7280;
  line-height: 1.6;
`

const HeroAcoes = styled.div`
  margin-top: 1.5rem;
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
`

const BotaoPrimario = styled.a`
  background: #ec4899;
  color: #ffffff;
  border-radius: 6px;
  padding: 12px 22px;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s;

  &:hover {
    background: #db2777;
  }
`

const BotaoSecundario = styled.a`
  border: 2px solid #ec4899;
  color: #ec4899;
  border-radius: 6px;
  padding: 12px 22px;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s, color 0.2s;

  &:hover {
    background: #fdf2f8;
  }
`

const HeroImagem = styled.div`
  @media (min-width: 768px) {
    width: 50%;
  }
  display: flex;
  justify-content: center;
  font-size: 9rem;
  background: #fdf2f8;
  border-radius: 24px;
  padding: 2rem;
`

function Hero() {
  return (
    <HeroWrapper>
      <HeroTexto>
        <HeroTitulo>Estilo e conforto para seu melhor amigo</HeroTitulo>
        <HeroSubtitulo>
          Descubra camas, brinquedos e acessórios com design exclusivo — feitos
          para pets que merecem destaque.
        </HeroSubtitulo>
        <HeroAcoes>
          <BotaoPrimario href="#produtos">Ver produtos</BotaoPrimario>
          <BotaoSecundario href="#contato">Fale conosco</BotaoSecundario>
        </HeroAcoes>
      </HeroTexto>

      <HeroImagem aria-hidden="true">🐶</HeroImagem>
    </HeroWrapper>
  )
}

export default Hero
