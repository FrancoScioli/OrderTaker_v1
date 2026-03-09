'use client';
import { useEffect, useState } from 'react';
import OrderCard from './OrderCard';
import { AdminOrder } from '@/app/types/types';

export default function AdminPage() {
    const [orders, setOrders] = useState<AdminOrder[]>([]);

    useEffect(() => {
        const fetchOrders = async () => {
            const res = await fetch('http://localhost:3001/orders');
            const rawOrders: AdminOrder[] = await res.json();

            const pendingOrders = rawOrders
                .filter((order) => !order.delivered)
                .sort(
                    (firstOrder, secondOrder) =>
                        new Date(firstOrder.createdAt).getTime() -
                        new Date(secondOrder.createdAt).getTime()
                );

            setOrders(pendingOrders);
        };

        fetchOrders(); // primera vez

        const interval = setInterval(fetchOrders, 10000); // 10 seg polling

        return () => clearInterval(interval);
    }, []);


    return (
        <div className="max-w-3xl mx-auto py-8">
            <h1 className="text-2xl font-bold mb-6">🧾 Comandas</h1>
            {orders.length === 0 ? (
                <div className="text-gray-500">No hay pedidos aún.</div>
            ) : (
                orders.map((order) => <OrderCard key={order.id} order={order} />)
            )}
        </div>
    );
}
