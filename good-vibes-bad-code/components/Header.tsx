import Link from 'next/link';

interface HeaderProps {
    title?: React.ReactNode;
    description?: React.ReactNode;
    showHomeLink?: boolean;
}

export default function Header({ 
    title = (
        <>
            Good Vibes <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">Bad Products</span>
        </>
    ),
    description = "The world's premier marketplace for things you definitely don't need but absolutely must have. Now featuring a dangerously vulnerable comment section.",
    showHomeLink = false
}: HeaderProps) {
  return (
    <div className="relative p-8 md:p-12 lg:p-20 overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-purple-900/40 via-black to-black z-0 pointer-events-none" />
      
      {showHomeLink && (
        <div className="absolute top-6 left-0 right-0 z-20 flex justify-center md:justify-start md:left-8">
            <Link href="/" className="px-4 py-2 text-sm text-gray-400 hover:text-white bg-white/5 rounded-full backdrop-blur-sm border border-white/10 transition-colors">
                &larr; Back to Marketplace
            </Link>
        </div>
      )}

      <div className="relative z-10 max-w-5xl mx-auto text-center space-y-6">
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-b from-white to-gray-500">
          {title}
        </h1>
        <p className="text-xl text-gray-400 max-w-2xl mx-auto">
          {description}
        </p>

        {!showHomeLink && (
            <div className="pt-4">
                <Link href="/customize" className="inline-block px-6 py-3 bg-purple-600/20 hover:bg-purple-600/40 border border-purple-500/50 rounded-lg text-purple-300 transition-all hover:scale-105">
                    ✨ Customize Your Own Product
                </Link>
            </div>
        )}
      </div>
    </div>
  );
}
