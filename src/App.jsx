import { Route , Routes } from 'react-router-dom'
import 'bootstrap/dist/css/bootstrap.min.css'
import './App.css'
import Home from './Pages/Home'
import About from './Pages/About'
import Navbar from './Components/Navbar'
import ProductDetail from './Pages/ProductDetail'

function App() {


  return (
    <>
    <Navbar/>
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/about' element={<About/>}/>
      <Route path='/product/:id' element={<ProductDetail/>}/>
    </Routes>
    </>
  )
}

export default App
