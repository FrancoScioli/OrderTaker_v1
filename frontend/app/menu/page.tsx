'use client';
import { useEffect, useState } from 'react';
import Image from 'next/image';
import { Addon, Product, CartItem } from '@/app/types/types';
import ProductCard from './ProductCard';
import CartSidebar from '../components/CartSidebar';

export default function MenuPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [addons, setAddons] = useState<Addon[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);


  useEffect(() => {
    const fetchData = async () => {
      const productsRes = await fetch('http://localhost:3001/products');
      const addonsRes = await fetch('http://localhost:3001/addons');
      const productsData = await productsRes.json();
      const addonsData = await addonsRes.json();
      setProducts(productsData);
      setAddons(addonsData);
    };
    fetchData();
  }, []);

  const addToCart = (item: CartItem) => {
    setCart((prev) => [...prev, item]);
    setIsCartOpen(true);
  };

  const removeFromCart = (index: number) => {
    setCart((prev) => prev.filter((_, i) => i !== index));
  };

  const burgers = products.filter((p) => p.type === 'BURGER');
  const others = products.filter((p) => p.type === 'OTHER');

  return (
    <div className="bg-[#fffce8] min-h-screen px-4 py-6">
      <Image
        src="/logo.png"
        alt="Fat Crew Logo"
        width={150}
        height={150}
        className="mx-auto mb-6"
      />
      <h1 className="text-4xl font-extrabold text-green-900 text-center mb-10 uppercase">
        Menú Fat Crew
      </h1>

      {burgers.length > 0 && (
        <>
          <h2 className="text-2xl font-bold text-green-900 mt-8 mb-4 text-center uppercase">
            🍔 Hamburguesas
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {burgers.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                addons={addons}
                onAdd={addToCart}
                hasSizes={true}
              />
            ))}
          </div>
        </>
      )}

      {others.length > 0 && (
        <>
          <h2 className="text-2xl font-bold text-green-900 mt-12 mb-4 text-center uppercase">
            🍟 Acompañamientos
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {others.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                addons={[]}
                onAdd={addToCart}
                hasSizes={false}

              />
            ))}
          </div>
        </>
      )}
      <CartSidebar
        cart={cart}
        onRemove={removeFromCart}
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
      />
    </div>
  );
}
