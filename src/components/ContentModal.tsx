'use client';

import { useState, useEffect } from 'react';
import { ContentItem } from '@/app/page';

interface ContentModalProps {
  content: ContentItem | null;
  onSave: (contentData: Omit<ContentItem, 'id' | 'createdAt' | 'updatedAt'>) => void;
  onClose: () => void;
}

export default function ContentModal({ content, onSave, onClose }: ContentModalProps) {
  const [formData, setFormData] = useState({
    title: '',
    type: 'article' as ContentItem['type'],
    tags: '',
    body: '',
    status: 'draft' as ContentItem['status'],
  });

  useEffect(() => {
    if (content) {
      setFormData({
        title: content.title,
        type: content.type,
        tags: content.tags.join(', '),
        body: content.body,
        status: content.status,
      });
    } else {
      setFormData({
        title: '',
        type: 'article',
        tags: '',
        body: '',
        status: 'draft',
      });
    }
  }, [content]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.title.trim()) {
      alert('Please enter a title');
      return;
    }

    const tags = formData.tags
      .split(',')
      .map(tag => tag.trim())
      .filter(tag => tag);

    onSave({
      title: formData.title,
      type: formData.type,
      tags,
      body: formData.body,
      status: formData.status,
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50">
      <div className="bg-white border-2 border-black w-full max-w-2xl max-h-[80vh] overflow-y-auto">
        <div className="flex justify-between items-center px-6 py-5 border-b-2 border-black">
          <h2 className="text-xl font-bold">
            {content ? 'Edit Content' : 'New Content'}
          </h2>
          <button
            onClick={onClose}
            className="text-2xl hover:bg-gray-100 w-8 h-8 flex items-center justify-center"
          >
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6">
          <div className="space-y-5">
            <div>
              <label className="block text-sm font-semibold uppercase tracking-wide mb-2">
                Title
              </label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                className="w-full px-4 py-3 border-2 border-black bg-white text-sm outline-none focus:bg-gray-50"
                placeholder="Enter content title"
                autoFocus
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold uppercase tracking-wide mb-2">
                  Type
                </label>
                <select
                  name="type"
                  value={formData.type}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border-2 border-black bg-white text-sm outline-none focus:bg-gray-50"
                >
                  <option value="article">Article</option>
                  <option value="note">Note</option>
                  <option value="idea">Idea</option>
                  <option value="todo">Todo</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold uppercase tracking-wide mb-2">
                  Status
                </label>
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border-2 border-black bg-white text-sm outline-none focus:bg-gray-50"
                >
                  <option value="draft">Draft</option>
                  <option value="published">Published</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold uppercase tracking-wide mb-2">
                Tags
              </label>
              <input
                type="text"
                name="tags"
                value={formData.tags}
                onChange={handleChange}
                className="w-full px-4 py-3 border-2 border-black bg-white text-sm outline-none focus:bg-gray-50"
                placeholder="Enter tags separated by commas"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold uppercase tracking-wide mb-2">
                Content
              </label>
              <textarea
                name="body"
                value={formData.body}
                onChange={handleChange}
                rows={10}
                className="w-full px-4 py-3 border-2 border-black bg-white text-sm outline-none focus:bg-gray-50 resize-vertical"
                placeholder="Write your content here..."
              />
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-6 border-t border-gray-200">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border-2 border-black bg-white text-black text-sm font-medium uppercase tracking-wide hover:bg-black hover:text-white transition-all duration-200"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 border-2 border-black bg-black text-white text-sm font-medium uppercase tracking-wide hover:bg-white hover:text-black transition-all duration-200"
            >
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}