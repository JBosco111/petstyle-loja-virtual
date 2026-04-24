import styled from 'styled-components'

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
  gap: 2rem;

  @media (min-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
  }
`

const Card = styled.div`
  background: #ffffff;
  border-radius: 8px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
  padding: 1.5rem;
`

const CardTitulo = styled.h4`
  font-size: 15px;
  font-weight: 600;
  color: #111827;
  margin-bottom: 0.75rem;
`

const CardTexto = styled.p`
  font-size: 14px;
  color: #6b7280;
  line-height: 1.7;
`

const Formulario = styled(Card)`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`

const Campo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`

const Label = styled.label`
  font-size: 13px;
  font-weight: 500;
  color: #374151;
`

const Input = styled.input`
  border: 1px solid #e5e7eb;
  border-radius: 6px;
  padding: 8px 12px;
  font-size: 14px;
  color: #111827;
  outline: none;
  transition: border-color 0.2s;

  &:focus {
    border-color: #ec4899;
    box-shadow: 0 0 0 3px rgba(236, 72, 153, 0.15);
  }
`

const Textarea = styled.textarea`
  border: 1px solid #e5e7eb;
  border-radius: 6px;
  padding: 8px 12px;
  font-size: 14px;
  color: #111827;
  outline: none;
  resize: vertical;
  min-height: 100px;
  font-family: inherit;
  transition: border-color 0.2s;

  &:focus {
    border-color: #ec4899;
    box-shadow: 0 0 0 3px rgba(236, 72, 153, 0.15);
  }
`

const BotaoEnviar = styled.button`
  background: #ec4899;
  color: #ffffff;
  border: none;
  border-radius: 6px;
  padding: 10px 20px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  align-self: flex-start;
  transition: background 0.2s;

  &:hover {
    background: #db2777;
  }
`

function Contato() {
  return (
    <SecaoWrapper id="contato">
      <SecaoTitulo>Contato</SecaoTitulo>
      <SecaoSubtitulo>Tem dúvidas? Entre em contato conosco.</SecaoSubtitulo>

      <Grid>
        <Card>
          <CardTitulo>Informações</CardTitulo>
          <CardTexto>
            Email: contato@petstyle.com<br />
            Telefone: (11) 99999-9999
          </CardTexto>
        </Card>

        <Formulario as="form" onSubmit={(e) => e.preventDefault()}>
          <Campo>
            <Label htmlFor="nome">Nome</Label>
            <Input id="nome" type="text" placeholder="Seu nome" />
          </Campo>
          <Campo>
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" placeholder="seu@email.com" />
          </Campo>
          <Campo>
            <Label htmlFor="mensagem">Mensagem</Label>
            <Textarea id="mensagem" placeholder="Escreva sua mensagem..." />
          </Campo>
          <BotaoEnviar type="submit">Enviar mensagem</BotaoEnviar>
        </Formulario>
      </Grid>
    </SecaoWrapper>
  )
}

export default Contato
