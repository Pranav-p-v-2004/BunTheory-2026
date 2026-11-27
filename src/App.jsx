
import { Route, Routes } from 'react-router-dom'
import './App.css'
import Home from './Pages/Home'
import Menu from './Pages/Menu'
import ProductDetails from './Pages/ProductDetails'
import Cart from './Pages/Cart'
import Checkout from './Pages/Checkout'
import About from './Pages/About'
import Contact from './Pages/Contact'
import PageNotFound from './Pages/PageNotFound'
import Navbar from './Components/Navbar'
import Footer from './Components/Footer'
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';


function App() {

  return (
    <>
    <Navbar />
   <Routes>
    <Route path='/' element = {<Home />} />
    <Route path='/menu' element = {<Menu />} />
     <Route path='/product/:id' element = {<ProductDetails />} />
     <Route path='/cart' element = {<Cart />} />
     <Route path='/chechout' element = {<Checkout />} />
     <Route path='/about' element = {<About />} />
     <Route path='/contact' element = {<Contact />} />
     <Route path='/*' element = {<PageNotFound />} />
     

   </Routes>
   <Footer/>
    </>
  )
}

export default App
