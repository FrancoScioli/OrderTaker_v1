'use client';
import { useEffect, useState } from 'react';
import { Product, ProductSize, ProductSizeType } from '@/app/types/types';
import { toast } from 'react-toastify';

interface Props {
  product: Product | null;
  onSave: () => void;
}

const SIZE_TYPES: ProductSizeType[] = ['SIMPLE', 'DOBLE', 'TRIPLE'];

export default function ProductForm({ product, onSave }: Props) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [sizes, setSizes] = useState<ProductSize[]>([]);
  const [basePrice, setBasePrice] = useState<number | null>(null);
  const [type, setType] = useState<'BURGER' | 'OTHER'>('BURGER');

  useEffect(() => {
    if (product) {
      setName(product.name);
      setDescription(product.description || '');
      setSizes(product.sizes || []);
      setBasePrice(product.basePrice ?? null);
      setType((product as any).type || 'BURGER'); // por si el type no está en el objeto Product (TS)
    } else {
      resetForm();
    }
  }, [product]);

  const resetForm = () => {
    setName('');
    setDescription('');
    setSizes([]);
    setBasePrice(null);
    setType('BURGER');
  };

  const handleAddSize = () => {
    setSizes((prev) => [
      ...prev,
      { id: Date.now(), type: 'SIMPLE', price: 0 },
    ]);
  };

  const handleRemoveSize = (id: number) => {
    setSizes((prev) => prev.filter((s) => s.id !== id));
  };

  const handleSizeChange = (
    index: number,
    field: keyof ProductSize,
    value: string | number
  ) => {
    setSizes((prev) => {
      const updated = [...prev];
      updated[index] = { ...updated[index], [field]: value };
      return updated;
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim()) {
      toast.error('El nombre es obligatorio');
      return;
    }

    const hasDuplicateTypes = new Set(sizes.map((s) => s.type)).size !== sizes.length;
    if (hasDuplicateTypes) {
      toast.error('No puede haber tamaños duplicados');
      return;
    }

    const payload = {
      name,
      description,
      basePrice: basePrice ?? 0,
      type,
      sizes,
    };

    const method = product ? 'PUT' : 'POST';
    const url = product
      ? `http://localhost:3001/products/${product.id}`
      : 'http://localhost:3001/products';

    try {
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const errorData = await res.json();
        const errorMessage = Array.isArray(errorData.message)
          ? errorData.message.join('\n')
          : errorData.message || 'Error desconocido';
        throw new Error(errorMessage);
      }

      toast.success(product ? 'Producto actualizado' : 'Producto creado');
      resetForm();
      onSave();
    } catch (err: any) {
      toast.error(err.message || 'Hubo un error al guardar el producto');
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white border p-6 rounded-xl shadow mb-8"
    >
      <h2 className="text-xl font-bold mb-4">
        {product ? 'Editar producto' : 'Nuevo producto'}
      </h2>

      <div className="mb-4">
        <label className="block font-semibold mb-1">Nombre:</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          className="w-full border px-3 py-2 rounded"
        />
      </div>

      <div className="mb-4">
        <label className="block font-semibold mb-1">Descripción:</label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full border px-3 py-2 rounded"
        />
      </div>

      <div className="mb-4">
        <label className="block font-semibold mb-2">Tamaños (opcional):</label>
        {sizes.map((size, index) => (
          <div key={size.id} className="flex gap-2 mb-2 items-center">
            <select
              value={size.type}
              onChange={(e) =>
                handleSizeChange(index, 'type', e.target.value as ProductSizeType)
              }
              className="border rounded px-2 py-1 mr-2"
            >
              {SIZE_TYPES.map((t) => (
                <option key={t} value={t}>
                  {t.charAt(0) + t.slice(1).toLowerCase()}
                </option>
              ))}
            </select>

            <input
              type="number"
              value={size.price === 0 ? '' : size.price.toString()}
              onChange={(e) => {
                const newValue = e.target.value;
                const numericValue = parseFloat(newValue);
                handleSizeChange(index, 'price', isNaN(numericValue) ? 0 : numericValue);
              }}
              placeholder="Precio"
              className="w-24 border px-2 py-1 rounded ml-2 appearance-none"
              step="0.01"
              min="0"
              required
            />

            <button
              type="button"
              onClick={() => handleRemoveSize(size.id)}
              className="text-red-600 hover:underline text-sm"
            >
              Eliminar
            </button>
          </div>
        ))}

        <button
          type="button"
          onClick={handleAddSize}
          className="mt-2 text-blue-600 hover:underline"
        >
          + Agregar tamaño
        </button>
      </div>

      <div className="mb-4">
        <label className="block font-semibold mb-1">Precio base:</label>
        <input
          type="number"
          value={basePrice !== null ? basePrice : ''}
          onChange={(e) => {
            const val = e.target.value;
            setBasePrice(val === '' ? null : parseInt(val));
          }}
          className="w-full border px-3 py-2 rounded"
          placeholder="Precio base del producto"
          min={0}
        />
      </div>

      <div className="mb-4">
        <label className="block font-semibold mb-1">Tipo:</label>
        <select
          value={type}
          onChange={(e) => setType(e.target.value as 'BURGER' | 'OTHER')}
          className="w-full border px-3 py-2 rounded"
        >
          <option value="BURGER">Hamburguesa</option>
          <option value="OTHER">Otro</option>
        </select>
      </div>

      <button
        type="submit"
        className="bg-green-800 text-white px-6 py-2 rounded font-bold"
      >
        {product ? 'Guardar' : 'Guardar'}
      </button>
    </form>
  );
}
