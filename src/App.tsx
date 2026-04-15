import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import Hearder from './layouts/Hearder'
import Home from './layouts/Home'
import ProductList from './product/ProductList'
import ProductInfo from './product/ProductInfo'
import AddProduct from './product/AddProduct'
import SignIn from './users/Signln'


function App() {
   

  return (
    <>
      <section className="appr">
          <BrowserRouter>
            <Hearder  />    
            <Routes>
               <Route path="/" element={<Home />} />
               <Route path="/products" element={<ProductList />} />
               <Route path="/products/:id" element={<ProductInfo />} />
               <Route path="/products/add" element={<AddProduct />} />
               <Route path="/signin" element={<SignIn />} />
               
            </Routes>
          </BrowserRouter>
      </section>

   
    </>
  )
}

export default App
