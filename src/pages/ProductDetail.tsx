import { useParams } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { useCart } from '../contexts/CartContext';

interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  description: string;
}

const ProductDetail = () => {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const { dispatch } = useCart();

  useEffect(() => {
    // Mock data
    const mockProduct: Product = {
      id: parseInt(id || '1'),
      name: 'Product ' + id,
      price: 10 * parseInt(id || '1'),
      image: 'https://via.placeholder.com/300',
      description: 'This is a great product.',
    };
    setProduct(mockProduct);
  }, [id]);

  const addToCart = () => {
    if (product) {
      dispatch({ type: 'ADD_ITEM', payload: product });
      alert('Added to cart!');
    }
  };

  if (!product) return <div>Loading...</div>;

  return (
    <div className="container mx-auto p-4">
      <div className="flex flex-col md:flex-row">
        <img src={product.image} alt={product.name} className="w-full md:w-1/2 h-96 object-cover mb-4" />
        <div className="md:ml-8">
          <h1 className="text-3xl font-bold mb-4">{product.name}</h1>
          <p className="text-gray-600 mb-4">${product.price}</p>
          <p className="mb-4">{product.description}</p>
          <button onClick={addToCart} className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700">
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;