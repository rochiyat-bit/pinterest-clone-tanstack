'use client';

import { useForm } from '@tanstack/react-form';
import { useCreatePin } from '@/hooks/useCreatePin';
import { CreatePinInput } from '@/types';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Navbar } from '@/components/layout/Navbar';
import { ArrowLeft, Upload } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

const categories = ['Art', 'Travel', 'Food', 'Fashion', 'Design', 'Photography', 'Technology', 'Nature'];

export default function CreatePinPage() {
  const router = useRouter();
  const createPin = useCreatePin();
  const [imagePreview, setImagePreview] = useState('');

  const form = useForm<CreatePinInput>({
    defaultValues: {
      title: '',
      description: '',
      imageUrl: '',
      category: 'Art',
    },
    onSubmit: async ({ value }) => {
      try {
        await createPin.mutateAsync(value);
        router.push('/');
      } catch (error) {
        console.error('Failed to create pin:', error);
      }
    },
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <main className="max-w-4xl mx-auto px-4 py-8">
        <div className="mb-6">
          <Link href="/" className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900">
            <ArrowLeft className="w-5 h-5" />
            Back to home
          </Link>
        </div>

        <div className="bg-white rounded-3xl shadow-sm p-8">
          <h1 className="text-3xl font-bold mb-8">Create Pin</h1>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              e.stopPropagation();
              form.handleSubmit();
            }}
          >
            <div className="grid md:grid-cols-2 gap-8">
              {/* Left: Image Upload */}
              <div>
                <form.Field name="imageUrl">
                  {(field) => (
                    <div>
                      <label className="block text-sm font-semibold mb-2">
                        Image URL
                      </label>
                      <Input
                        type="text"
                        placeholder="https://example.com/image.jpg"
                        value={field.state.value}
                        onChange={(e) => {
                          field.handleChange(e.target.value);
                          setImagePreview(e.target.value);
                        }}
                        onBlur={field.handleBlur}
                      />

                      {/* Image Preview */}
                      {imagePreview && (
                        <div className="mt-4 rounded-2xl overflow-hidden bg-gray-100">
                          <img
                            src={imagePreview}
                            alt="Preview"
                            className="w-full h-auto"
                            onError={() => setImagePreview('')}
                          />
                        </div>
                      )}

                      {!imagePreview && (
                        <div className="mt-4 border-2 border-dashed border-gray-300 rounded-2xl p-12 text-center">
                          <Upload className="w-12 h-12 mx-auto text-gray-400 mb-3" />
                          <p className="text-gray-500">
                            Enter an image URL to see preview
                          </p>
                        </div>
                      )}
                    </div>
                  )}
                </form.Field>
              </div>

              {/* Right: Form Fields */}
              <div className="space-y-6">
                <form.Field name="title">
                  {(field) => (
                    <div>
                      <label className="block text-sm font-semibold mb-2">
                        Title *
                      </label>
                      <Input
                        type="text"
                        placeholder="Add your title"
                        value={field.state.value}
                        onChange={(e) => field.handleChange(e.target.value)}
                        onBlur={field.handleBlur}
                      />
                    </div>
                  )}
                </form.Field>

                <form.Field name="description">
                  {(field) => (
                    <div>
                      <label className="block text-sm font-semibold mb-2">
                        Description
                      </label>
                      <textarea
                        placeholder="Tell everyone what your Pin is about"
                        value={field.state.value}
                        onChange={(e) => field.handleChange(e.target.value)}
                        onBlur={field.handleBlur}
                        rows={4}
                        className="w-full px-4 py-3 rounded-2xl border-2 border-gray-300 focus:outline-none focus:border-blue-500 transition-colors"
                      />
                    </div>
                  )}
                </form.Field>

                <form.Field name="category">
                  {(field) => (
                    <div>
                      <label className="block text-sm font-semibold mb-2">
                        Category *
                      </label>
                      <select
                        value={field.state.value}
                        onChange={(e) => field.handleChange(e.target.value)}
                        onBlur={field.handleBlur}
                        className="w-full px-4 py-3 rounded-2xl border-2 border-gray-300 focus:outline-none focus:border-blue-500 transition-colors"
                      >
                        {categories.map((category) => (
                          <option key={category} value={category}>
                            {category}
                          </option>
                        ))}
                      </select>
                    </div>
                  )}
                </form.Field>

                <div className="pt-4">
                  <Button
                    type="submit"
                    disabled={createPin.isPending}
                    className="w-full"
                    size="lg"
                  >
                    {createPin.isPending ? 'Creating...' : 'Create Pin'}
                  </Button>

                  {createPin.isError && (
                    <p className="mt-3 text-sm text-red-600 text-center">
                      {createPin.error instanceof Error
                        ? createPin.error.message
                        : 'Failed to create pin'}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}
