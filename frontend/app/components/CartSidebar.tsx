'use client';
import { CartItem } from '@/app/types/types';

interface Props {
  cart: CartItem[];
  onRemove: (index: number) => void;
  isOpen: boolean;
  onClose: () => void;
}

export default function CartSidebar({ cart, onRemove, isOpen, onClose }: Props) {
  const total = cart.reduce((acc, item) => acc + item.total, 0);

  return (
    <div className={`fixed top-0 right-0 h-full w-80 bg-white shadow-lg p-6 z-50 transition-transform ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold">🛒 Tu pedido</h2>
        <button onClick={onClose} className="text-red-600 font-bold text-lg">✕</button>
      </div>

      {cart.length === 0 ? (
        <p className="text-gray-500">El carrito está vacío.</p>
      ) : (
        <ul className="mb-4">
          {cart.map((item, index) => (
            <li key={index} className="mb-3 border-b pb-2">
              <p className="font-semibold">{item.productName} {item.sizeType ? `(${item.sizeType})` : ''}</p>
              {item.addons.length > 0 && (
                <p className="text-sm text-gray-600">
                  + {item.addons.map(a => a.name).join(', ')}
                </p>
              )}
              <p className="text-green-800 font-semibold">${item.total}</p>
              <button onClick={() => onRemove(index)} className="text-sm text-red-600 hover:underline">Eliminar</button>
            </li>
          ))}
        </ul>
      )}

      <div className="mt-auto">
        <p className="text-lg font-bold">Total: ${total}</p>
        <button
          className="w-full bg-green-800 text-white py-2 mt-4 rounded font-bold hover:bg-green-700"
          disabled={cart.length === 0}
          onClick={() => alert('Ir al checkout (futuro)')}
        >
          Finalizar pedido
        </button>
      </div>
    </div>
  );
}
