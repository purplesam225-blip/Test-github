import React from 'react';
import { format } from 'date-fns';
import { MapPin, Calendar, Phone, CheckCircle, AlertCircle } from 'lucide-react';
import { Item } from '../types';

interface ItemCardProps {
  item: Item;
  onStatusChange: (id: number, status: 'open' | 'resolved') => void;
}

const ItemCard: React.FC<ItemCardProps> = ({ item, onStatusChange }) => {
  const isLost = item.type === 'lost';
  const isResolved = item.status === 'resolved';

  return (
    <div className={`bg-white rounded-xl shadow-sm border ${isResolved ? 'border-slate-200 bg-slate-50 opacity-75' : 'border-slate-200'} overflow-hidden hover:shadow-md transition-shadow`}>
      <div className="p-5">
        <div className="flex justify-between items-start mb-3">
          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
            isLost 
              ? 'bg-red-100 text-red-800' 
              : 'bg-emerald-100 text-emerald-800'
          }`}>
            {isLost ? 'Lost' : 'Found'}
          </span>
          <span className="text-xs text-slate-500">
            {format(new Date(item.created_at), 'MMM d, yyyy')}
          </span>
        </div>
        
        <h3 className={`text-lg font-semibold text-slate-900 mb-2 ${isResolved ? 'line-through text-slate-500' : ''}`}>
          {item.title}
        </h3>
        
        <p className="text-slate-600 text-sm mb-4 line-clamp-3">
          {item.description}
        </p>
        
        <div className="space-y-2 mb-4">
          <div className="flex items-center text-sm text-slate-500">
            <MapPin className="w-4 h-4 mr-2 text-slate-400" />
            {item.location || 'Unknown location'}
          </div>
          <div className="flex items-center text-sm text-slate-500">
            <Calendar className="w-4 h-4 mr-2 text-slate-400" />
            {item.date ? format(new Date(item.date), 'MMM d, yyyy') : 'Date unknown'}
          </div>
          {item.contact && (
            <div className="flex items-center text-sm text-slate-500">
              <Phone className="w-4 h-4 mr-2 text-slate-400" />
              {item.contact}
            </div>
          )}
        </div>

        <div className="pt-4 border-t border-slate-100 flex justify-between items-center">
          {isResolved ? (
            <div className="flex items-center text-emerald-600 text-sm font-medium">
              <CheckCircle className="w-4 h-4 mr-1.5" />
              Resolved
            </div>
          ) : (
            <div className="flex items-center text-amber-600 text-sm font-medium">
              <AlertCircle className="w-4 h-4 mr-1.5" />
              Open
            </div>
          )}
          
          <button
            onClick={() => onStatusChange(item.id, isResolved ? 'open' : 'resolved')}
            className={`text-xs font-medium px-3 py-1.5 rounded-md transition-colors ${
              isResolved
                ? 'text-slate-500 hover:bg-slate-200 bg-slate-100'
                : 'text-blue-600 hover:bg-blue-50 bg-white border border-blue-200'
            }`}
          >
            Mark as {isResolved ? 'Open' : 'Resolved'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ItemCard;
