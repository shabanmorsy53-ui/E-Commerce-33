
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import Navber from "./Componants/NavBar/Navber";

import {BrowserRouter, Route, Routes} from 'react-router-dom'
import Shop from './Pages/Shop';
import Cart from './Pages/Cart';
import ShopCategory from './Pages/ShopCategory';
import Product from './Pages/Product';
import Login from './Pages/Login';

import bannerMen from './assets/banner.jpg';
import bannerWommen from './assets/women_banner.avif';
import bannerKids from './assets/kids_banner.jpg';


function App() {
  return <div>

    <BrowserRouter>
      <Navber/>

      <Routes>
        <Route path='/' element={<Shop/>}/>
        <Route path='/cart' element={<Cart/>}/>
        <Route path='/men' element={<ShopCategory banner={bannerMen} category={'men'}/>}/>  
        <Route path='/wommen' element={<ShopCategory banner={bannerWommen} category={'women'}/>}/>  
        <Route path='/kids' element={<ShopCategory banner={bannerKids} category={'kid'}/>}/>  
        <Route path='/product' element={<Product/>}/>
        <Route path='/login' element={<Login/>}/>
        <Route path=':productId' element={<Product/>}/>
      </Routes>

    </BrowserRouter>

  </div>;
}

export default App;
