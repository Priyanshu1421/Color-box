import React from 'react';
import useFetch from './component/userFetch';
import './App.css';

const API_URL = 'https://jsonplaceholder.typicode.com/photos?_limit=20';

const COLORS = [
  '#e84393',
  '#546de5',
  '#0097e6',
  '#4834d4',
  '#6ab04c',
  '#be2edd',
  '#7bed9f',
  '#00d2d3',
  '#eb2f06',
  '#10ac84',
  '#e15f41',
  '#55efc4',
];

function App() {
  const { data, loading, error } = useFetch(API_URL);

  if (loading) {
    return (
      <div className="status-container">
        <h2>Loading Photos...</h2>
      </div>
    );
  }

  if (error) {
    return (
      <div className="status-container error">
        <h2>Error: {error}</h2>
      </div>
    );
  }

  return (
    <div className="app-container">
      <header className="header">
        <h1>Photos</h1>
      </header>

      <main className="photo-grid">
        {data &&
          data.map((photo, index) => {
            const bgColor = COLORS[(photo.id ?? index) % COLORS.length];

            return (
              <div key={photo.id} className="photo-card">
                <div
                  className="color-box"
                  style={{ backgroundColor: bgColor }}
                  aria-label={`Color block for ${photo.title}`}
                >
                  <span className="color-dimensions">600 x 600</span>
                </div>
                <p className="photo-title" title={photo.title}>
                  {photo.title}
                </p>
              </div>
            );
          })}
      </main>
    </div>
  );
}

export default App;