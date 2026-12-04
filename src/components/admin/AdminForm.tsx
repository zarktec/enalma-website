'use client';
import { useState } from 'react';
import type { Field } from '@/lib/resources';

function ImageField({ name, value }: { name: string; value: string }) {
  const [url, setUrl] = useState(value);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  async function up(file?: File) {
    if (!file) return;
    setBusy(true); setErr('');
    const fd = new FormData(); fd.append('file', file);
    const r = await fetch('/api/upload', { method: 'POST', body: fd });
    const j = await r.json().catch(() => ({}));
    setBusy(false);
    if (r.ok) setUrl(j.url); else setErr(j.error || 'Error al subir');
  }
  return (
    <div>
      <div className="imgf">
        {url ? <img src={url} alt="" /> : <div className="thumb" style={{ width: 96, height: 96 }} />}
        <label className="bt ghost" style={{ margin: 0, cursor: 'pointer' }}>
          {busy ? 'Subiendo…' : 'Subir imagen'}
          <input type="file" accept="image/*" hidden onChange={(e) => up(e.target.files?.[0])} />
        </label>
        {url && <button type="button" className="bt ghost" onClick={() => setUrl('')}>Quitar</button>}
      </div>
      <input name={name} value={url} onChange={(e) => setUrl(e.target.value)} placeholder="o pega la URL de una imagen" style={{ marginTop: 8 }} />
      {err && <p style={{ color: 'crimson', fontSize: '.85rem' }}>{err}</p>}
    </div>
  );
}

function Input({ f, value, prefix = '', onChange }: { f: Field; value: any; prefix?: string; onChange?: (v: string) => void }) {
  const name = prefix + f.name;
  const ctl = onChange ? { value: value ?? '', onChange: (e: any) => onChange(e.target.value) } : { defaultValue: value ?? '' };
  if (f.type === 'textarea') return <textarea name={name} {...ctl} />;
  if (f.type === 'select') return <select name={name} {...ctl}>{f.options!.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}</select>;
  if (f.type === 'date') return <input type="date" name={name} {...ctl} />;
  if (f.type === 'url') return <input type="url" name={name} placeholder="https://" {...ctl} />;
  return <input name={name} {...ctl} />;
}

function ListField({ f, value }: { f: Field; value: any[] }) {
  const [items, setItems] = useState<any[]>(Array.isArray(value) ? value : []);
  const set = (i: number, k: string, v: string) => setItems(items.map((it, j) => (j === i ? { ...it, [k]: v } : it)));
  const move = (i: number, d: number) => {
    const j = i + d; if (j < 0 || j >= items.length) return;
    const c = [...items]; [c[i], c[j]] = [c[j], c[i]]; setItems(c);
  };
  return (
    <div>
      <input type="hidden" name={f.name} value={JSON.stringify(items)} />
      {items.map((it, i) => (
        <div className="li" key={i}>
          {f.fields!.map((sf) => (
            <label key={sf.name}><span>{sf.label}</span>
              {sf.type === 'image' ? <ImageFieldControlled value={it[sf.name] ?? ''} onChange={(v) => set(i, sf.name, v)} /> : <Input f={sf} value={it[sf.name]} onChange={(v) => set(i, sf.name, v)} />}
            </label>
          ))}
          <button type="button" className="bt ghost" onClick={() => move(i, -1)}>↑</button>{' '}
          <button type="button" className="bt ghost" onClick={() => move(i, 1)}>↓</button>{' '}
          <button type="button" className="bt ghost" onClick={() => setItems(items.filter((_, j) => j !== i))}>Eliminar</button>
        </div>
      ))}
      <button type="button" className="bt ghost" onClick={() => setItems([...items, {}])}>+ Agregar</button>
    </div>
  );
}

// Variante controlada para listas (el estado vive en el padre).
function ImageFieldControlled({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  async function up(file?: File) {
    if (!file) return;
    setBusy(true); setErr('');
    const fd = new FormData(); fd.append('file', file);
    const r = await fetch('/api/upload', { method: 'POST', body: fd });
    const j = await r.json().catch(() => ({}));
    setBusy(false);
    if (r.ok) onChange(j.url); else setErr(j.error || 'Error al subir');
  }
  return (
    <div>
      <div className="imgf">
        {value ? <img src={value} alt="" /> : <div className="thumb" style={{ width: 96, height: 96 }} />}
        <label className="bt ghost" style={{ margin: 0, cursor: 'pointer' }}>{busy ? 'Subiendo…' : 'Subir imagen'}
          <input type="file" accept="image/*" hidden onChange={(e) => up(e.target.files?.[0])} /></label>
      </div>
      <input value={value} onChange={(e) => onChange(e.target.value)} placeholder="o pega la URL" style={{ marginTop: 8 }} />
      {err && <p style={{ color: 'crimson', fontSize: '.85rem' }}>{err}</p>}
    </div>
  );
}

export default function AdminForm({ fields, values, action, item, children }: {
  fields: Field[]; values: Record<string, any>; action: (f: FormData) => Promise<void>;
  item?: { slug: string; position: number; published: boolean; isNew: boolean }; children?: React.ReactNode;
}) {
  return (
    <form action={action}>
      <div className="box">
        {fields.map((f) => (
          <label key={f.name}><span>{f.label}</span>
            {f.type === 'image' ? <ImageField name={f.name} value={values[f.name] ?? ''} />
              : f.type === 'list' ? <ListField f={f} value={values[f.name]} />
              : f.type === 'lines' ? <textarea name={f.name} defaultValue={(values[f.name] ?? []).join('\n')} />
              : <Input f={f} value={values[f.name]} />}
          </label>
        ))}
      </div>
      {item && (
        <div className="box">
          <label><span>Orden (menor aparece primero)</span><input type="number" name="_position" defaultValue={item.position} /></label>
          <label><span>URL amigable (slug, opcional)</span><input name="_slug" defaultValue={item.isNew ? '' : item.slug} /></label>
          <label style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            <input type="checkbox" name="_published" defaultChecked={item.published} style={{ width: 'auto' }} /> Publicado
          </label>
        </div>
      )}
      <div className="stick"><button className="bt">Guardar</button>{children}</div>
    </form>
  );
}
