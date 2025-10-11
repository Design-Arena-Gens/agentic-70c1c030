'use client';

import { useState, useEffect } from 'react';
import Header from '@/components/Header';
import Sidebar from '@/components/Sidebar';
import ContentArea from '@/components/ContentArea';
import ContentModal from '@/components/ContentModal';

export interface ContentItem {
  id: string;
  title: string;
  type: 'article' | 'note' | 'idea' | 'todo';
  tags: string[];
  body: string;
  status: 'draft' | 'published';
  createdAt: string;
  updatedAt: string;
}

export default function Home() {
  const [content, setContent] = useState<ContentItem[]>([]);
  const [currentCollection, setCurrentCollection] = useState('all');
  const [currentView, setCurrentView] = useState<'list' | 'grid'>('list');
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingContent, setEditingContent] = useState<ContentItem | null>(null);

  useEffect(() => {
    const savedContent = localStorage.getItem('contentPipeData');
    if (savedContent) {
      setContent(JSON.parse(savedContent));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('contentPipeData', JSON.stringify(content));
  }, [content]);

  const filteredContent = content.filter(item => {
    const matchesCollection = currentCollection === 'all' || item.status === currentCollection;
    const matchesSearch = searchTerm === '' || 
      item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.body.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    
    return matchesCollection && matchesSearch;
  });

  const handleNewContent = () => {
    setEditingContent(null);
    setIsModalOpen(true);
  };

  const handleEditContent = (contentItem: ContentItem) => {
    setEditingContent(contentItem);
    setIsModalOpen(true);
  };

  const handleSaveContent = (contentData: Omit<ContentItem, 'id' | 'createdAt' | 'updatedAt'>) => {
    const now = new Date().toISOString();
    
    if (editingContent) {
      setContent(prev => prev.map(item => 
        item.id === editingContent.id 
          ? { ...contentData, id: editingContent.id, createdAt: editingContent.createdAt, updatedAt: now }
          : item
      ));
    } else {
      const newContent: ContentItem = {
        ...contentData,
        id: Date.now().toString(),
        createdAt: now,
        updatedAt: now,
      };
      setContent(prev => [newContent, ...prev]);
    }
    
    setIsModalOpen(false);
    setEditingContent(null);
  };

  const handleImport = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (e) => {
          try {
            const importedData = JSON.parse(e.target?.result as string);
            if (Array.isArray(importedData)) {
              setContent(prev => [...prev, ...importedData]);
            }
          } catch (error) {
            alert('Error reading file');
          }
        };
        reader.readAsText(file);
      }
    };
    input.click();
  };

  const handleExport = () => {
    const dataStr = JSON.stringify(content, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    
    const link = document.createElement('a');
    link.href = url;
    link.download = `content-pipe-export-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    
    URL.revokeObjectURL(url);
  };

  return (
    <div className="h-screen flex flex-col bg-white">
      <Header 
        onNewContent={handleNewContent}
        onImport={handleImport}
        onExport={handleExport}
      />
      
      <div className="flex flex-1 overflow-hidden">
        <Sidebar 
          currentCollection={currentCollection}
          onCollectionChange={setCurrentCollection}
          content={content}
        />
        
        <ContentArea
          content={filteredContent}
          currentView={currentView}
          onViewChange={setCurrentView}
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          onEditContent={handleEditContent}
          onNewContent={handleNewContent}
        />
      </div>

      {isModalOpen && (
        <ContentModal
          content={editingContent}
          onSave={handleSaveContent}
          onClose={() => {
            setIsModalOpen(false);
            setEditingContent(null);
          }}
        />
      )}
    </div>
  );
}