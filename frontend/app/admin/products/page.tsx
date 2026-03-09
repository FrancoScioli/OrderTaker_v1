'use client';
import { useState } from 'react';
import { Product } from '@/app/types/types';
import ProductForm from './ProductForm';
import ProductTable from './ProductTable';

export default function AdminProductsPage() {
    const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
    const [refresh, setRefresh] = useState(false);

    const handleSave = () => {
        setSelectedProduct(null); // limpiar producto después de guardar
        setRefresh((prev) => !prev); // recargar lista
    };

    return (
        <div className="max-w-5xl mx-auto py-6 px-4">
            <h1 className="text-3xl font-bold mb-6">🛠️ Administración de Productos</h1>

            <ProductForm product={selectedProduct} onSave={handleSave} />
            <ProductTable onEdit={setSelectedProduct} refresh={refresh} />
        </div>
    );
}
