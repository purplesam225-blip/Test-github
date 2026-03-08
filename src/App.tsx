/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import Header from './components/Header';
import ItemCard from './components/ItemCard';
import ItemForm from './components/ItemForm';
import { Item } from './types';

export default function App() {
  const [activeTab, setActiveTab] = useState<'lost' | 'found' | 'create'>('lost');
  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchItems();
  }, [activeTab]);

  const fetchItems = async () => {
    if (activeTab === 'create') return;

    setLoading(true);
    setError(null);
    try {
      const response = await fetch(`/api/items?type=${activeTab}`);
      if (!response.ok) {
        throw new Error('목록을 불러오지 못했습니다');
      }
      const data = await response.json();
      setItems(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : '오류가 발생했습니다');
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (id: number, status: 'open' | 'resolved') => {
    try {
      const response = await fetch(`/api/items/${id}/status`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ status }),
      });

      if (!response.ok) {
        throw new Error('상태 업데이트 실패');
      }

      setItems((prev) =>
        prev.map((item) => (item.id === id ? { ...item, status } : item))
      );
    } catch (err) {
      console.error(err);
      alert('상태 업데이트 실패');
    }
  };

  const handleCreateSuccess = () => {
    setActiveTab('lost'); // Or 'found', depending on what was created, but default to lost for now
    fetchItems();
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      <Header activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'create' ? (
          <ItemForm 
            onSuccess={handleCreateSuccess} 
            onCancel={() => setActiveTab('lost')} 
          />
        ) : (
          <>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-slate-900">
                {activeTab === 'lost' ? '분실물 목록' : '습득물 목록'}
              </h2>
              <span className="text-sm text-slate-500">
                총 {items.length}개의 항목
              </span>
            </div>

            {loading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="bg-white rounded-xl shadow-sm border border-slate-200 p-5 h-64 animate-pulse">
                    <div className="h-4 bg-slate-200 rounded w-1/4 mb-4"></div>
                    <div className="h-6 bg-slate-200 rounded w-3/4 mb-4"></div>
                    <div className="h-4 bg-slate-200 rounded w-full mb-2"></div>
                    <div className="h-4 bg-slate-200 rounded w-5/6 mb-4"></div>
                    <div className="h-4 bg-slate-200 rounded w-1/2"></div>
                  </div>
                ))}
              </div>
            ) : error ? (
              <div className="text-center py-12 bg-white rounded-xl border border-red-200">
                <p className="text-red-600 mb-2">목록을 불러오는 중 오류가 발생했습니다</p>
                <button 
                  onClick={fetchItems}
                  className="text-blue-600 hover:underline text-sm"
                >
                  다시 시도
                </button>
              </div>
            ) : items.length === 0 ? (
              <div className="text-center py-16 bg-white rounded-xl border border-dashed border-slate-300">
                <div className="mx-auto h-12 w-12 text-slate-400 mb-4">
                  {activeTab === 'lost' ? (
                    <svg className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  ) : (
                    <svg className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                    </svg>
                  )}
                </div>
                <h3 className="text-lg font-medium text-slate-900 mb-1">등록된 물건이 없습니다</h3>
                <p className="text-slate-500 mb-6">
                  {activeTab === 'lost' 
                    ? "아직 등록된 분실물이 없습니다." 
                    : "아직 등록된 습득물이 없습니다."}
                </p>
                <button
                  onClick={() => setActiveTab('create')}
                  className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700"
                >
                  새 물건 등록하기
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {items.map((item) => (
                  <ItemCard 
                    key={item.id} 
                    item={item} 
                    onStatusChange={handleStatusChange} 
                  />
                ))}
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}

