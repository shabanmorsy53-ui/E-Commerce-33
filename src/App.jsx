
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import Navber from "./Componants/NavBar/Navber";

import {BrowserRouter, Route, Routes} from 'react-router-dom'
import Shop from './Pages/Shop';
import Cart from './Pages/Cart';
import ShopCategory from './Pages/ShopCategory';
import Product from './Pages/Product';
import Login from './Pages/Login';


function App() {
  return <div>

    <BrowserRouter>
      <Navber/>

      <Routes>
        <Route path='/' element={<Shop/>}/>
        <Route path='/cart' element={<Cart/>}/>
        <Route path='/men' element={<ShopCategory category={'men'}/>}/>  
        <Route path='/wommen' element={<ShopCategory category={'wommen'}/>}/>  
        <Route path='/kids' element={<ShopCategory category={'kids'}/>}/>  
        <Route path='/product' element={<Product/>}/>
        <Route path='/login' element={<Login/>}/>
        <Route path=':productId' element={<Product/>}/>
      </Routes>

    </BrowserRouter>

  </div>;
}

export default App;
