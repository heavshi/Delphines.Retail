import logo from './logo.svg';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import Signup from './components/Signup';
import Signin from './components/Signin';
import Addproducts from './components/Addproducts';
import Getproducts from './components/Getproducts';
import Mpesapayment from './components/Mpesapayment';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import { CartProvider } from './components/CartContent';





// import react router-dom
import { BrowserRouter,Router,Route,Link, Routes } from 'react-router-dom';
import Cart from './components/Cart';
function App() {
  return (
    <CartProvider>     
    <BrowserRouter>

    <div className="App">
     <Navbar/>
      {/* include the navigation links  */}
      <nav className='m-4'>
        {/* <Link to="/Signup" className='btn btn-outline-secondary mx-2 text-'>Signup</Link>
        <Link to="/Signin" className='btn btn-outline-secondary mx-2'>Signin</Link>
        <Link to="/Addproducts" className='btn btn-outline-secondary mx-2'>Add products</Link>
        <Link to="/" className='btn btn-outline-secondary mx-2'>Get products</Link>
         */}
        {/* <Link to="/Footer" className='btn btn-outline-secondary mx-2'>Footer</Link>
         */}
      </nav>
      <Routes>
        <Route path='/Signup'element={<Signup/>}/>
        <Route path='/Signin'element={<Signin/>}/>
        <Route path='/Addproducts'element={<Addproducts/>}/>
        <Route path='/'element={<Getproducts/>}/>
        <Route path='/makepayment'element={<Mpesapayment/>}/>
        {/* <Route path='/passwordchecker'element={<PasswordStrengthChecker/>}/> */}
        {/* <Route path='/Footer'element={<Footer/>}/> */}
        <Route path='/cart' element={<Cart />} /> {/* Add Cart route */}

      </Routes>
    </div>
    </BrowserRouter>
    </CartProvider>
  );
}

export default App;
