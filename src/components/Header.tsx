import { Link } from 'react-router-dom';
import { FaShoppingCart, FaUser } from 'react-icons/fa';
import { useAuth } from '../contexts/AuthContext';

const Header = () => {
  const { user, logout } = useAuth();

  return (
    <header className="bg-blue-600 text-white p-4">
      <div className="container mx-auto flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold">Ecommerce</Link>
        <nav className="flex space-x-4 items-center">
          <Link to="/" className="hover:underline">Home</Link>
          <Link to="/products" className="hover:underline">Products</Link>
          <Link to="/cart" className="hover:underline flex items-center">
            <FaShoppingCart className="mr-1" /> Cart
          </Link>
          {user ? (
            <div className="flex items-center space-x-2">
              <FaUser className="mr-1" />
              <span>{user.email}</span>
              <button onClick={logout} className="hover:underline">Logout</button>
            </div>
          ) : (
            <Link to="/login" className="hover:underline">Login</Link>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Header;