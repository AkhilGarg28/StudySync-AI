import React, { useEffect, useState } from 'react';
import api from '../services/api';

const Bookmarks = () => {
  const [items, setItems] = useState([]);
  useEffect(() => { api.get('/users/me/bookmarks').then((r) => setItems(r.data.data || [])).catch(() => {}); }, []);
  return (
    <div className="grid md:grid-cols-2 gap-3">
      {items.map((l) => <div key={l._id} className="bg-white border rounded-xl p-4"><div className="font-medium text-sm">{l.topic}</div><div className="text-xs text-gray-500">{l.subject}</div></div>)}
      {!items.length && <div className="text-sm text-gray-400">No bookmarks yet.</div>}
    </div>
  );
};

export default Bookmarks;
