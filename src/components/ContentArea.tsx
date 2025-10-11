'use client';

import { ContentItem } from '@/app/page';

interface ContentAreaProps {
  content: ContentItem[];
  currentView: 'list' | 'grid';
  onViewChange: (view: 'list' | 'grid') => void;
  searchTerm: string;
  onSearchChange: (term: string) => void;
  onEditContent: (content: ContentItem) => void;
  onNewContent: () => void;
}

export default function ContentArea({
  content,
  currentView,
  onViewChange,
  searchTerm,
  onSearchChange,
  onEditContent,
  onNewContent,
}: ContentAreaProps) {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  return (
    <main className="flex-1 flex flex-col bg-white overflow-hidden">
      <div className="flex justify-between items-center px-6 py-6 border-b border-gray-200 bg-white">
        <div className="flex-1 max-w-md">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search content..."
            className="w-full px-4 py-3 border-2 border-black bg-white text-sm outline-none focus:bg-gray-50"
          />
        </div>
        
        <div className="flex gap-1 ml-6">
          <button
            onClick={() => onViewChange('list')}
            className={`px-4 py-2 border-2 border-black text-xs font-medium uppercase tracking-wide transition-all duration-200 ${
              currentView === 'list'
                ? 'bg-black text-white'
                : 'bg-white text-black hover:bg-black hover:text-white'
            }`}
          >
            List
          </button>
          <button
            onClick={() => onViewChange('grid')}
            className={`px-4 py-2 border-2 border-black text-xs font-medium uppercase tracking-wide transition-all duration-200 ${
              currentView === 'grid'
                ? 'bg-black text-white'
                : 'bg-white text-black hover:bg-black hover:text-white'
            }`}
          >
            Grid
          </button>
        </div>
      </div>

      <div className="flex-1 p-6 overflow-y-auto">
        {content.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-96 text-center">
            <div className="text-5xl mb-4">📄</div>
            <h3 className="text-xl font-semibold mb-2">No content found</h3>
            <p className="text-gray-600 mb-6">Create your first piece of content to get started</p>
            <button
              onClick={onNewContent}
              className="px-4 py-2 border-2 border-black bg-black text-white text-sm font-medium uppercase tracking-wide hover:bg-white hover:text-black transition-all duration-200"
            >
              Create Content
            </button>
          </div>
        ) : (
          <div className={`${
            currentView === 'grid'
              ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4'
              : 'space-y-3'
          }`}>
            {content.map(item => (
              <div
                key={item.id}
                onClick={() => onEditContent(item)}
                className={`p-4 border border-gray-200 bg-white cursor-pointer transition-all duration-200 hover:border-black hover:bg-gray-50 ${
                  currentView === 'grid' ? 'flex flex-col' : 'flex items-center'
                }`}
              >
                <div className={currentView === 'grid' ? 'flex-1' : 'flex-1'}>
                  <div className="text-base font-semibold mb-1">{item.title}</div>
                  <div className="flex gap-4 text-xs text-gray-600 mb-2">
                    <span className="uppercase font-medium">{item.type}</span>
                    <span>{formatDate(item.createdAt)}</span>
                    <span className="uppercase">{item.status}</span>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {item.tags.map(tag => (
                      <span
                        key={tag}
                        className="text-xs px-2 py-1 bg-gray-100 border border-black uppercase tracking-wide"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}