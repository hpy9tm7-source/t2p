import { useCallback, useEffect, useState } from 'react';
import './App.css';

const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || 'http://localhost:4000').replace(/\/$/, '');

function App() {
  const [items, setItems] = useState([]);
  const [health, setHealth] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadData = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const [healthResponse, itemsResponse] = await Promise.all([
        fetch(`${API_BASE_URL}/health`),
        fetch(`${API_BASE_URL}/api/items`),
      ]);

      if (!healthResponse.ok) {
        throw new Error(`Health check failed with status ${healthResponse.status}`);
      }

      if (!itemsResponse.ok) {
        throw new Error(`Item fetch failed with status ${itemsResponse.status}`);
      }

      const [healthData, itemsData] = await Promise.all([
        healthResponse.json(),
        itemsResponse.json(),
      ]);

      setHealth(healthData);
      setItems(itemsData.items ?? []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  return (
    <div className="app">
      <header>
        <h1>Deployment Demo Frontend</h1>
        <p>Powered by React, Vite, and an Express + MongoDB API.</p>
      </header>

      <section className="status">
        <div className="status-card">
          <h2>Backend status</h2>
          {loading && <p>Loading...</p>}
          {error && <p className="error">{error}</p>}
          {health && !error && (
            <ul>
              <li>
                <strong>Status:</strong> {health.status}
              </li>
              <li>
                <strong>MongoDB state:</strong> {health.mongoConnectionState}
              </li>
              <li>
                <strong>Timestamp:</strong> {new Date(health.timestamp).toLocaleString()}
              </li>
            </ul>
          )}
          <button type="button" onClick={loadData} disabled={loading}>
            Refresh
          </button>
        </div>
      </section>

      <section className="items">
        <h2>Seeded catalog</h2>
        <p>The API returns these items after running the seed script.</p>
        <div className="grid">
          {items.map((item) => (
            <article className="card" key={item._id}>
              <h3>{item.name}</h3>
              {item.description && <p>{item.description}</p>}
              <span className="price">${item.price}</span>
            </article>
          ))}
          {!loading && items.length === 0 && (
            <p>No items found. Run the seed script to populate the database.</p>
          )}
        </div>
      </section>
    </div>
  );
}

export default App;
