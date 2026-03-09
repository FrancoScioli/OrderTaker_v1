'use client';
import { useState } from 'react';
import { Addon, Product, ProductSize, CartItem } from '@/app/types/types';

interface Props {
  product: Product;
  addons: Addon[];
  onAdd: (item: CartItem) => void;
  hasSizes: boolean;
}

export default function ProductCard({ product, addons, onAdd, hasSizes }: Props) {
  const [selectedSize, setSelectedSize] = useState<ProductSize | null>(null);
  const [selectedAddons, setSelectedAddons] = useState<Addon[]>([]);

  const toggleAddon = (addon: Addon) => {
    setSelectedAddons((prev) =>
      prev.find((a) => a.id === addon.id)
        ? prev.filter((a) => a.id !== addon.id)
        : [...prev, addon]
    );
  };

  const handleAdd = () => {
    const baseAmount = hasSizes ? selectedSize?.price ?? 0 : product.basePrice;
    const total =
      baseAmount + selectedAddons.reduce((acc, addon) => acc + addon.price, 0);

    const cartItem: CartItem = {
      productId: product.id,
      sizeId: hasSizes ? selectedSize?.id ?? null : null,
      addonIds: selectedAddons.map((a) => a.id),
      productName: product.name,
      sizeType: hasSizes ? selectedSize?.type ?? '' : null,
      addons: selectedAddons.map((a) => ({ id: a.id, name: a.name })),
      total,
    };

    onAdd(cartItem);
    setSelectedSize(null);
    setSelectedAddons([]);
  };

  return (
    <div className="border-4 border-green-900 bg-[#fffce8] rounded-xl p-4 shadow-lg">
      <h2 className="text-2xl font-extrabold text-green-900 mb-1 uppercase">
        {product.name}
      </h2>
      <p className="italic text-green-800 mb-4 text-sm">{product.description}</p>

      {hasSizes ? (
        <div className="mb-3">
          <p className="font-semibold text-green-900 mb-1">Tamaño:</p>
          <div className="flex flex-wrap gap-2">
            {product.sizes.map((size) => (
              <button
                key={size.id}
                onClick={() => setSelectedSize(size)}
                className={`px-3 py-1 border-2 rounded-lg font-bold uppercase ${
                  selectedSize?.id === size.id
                    ? 'bg-green-900 text-white border-green-900'
                    : 'border-green-900 text-green-900'
                }`}
              >
                {size.type} (${size.price})
              </button>
            ))}
          </div>
        </div>
      ) : (
        <p className="text-green-900 font-semibold mb-4">
          Precio: ${product.basePrice}
        </p>
      )}

      <div className="mb-3">
        <p className="font-semibold text-green-900 mb-1">Adicionales:</p>
        <div className="flex flex-wrap gap-3">
          {addons.map((addon) => (
            <label key={addon.id} className="text-green-800 text-sm flex items-center gap-1">
              <input
                type="checkbox"
                checked={selectedAddons.some((a) => a.id === addon.id)}
                onChange={() => toggleAddon(addon)}
              />
              {addon.name} (+${addon.price})
            </label>
          ))}
        </div>
      </div>

      <button
        onClick={handleAdd}
        disabled={hasSizes && !selectedSize}
        className="mt-4 w-full bg-green-900 hover:bg-green-800 text-white font-bold py-2 px-4 rounded disabled:bg-gray-400"
      >
        Agregar al carrito
      </button>
    </div>
  );
}
