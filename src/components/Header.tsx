import { Search, PlusCircle, List } from 'lucide-react';

interface HeaderProps {
  activeTab: 'lost' | 'found' | 'create';
  setActiveTab: (tab: 'lost' | 'found' | 'create') => void;
}

export default function Header({ activeTab, setActiveTab }: HeaderProps) {
  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => setActiveTab('lost')}>
            <div className="bg-blue-600 p-1.5 rounded-lg">
              <Search className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-xl font-bold text-slate-900 tracking-tight">학교 분실물 센터</h1>
          </div>
          
          <nav className="flex space-x-1 sm:space-x-4">
            <button
              onClick={() => setActiveTab('lost')}
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                activeTab === 'lost'
                  ? 'bg-blue-50 text-blue-700'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              분실물
            </button>
            <button
              onClick={() => setActiveTab('found')}
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                activeTab === 'found'
                  ? 'bg-blue-50 text-blue-700'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              습득물
            </button>
            <button
              onClick={() => setActiveTab('create')}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                activeTab === 'create'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'bg-slate-900 text-white hover:bg-slate-800 shadow-sm'
              }`}
            >
              <PlusCircle className="w-4 h-4" />
              <span className="hidden sm:inline">등록하기</span>
              <span className="sm:hidden">등록</span>
            </button>
          </nav>
        </div>
      </div>
    </header>
  );
}
