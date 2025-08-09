import { useState } from 'react';
import { FiMenu, FiX, FiSearch, FiUser, FiShoppingCart } from 'react-icons/fi';

// Define a type for your product data
type Product = {
  id: number;
  name: string;
  category: string;
  price: string;
  imageUrl: string;
};

// Sample product data
const products: Product[] = [
  { id: 1, name: 'Classic Denim Jacket', category: 'Jackets', price: '$79.99', imageUrl: 'https://images.unsplash.com/photo-1543087902-1ac23c18c526?w=500&q=80' },
  { id: 2, name: 'Organic Cotton Tee', category: 'T-Shirts', price: '$24.99', imageUrl: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=500&q=80' },
  { id: 3, name: 'Slim-Fit Chinos', category: 'Pants', price: '$49.99', imageUrl: 'https://images.unsplash.com/photo-1602293589922-2542a0f4935b?w=500&q=80' },
  { id: 4, name: 'Leather Ankle Boots', category: 'Shoes', price: '$129.99', imageUrl: 'https://images.unsplash.com/photo-1603808033192-082d6919d3e1?w=500&q=80' },
  { id: 5, name: 'Minimalist Watch', category: 'Accessories', price: '$199.99', imageUrl: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=80' },
  { id: 6, name: 'Cozy Wool Scarf', category: 'Accessories', price: '$39.99', imageUrl: 'https://images.unsplash.com/photo-1575428652377-a2d80e2277fc?w=500&q=80' },
  { id: 7, name: 'Summer Linen Shirt', category: 'Shirts', price: '$59.99', imageUrl: 'https://images.unsplash.com/photo-1621072156002-e2fccdc0b176?w=500&q=80' },
  { id: 8, name: 'Stylish Sunglasses', category: 'Accessories', price: '$89.99', imageUrl: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500&q=80' },
];

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="font-sans">
      {/* Header & Navbar */}
      <header className="bg-white shadow-md sticky top-0 z-50">
        <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
          <a href="#" className="text-2xl font-bold text-gray-800">VOGUE</a>
          
          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-6">
            <a href="#" className="text-gray-600 hover:text-gray-900">Men</a>
            <a href="#" className="text-gray-600 hover:text-gray-900">Women</a>
            <a href="#" className="text-gray-600 hover:text-gray-900">Collections</a>
            <a href="#" className="text-gray-600 hover:text-gray-900">Sale</a>
          </div>

          <div className="hidden md:flex items-center space-x-5">
            <button className="text-gray-600 hover:text-gray-900"><FiSearch size={22} /></button>
            <button className="text-gray-600 hover:text-gray-900"><FiUser size={22} /></button>
            <button className="relative text-gray-600 hover:text-gray-900">
              <FiShoppingCart size={22} />
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">3</span>
            </button>
          </div>
          
          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
            </button>
          </div>
        </nav>
        
        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white px-6 pb-4 space-y-2">
            <a href="#" className="block text-gray-600 hover:text-gray-900">Men</a>
            <a href="#" className="block text-gray-600 hover:text-gray-900">Women</a>
            <a href="#" className="block text-gray-600 hover:text-gray-900">Collections</a>
            <a href="#" className="block text-gray-600 hover:text-gray-900">Sale</a>
             <div className="flex items-center space-x-5 pt-4 border-t">
              <button className="text-gray-600 hover:text-gray-900"><FiSearch size={22} /></button>
              <button className="text-gray-600 hover:text-gray-900"><FiUser size={22} /></button>
              <button className="relative text-gray-600 hover:text-gray-900">
                <FiShoppingCart size={22} />
              </button>
            </div>
          </div>
        )}
      </header>

      <main>
        {/* Hero Section */}
        <section className="bg-cover bg-center h-[60vh] text-white flex items-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=2070')" }}>
          <div className="container mx-auto px-6 text-center">
            <h1 className="text-4xl md:text-6xl font-bold drop-shadow-lg">New Season Arrivals</h1>
            <p className="text-lg md:text-xl mt-4 mb-8 drop-shadow-md">Check out all the new trends</p>
            <a href="#" className="bg-white text-gray-900 font-bold py-3 px-8 rounded-full hover:bg-gray-200 transition duration-300">Shop Now</a>
          </div>
        </section>

        {/* Featured Products Section */}
        <section className="py-16">
          <div className="container mx-auto px-6">
            <h2 className="text-3xl font-bold text-center mb-10">Featured Products</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
              {products.map((product) => (
                <div key={product.id} className="bg-white rounded-lg shadow-lg overflow-hidden group">
                  <div className="relative">
                    <img src={product.imageUrl} alt={product.name} className="w-full h-64 object-cover" />
                    <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <button className="text-white bg-transparent border border-white py-2 px-6 rounded-full hover:bg-white hover:text-black transition">Quick View</button>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-lg font-semibold text-gray-800">{product.name}</h3>
                    <p className="text-gray-500 mt-1">{product.category}</p>
                    <p className="text-xl font-bold text-gray-900 mt-2">{product.price}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-12">
        <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4">VOGUE</h3>
            <p className="text-gray-400">Your one-stop shop for modern and stylish clothing.</p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Shop</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-400 hover:text-white">Men</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white">Women</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white">Collections</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Support</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-400 hover:text-white">Contact Us</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white">FAQ</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white">Shipping</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Stay Connected</h4>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-white">Facebook</a>
              <a href="#" className="text-gray-400 hover:text-white">Instagram</a>
              <a href="#" className="text-gray-400 hover:text-white">Twitter</a>
            </div>
          </div>
        </div>
        <div className="container mx-auto px-6 mt-8 border-t border-gray-700 pt-6 text-center text-gray-500">
          <p>&copy; {new Date().getFullYear()} Vogue. All Rights Reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;