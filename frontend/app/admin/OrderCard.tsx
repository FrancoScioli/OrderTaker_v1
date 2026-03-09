'use client';
import { AdminOrder } from '@/app/types/types';

interface OrderCardProps {
  order: AdminOrder;
}

export default function OrderCard({ order }: OrderCardProps) {
  const handleDelivered = async () => {
    await fetch(`http://localhost:3001/orders/${order.id}/deliver`, {
      method: 'PATCH',
    });
    window.location.reload();
  };

  return (
    <div className="border rounded-xl p-4 shadow mb-4 bg-white">
      <div className="text-sm text-gray-500">
        {new Date(order.createdAt).toLocaleString()}
      </div>
      <div className="font-semibold">
        {order.client.name} {order.client.surname}
      </div>
      <div className="text-sm text-gray-600">
        {order.client.phone} | {order.client.email}
      </div>
      <ul className="mt-2 list-disc pl-5">
        {order.items.map((orderItem) => (
          <li key={orderItem.id}>
            {orderItem.product.name} ({orderItem.size.type})
            {orderItem.addons.length > 0 && (
              <span className="text-sm text-gray-500 ml-1">
                + {orderItem.addons.map((addonEntry) => addonEntry.addon.name).join(', ')}
              </span>
            )}
          </li>
        ))}
      </ul>
      <button
        onClick={handleDelivered}
        className="mt-4 px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
      >
        Marcar como entregado
      </button>
    </div>
  );
}
