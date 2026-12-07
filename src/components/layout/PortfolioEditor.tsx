import { useRef, useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';
import type { Photograph, PortfolioContent } from '@/lib/portfolio';

const fields: { key: keyof PortfolioContent; label: string; long?: boolean }[] = [
  { key: 'biography', label: 'Biography', long: true }, { key: 'philosophy', label: 'Culinary philosophy', long: true },
  { key: 'restaurant', label: 'Restaurant' }, { key: 'location', label: 'Location' }, { key: 'position', label: 'Position' },
  { key: 'period', label: 'Employment period' }, { key: 'achievements', label: 'Professional achievements', long: true },
  { key: 'email', label: 'Professional email' }, { key: 'instagram', label: 'Instagram profile URL' }, { key: 'whatsapp', label: 'WhatsApp phone (with country code)' },
];

export function PortfolioEditor({ open, onOpenChange, content, onSave, photos, onPhotos }: { open: boolean; onOpenChange: (open: boolean) => void; content: PortfolioContent; onSave: (content: PortfolioContent) => void; photos: Photograph[]; onPhotos: (photos: Photograph[]) => void }) {
  const [draft, setDraft] = useState(content);
  const [category, setCategory] = useState<Photograph['category']>('Dish');
  const [error, setError] = useState('');
  const fileInput = useRef<HTMLInputElement>(null);
  const urls = useRef<string[]>([]);
  return <Dialog open={open} onOpenChange={value => { if (value) setDraft(content); onOpenChange(value); }}>
    <DialogContent className="editor-dialog">
      <DialogTitle className="display text-3xl">The portfolio studio</DialogTitle>
      <DialogDescription>Preview your real photographs and verified details. Changes last for this visit only and are not published.</DialogDescription>
      <div className="flex items-center justify-between gap-4 border-b border-border pb-4"><h3 className="text-sm">Photographs</h3><Button variant="outline" onClick={() => fileInput.current?.click()}><Plus /> Add photographs</Button></div>
      <label className="text-xs text-muted-foreground">Photo category<select aria-label="Photo category" className="ml-3 border border-border bg-surface p-2 text-foreground" value={category} onChange={event => setCategory(event.target.value as Photograph['category'])}><option>Dish</option><option>Portrait</option><option>Process</option></select></label>
      <input ref={fileInput} className="sr-only" type="file" accept="image/jpeg,image/png,image/webp,image/avif" multiple onChange={event => {
        const files = Array.from(event.target.files ?? []);
        const valid = files.filter(file => ['image/jpeg', 'image/png', 'image/webp', 'image/avif'].includes(file.type));
        setError(valid.length !== files.length ? 'Please choose JPEG, PNG, WebP or AVIF photographs.' : '');
        const added = valid.map(file => { const src = URL.createObjectURL(file); urls.current.push(src); return { id: crypto.randomUUID(), src, title: file.name.replace(/\.[^.]+$/, '').replace(/[_-]/g, ' '), description: '', category }; });
        onPhotos([...photos, ...added]); event.target.value = '';
      }} />
      {error && <p className="text-xs text-destructive" role="alert">{error}</p>}
      {photos.map(photo => <div className="flex items-center gap-3" key={photo.id}><img className="h-16 w-16 object-cover" src={photo.src} alt={photo.title} /><div className="editor-fields flex-1"><label className="wide">Title<input value={photo.title} onChange={event => onPhotos(photos.map(item => item.id === photo.id ? { ...item, title: event.target.value } : item))} /></label><label className="wide">Description<input value={photo.description} onChange={event => onPhotos(photos.map(item => item.id === photo.id ? { ...item, description: event.target.value } : item))} /></label></div><Button variant="quiet" size="icon" aria-label={`Remove ${photo.title}`} onClick={() => { if (photo.src.startsWith('blob:')) URL.revokeObjectURL(photo.src); onPhotos(photos.filter(item => item.id !== photo.id)); }}><Trash2 /></Button></div>)}
      <form onSubmit={event => { event.preventDefault(); onSave(draft); onOpenChange(false); }}>
        <div className="editor-fields">{fields.map(field => <label key={field.key} className={field.long ? 'wide' : ''}>{field.label}{field.long ? <textarea rows={3} value={draft[field.key]} placeholder="Add verified details" onChange={event => setDraft({ ...draft, [field.key]: event.target.value })} /> : <input type={field.key === 'email' ? 'email' : 'text'} value={draft[field.key]} placeholder="Not yet provided" onChange={event => setDraft({ ...draft, [field.key]: event.target.value })} />}</label>)}</div>
        <div className="mt-6 flex justify-end"><Button type="submit">Apply to preview</Button></div>
      </form>
    </DialogContent>
  </Dialog>;
}