'use client';

import { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, X } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { cakeService } from '@/services/cakeService';
import { categoryService } from '@/services/categoryService';
import toast from 'react-hot-toast';
import type { Cake, Category } from '@/types';

interface CakeForm {
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  categoryId: string;
  flavor: string;
  size: string;
  eggless: boolean;
  featured: boolean;
}

export default function ManageCakesPage() {
  const [cakes, setCakes] = useState<Cake[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState<Cake | null>(null);

  const { register, handleSubmit, reset, setValue } = useForm<CakeForm>();

  const fetchCakes = async () => {
    try {
      const data = await cakeService.getAll({ limit: 100 });
      setCakes(data.cakes);
    } catch {
      toast.error('Failed to fetch cakes');
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchCakes();
    categoryService.getAll().then(setCategories).catch(() => {});
  }, []);

  const openCreate = () => {
    setEditing(null);
    reset({ name: '', description: '', price: 0, imageUrl: '', categoryId: '', flavor: '', size: 'Medium', eggless: false, featured: false });
    setShowModal(true);
  };

  const openEdit = (cake: Cake) => {
    setEditing(cake);
    setValue('name', cake.name);
    setValue('description', cake.description || '');
    setValue('price', cake.price);
    setValue('imageUrl', cake.imageUrl || '');
    setValue('categoryId', cake.categoryId);
    setValue('flavor', cake.flavor);
    setValue('size', cake.size);
    setValue('eggless', cake.eggless);
    setValue('featured', cake.featured);
    setShowModal(true);
  };

  const onSubmit = async (data: CakeForm) => {
    try {
      const payload = { ...data, price: Number(data.price), imageUrl: data.imageUrl || undefined };
      if (editing) {
        await cakeService.update(editing.id, payload);
        toast.success('Cake updated!');
      } else {
        await cakeService.create(payload);
        toast.success('Cake created!');
      }
      setShowModal(false);
      fetchCakes();
    } catch {
      toast.error('Operation failed');
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this cake?')) return;
    try {
      await cakeService.delete(id);
      toast.success('Cake deleted');
      fetchCakes();
    } catch {
      toast.error('Delete failed');
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-display text-2xl font-bold text-charcoal">Manage Cakes</h1>
          <p className="text-sm text-charcoal-light/60 mt-1">{cakes.length} cakes total</p>
        </div>
        <button onClick={openCreate} className="btn-primary gap-2"><Plus className="w-4 h-4" /> Add Cake</button>
      </div>

      {loading ? (
        <div className="space-y-3">{Array.from({ length: 5 }).map((_, i) => <div key={i} className="h-16 rounded-xl animate-shimmer" />)}</div>
      ) : (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50 border-b">
                  <th className="text-left px-4 py-3 font-semibold text-charcoal-light">Name</th>
                  <th className="text-left px-4 py-3 font-semibold text-charcoal-light">Category</th>
                  <th className="text-left px-4 py-3 font-semibold text-charcoal-light">Flavor</th>
                  <th className="text-left px-4 py-3 font-semibold text-charcoal-light">Size</th>
                  <th className="text-right px-4 py-3 font-semibold text-charcoal-light">Price</th>
                  <th className="text-center px-4 py-3 font-semibold text-charcoal-light">Featured</th>
                  <th className="text-center px-4 py-3 font-semibold text-charcoal-light">Actions</th>
                </tr>
              </thead>
              <tbody>
                {cakes.map((cake) => (
                  <tr key={cake.id} className="border-b hover:bg-gray-50/50 transition-colors">
                    <td className="px-4 py-3 font-medium text-charcoal">{cake.name}</td>
                    <td className="px-4 py-3 text-charcoal-light">{cake.category?.name}</td>
                    <td className="px-4 py-3 text-charcoal-light">{cake.flavor}</td>
                    <td className="px-4 py-3 text-charcoal-light">{cake.size}</td>
                    <td className="px-4 py-3 text-right font-semibold text-brown">${cake.price.toFixed(2)}</td>
                    <td className="px-4 py-3 text-center">{cake.featured ? '⭐' : '—'}</td>
                    <td className="px-4 py-3 text-center">
                      <div className="flex items-center justify-center gap-1">
                        <button onClick={() => openEdit(cake)} className="p-1.5 rounded hover:bg-blue-50 text-blue-600"><Pencil className="w-4 h-4" /></button>
                        <button onClick={() => handleDelete(cake.id)} className="p-1.5 rounded hover:bg-red-50 text-red-500"><Trash2 className="w-4 h-4" /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Modal */}
      {showModal && (
        <>
          <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm" onClick={() => setShowModal(false)} />
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg max-h-[90vh] overflow-y-auto p-6 animate-scale-in">
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-display text-xl font-semibold">{editing ? 'Edit Cake' : 'Add New Cake'}</h2>
                <button onClick={() => setShowModal(false)} className="p-1 hover:bg-gray-100 rounded"><X className="w-5 h-5" /></button>
              </div>
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div>
                  <label className="text-sm font-medium mb-1 block">Name *</label>
                  <input {...register('name', { required: true })} className="input-field" />
                </div>
                <div>
                  <label className="text-sm font-medium mb-1 block">Description</label>
                  <textarea {...register('description')} rows={3} className="input-field resize-none" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium mb-1 block">Price *</label>
                    <input {...register('price', { required: true, valueAsNumber: true })} type="number" step="0.01" className="input-field" />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-1 block">Category *</label>
                    <select {...register('categoryId', { required: true })} className="input-field">
                      <option value="">Select...</option>
                      {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                    </select>
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium mb-1 block">Image URL</label>
                  <input {...register('imageUrl')} className="input-field" placeholder="https://..." />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium mb-1 block">Flavor *</label>
                    <input {...register('flavor', { required: true })} className="input-field" />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-1 block">Size *</label>
                    <select {...register('size', { required: true })} className="input-field">
                      {['Small', 'Medium', 'Large', 'Extra Large'].map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </div>
                </div>
                <div className="flex gap-6">
                  <label className="flex items-center gap-2 text-sm cursor-pointer">
                    <input {...register('eggless')} type="checkbox" className="w-4 h-4 rounded border-gray-300" /> Eggless
                  </label>
                  <label className="flex items-center gap-2 text-sm cursor-pointer">
                    <input {...register('featured')} type="checkbox" className="w-4 h-4 rounded border-gray-300" /> Featured
                  </label>
                </div>
                <div className="flex gap-3 pt-2">
                  <button type="submit" className="btn-primary flex-1">{editing ? 'Update' : 'Create'}</button>
                  <button type="button" onClick={() => setShowModal(false)} className="btn-secondary flex-1">Cancel</button>
                </div>
              </form>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
