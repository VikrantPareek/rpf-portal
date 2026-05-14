'use client';
import { useEffect, useState } from 'react';

interface Customer { id: number; name: string; created_at: string; }

export default function CustomersClient({ role }: { role: string }) {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [newName, setNewName] = useState('');
  const [loading, setLoading] = useState(true);

  async function fetchCustomers() {
    const res = await fetch('/api/customers');
    const data = await res.json();
    setCustomers(data);
    setLoading(false);
  }

  useEffect(() => { fetchCustomers(); }, []);

  async function addCustomer() {
    if (!newName.trim()) return;
    await fetch('/api/customers', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: newName }),
    });
    setNewName('');
    fetchCustomers();
  }

  async function deleteCustomer(id: number) {
    await fetch('/api/customers', {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id }),
    });
    fetchCustomers();
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-white tracking-wide">Customers</h1>
        <p className="text-zinc-500 text-sm mt-1">{customers.length} total customers</p>
      </div>

      {role === 'admin' && (
        <div className="flex gap-3 mb-8">
          <input
            value={newName}
            onChange={e => setNewName(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && addCustomer()}
            placeholder="Customer name..."
            className="flex-1 bg-zinc-900 border border-zinc-700 text-white rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-cyan-500 transition-colors"
          />
          <button
            onClick={addCustomer}
            className="bg-cyan-500 hover:bg-cyan-400 text-black font-bold px-6 py-3 rounded-lg text-sm tracking-widest uppercase transition-colors"
          >
            Add
          </button>
        </div>
      )}

      {loading ? (
        <div className="text-zinc-500 text-sm">Loading...</div>
      ) : customers.length === 0 ? (
        <div className="text-center py-16 text-zinc-600 border border-dashed border-zinc-800 rounded-xl">
          <p className="text-4xl mb-3">👥</p>
          <p className="text-sm tracking-wider">No customers yet</p>
        </div>
      ) : (
        <div className="grid gap-3">
          {customers.map(c => (
            <div
              key={c.id}
              className="flex items-center justify-between bg-zinc-900 border border-zinc-800 rounded-xl px-5 py-4 hover:border-zinc-700 transition-colors"
            >
              <div>
                <p className="text-white font-medium">{c.name}</p>
                <p className="text-zinc-600 text-xs mt-0.5">
                  Added {new Date(c.created_at).toLocaleDateString()}
                </p>
              </div>
              {role === 'admin' && (
                <button
                  onClick={() => deleteCustomer(c.id)}
                  className="text-zinc-600 hover:text-red-400 text-xs tracking-widest uppercase transition-colors"
                >
                  Remove
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}