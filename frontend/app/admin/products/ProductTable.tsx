'use client';
import { useEffect, useState } from 'react';
import { Product } from '@/app/types/types';
import { toast } from 'react-toastify';

interface Props {
    onEdit: (product: Product | null) => void;
    refresh: boolean;
}

export default function ProductTable({ onEdit, refresh }: Props) {
    const [products, setProducts] = useState<Product[]>([]);

    const fetchProducts = async () => {
        try {
            const res = await fetch('http://localhost:3001/products');
            const data = await res.json();
            console.log("RES", data)
            setProducts(data);
        } catch (error) {
            toast.error('Error al obtener los productos');
        }
    };

    useEffect(() => {
        fetchProducts();
    }, [refresh]);

    const handleDelete = async (id: number) => {
        if (!confirm('¿Estás seguro que querés eliminar este producto?')) return;

        try {
            const res = await fetch(`http://localhost:3001/products/${id}`, {
                method: 'DELETE',
            });
            if (!res.ok) throw new Error();
            toast.success('Producto eliminado');
            fetchProducts();
        } catch (error) {
            toast.error('Error al eliminar el producto');
        }
    };

    return (
        <div className="bg-white border p-6 rounded-xl shadow">
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold">Productos existentes</h2>
                <button
                    onClick={() => onEdit(null)}
                    className="bg-blue-700 text-white px-4 py-2 rounded hover:bg-blue-800"
                >
                    Crear producto
                </button>
            </div>

            <table className="w-full text-left border-collapse">
                <thead>
                    <tr className="border-b">
                        <th className="py-2">Nombre</th>
                        <th className="py-2">Descripción</th>
                        <th className="py-2">Precio base</th>
                        <th className="py-2">Tamaños</th>
                        <th className="py-2">Acciones</th>
                    </tr>
                </thead>
                <tbody>
                    {products.map((p) => (
                        <tr key={p.id} className="border-b">
                            <td className="py-2">{p.name}</td>
                            <td className="py-2">{p.description}</td>
                            <td className="py-2">{p.basePrice}</td>

                            <td className="py-2">
                                {p.sizes.map((s) => `${s.type}: $${s.price}`).join(', ')}
                            </td>
                            <td className="py-2">
                                <button
                                    onClick={() => onEdit(p)}
                                    className="text-blue-600 hover:underline mr-4"
                                >
                                    Editar
                                </button>
                                <button
                                    onClick={() => handleDelete(p.id)}
                                    className="text-red-600 hover:underline"
                                >
                                    Eliminar
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
