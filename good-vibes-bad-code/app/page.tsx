import Link from 'next/link';
import { products } from '../lib/products';
import ProductCard from '../components/ProductCard';
import Header from '../components/Header';

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white selection:bg-purple-500/30">
      <Header />

      <div className="max-w-7xl mx-auto px-4 md:px-8 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>

      <footer className="border-t border-white/10 py-8 text-center text-gray-500 text-sm">
        <p>&copy; {new Date().getFullYear()} Good Vibes Bad Code Inc. No refunds. No logic.</p>
      </footer>
    </div>
  );
}