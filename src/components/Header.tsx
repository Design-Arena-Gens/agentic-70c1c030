'use client';

interface HeaderProps {
  onNewContent: () => void;
  onImport: () => void;
  onExport: () => void;
}

export default function Header({ onNewContent, onImport, onExport }: HeaderProps) {
  return (
    <header className="flex justify-between items-center px-6 py-4 border-b-2 border-black bg-white min-h-[64px]">
      <div className="flex items-center">
        <h1 className="text-2xl font-bold text-black tracking-tight">
          Content Pipe
        </h1>
      </div>
      
      <div className="flex gap-3">
        <button
          onClick={onNewContent}
          className="px-4 py-2 border-2 border-black bg-black text-white text-sm font-medium uppercase tracking-wide hover:bg-white hover:text-black transition-all duration-200 active:translate-y-px"
        >
          + New
        </button>
        <button
          onClick={onImport}
          className="px-4 py-2 border-2 border-black bg-white text-black text-sm font-medium uppercase tracking-wide hover:bg-black hover:text-white transition-all duration-200 active:translate-y-px"
        >
          Import
        </button>
        <button
          onClick={onExport}
          className="px-4 py-2 border-2 border-black bg-white text-black text-sm font-medium uppercase tracking-wide hover:bg-black hover:text-white transition-all duration-200 active:translate-y-px"
        >
          Export
        </button>
      </div>
    </header>
  );
}