# Pet&Style — Refatoração com Styled Components

Refatoração do projeto [petstyle-loja-virtual](https://github.com/JBosco111/petstyle-loja-virtual) de HTML + Tailwind CSS para **React + Styled Components**, atendendo os requisitos do exercício de CSS-in-JS.

---

## Como rodar

```cmd
npm install
npm run dev
```

---

## O que foi feito

### Antes (projeto original)
- HTML puro com classes Tailwind CSS
- Sem componentização
- Estilos no arquivo HTML como atributos `class`

### Depois (esta refatoração)
- Aplicação React com Vite
- Estilos migrados para **Styled Components** (CSS-in-JS)
- Cada componente tem seu próprio arquivo `styles.js`

---

## Estrutura de pastas

```
src/
├── components/
│   ├── CardProduto/
│   │   ├── index.jsx     ← lógica do componente
│   │   └── styles.js     ← estilos com styled-components
│   ├── Header/
│   │   └── index.jsx
│   ├── Hero/
│   │   └── index.jsx
│   ├── Produtos/
│   │   └── index.jsx
│   ├── Depoimentos/
│   │   └── index.jsx
│   ├── Contato/
│   │   └── index.jsx
│   └── Footer/
│       └── index.jsx
├── styles/
│   └── GlobalStyle.js    ← createGlobalStyle para reset global
├── App.jsx
└── main.jsx
```

---

## Conceitos aplicados

### 1. CSS-in-JS com template literals
```js
const CardNome = styled.h4`
  font-size: 15px;
  font-weight: 600;
  color: #111827;
`
```

### 2. Estilização dinâmica com props
O `BotaoCarrinho` recebe a prop `adicionado` e muda de cor:

```js
export const BotaoCarrinho = styled.button`
  background: ${({ adicionado }) => (adicionado ? '#198754' : '#6c757d')};

  &:hover {
    background: ${({ adicionado }) => (adicionado ? '#146c43' : '#5c636a')};
  }
`
```

- `adicionado = false` → cinza `#6c757d`
- `adicionado = true`  → verde `#198754`

### 3. Estado no componente
```jsx
const [adicionado, setAdicionado] = useState(false)

<BotaoCarrinho
  adicionado={adicionado}
  onClick={() => setAdicionado(prev => !prev)}
>
  {adicionado ? '✓ Adicionado' : 'Adicionar'}
</BotaoCarrinho>
```

### 4. createGlobalStyle
Reset e estilos globais sem arquivo CSS externo:
```js
import { createGlobalStyle } from 'styled-components'

const GlobalStyle = createGlobalStyle`
  *, *::before, *::after { box-sizing: border-box; }
  body { font-family: ...; background: #f9fafb; }
`
```

---

## Cores da marca (mantidas do projeto original)

| Nome          | Hex       | Uso                     |
|---------------|-----------|-------------------------|
| brand-blue    | `#2563EB` | Header, botão "Comprar" |
| brand-orange  | `#FB923C` | Preço dos produtos      |
| brand-pink    | `#EC4899` | Hero, botões de ação    |
| verde sucesso | `#198754` | Botão após adicionar    |
| cinza neutro  | `#6c757d` | Botão antes de adicionar|
