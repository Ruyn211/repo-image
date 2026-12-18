import React, { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';

const CDN = 'https://cloud.g4vn.com.vn/clothing';
const TYPES = ['mask', 'helmet', 'ears', 'glasses', 'chain', 'tshirt', 'torso', 'bproof', 'bracelets', 'watches', 'bag', 'pants', 'shoes', 'arms'];
const MAX_DRAWABLE = 1000;
const MAX_TEXTURE = 15;

function makeItem(gender, type, drawable, texture) {
  const file = `${gender}_${type}_${drawable}_${texture}.webp`;
  return { gender, type, drawable, texture, file, url: `${CDN}/${gender}/${type}/${file}` };
}

function App() {
  const [gender, setGender] = useState('all');
  const [query, setQuery] = useState('');
  const [type, setType] = useState('tshirt');
  const [drawable, setDrawable] = useState('0');
  const [texture, setTexture] = useState('all');
  const [checked, setChecked] = useState(0);

  const candidates = useMemo(() => {
    const search = query.trim().toLowerCase().match(/^(male|female)_([a-z]+)_(\d+)_(\d+)$/);
    const selectedType = search ? search[2] : type;
    const selectedDrawable = search ? search[3] : drawable;
    const selectedTexture = search ? search[4] : texture;
    const genders = search ? [search[1]] : gender === 'all' ? ['male', 'female'] : [gender];
    if (!selectedType || selectedDrawable === 'all') return [];
    const textures = selectedTexture === 'all' ? Array.from({ length: MAX_TEXTURE + 1 }, (_, i) => i) : [Number(selectedTexture)];
    return genders.flatMap((itemGender) => textures.map((itemTexture) => makeItem(itemGender, selectedType, Number(selectedDrawable), itemTexture)));
  }, [gender, query, type, drawable, texture]);

  const reset = () => { setGender('all'); setQuery(''); setType('tshirt'); setDrawable('0'); setTexture('all'); setChecked(0); };

  return <main className="shell">
    <header><div><h1>Clothing Cloud</h1><p className="sub">Tìm ảnh trực tiếp từ cloud.g4vn.com.vn cho ox_inventory</p></div><div className="badge">REMOTE CDN • WEBP</div></header>
    <section className="toolbar">
      <input className="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Ví dụ: male_torso_123_4" />
      <select value={type} onChange={(event) => setType(event.target.value)}>{TYPES.map((item) => <option key={item}>{item}</option>)}</select>
      <select value={drawable} onChange={(event) => setDrawable(event.target.value)}>{Array.from({ length: MAX_DRAWABLE + 1 }, (_, i) => <option key={i} value={i}>Drawable {i}</option>)}</select>
      <select value={texture} onChange={(event) => setTexture(event.target.value)}><option value="all">Tất cả texture</option>{Array.from({ length: MAX_TEXTURE + 1 }, (_, i) => <option key={i} value={i}>Texture {i}</option>)}</select>
      <button onClick={reset}>Xóa bộ lọc</button>
    </section>
    <nav className="tabs">{[['all', 'Tất cả'], ['male', 'Nam'], ['female', 'Nữ']].map(([value, label]) => <button key={value} className={gender === value ? 'active' : ''} onClick={() => setGender(value)}>{label}</button>)}</nav>
    <div className="stats">{checked || candidates.length} ảnh đang kiểm tra • Nguồn: {CDN}/{gender === 'all' ? '{gender}' : gender}/{type}/...</div>
    {!candidates.length && <div className="empty">Chọn drawable hoặc nhập đầy đủ tên ảnh để tải ảnh từ cloud.</div>}
    <section className="grid">{candidates.map((item) => <article className="card" key={item.url}><div className="preview"><img loading="lazy" src={item.url} alt={item.file} onLoad={() => setChecked((value) => value + 1)} onError={(event) => { event.currentTarget.closest('.card').remove(); }} /></div><div className="info"><div className="title">{item.file}</div><div className="meta">{item.gender.toUpperCase()} · {item.type} · drawable {item.drawable} · texture {item.texture}</div></div></article>)}</section>
  </main>;
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>);
