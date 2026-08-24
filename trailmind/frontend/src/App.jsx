import { useState } from 'react';

export default function App() {
  const [form, setForm] = useState({
    destination: '',
    duration_days: 3,
    dietary_constraints: 'None',
    budget_level: 'Moderate',
  });
  const [loading, setLoading] = useState(false);
  const [itinerary, setItinerary] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setItinerary('');

    try {
      const res = await fetch('http://localhost:8000/api/plan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.detail || 'Failed to generate itinerary');
      setItinerary(data.itinerary);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 p-8 flex flex-col items-center">
      <div className="max-w-2xl w-full">
        <header className="mb-8 text-center">
          <h1 className="text-4xl font-bold tracking-tight text-indigo-400">TrailMind 🧭</h1>
          <p className="text-slate-400 mt-2">Agentic Multi-Agent Trip Planner powered by RocketRide</p>
        </header>

        <form onSubmit={handleSubmit} className="bg-slate-800 p-6 rounded-xl shadow-lg border border-slate-700 space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Destination</label>
            <input
              type="text"
              required
              placeholder="e.g., Kyoto, Japan"
              className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2.5 text-white"
              value={form.destination}
              onChange={(e) => setForm({ ...form, destination: e.target.value })}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Duration (Days)</label>
              <input
                type="number"
                min="1"
                max="14"
                className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2.5 text-white"
                value={form.duration_days}
                onChange={(e) => setForm({ ...form, duration_days: parseInt(e.target.value, 10) })}
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Budget</label>
              <select
                className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2.5 text-white"
                value={form.budget_level}
                onChange={(e) => setForm({ ...form, budget_level: e.target.value })}
              >
                <option value="Budget">Budget</option>
                <option value="Moderate">Moderate</option>
                <option value="Luxury">Luxury</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Dietary Constraints</label>
            <input
              type="text"
              placeholder="e.g., Vegan, Halal, Gluten-Free"
              className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2.5 text-white"
              value={form.dietary_constraints}
              onChange={(e) => setForm({ ...form, dietary_constraints: e.target.value })}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 px-4 bg-indigo-600 hover:bg-indigo-500 rounded-lg font-medium transition disabled:opacity-50"
          >
            {loading ? 'Orchestrating Agents...' : 'Generate Itinerary'}
          </button>
        </form>

        {error && (
          <div className="mt-4 p-4 bg-red-900/50 border border-red-500 rounded-lg text-red-200">
            {error}
          </div>
        )}

        {itinerary && (
          <div className="mt-8 bg-slate-800 p-6 rounded-xl border border-slate-700">
            <h2 className="text-xl font-semibold mb-4 text-indigo-300">Sequenced Plan</h2>
            <div className="whitespace-pre-wrap font-mono text-sm leading-relaxed text-slate-300 bg-slate-950 p-4 rounded-lg">
              {itinerary}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
