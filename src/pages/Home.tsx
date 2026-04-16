import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="container mx-auto p-4">
      <h1 className="text-4xl font-bold text-center mb-8">Welcome to Ecommerce</h1>
      <div className="text-center">
        <Link to="/products" className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700">
          Shop Now
        </Link>
      </div>
    </div>
  );
};

export default Home;