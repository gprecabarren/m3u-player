'use client';

import { useEffect, useMemo, useState } from 'react';
import QRCode from 'qrcode';

type View = 'pair' | 'sync' | 'home' | 'guide' | 'settings';

const channels = [
  { id: 1, name: 'Neko Noticias', tag: 'NN', color: '#ff654a', now: 'Actualidad central', next: 'El tiempo', progress: 68 },
  { id: 2, name: 'Deportes Uno', tag: 'D1', color: '#3d77ed', now: 'Fútbol en vivo', next: 'Resumen deportivo', progress: 42 },
  { id: 3, name: 'Cine Aurora', tag: 'CA', color: '#a25cf1', now: 'Horizonte azul', next: 'Tras bambalinas', progress: 76 },
  { id: 4, name: 'Mundo Kids', tag: 'MK', color: '#19b99a', now: 'Planeta mini', next: 'Aventuras de Momo', progress: 31 },
  { id: 5, name: 'Cocina+', tag: 'C+', color: '#ee9d35', now: 'Sabores del sur', next: 'Mesa para todos', progress: 55 },
  { id: 6, name: 'Documenta', tag: 'DO', color: '#2f9fc1', now: 'Océanos vivos', next: 'Ciudades futuras', progress: 23 },
];

const pairingCode = 'NEKO-A3F8';

export default function TvPage() {
  const [view, setView] = useState<View>('pair');
  const [qr, setQr] = useState('');
  const [selected, setSelected] = useState(0);
  const [previewing, setPreviewing] = useState(false);

  const portalUrl = useMemo(() => {
    if (typeof window === 'undefined') return `https://app.nekoiptv.com/?pair=${pairingCode}`;
    return `${window.location.origin}/?pair=${pairingCode}`;
  }, []);

  useEffect(() => {
    QRCode.toDataURL(portalUrl, { margin: 1, width: 360, color: { dark: '#071b3d', light: '#ffffff' } }).then(setQr);
  }, [portalUrl]);

  useEffect(() => {
    function handleRemote(event: KeyboardEvent) {
      if (view !== 'home') return;
      if (event.key === 'ArrowRight' || event.key === 'ArrowDown') setSelected((value) => (value + 1) % channels.length);
      if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') setSelected((value) => (value - 1 + channels.length) % channels.length);
      if (event.key === 'Enter') setPreviewing(true);
      if (event.key === 'Escape' || event.key === 'Backspace') setPreviewing(false);
    }
    window.addEventListener('keydown', handleRemote);
    return () => window.removeEventListener('keydown', handleRemote);
  }, [view]);

  function simulatePairing() {
    setView('sync');
    window.setTimeout(() => setView('home'), 1600);
  }

  if (view === 'pair' || view === 'sync') {
    return (
      <main className="tv-pair-shell">
        <div className="tv-pair-glow" />
        <header className="tv-topbar"><div className="brand-lockup"><img src="/neko-logo.png" alt="" /><span>Neko IPTV</span></div><div className="tv-badges"><span>Samsung + LG</span><span>ES⌄</span></div></header>
        {view === 'sync' ? (
          <section className="tv-sync-state"><span className="sync-check">✓</span><p>TELEVISOR VINCULADO</p><h1>Preparando tu espacio</h1><span>Recuperando listas, EPG y preferencias…</span><div className="sync-progress"><i /></div></section>
        ) : (
          <section className="tv-pair-content">
            <div className="tv-pair-copy"><p className="tv-eyebrow"><i /> LISTO PARA VINCULAR</p><h1>Tu televisión,<br /><em>a tu manera.</em></h1><p>Escanea el código desde tu celular. Inicia sesión, agrega tus listas y Neko las sincronizará sin pedir MAC ni Device Key.</p><div className="tv-feature-row"><span>↗ QR privado</span><span>▤ EPG ordenado</span><span>◉ Perfiles</span></div><div className="tv-trial"><b>7</b><span><strong>días de prueba</strong><small>Después, plan anual.</small></span></div></div>
            <div className="tv-qr-card"><div className="tv-qr">{qr ? <img src={qr} alt={`QR ${pairingCode}`} /> : <span>Generando QR…</span>}</div><p>ESCANEA CON TU TELÉFONO</p><h2>Vincula este televisor</h2><span>Código: <b>{pairingCode}</b></span><button type="button" onClick={simulatePairing}>Simular TV vinculada <b>→</b></button></div>
          </section>
        )}
        <footer className="tv-footer"><span>Prototipo navegable · usa las flechas y Enter</span><a href="/">Abrir portal web ↗</a></footer>
      </main>
    );
  }

  const current = channels[selected];

  return (
    <main className="tv-app-shell">
      <aside className="tv-sidebar">
        <img src="/neko-logo.png" alt="Neko IPTV" />
        <nav aria-label="Navegación de TV">
          <button className={view === 'home' ? 'active' : ''} onClick={() => setView('home')} title="Inicio">⌂</button>
          <button className={view === 'guide' ? 'active' : ''} onClick={() => setView('guide')} title="Guía">▤</button>
          <button onClick={() => setView('home')} title="Favoritos">♡</button>
          <button className={view === 'settings' ? 'active' : ''} onClick={() => setView('settings')} title="Ajustes">⚙</button>
        </nav>
        <button className="profile-bubble" title="Perfil">G</button>
      </aside>

      <section className="tv-main">
        <header className="tv-app-header"><div><p>VIERNES, 28 DE AGOSTO</p><h1>{view === 'guide' ? 'Guía en vivo' : view === 'settings' ? 'Ajustes' : 'Buenas tardes, Genaro'}</h1></div><div><span className="trial-pill">Prueba · 7 días</span><span className="clock-pill">21:42</span></div></header>

        {view === 'home' && <>
          <section className="featured-channel">
            <div className="featured-art"><span className="live-chip">● EN VIVO</span><div className="air-waves"><i /><i /><i /></div><b>{current.tag}</b></div>
            <div className="featured-copy"><p>{current.name.toUpperCase()} · AHORA</p><h2>{current.now}</h2><span>Una mirada clara y directa a lo que está pasando, con la programación que sigue a continuación.</span><div className="program-progress"><i style={{ width: `${current.progress}%` }} /></div><small>21:00 <b>{current.progress}% visto</b> 22:00</small><div className="featured-actions"><button className="watch-button" onClick={() => setPreviewing(true)}>▶ Ver ahora</button><button>＋ Favorito</button></div></div>
          </section>
          <div className="tv-section-title"><div><p>TU LISTA PRINCIPAL</p><h2>Canales en vivo</h2></div><span>6 canales · Flechas para navegar</span></div>
          <div className="channel-carousel">{channels.map((channel, index) => <button key={channel.id} className={selected === index ? 'selected' : ''} onClick={() => setSelected(index)}><span className="channel-art" style={{ background: `linear-gradient(145deg, ${channel.color}, #071b3d)` }}><b>{channel.tag}</b><i>●</i></span><strong>{channel.name}</strong><small>{channel.now}</small><span className="mini-progress"><i style={{ width: `${channel.progress}%` }} /></span></button>)}</div>
          <section className="up-next"><div><p>EN ESTE CANAL</p><h2>A continuación</h2></div><div className="next-program"><span>22:00</span><div><strong>{current.next}</strong><small>55 min · Guía del proveedor</small></div><button>Recordar</button></div></section>
        </>}

        {view === 'guide' && <section className="guide-screen"><div className="date-tabs"><button className="active">HOY 28</button><button>SÁB 29</button><button>DOM 30</button></div><div className="guide-head"><span>Canal</span><span>21:00</span><span>21:30</span><span>22:00</span><span>22:30</span></div>{channels.map((channel) => <div className="guide-row" key={channel.id}><div className="guide-channel"><b style={{ background: channel.color }}>{channel.tag}</b><span>{channel.name}</span></div><button style={{ gridColumn: `span ${channel.id % 2 ? 2 : 1}` }}>{channel.now}<small>En vivo · {channel.progress}%</small></button><button>{channel.next}<small>A continuación</small></button></div>)}<span className="now-line" /></section>}

        {view === 'settings' && <section className="tv-settings"><div className="settings-card"><p>REPRODUCCIÓN</p><h2>Experiencia de zapping</h2><label><span><strong>Vista previa automática</strong><small>Comienza sin audio después de 1,5 s</small></span><button className="toggle on"><i /></button></label><label><span><strong>Calidad preferida</strong><small>Se adapta a la conexión</small></span><b>Automática ›</b></label><label><span><strong>Buffer seguro</strong><small>Reduce cortes en redes inestables</small></span><b>3 segundos ›</b></label></div><div className="settings-card"><p>PERSONALIZACIÓN</p><h2>Tu Neko</h2><label><span><strong>Idioma</strong><small>Interfaz y formato de hora</small></span><b>Español ›</b></label><label><span><strong>Tema visual</strong><small>Azul noche y coral</small></span><b>Original ›</b></label><label><span><strong>Sincronización</strong><small>Recibido desde el portal hace 1 min</small></span><b className="green-text">Al día</b></label></div></section>}
      </section>

      {previewing && <div className="preview-modal" role="dialog" aria-modal="true"><div className="preview-video"><div className="preview-noise" /><span className="live-chip">● EN VIVO</span><b>{current.tag}</b><button onClick={() => setPreviewing(false)}>×</button></div><div className="preview-info"><p>{current.name}</p><h2>{current.now}</h2><span>Vista previa visual del reproductor. Con una lista real se conectará al stream compatible del proveedor.</span><button onClick={() => setPreviewing(false)}>Volver</button></div></div>}
    </main>
  );
}
