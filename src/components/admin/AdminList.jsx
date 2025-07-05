import React from 'react';
import { Loader2 } from 'lucide-react';

const AdminList = ({ title, items, loading, renderItem }) => (
  <div>
    <h3 className="text-lg font-serif text-primary mb-2">{title} ({items.length})</h3>
    {loading ? <Loader2 className="animate-spin" /> : items.length > 0 ? (
    <div className="space-y-3 max-h-72 overflow-y-auto pr-2 border p-2 rounded-md bg-background">
      {items.map(item => renderItem(item))}
    </div>
    ) : <p className="text-sm text-text-secondary italic p-2">No items in this category.</p>}
  </div>
);

export default AdminList;