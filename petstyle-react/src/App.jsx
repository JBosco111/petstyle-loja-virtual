import GlobalStyle from './styles/GlobalStyle'
import Header from './components/Header'
import Hero from './components/Hero'
import Produtos from './components/Produtos'
import Depoimentos from './components/Depoimentos'
import Contato from './components/Contato'
import Footer from './components/Footer'

function App() {
  return (
    <>
      <GlobalStyle />
      <Header />
      <main>
        <Hero />
        <Produtos />
        <Depoimentos />
        <Contato />
      </main>
      <Footer />
    </>
  )
}

export default App
