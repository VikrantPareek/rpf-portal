'use client';
import { useEffect, useState } from 'react';

interface RFP { id: number; headline: string; description: string; created_at: string; }

export default function RFPClient({ role }: { role: string }) {
  const [rfps, setRfps] = useState<RFP[]>([]);
  const [headline, setHeadline] = useState('');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);

  async function fetchRFPs() {
    const res = await fetch('/api/rfp');
    const data = await res.json();
    setRfps(data);
    setLoading(false);
  }

  useEffect(() => { fetchRFPs(); }, []);

  async function addRFP() {
    if (!headline.trim() || !description.trim()) return;
    await fetch('/api/rfp', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ headline, description }),
    });
    setHeadline('');
    setDescription('');
    setShowForm(false);
    fetchRFPs();
  }

  async function deleteRFP(id: number) {
    await fetch('/api/rfp', {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id }),
    });
    fetchRFPs();
  }

  return (
    <div>
      <div className="flex items-start justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-wide">RFP Requests</h1>
          <p className="text-zinc-500 text-sm mt-1">{rfps.length} total requests</p>
        </div>
        {role === 'admin' && (
          <button
            onClick={() => setShowForm(!showForm)}
            className="bg-cyan-500 hover:bg-cyan-400 text-black font-bold px-5 py-2.5 rounded-lg text-sm tracking-widest uppercase transition-colors"
          >
            {showForm ? 'Cancel' : '+ New RFP'}
          </button>
        )}
      </div>

      {showForm && role === 'admin' && (
        <div className="bg-zinc-900 border border-cyan-900 rounded-xl p-6 mb-8 space-y-4">
          <h2 className="text-cyan-400 text-xs tracking-widest uppercase font-bold">New RFP Request</h2>
          <input
            value={headline}
            onChange={e => setHeadline(e.target.value)}
            placeholder="Headline..."
            className="w-full bg-zinc-800 border border-zinc-700 text-white rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-cyan-500 transition-colors"
          />
          <textarea
            value={description}
            onChange={e => setDescription(e.target.value)}
            placeholder="Description..."
            rows={4}
            className="w-full bg-zinc-800 border border-zinc-700 text-white rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-cyan-500 transition-colors resize-none"
          />
          <button
            onClick={addRFP}
            className="bg-cyan-500 hover:bg-cyan-400 text-black font-bold px-6 py-2.5 rounded-lg text-sm tracking-widest uppercase transition-colors"
          >
            Submit RFP
          </button>
        </div>
      )}

      {loading ? (
        <div className="text-zinc-500 text-sm">Loading...</div>
      ) : rfps.length === 0 ? (
        <div className="text-center py-16 text-zinc-600 border border-dashed border-zinc-800 rounded-xl">
          <p className="text-4xl mb-3">📋</p>
          <p className="text-sm tracking-wider">No RFP requests yet</p>
        </div>
      ) : (
        <div className="grid gap-4">
          {rfps.map(r => (
            <div
              key={r.id}
              className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 hover:border-zinc-700 transition-colors"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="bg-cyan-950 text-cyan-400 text-xs px-2 py-0.5 rounded font-bold tracking-widest uppercase">RFP</span>
                    <span className="text-zinc-600 text-xs">
                      {new Date(r.created_at).toLocaleDateString()}
                    </span>
                  </div>
                  <h3 className="text-white font-semibold text-lg mb-2">{r.headline}</h3>
                  <p className="text-zinc-400 text-sm leading-relaxed">{r.description}</p>
                </div>
                {role === 'admin' && (
                  <button
                    onClick={() => deleteRFP(r.id)}
                    className="text-zinc-600 hover:text-red-400 text-xs tracking-widest uppercase transition-colors shrink-0"
                  >
                    Delete
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}