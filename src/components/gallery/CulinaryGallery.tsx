import { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';
import { Reveal } from '@/components/animations/Reveal';
import type { Photograph } from '@/lib/portfolio';

export function CulinaryGallery({ photos, onAdd }: { photos: Photograph[]; onAdd: () => void }) {
  const track = useRef<HTMLDivElement>(null);
  const touchStart = useRef(0);
  const [selected, setSelected] = useState<number | null>(null);
  const current = selected === null ? undefined : photos[selected];
  const changePhoto = (direction: number) => setSelected(previous => previous === null || !photos.length ? null : (previous + direction + photos.length) % photos.length);
  return <>
    <section className="signature" id="creations">
      <Reveal className="signature-header">
        <div><div className="section-label"><span>02</span><span>Signature creations</span></div><h2 className="section-heading">A taste of <em>expression.</em></h2></div>
        <div className="flex gap-2 pb-1">
          <Button variant="quiet" size="icon" title="Add real photographs" aria-label="Add real photographs" onClick={onAdd}><Plus /></Button>
          <Button variant="quiet" size="icon" title="Previous creation" aria-label="Previous creation" disabled={!photos.length} onClick={() => track.current?.scrollBy({ left: -track.current.clientWidth * 0.7, behavior: 'smooth' })}><ArrowLeft /></Button>
          <Button variant="quiet" size="icon" title="Next creation" aria-label="Next creation" disabled={!photos.length} onClick={() => track.current?.scrollBy({ left: track.current.clientWidth * 0.7, behavior: 'smooth' })}><ArrowRight /></Button>
        </div>
      </Reveal>
      {photos.length ? <div className="gallery-track" ref={track}>{photos.map((photo, index) => <article className="gallery-work" key={photo.id}>
        <Button className="gallery-image-button" variant="quiet" onClick={() => setSelected(index)} aria-label={`View ${photo.title}`}><img src={photo.src} alt={photo.title} loading="lazy" /></Button>
        <div className="work-caption"><div><h3>{photo.title}</h3><p>{photo.description}</p></div><span className="eyebrow text-champagne">{String(index + 1).padStart(2, '0')} <ArrowUpRight className="mt-2 size-4" /></span></div>
      </article>)}</div> : <Reveal className="gallery-empty"><div className="empty-art" aria-hidden="true"><span>01</span></div><div className="empty-note"><div className="eyebrow mb-5 text-champagne">The culinary collection</div><h3>Every plate.<br />A personal signature.</h3><p className="section-text">The photographic collection is being curated.</p><Button variant="editorial" className="mt-7" onClick={onAdd}>Add photographs <Plus /></Button></div></Reveal>}
    </section>
    <Dialog open={selected !== null && Boolean(current)} onOpenChange={open => { if (!open) setSelected(null); }}>
      <DialogContent className="lightbox" onKeyDown={event => { if (event.key === 'ArrowRight') changePhoto(1); if (event.key === 'ArrowLeft') changePhoto(-1); }}>
        <DialogTitle className="sr-only">{current?.title ?? 'Photograph'}</DialogTitle><DialogDescription className="sr-only">{current?.description || 'Culinary photograph by Adem Jmel'}</DialogDescription>
        {current && <img src={current.src} alt={current.title} onTouchStart={event => { touchStart.current = event.changedTouches[0]?.clientX ?? 0; }} onTouchEnd={event => { const delta = (event.changedTouches[0]?.clientX ?? touchStart.current) - touchStart.current; if (Math.abs(delta) > 50) changePhoto(delta < 0 ? 1 : -1); }} />}
        <div className="lightbox-bar"><div><p className="display text-2xl">{current?.title}</p><p className="text-xs text-muted-foreground">{current?.description}</p></div><div className="flex items-center gap-3"><Button variant="quiet" size="icon" aria-label="Previous photograph" onClick={() => changePhoto(-1)}><ArrowLeft /></Button><span className="eyebrow">{(selected ?? 0) + 1} / {photos.length}</span><Button variant="quiet" size="icon" aria-label="Next photograph" onClick={() => changePhoto(1)}><ArrowRight /></Button></div></div>
      </DialogContent>
    </Dialog>
  </>;
}