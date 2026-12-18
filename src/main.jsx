import React, { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';

const RANGES = {
  female: { tshirt: [[0, 15], [1, 15], [2, 0], [3, 0], [4, 2]] },
  male: { torso: [[0, 15], [1, 15], [2, 15], [3, 6]] },
};

const ITEMS = Object.entries(RANGES).flatMap(([gender, types]) =>
  Object.entries(types).flatMap(([type, draws]) =>
    draws.flatMap(([drawable, maxTexture]) =>
      Array.from({ length: maxTexture + 1 }, (_, texture) => {
        const file = `${gender}_${type}_${drawable}_${texture}.webp`;
        return { gender, type, drawable, texture, file, url: `clothing/${gender}/${type}/${file}` };
      }),
    ),
  ),
);

function Select({ value, onChange, children }) {
  return <select value={value} onChange={(event) => onChange(event.target.value)}>{children}</select>;
}

function App() {
  const [gender, setGender] = useState('all');
  const [query, setQuery] = useState('');
  const [type, setType] = useState('all');
  const [drawable, setDrawable] = useState('all');
  const [texture, setTexture] = useState('all');

  const types = [...new Set(ITEMS.map((item) => item.type))].sort();
  const drawables = [...new Set(ITEMS.map((item) => item.drawable))].sort((a, b) => a - b);
  const textures = [...new Set(ITEMS.map((item) => item.texture))].sort((a, b) => a - b);

  const filtered = useMemo(() => {
    const search = query.trim().toLowerCase();
    return ITEMS.filter((item) =>
      (gender === 'all' || item.gender === gender) &&
      (type === 'all' || item.type === type) &&
      (drawable === 'all' || String(item.drawable) === drawable) &&
      (texture === 'all' || String(item.texture) === texture) &&
      (!search || item.file.toLowerCase().includes(search)),
    );
  }, [gender, query, type, drawable, texture]);

  const reset = () => {
    setGender('all'); setQuery(''); setType('all'); setDrawable('all'); setTexture('all');
  };

  return <main className="shell">
    <header><div><h1>Clothing Cloud</h1><p className="sub">Tìm và kiểm tra ảnh quần áo cho ox_inventory</p></div><div className="badge">REACT • STATIC CDN</div></header>
    <section className="toolbar">
      <input className="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Tìm tên ảnh, drawable, texture..." />
      <Select value={type} onChange={setType}><option value="all">Tất cả loại</option>{types.map((item) => <option key={item}>{item}</option>)}</Select>
      <Select value={drawable} onChange={setDrawable}><option value="all">Tất cả drawable</option>{drawables.map((item) => <option key={item}>{item}</option>)}</Select>
      <Select value={texture} onChange={setTexture}><option value="all">Tất cả texture</option>{textures.map((item) => <option key={item}>{item}</option>)}</Select>
      <button onClick={reset}>Xóa bộ lọc</button>
    </section>
    <nav className="tabs">{[['all', 'Tất cả'], ['male', 'Nam'], ['female', 'Nữ']].map(([value, label]) => <button key={value} className={gender === value ? 'active' : ''} onClick={() => setGender(value)}>{label}</button>)}</nav>
    <div className="stats">{filtered.length} ảnh • {gender === 'all' ? 'Nam + Nữ' : gender === 'male' ? 'Nam' : 'Nữ'} • CDN path: clothing/&#123;gender&#125;/&#123;type&#125;/...</div>
    <section className="grid">{filtered.length ? filtered.map((item) => <article className="card" key={item.url}><div className="preview"><img loading="lazy" src={item.url} alt={item.file} /></div><div className="info"><div className="title">{item.file}</div><div className="meta">{item.gender.toUpperCase()} · {item.type} · drawable {item.drawable} · texture {item.texture}</div></div></article>) : <div className="empty">Không tìm thấy ảnh phù hợp.</div>}</section>
  </main>;
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>);
