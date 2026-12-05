
import { useContext } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { ShopContext } from './context/ShopContext.js';
import Home from './pages/Home';
import Collection from './pages/Collection';
import About from './pages/About';
import Contact from './pages/Contact';
import Product from './pages/Product';
import Cart from './pages/Cart';
import Login from './pages/Login';
import Orders from './pages/Orders';
import PlaceOrder from './pages/PlaceOrder';
import Receipt from './pages/Receipt';
import Wishlist from './pages/Wishlist';
import Support from './pages/Support';
import ChatBot from './components/ChatBot';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import FitCheck from './pages/FitCheck';
import CreateDesign from './pages/CreateDesign';

const App = () => {
  const { user } = useContext(ShopContext);
  const location = useLocation();

  if (location.pathname === '/login') {
    return (
      <div className='min-h-screen bg-slate-50 px-4 sm:px-[5vw] md:px-[7vw] lg:px-[9vw]'>
        {user.isLoggedIn ? <Navigate to='/' replace /> : <Login />}
      </div>
    );
  }

  if (!user.isLoggedIn) {
    return <Navigate to='/login' replace state={{ from: location }} />;
  }

  return (
    <div className='min-h-screen bg-slate-50 px-4 sm:px-[5vw] md:px-[7vw] lg:px-[9vw]'>
      <Navbar />

      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/collection' element={<Collection />} />
        <Route path='/about' element={<About />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/product/:productId' element={<Product />} />
        <Route path='/cart' element={<Cart />} />
        <Route path='/place-orders' element={<PlaceOrder />} />
        <Route path='/orders' element={<Orders />} />
        <Route path='/wishlist' element={<Wishlist />} />
        <Route path='/support' element={<Support />} />
        <Route path='/receipt' element={<Receipt />} />
        <Route path='/fit-check' element={<FitCheck />} />
        <Route path='/create-design' element={<CreateDesign />} />
        <Route path='*' element={<Navigate to='/' replace />} />
      </Routes>

      <Footer />
      <ChatBot />
    </div>
  );
};

export default App;