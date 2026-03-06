'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { User, Mail, Phone, LogOut } from 'lucide-react';
import { useAuthStore } from '@/store/authStore';
import toast from 'react-hot-toast';

const profileSchema = z.object({
  name: z.string().min(2, 'Name is required'),
  phone: z.string().optional(),
});

type ProfileForm = z.infer<typeof profileSchema>;

export default function ProfilePage() {
  const { user, isAuthenticated, fetchProfile, updateProfile, logout } = useAuthStore();
  const router = useRouter();

  const { register, handleSubmit, formState: { errors }, reset } = useForm<ProfileForm>({
    resolver: zodResolver(profileSchema),
  });

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login');
      return;
    }
    fetchProfile();
  }, [isAuthenticated, router, fetchProfile]);

  useEffect(() => {
    if (user) {
      reset({ name: user.name, phone: user.phone || '' });
    }
  }, [user, reset]);

  const onSubmit = async (data: ProfileForm) => {
    try {
      await updateProfile(data);
      toast.success('Profile updated!');
    } catch {
      toast.error('Failed to update profile');
    }
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-warm-white">
      <div className="bg-gradient-to-r from-cream to-cream-dark py-10 border-b border-warm-gray-light/20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-display text-3xl font-bold text-charcoal">My Profile</h1>
          <p className="mt-2 text-charcoal-light/60">Manage your account details</p>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Profile Card */}
        <div className="bg-white rounded-xl shadow-sm border border-warm-gray-light/10 p-6 md:p-8 mb-6">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-rose to-rose-dark flex items-center justify-center text-white text-2xl font-display font-bold">
              {user.name.charAt(0).toUpperCase()}
            </div>
            <div>
              <h2 className="font-display text-xl font-semibold text-charcoal">{user.name}</h2>
              <p className="text-sm text-charcoal-light/60 flex items-center gap-1"><Mail className="w-3.5 h-3.5" /> {user.email}</p>
              <span className="badge bg-cream text-brown text-xs mt-1">{user.role}</span>
            </div>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <div>
              <label className="text-sm font-medium text-charcoal mb-1.5 flex items-center gap-1.5"><User className="w-4 h-4" /> Full Name</label>
              <input {...register('name')} type="text" className="input-field" />
              {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name.message}</p>}
            </div>

            <div>
              <label className="text-sm font-medium text-charcoal mb-1.5 flex items-center gap-1.5"><Phone className="w-4 h-4" /> Phone</label>
              <input {...register('phone')} type="tel" className="input-field" placeholder="+1 (555) 123-4567" />
            </div>

            <div>
              <label className="text-sm font-medium text-charcoal mb-1.5 flex items-center gap-1.5"><Mail className="w-4 h-4" /> Email</label>
              <input type="email" value={user.email} disabled className="input-field bg-cream/50 cursor-not-allowed" />
              <p className="text-xs text-charcoal-light/40 mt-1">Email cannot be changed</p>
            </div>

            <button type="submit" className="btn-primary !py-3">Save Changes</button>
          </form>
        </div>

        {/* Danger Zone */}
        <div className="bg-white rounded-xl shadow-sm border border-red-200 p-6">
          <h3 className="font-display text-lg font-semibold text-charcoal mb-2">Account Actions</h3>
          <p className="text-sm text-charcoal-light/60 mb-4">Sign out from your account</p>
          <button onClick={logout} className="flex items-center gap-2 px-4 py-2.5 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 text-sm font-medium transition-colors">
            <LogOut className="w-4 h-4" /> Sign Out
          </button>
        </div>
      </div>
    </div>
  );
}
