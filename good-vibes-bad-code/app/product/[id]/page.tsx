import Link from 'next/link';
import { notFound } from 'next/navigation';
import { products } from '../../../lib/products';
import CommentSection from '../../../components/CommentSection';

type Props = {
  params: Promise<{ id: string }>;
};

export default async function ProductPage(props: Props) {
  const params = await props.params;
  const product = products.find((p) => p.id === params.id);

  if (!product) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-black text-white selection:bg-pink-500/30">
      <nav className="p-6 border-b border-white/10">
        <div className="max-w-7xl mx-auto">
          <Link href="/" className="text-gray-400 hover:text-white flex items-center gap-2 transition-colors">
            &larr; Back to Marketplace
          </Link>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-tr from-purple-500/20 to-pink-500/20 rounded-3xl blur-2xl group-hover:blur-3xl transition-all duration-500" />
            <div className="relative rounded-3xl overflow-hidden border border-white/10 aspect-square shadow-2xl">
              <img 
                src={product.image} 
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="space-y-8 flex flex-col justify-center">
            <div>
              <div className="inline-block px-3 py-1 mb-4 bg-pink-500/20 border border-pink-500/30 rounded-full text-pink-400 text-xs font-bold tracking-wider">
                EXTREMELY LIMITED STOCK
              </div>
              <h1 className="text-4xl md:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400 mb-4">
                {product.name}
              </h1>
              <p className="text-2xl text-purple-400 font-mono">
                ${product.price.toFixed(2)}
              </p>
            </div>

            <p className="text-lg text-gray-300 leading-relaxed border-l-2 border-purple-500/50 pl-6">
              {product.description}
            </p>

            <div className="flex gap-4">
              <button className="flex-1 bg-white text-black font-bold py-4 rounded-xl hover:bg-gray-200 transition-colors transform hover:scale-[1.02]">
                Add to Cart
              </button>
              <button className="flex-1 border border-white/20 text-white font-bold py-4 rounded-xl hover:bg-white/5 transition-colors">
                Wishlist
              </button>
            </div>
            
            <div className="text-xs text-center text-gray-600">
              * By purchasing this, you agree that you have poor impulse control.
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-16">
          <CommentSection productId={product.id} />
        </div>
      </main>
    </div>
  );
}
