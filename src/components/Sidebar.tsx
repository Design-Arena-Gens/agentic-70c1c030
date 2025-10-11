'use client';

import { ContentItem } from '@/app/page';

interface SidebarProps {
  currentCollection: string;
  onCollectionChange: (collection: string) => void;
  content: ContentItem[];
}

export default function Sidebar({ currentCollection, onCollectionChange, content }: SidebarProps) {
  const collections = [
    { id: 'all', name: 'All Content' },
    { id: 'drafts', name: 'Drafts' },
    { id: 'published', name: 'Published' },
  ];

  const getCollectionCount = (collectionId: string) => {
    switch (collectionId) {
      case 'drafts':
        return content.filter(item => item.status === 'draft').length;
      case 'published':
        return content.filter(item => item.status === 'published').length;
      default:
        return content.length;
    }
  };

  const allTags = [...new Set(content.flatMap(item => item.tags))];

  return (
    <aside className="w-72 bg-gray-50 border-r-2 border-black p-6 overflow-y-auto">
      <div className="mb-8">
        <h3 className="text-sm font-bold text-black uppercase tracking-wider mb-4 border-b border-black pb-2">
          Collections
        </h3>
        <ul className="space-y-0">
          {collections.map(collection => (
            <li key={collection.id}>
              <button
                onClick={() => onCollectionChange(collection.id)}
                className={`w-full flex justify-between items-center px-0 py-3 text-left transition-colors duration-200 ${
                  currentCollection === collection.id
                    ? 'bg-black text-white -mx-6 px-6'
                    : 'hover:bg-gray-200'
                }`}
              >
                <span className="font-medium text-sm">{collection.name}</span>
                <span className={`text-xs font-semibold px-2 py-1 min-w-[20px] text-center ${
                  currentCollection === collection.id
                    ? 'bg-white text-black'
                    : 'bg-black text-white'
                }`}>
                  {getCollectionCount(collection.id)}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h3 className="text-sm font-bold text-black uppercase tracking-wider mb-4 border-b border-black pb-2">
          Tags
        </h3>
        <div className="flex flex-wrap gap-2">
          {allTags.map(tag => (
            <span
              key={tag}
              className="inline-block px-2 py-1 bg-white border border-black text-xs font-medium hover:bg-black hover:text-white transition-colors duration-200 cursor-pointer"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </aside>
  );
}