import {BrowserRouter,Routes,Route,Navigate,} from "react-router-dom";
import {useState,useEffect,} from "react";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Cart from "./pages/Cart";
import Orders from "./pages/Orders";
import Navbar from "./components/Navbar";
import ProductDetails from "./pages/ProductDetails";

function App() {
  const [user, setUser] = useState(null);
  useEffect(() => {
    const storedUser = JSON.parse(
      localStorage.getItem("user")
    );
    if (storedUser) {setUser(storedUser);}
  }, []);

  return (
    <BrowserRouter>
      {user && <Navbar />}
      <Routes>
        <Route path="/" element={ user ? <Home /> : <Navigate to="/login" />} />
        <Route path="/login" element={!user? <Login setUser={setUser} />: <Navigate to="/" /> }/>
        <Route path="/register" element={!user ? <Register setUser={setUser} /> : <Navigate to="/" /> } />
        <Route path="/cart" element={user? <Cart />: <Navigate to="/login" /> } />
        <Route path="/orders" element={user ? <Orders />: <Navigate to="/login" /> } />
        <Route path="/product"element={user ? <ProductDetails /> : <Navigate to="/login" /> }/>
      </Routes>
    </BrowserRouter>
  );
}
export default App;