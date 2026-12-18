import React, { useEffect, useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';

const CDN = 'https://cloud.g4vn.com.vn/clothing';
const FEMALE_DRAWABLE_MAX = { arms: 270, bag: 578, bproof: 149, bracelets: 22, chain: 559, ears: 22, glasses: 106, helmet: 302, mask: 314, pants: 346, shoes: 389, torso: 1694, tshirt: 810, watches: 48 };
const MALE_DRAWABLE_MAX = { arms: 252, bag: 556, bproof: 116, bracelets: 15, chain: 410, ears: 41, glasses: 81, helmet: 342, mask: 311, pants: 371, shoes: 361, torso: 1301, tshirt: 382, watches: 56 };
const TYPES = Object.keys(FEMALE_DRAWABLE_MAX);
const MAX_TEXTURE = 15;

function makeItem(gender, type, drawable, texture) {
  const file = `${gender}_${type}_${drawable}_${texture}.webp`;
  return { gender, type, drawable, texture, file, url: `${CDN}/${gender}/${type}/${file}` };
}

function App() {
  const [gender, setGender] = useState('female');
  const [query, setQuery] = useState('');
  const [type, setType] = useState('tshirt');
  const [drawable, setDrawable] = useState('all');
  const [texture, setTexture] = useState('all');
  const [visibleCount, setVisibleCount] = useState(100);
  const [failedUrls, setFailedUrls] = useState(() => new Set());
  const [selectedImage, setSelectedImage] = useState(null);

  const candidates = useMemo(() => {
    const search = query.trim().toLowerCase().match(/^(male|female)_([a-z]+)_(\d+)_(\d+)$/);
    const selectedType = search ? search[2] : type;
    const selectedDrawable = search ? search[3] : drawable;
    const selectedTexture = search ? search[4] : texture;
    const genders = search ? [search[1]] : gender === 'all' ? ['male', 'female'] : [gender];
    if (!selectedType) return [];
    const textures = selectedTexture === 'all' ? Array.from({ length: MAX_TEXTURE + 1 }, (_, i) => i) : [Number(selectedTexture)];
    return genders.flatMap((itemGender) => {
      const maxDrawable = itemGender === 'female' ? FEMALE_DRAWABLE_MAX[selectedType] ?? 0 : MALE_DRAWABLE_MAX[selectedType] ?? 0;
      const drawables = selectedDrawable === 'all' ? Array.from({ length: maxDrawable + 1 }, (_, i) => maxDrawable - i) : [Number(selectedDrawable)];
      return drawables.flatMap((itemDrawable) => textures.map((itemTexture) => makeItem(itemGender, selectedType, itemDrawable, itemTexture)));
    });
  }, [gender, query, type, drawable, texture]);

  useEffect(() => { setFailedUrls(new Set()); setVisibleCount(100); }, [gender, query, type, drawable, texture]);
  const reset = () => { setGender('female'); setQuery(''); setType('tshirt'); setDrawable('all'); setTexture('all'); };
  const availableItems = candidates.filter((item) => !failedUrls.has(item.url));
  const visibleItems = availableItems.slice(0, visibleCount);

  return <main className="shell">
    <header><div><h1>Clothing Cloud</h1><p className="sub">Tìm ảnh trực tiếp từ cloud.g4vn.com.vn cho ox_inventory</p></div><div className="badge">REMOTE CDN • WEBP</div></header>
    <section className="toolbar">
      <input className="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Ví dụ: male_torso_123_4" />
      <select value={type} onChange={(event) => setType(event.target.value)}>{TYPES.map((item) => <option key={item}>{item}</option>)}</select>
      <select value={drawable} onChange={(event) => { setDrawable(event.target.value); setVisibleCount(100); }}><option value="all">Tất cả drawable</option>{Array.from({ length: (gender === 'female' ? FEMALE_DRAWABLE_MAX[type] : gender === 'male' ? MALE_DRAWABLE_MAX[type] : Math.max(FEMALE_DRAWABLE_MAX[type] ?? 0, MALE_DRAWABLE_MAX[type] ?? 0)) + 1 }, (_, i) => { const value = (gender === 'female' ? FEMALE_DRAWABLE_MAX[type] : gender === 'male' ? MALE_DRAWABLE_MAX[type] : Math.max(FEMALE_DRAWABLE_MAX[type] ?? 0, MALE_DRAWABLE_MAX[type] ?? 0)) - i; return <option key={value} value={value}>Drawable {value}</option>; })}</select>
      <select value={texture} onChange={(event) => setTexture(event.target.value)}><option value="all">Tất cả texture</option>{Array.from({ length: MAX_TEXTURE + 1 }, (_, i) => <option key={i} value={i}>Texture {i}</option>)}</select>
      <button onClick={reset}>Xóa bộ lọc</button>
    </section>
    <nav className="tabs">{[['all', 'Tất cả'], ['male', 'Nam'], ['female', 'Nữ']].map(([value, label]) => <button key={value} className={gender === value ? 'active' : ''} onClick={() => setGender(value)}>{label}</button>)}</nav>
    <div className="stats">{candidates.length.toLocaleString()} URL đang tìm • Hiển thị {Math.min(visibleCount, availableItems.length).toLocaleString()} • Nguồn: {CDN}/{gender === 'all' ? '{gender}' : gender}/{type}/...</div>
    {!candidates.length && <div className="empty">Không có URL phù hợp.</div>}
    <section className="grid">{visibleItems.map((item) => <article className="card" key={item.url} onClick={() => setSelectedImage(item)}><div className="preview"><img loading="lazy" src={item.url} alt={item.file} onError={() => setFailedUrls((previous) => new Set(previous).add(item.url))} /></div><div className="info"><div className="title">{item.file}</div><div className="meta">{item.gender.toUpperCase()} · {item.type} · drawable {item.drawable} · texture {item.texture}</div></div></article>)}</section>
    {visibleCount < availableItems.length && <button className="load-more" onClick={() => setVisibleCount((value) => value + 100)}>Tải thêm 100 ảnh</button>}
    {selectedImage && <div className="modal-backdrop" role="presentation" onClick={() => setSelectedImage(null)}><div className="modal" role="dialog" aria-modal="true" onClick={(event) => event.stopPropagation()}><button className="modal-close" onClick={() => setSelectedImage(null)} aria-label="Đóng">×</button><img src={selectedImage.url} alt={selectedImage.file} /><div className="modal-title">{selectedImage.file}</div><div className="modal-meta">{selectedImage.gender.toUpperCase()} · {selectedImage.type} · drawable {selectedImage.drawable} · texture {selectedImage.texture}</div></div></div>}
  </main>;
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>);
