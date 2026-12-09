import { useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { useCinematicReducedMotion } from '@/hooks/use-cinematic-reduced-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';
import type { Photograph } from '@/lib/portfolio';

function DishChapter({ photo, index, total, onSelect }: { photo: Photograph; index: number; total: number; onSelect: () => void }) {
  const chapter = useRef<HTMLElement>(null);
  const reduced = useCinematicReducedMotion();
  const { scrollYProgress } = useScroll({ target: chapter, offset: ['start end', 'end start'] });
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 26, mass: 0.35 });
  const imageY = useTransform(progress, [0, 0.5, 1], ['-7%', '0%', '7%']);
  const scale = useTransform(progress, [0, 0.5, 1], [1.16, 1.03, 1.12]);
  const clipPath = useTransform(progress, [0, 0.35, 0.72, 1], ['inset(10% 7% 10% 7% round 9rem)', 'inset(0% 0% 0% 0% round 0rem)', 'inset(0% 0% 0% 0% round 0rem)', 'inset(8% 5% 8% 5% round 7rem)']);
  const titleY = useTransform(progress, [0.15, 0.5, 0.9], [70, 0, -45]);
  const numberY = useTransform(progress, [0, 1], [90, -90]);
  const words = photo.title.split(' ');

  return <article className={`dish-chapter ${index % 2 ? 'dish-reverse' : ''}`} ref={chapter} aria-labelledby={`dish-${photo.id}`}>
    <motion.div className="dish-media" style={reduced ? {} : { clipPath }}>
      <Button variant="quiet" className="dish-hitarea" onClick={onSelect} aria-label={`View ${photo.title} full screen`}>
        <motion.img src={photo.src} alt={photo.title} loading={index < 2 ? 'eager' : 'lazy'} sizes="100vw" style={reduced ? {} : { y: imageY, scale }} />
        <span className="dish-view">View creation <ArrowUpRight /></span>
      </Button>
    </motion.div>
    <motion.span className="dish-number" aria-hidden="true" style={reduced ? {} : { y: numberY }}>{String(index + 1).padStart(2, '0')}</motion.span>
    <motion.div className="dish-caption" style={reduced ? {} : { y: titleY }}>
      <span className="eyebrow text-champagne">Creation {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}</span>
      <motion.h3 id={`dish-${photo.id}`} initial={reduced ? false : 'hidden'} whileInView="visible" viewport={{ once: true, amount: 0.5 }} transition={{ staggerChildren: 0.075 }}>
        {words.map((word, wordIndex) => <span className="word-mask" key={`${word}-${wordIndex}`}><motion.span variants={{ hidden: { y: '110%' }, visible: { y: '0%', transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } } }}>{word}&nbsp;</motion.span></span>)}
      </motion.h3>
      {photo.description && <p>{photo.description}</p>}
    </motion.div>
  </article>;
}

export function CulinaryGallery({ photos, onAdd }: { photos: Photograph[]; onAdd: () => void }) {
  const reduced = useCinematicReducedMotion();
  const touchStart = useRef(0);
  const [selected, setSelected] = useState<number | null>(null);
  const current = selected === null ? undefined : photos[selected];
  const changePhoto = (direction: number) => setSelected(previous => previous === null || !photos.length ? null : (previous + direction + photos.length) % photos.length);

  return <>
    <section className="creations" id="creations" aria-labelledby="creations-title">
      <div className="creations-intro">
        <div className="section-label"><span>02</span><span>Signature creations</span></div>
        <motion.h2 id="creations-title" className="chapter-heading" initial={reduced ? false : 'hidden'} whileInView="visible" viewport={{ once: true, amount: 0.35 }} transition={{ staggerChildren: 0.12 }}>
          {['Seven', 'plates.', 'One', 'signature.'].map((word, index) => <span className="word-mask" key={word}><motion.span className={index === 3 ? 'text-champagne italic' : ''} variants={{ hidden: { y: '110%', rotate: 3 }, visible: { y: '0%', rotate: 0, transition: { duration: 1, ease: [0.22, 1, 0.36, 1] } } }}>{word}&nbsp;</motion.span></span>)}
        </motion.h2>
        <div className="creations-note"><p>A study of flavour, texture and form.<br />Scroll to explore each creation.</p><Button variant="quiet" size="icon" title="Add real photographs" aria-label="Add real photographs" onClick={onAdd}><Plus /></Button></div>
      </div>
      {photos.length ? <div className="dish-sequence">{photos.map((photo, index) => <DishChapter key={photo.id} photo={photo} index={index} total={photos.length} onSelect={() => setSelected(index)} />)}</div> : <div className="gallery-empty"><div className="empty-art" aria-hidden="true"><span>01</span></div><div className="empty-note"><div className="eyebrow text-champagne">The culinary collection</div><h3>Every plate. A personal signature.</h3><Button variant="editorial" onClick={onAdd}>Add photographs <Plus /></Button></div></div>}
    </section>

    <Dialog open={selected !== null && Boolean(current)} onOpenChange={open => { if (!open) setSelected(null); }}>
      <DialogContent className="lightbox" onKeyDown={event => { if (event.key === 'ArrowRight') changePhoto(1); if (event.key === 'ArrowLeft') changePhoto(-1); }}>
        <DialogTitle className="sr-only">{current?.title ?? 'Photograph'}</DialogTitle>
        <DialogDescription className="sr-only">{current?.description || 'Culinary photograph by Adem Jmel'}</DialogDescription>
        <div className="lightbox-image-wrap">
          <AnimatePresence mode="wait" initial={false}>
            {current && <motion.img key={current.id} src={current.src} alt={current.title} initial={reduced ? false : { opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={reduced ? {} : { opacity: 0, scale: 1.03 }} transition={{ duration: 0.35 }} onTouchStart={event => { touchStart.current = event.changedTouches[0]?.clientX ?? 0; }} onTouchEnd={event => { const delta = (event.changedTouches[0]?.clientX ?? touchStart.current) - touchStart.current; if (Math.abs(delta) > 50) changePhoto(delta < 0 ? 1 : -1); }} />}
          </AnimatePresence>
        </div>
        <div className="lightbox-bar"><div><p className="display">{current?.title}</p>{current?.description && <p className="text-muted-foreground">{current.description}</p>}</div><div className="lightbox-controls"><Button variant="quiet" size="icon" aria-label="Previous photograph" onClick={() => changePhoto(-1)}><ArrowLeft /></Button><span className="eyebrow">{(selected ?? 0) + 1} / {photos.length}</span><Button variant="quiet" size="icon" aria-label="Next photograph" onClick={() => changePhoto(1)}><ArrowRight /></Button></div></div>
      </DialogContent>
    </Dialog>
  </>;
}
