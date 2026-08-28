'use client';

import { FormEvent, useEffect, useMemo, useState } from 'react';

type SourceMode = 'url' | 'credentials';

type PlaylistForm = {
  name: string;
  url: string;
  server: string;
  port: string;
  username: string;
  password: string;
  epg: string;
};

const initialForm: PlaylistForm = {
  name: 'Mi lista principal',
  url: '',
  server: '',
  port: '',
  username: '',
  password: '',
  epg: '',
};

function extractM3u(raw: string): Partial<PlaylistForm> {
  try {
    const parsed = new URL(raw.trim());
    const segments = parsed.pathname.split('/').filter(Boolean);
    return {
      url: raw.trim(),
      server: `${parsed.protocol}//${parsed.hostname}`,
      port: parsed.port || (parsed.protocol === 'https:' ? '443' : '80'),
      username: parsed.searchParams.get('username') || (segments.length > 2 ? segments[segments.length - 2] : '') || '',
      password: parsed.searchParams.get('password') || (segments.length > 2 ? segments[segments.length - 1].split('.')[0] : '') || '',
    };
  } catch {
    return { url: raw };
  }
}

export default function PortalPage() {
  const [mode, setMode] = useState<SourceMode>('url');
  const [form, setForm] = useState<PlaylistForm>(initialForm);
  const [saved, setSaved] = useState(false);
  const [language, setLanguage] = useState('Español');
  const [pairCode, setPairCode] = useState('');

  useEffect(() => {
    const query = new URLSearchParams(window.location.search);
    setPairCode(query.get('pair') || '');
    const stored = window.localStorage.getItem('neko-playlist-demo');
    if (stored) setForm({ ...initialForm, ...JSON.parse(stored) });
  }, []);

  const maskedUrl = useMemo(() => {
    if (!form.url) return 'Aún no has agregado una fuente';
    try {
      const url = new URL(form.url);
      if (url.searchParams.has('password')) url.searchParams.set('password', '••••••••');
      return `${url.hostname}${url.pathname}`;
    } catch {
      return 'URL guardada localmente';
    }
  }, [form.url]);

  function updateField(key: keyof PlaylistForm, value: string) {
    setSaved(false);
    setForm((current) => ({ ...current, [key]: value }));
  }

  function savePlaylist(event: FormEvent) {
    event.preventDefault();
    const next = mode === 'url' ? { ...form, ...extractM3u(form.url) } : form;
    setForm(next);
    window.localStorage.setItem('neko-playlist-demo', JSON.stringify(next));
    setSaved(true);
  }

  return (
    <main className="portal-shell">
      <aside className="portal-sidebar">
        <a className="portal-brand" href="/"><img src="/neko-logo.png" alt="" /><span>Neko IPTV</span></a>
        <nav aria-label="Panel principal">
          <a className="active" href="#overview">⌂ <span>Resumen</span></a>
          <a href="#playlists">▤ <span>Mis listas</span></a>
          <a href="#devices">▣ <span>Dispositivos</span></a>
          <a href="#preferences">◉ <span>Preferencias</span></a>
        </nav>
        <a className="tv-demo-link" href="/tv"><span>▻</span><strong>Probar app TV</strong><small>Abrir experiencia 10-foot</small></a>
        <div className="account-mini"><span>GP</span><div><strong>Cuenta de prueba</strong><small>7 días restantes</small></div></div>
      </aside>

      <section className="portal-main">
        <header className="portal-header">
          <div><p>PORTAL DE CONFIGURACIÓN</p><h1>Buenas tardes, Genaro</h1></div>
          <div className="header-actions"><select value={language} onChange={(event) => setLanguage(event.target.value)} aria-label="Idioma"><option>Español</option><option>English</option><option>Português</option></select><button type="button" aria-label="Notificaciones">●</button></div>
        </header>

        {pairCode && <div className="pair-banner"><span className="pair-icon">✓</span><div><strong>Televisor encontrado</strong><p>El código <b>{pairCode}</b> está listo para vincularse a esta cuenta.</p></div><button type="button" onClick={() => setSaved(true)}>Vincular este TV</button></div>}

        <div className="portal-grid" id="overview">
          <section className="trial-card">
            <div><p>PERIODO DE PRUEBA</p><strong>7</strong><span>días restantes</span></div>
            <div className="trial-progress"><span /></div>
            <p>Explora todas las funciones. El precio anual se definirá antes del lanzamiento.</p>
            <button type="button">Ver plan anual →</button>
          </section>
          <section className="device-card" id="devices">
            <div className="card-heading"><div><p>DISPOSITIVO ACTIVO</p><h2>Living TV</h2></div><span className="online-pill">● En línea</span></div>
            <div className="tv-illustration"><span>NEKO</span></div>
            <dl><div><dt>Plataforma</dt><dd>Samsung Tizen · Demo</dd></div><div><dt>Última sincronización</dt><dd>Hace unos segundos</dd></div></dl>
          </section>

          <section className="playlist-editor" id="playlists">
            <div className="section-heading"><div><p>FUENTE DE CONTENIDO</p><h2>Configura tu lista</h2></div><span className="secure-label">◈ Datos privados</span></div>
            <p className="section-description">Neko es solamente un reproductor. Usa una lista propia y autorizada; la app no entrega canales ni contenido.</p>
            <div className="mode-tabs"><button className={mode === 'url' ? 'active' : ''} type="button" onClick={() => setMode('url')}>Enlace M3U</button><button className={mode === 'credentials' ? 'active' : ''} type="button" onClick={() => setMode('credentials')}>Datos separados</button></div>
            <form onSubmit={savePlaylist}>
              <label>Nombre de la lista<input value={form.name} onChange={(event) => updateField('name', event.target.value)} placeholder="Mi lista principal" /></label>
              {mode === 'url' ? (
                <label>Enlace M3U<input value={form.url} onChange={(event) => updateField('url', event.target.value)} placeholder="https://servidor:puerto/get.php?username=..." type="url" /><small>Al guardar, el prototipo separa automáticamente host, puerto, usuario y clave.</small></label>
              ) : (
                <div className="form-grid"><label className="wide">Servidor<input value={form.server} onChange={(event) => updateField('server', event.target.value)} placeholder="https://servidor.example" /></label><label>Puerto<input value={form.port} onChange={(event) => updateField('port', event.target.value)} placeholder="443" /></label><label>Usuario<input value={form.username} onChange={(event) => updateField('username', event.target.value)} /></label><label>Clave<input value={form.password} onChange={(event) => updateField('password', event.target.value)} type="password" /></label></div>
              )}
              <label>URL de EPG <span>(opcional)</span><input value={form.epg} onChange={(event) => updateField('epg', event.target.value)} placeholder="https://servidor.example/guia.xml" type="url" /></label>
              <div className="form-footer"><p>{saved ? '✓ Cambios guardados para la demostración' : maskedUrl}</p><button className="save-button" type="submit">Guardar y sincronizar</button></div>
            </form>
          </section>

          <section className="preferences-card" id="preferences">
            <div className="section-heading"><div><p>EXPERIENCIA</p><h2>Preferencias del televisor</h2></div></div>
            <div className="preference-row"><span><strong>Vista previa al navegar</strong><small>Reproduce el canal seleccionado en silencio</small></span><button className="toggle on" aria-label="Vista previa activada"><i /></button></div>
            <div className="preference-row"><span><strong>Actualizar EPG</strong><small>Al abrir y cada 6 horas</small></span><select><option>Cada 6 horas</option><option>Cada 12 horas</option><option>Manual</option></select></div>
            <div className="preference-row"><span><strong>Control parental</strong><small>Oculta grupos protegidos con PIN</small></span><button className="toggle" aria-label="Control parental desactivado"><i /></button></div>
            <div className="preference-row"><span><strong>Tema</strong><small>Azul noche y coral</small></span><span className="theme-swatches"><i /><i /><i /></span></div>
          </section>
        </div>
      </section>
    </main>
  );
}
