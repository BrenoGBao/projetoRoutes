import {BrowserRouter, Routes,Route} from 'react-router-dom'
import Error from './routes/Error'
import Home from './routes/Home'
import Produto from './routes/Produto'
import Nav from './components/Nav'
import Footer from './components/Footer'
import Cliente from './routes/Cliente'

function App() {
  

  return (
    //habilita a navegação por rotas na aplicação
    <BrowserRouter>

    <Nav/>
    <main>
      {/* Gerencia a exibição dos componentes com base na url */}
      <Routes>
        {/* Rota para chamar o erro */}
        <Route path='*'element={<Error/>}/>

        {/* Rota para chamar o home */}
        <Route path='/' element={<Home/>}/>

        {/* Rota para chamar o produto */}
        <Route path='/produto'element={<Produto/>}/>

        {/* Rota para chamar o cliente */}
        <Route path='/cliente' element={<Cliente/>}/>

      </Routes>
    </main>
    <Footer/>
      
    </BrowserRouter>
  )
}

export default App
