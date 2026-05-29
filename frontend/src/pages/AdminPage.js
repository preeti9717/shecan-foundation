import React, { useState, useEffect } from 'react';

const API_URL = 'http://localhost:5000/api';

export default function AdminPage() {
  const [submissions, setSubmissions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchSubmissions = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await fetch(`${API_URL}/submissions`);
      const data = await res.json();
      setSubmissions(data.submissions || []);
    } catch {
      setError('Could not connect to server.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSubmissions();
  }, []);

  const formatDate = (iso) => {
    return new Date(iso).toLocaleString('en-IN', {
      day: 'numeric', month: 'short', year: 'numeric',
      hour: '2-digit', minute: '2-digit',
    });
  };

  return (
    <main className="flex-1 px-4 py-12 max-w-5xl mx-auto w-full">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-serif text-4xl text-gray-900 mb-1">Admin Panel</h1>
          <p className="text-gray-400 text-sm">All form submissions from She Can Foundation</p>
        </div>
        <button
          onClick={fetchSubmissions}
          className="flex items-center gap-2 px-4 py-2 rounded-xl border border-rose-200 text-rose-500 text-sm font-medium hover:bg-rose-50 transition-colors"
        >
          ↻ Refresh
        </button>
      </div>

      {/* Stats card */}
      <div className="bg-white rounded-2xl border border-rose-100 shadow p-5 mb-6 flex items-center gap-4">
        <div className="w-12 h-12 rounded-full bg-rose-100 flex items-center justify-center text-rose-500 text-xl">
          📬
        </div>
        <div>
          <p className="text-2xl font-semibold text-gray-900">{submissions.length}</p>
          <p className="text-gray-400 text-sm">Total Submissions</p>
        </div>
      </div>

      {/* Content */}
      {loading ? (
        <div className="flex items-center justify-center py-24 text-gray-400">
          <svg className="w-5 h-5 animate-spin mr-2" viewBox="0 0 24 24" fill="none">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
          </svg>
          Loading submissions…
        </div>
      ) : error ? (
        <div className="text-center py-24 text-red-400">{error}</div>
      ) : submissions.length === 0 ? (
        <div className="text-center py-24 text-gray-400">
          <p className="text-5xl mb-4">📭</p>
          <p className="font-medium">No submissions yet.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {submissions.map((s, i) => (
            <div
              key={s._id || i}
              className="bg-white rounded-2xl border border-rose-100 shadow-sm p-6 hover:shadow-md transition-shadow"
            >
              <div className="flex items-start justify-between gap-4 flex-wrap">
                <div>
                  <h3 className="font-semibold text-gray-900 text-base">{s.name}</h3>
                  <a
                    href={`mailto:${s.email}`}
                    className="text-rose-500 text-sm hover:underline"
                  >
                    {s.email}
                  </a>
                </div>
                <span className="text-xs text-gray-400 bg-gray-50 px-3 py-1 rounded-full whitespace-nowrap">
                  {formatDate(s.submittedAt)}
                </span>
              </div>
              <p className="mt-3 text-gray-600 text-sm leading-relaxed border-t border-rose-50 pt-3">
                {s.message}
              </p>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}


