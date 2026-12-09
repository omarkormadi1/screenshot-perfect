import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { useCinematicReducedMotion } from '@/hooks/use-cinematic-reduced-motion';
import { ArrowUpRight, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { Photograph } from '@/lib/portfolio';

export function VisualJournal({ photos, onSelect, onAdd }: { photos: Photograph[]; onSelect: (index: number) => void; onAdd: () => void }) {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const reduced = useCinematicReducedMotion();
  const [distance, setDistance] = useState(0);
  const { scrollYProgress } = useScroll({ target: section, offset: ['start start', 'end end'] });
  const progress = useSpring(scrollYProgress, { stiffness: 85, damping: 26, mass: 0.4 });
  const x = useTransform(progress, [0, 1], [0, -distance]);
  const scaleX = useTransform(progress, [0, 1], [0, 1]);

  useEffect(() => {
    const measure = () => setDistance(Math.max(0, (track.current?.scrollWidth ?? 0) - window.innerWidth + window.innerWidth * 0.08));
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [photos]);

  if (!photos.length) return <section className="journal-empty" id="journal"><div className="section-label"><span>04</span><span>The visual journal</span></div><p className="display">A collection of real moments.<br />Soon to be revealed.</p><Button variant="editorial" onClick={onAdd}>Add photographs <Plus /></Button></section>;

  return <section className="journal" id="journal" ref={section} style={reduced ? {} : { height: `calc(100svh + ${Math.max(distance, 900)}px)` }} aria-labelledby="journal-title">
    <div className="journal-sticky">
      <div className="journal-heading"><div><div className="section-label"><span>04</span><span>The visual journal</span></div><h2 className="chapter-heading" id="journal-title">Moments, <em>composed.</em></h2></div><Button variant="quiet" size="icon" aria-label="Add journal photographs" title="Add journal photographs" onClick={onAdd}><Plus /></Button></div>
      <motion.div className="journal-track" ref={track} style={reduced ? {} : { x }}>
        {photos.map((photo, index) => <Button variant="quiet" className={`journal-card journal-card-${index % 3}`} aria-label={`Open journal photograph ${photo.title}`} key={photo.id} onClick={() => onSelect(index)}>
          <span className="journal-image"><img src={photo.src} alt={photo.title} loading={index < 3 ? 'eager' : 'lazy'} /></span>
          <span className="journal-card-caption"><span>{photo.title}</span><span className="eyebrow">{String(index + 1).padStart(2, '0')} <ArrowUpRight /></span></span>
        </Button>)}
      </motion.div>
      <div className="journal-footer"><span className="eyebrow">Scroll to move through the collection</span><span className="journal-line"><motion.span style={reduced ? { scaleX: 1 } : { scaleX }} /></span><span className="eyebrow">{String(photos.length).padStart(2, '0')} frames</span></div>
    </div>
  </section>;
}
