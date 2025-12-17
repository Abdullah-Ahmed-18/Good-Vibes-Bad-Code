import Link from 'next/link';
import { Product } from '../lib/products';

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link href={`/product/${product.id}`} className="group block h-full">
      <div className="h-full bg-black/40 backdrop-blur-md rounded-2xl overflow-hidden border border-white/10 hover:border-purple-500/50 transition-all duration-300 hover:transform hover:-translate-y-1 hover:shadow-2xl hover:shadow-purple-500/20 flex flex-col">
        {/* Image Container with Overlay */}
        <div className="relative h-64 overflow-hidden">
          <img 
            src={product.image} 
            alt={product.name}
            className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60" />
          
          <div className="absolute bottom-4 left-4 right-4 translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
             <div className="inline-block px-3 py-1 mb-2 bg-purple-600/90 rounded-full text-xs font-bold text-white backdrop-blur-sm">
               ABSURD
             </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 flex flex-col flex-grow">
          <h3 className="text-xl font-bold text-white mb-2 group-hover:text-purple-400 transition-colors">
            {product.name}
          </h3>
          <p className="text-gray-400 mb-4 text-sm line-clamp-3 flex-grow">
            {product.description}
          </p>
          
          <div className="flex items-center justify-between mt-auto">
            <span className="text-2xl font-bold text-white">
              ${product.price.toFixed(2)}
            </span>
            <span className="text-sm text-purple-400 group-hover:translate-x-1 transition-transform">
              View Details &rarr;
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
