'use client';

import { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, X } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { categoryService } from '@/services/categoryService';
import toast from 'react-hot-toast';
import type { Category } from '@/types';

interface CategoryForm {
  name: string;
  description: string;
  imageUrl: string;
}

export default function ManageCategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState<Category | null>(null);

  const { register, handleSubmit, reset, setValue } = useForm<CategoryForm>();

  const fetchCategories = async () => {
    try {
      const data = await categoryService.getAll();
      setCategories(data);
    } catch {
      toast.error('Failed to fetch categories');
    }
    setLoading(false);
  };

  useEffect(() => { fetchCategories(); }, []);

  const openCreate = () => {
    setEditing(null);
    reset({ name: '', description: '', imageUrl: '' });
    setShowModal(true);
  };

  const openEdit = (cat: Category) => {
    setEditing(cat);
    setValue('name', cat.name);
    setValue('description', cat.description || '');
    setValue('imageUrl', cat.imageUrl || '');
    setShowModal(true);
  };

  const onSubmit = async (data: CategoryForm) => {
    try {
      const payload = { ...data, imageUrl: data.imageUrl || undefined };
      if (editing) {
        await categoryService.update(editing.id, payload);
        toast.success('Category updated!');
      } else {
        await categoryService.create(payload);
        toast.success('Category created!');
      }
      setShowModal(false);
      fetchCategories();
    } catch {
      toast.error('Operation failed');
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this category? Categories with cakes cannot be deleted.')) return;
    try {
      await categoryService.delete(id);
      toast.success('Category deleted');
      fetchCategories();
    } catch {
      toast.error('Delete failed. Category may have cakes associated.');
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-display text-2xl font-bold text-charcoal">Manage Categories</h1>
          <p className="text-sm text-charcoal-light/60 mt-1">{categories.length} categories</p>
        </div>
        <button onClick={openCreate} className="btn-primary gap-2"><Plus className="w-4 h-4" /> Add Category</button>
      </div>

      {loading ? (
        <div className="space-y-3">{Array.from({ length: 4 }).map((_, i) => <div key={i} className="h-16 rounded-xl animate-shimmer" />)}</div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((cat) => (
            <div key={cat.id} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
              {cat.imageUrl && (
                <div className="h-32 bg-cream overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={cat.imageUrl} alt={cat.name} className="w-full h-full object-cover" />
                </div>
              )}
              <div className="p-4">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-display font-semibold text-charcoal">{cat.name}</h3>
                    {cat.description && (
                      <p className="text-sm text-charcoal-light/60 mt-1 line-clamp-2">{cat.description}</p>
                    )}
                    {cat._count && (
                      <p className="text-xs text-brown font-medium mt-2">{cat._count.cakes} cakes</p>
                    )}
                  </div>
                  <div className="flex gap-1">
                    <button onClick={() => openEdit(cat)} className="p-1.5 rounded hover:bg-blue-50 text-blue-600"><Pencil className="w-4 h-4" /></button>
                    <button onClick={() => handleDelete(cat.id)} className="p-1.5 rounded hover:bg-red-50 text-red-500"><Trash2 className="w-4 h-4" /></button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal */}
      {showModal && (
        <>
          <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm" onClick={() => setShowModal(false)} />
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl shadow-xl w-full max-w-md p-6 animate-scale-in">
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-display text-xl font-semibold">{editing ? 'Edit Category' : 'New Category'}</h2>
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
                <div>
                  <label className="text-sm font-medium mb-1 block">Image URL</label>
                  <input {...register('imageUrl')} className="input-field" placeholder="https://..." />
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
