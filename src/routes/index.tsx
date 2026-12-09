import { ClientOnly, createFileRoute } from '@tanstack/react-router';
import { Component, lazy, Suspense, useEffect, useRef, useState, type ReactNode } from 'react';
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring, useTransform, type MotionValue } from 'framer-motion';
import { useCinematicReducedMotion } from '@/hooks/use-cinematic-reduced-motion';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, ArrowUpRight, Instagram, Mail, Menu, MessageCircle, Pencil, Phone, Plus, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';
import { CulinaryGallery } from '@/components/gallery/CulinaryGallery';
import { VisualJournal } from '@/components/gallery/VisualJournal';
import { PortfolioEditor } from '@/components/layout/PortfolioEditor';
import { photographs, portfolio, type Photograph, type PortfolioContent } from '@/lib/portfolio';

const CulinaryScene = lazy(() => import('@/components/3d/CulinaryScene'));
const navigation = [{ label: 'The chef', href: '#chef' }, { label: 'Creations', href: '#creations' }, { label: 'The process', href: '#process' }];
const processSteps = [
  { title: 'Inspiration', text: 'The beginning of a culinary idea.' },
  { title: 'Composition', text: 'A conversation between flavour, texture, and form.' },
  { title: 'The final gesture', text: 'The details that bring a creation together.' },
];

export const Route = createFileRoute('/')({
  head: () => ({ meta: [
    { title: 'Adem Jmel — An Immersive Culinary World' },
    { name: 'description', content: 'Explore the culinary world of Adem Jmel through real signature dishes, cinematic photography and an interactive three-dimensional composition.' },
    { property: 'og:title', content: 'Adem Jmel — An Immersive Culinary World' },
    { property: 'og:description', content: 'A continuous cinematic journey through the culinary creations of chef and culinary artist Adem Jmel.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
  ] }),
  component: Index,
});

function SceneFallback() { return <div className="scene-fallback"><div className="fallback-disc"><span>Aj.</span></div></div>; }
class SceneBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  override state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  override render() { return this.state.failed ? <SceneFallback /> : this.props.children; }
}

function OpeningScene({ photo }: { photo: Photograph | undefined }) {
  const section = useRef<HTMLElement>(null);
  const reduced = useCinematicReducedMotion();
  const { scrollYProgress } = useScroll({ target: section, offset: ['start start', 'end end'] });
  const progress = useSpring(scrollYProgress, { stiffness: 80, damping: 25, mass: 0.4 });
  const clipPath = useTransform(progress, [0, 0.55, 1], ['inset(26% 14% 25% 14% round 14rem)', 'inset(0% 0% 0% 0% round 0rem)', 'inset(0% 0% 0% 0% round 0rem)']);
  const scale = useTransform(progress, [0, 0.55, 1], [1.4, 1.04, 1.14]);
  const imageY = useTransform(progress, [0.55, 1], ['0%', '-7%']);
  const firstOpacity = useTransform(progress, [0, 0.3, 0.48], [1, 1, 0]);
  const firstY = useTransform(progress, [0, 0.48], [0, -70]);
  const secondOpacity = useTransform(progress, [0.52, 0.72], [0, 1]);
  const secondY = useTransform(progress, [0.52, 1], [55, -15]);

  return <section className="opening-scene" ref={section} aria-label="From sculpture to culinary creation">
    <div className="opening-sticky">
      {photo && <motion.div className="opening-image-wrap" style={reduced ? {} : { clipPath }}>
        <motion.img src={photo.src} alt={photo.title} style={reduced ? {} : { scale, y: imageY }} />
      </motion.div>}
      <div className="opening-shade" />
      {reduced ? <div className="opening-static-copy"><p className="eyebrow text-champagne">Prologue / The first creation</p><h2>Where instinct<br /><em>becomes form.</em></h2>{photo && <p>{photo.title}</p>}</div> : <>
        <motion.div className="opening-copy opening-copy-first" style={{ opacity: firstOpacity, y: firstY }}><p className="eyebrow text-champagne">Prologue / A culinary world</p><h2>Where instinct<br /><em>becomes form.</em></h2></motion.div>
        <motion.div className="opening-copy opening-copy-second" style={{ opacity: secondOpacity, y: secondY }}><p className="eyebrow">Creation 01</p>{photo && <h2>{photo.title}</h2>}<span>Real food. Real craft. A personal expression.</span></motion.div>
      </>}
      <div className="opening-index eyebrow">AJ / 001</div>
    </div>
  </section>;
}

function ChefChapter({ portrait, content }: { portrait: Photograph | undefined; content: PortfolioContent }) {
  const section = useRef<HTMLElement>(null);
  const reduced = useCinematicReducedMotion();
  const { scrollYProgress } = useScroll({ target: section, offset: ['start end', 'end start'] });
  const progress = useSpring(scrollYProgress, { stiffness: 85, damping: 26, mass: 0.35 });
  const portraitY = useTransform(progress, [0, 1], ['-8%', '8%']);
  const portraitScale = useTransform(progress, [0, 0.5, 1], [1.12, 1.02, 1.1]);
  const clipPath = useTransform(progress, [0.08, 0.45, 0.85], ['inset(18% 10% 18% 10% round 12rem)', 'inset(0% 0% 0% 0% round 0rem)', 'inset(4% 4% 4% 4% round 4rem)']);
  const copyY = useTransform(progress, [0.15, 0.8], [85, -45]);

  return <section className="chef-chapter" id="chef" ref={section} aria-labelledby="chef-title">
    <div className="chef-stage">
      <motion.div className="chef-portrait" style={reduced ? {} : { clipPath }}>
        {portrait ? <motion.img src={portrait.src} alt={portrait.title} loading="lazy" style={reduced ? {} : { y: portraitY, scale: portraitScale }} /> : <div className="portrait-mark"><span className="display">Aj.</span><span className="eyebrow">Portrait forthcoming</span></div>}
      </motion.div>
      <div className="chef-shade" />
      <motion.div className="chef-copy" style={reduced ? {} : { y: copyY }}>
        <div className="section-label"><span>01</span><span>The chef</span></div>
        <h2 className="chapter-heading" id="chef-title">Beyond the plate.<br /><em>Within the soul.</em></h2>
        <p className="chef-role">Adem Jmel — Chef & Culinary Artist</p>
        {content.biography && <p className="chef-biography">{content.biography}</p>}
        {content.philosophy && <p className="chef-philosophy">{content.philosophy}</p>}
        <a href="#creations" className="text-link">Enter the collection <ArrowDown /></a>
      </motion.div>
      <div className="chef-caption"><span>The person behind the plate</span><span>Adem Jmel</span></div>
    </div>
  </section>;
}

function ProcessStep({ step, index, progress, reduced }: { step: typeof processSteps[number]; index: number; progress: MotionValue<number>; reduced: boolean }) {
  const ranges = [[0, 0.04, 0.22, 0.3], [0.27, 0.34, 0.52, 0.6], [0.58, 0.65, 0.94, 1]];
  const range = ranges[index] ?? ranges[0]!;
  const opacity = useTransform(progress, range, index === 2 ? [0, 1, 1, 1] : [0, 1, 1, 0]);
  const y = useTransform(progress, range, index === 2 ? [55, 0, 0, -10] : [55, 0, 0, -35]);
  return <motion.div className="process-step" style={reduced ? {} : { opacity, y }}>
    <span className="process-step-number">0{index + 1}</span><h3>{step.title}</h3><p>{step.text}</p>
  </motion.div>;
}

function ProcessStory({ photo }: { photo: Photograph | undefined }) {
  const section = useRef<HTMLElement>(null);
  const reduced = useCinematicReducedMotion();
  const { scrollYProgress } = useScroll({ target: section, offset: ['start start', 'end end'] });
  const progress = useSpring(scrollYProgress, { stiffness: 80, damping: 25, mass: 0.4 });
  const scale = useTransform(progress, [0, 1], [1.18, 1.02]);
  const imageY = useTransform(progress, [0, 1], ['-4%', '4%']);
  const clipPath = useTransform(progress, [0, 0.14], ['inset(10% 6% 10% 6% round 10rem)', 'inset(0% 0% 0% 0% round 0rem)']);
  const lineScale = useTransform(progress, [0, 1], [0, 1]);

  return <section className="process-story" id="process" ref={section} aria-labelledby="process-title">
    <motion.div className="process-sticky" style={reduced ? {} : { clipPath }}>
      {photo && <motion.img className="process-background" src={photo.src} alt={photo.title} loading="lazy" style={reduced ? {} : { scale, y: imageY }} />}
      <div className="process-shade" />
      <div className="process-heading"><div className="section-label"><span>03</span><span>The creative process</span></div><h2 className="chapter-heading" id="process-title">An idea.<br />An ingredient.<br /><em>An expression.</em></h2></div>
      <div className="process-steps">{processSteps.map((step, index) => <ProcessStep key={step.title} step={step} index={index} progress={progress} reduced={Boolean(reduced)} />)}</div>
      <div className="process-rail"><motion.span style={reduced ? { scaleY: 1 } : { scaleY: lineScale }} /></div>
      {photo && <span className="process-credit eyebrow">Behind the scenes / Adem Jmel</span>}
    </motion.div>
  </section>;
}

function ContactSection({ portrait, content, onMissing }: { portrait: Photograph | undefined; content: PortfolioContent; onMissing: () => void }) {
  const section = useRef<HTMLElement>(null);
  const reduced = useCinematicReducedMotion();
  const { scrollYProgress } = useScroll({ target: section, offset: ['start end', 'end end'] });
  const imageY = useTransform(scrollYProgress, [0, 1], ['-10%', '0%']);
  const scale = useTransform(scrollYProgress, [0, 1], [1.14, 1.02]);
  const instagram = /^https:\/\/(www\.)?instagram\.com\//i.test(content.instagram) ? content.instagram : '';
  const whatsapp = content.whatsapp.replace(/\D/g, '');
  const phone = content.whatsapp.trim();

  return <footer className="contact-finale" id="contact" ref={section}>
    {portrait && <motion.img className="contact-background" src={portrait.src} alt="" loading="lazy" style={reduced ? {} : { y: imageY, scale }} />}
    <div className="contact-shade" />
    <div className="contact-content">
      <div className="section-label"><span>05</span><span>Start a conversation</span></div>
      <motion.h2 initial={reduced ? false : { y: 70, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true, amount: 0.35 }} transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}>The next creation<br />begins with <em>hello.</em></motion.h2>
      <p>For professional opportunities and creative collaborations.</p>
      <div className="contact-actions">
        {content.email ? <a href={`mailto:${content.email}`}><Mail /><span>Email Adem</span><ArrowUpRight /></a> : <button onClick={onMissing}><Mail /><span>Email Adem</span><ArrowUpRight /></button>}
        {instagram ? <a href={instagram} target="_blank" rel="noopener noreferrer"><Instagram /><span>Instagram</span><ArrowUpRight /></a> : <button onClick={onMissing}><Instagram /><span>Instagram</span><ArrowUpRight /></button>}
        {whatsapp ? <a href={`https://wa.me/${whatsapp}`} target="_blank" rel="noopener noreferrer"><MessageCircle /><span>WhatsApp</span><ArrowUpRight /></a> : <button onClick={onMissing}><MessageCircle /><span>WhatsApp</span><ArrowUpRight /></button>}
      </div>
      {content.email && <a className="contact-detail" href={`mailto:${content.email}`}>{content.email}</a>}
      {phone && <a className="contact-detail" href={`tel:${whatsapp}`}><Phone />{phone}</a>}
    </div>
  </footer>;
}

function Index() {
  const [content, setContent] = useState(portfolio);
  const [photos, setPhotos] = useState(photographs);
  const [menuOpen, setMenuOpen] = useState(false);
  const [editorOpen, setEditorOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [journalIndex, setJournalIndex] = useState<number | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const journey = useRef<HTMLElement>(null);
  const visualStory = useRef<HTMLDivElement>(null);
  const hero = useRef<HTMLElement>(null);
  const reduced = useCinematicReducedMotion();
  const photosRef = useRef(photos);
  const portrait = photos.find(photo => photo.category === 'Portrait');
  const contactPortrait = photos.filter(photo => photo.category === 'Portrait')[1] ?? portrait;
  const processPhoto = photos.find(photo => photo.category === 'Process');
  const dishes = photos.filter(photo => photo.category === 'Dish');
  const journalPhoto = journalIndex === null ? undefined : photos[journalIndex];
  const { scrollYProgress: journeyProgress } = useScroll({ target: journey, offset: ['start start', 'end end'] });
  const smoothJourney = useSpring(journeyProgress, { stiffness: 90, damping: 28, mass: 0.35 });
  const { scrollYProgress: visualProgress } = useScroll({ target: visualStory, offset: ['start start', 'end start'] });
  const smoothVisual = useSpring(visualProgress, { stiffness: 75, damping: 24, mass: 0.4 });
  const { scrollYProgress: heroProgress } = useScroll({ target: hero, offset: ['start start', 'end start'] });
  const smoothHero = useSpring(heroProgress, { stiffness: 85, damping: 26, mass: 0.35 });
  const heroCopyY = useTransform(smoothHero, [0, 1], [0, -150]);
  const heroCopyScale = useTransform(smoothHero, [0, 1], [1, 0.84]);
  const heroCopyOpacity = useTransform(smoothHero, [0, 0.85], [1, 0]);
  const heroPhotoScale = useTransform(smoothHero, [0, 1], [1.05, 1.3]);
  const heroPhotoOpacity = useTransform(smoothHero, [0, 1], [0.22, 0.5]);
  const ambientScale = useTransform(smoothJourney, [0, 1], [1, 1.6]);
  const ambientRotate = useTransform(smoothJourney, [0, 1], [0, 35]);
  const progressScale = useTransform(smoothJourney, [0, 1], [0, 1]);
  useMotionValueEvent(journeyProgress, 'change', latest => setScrolled(latest > 0.002));

  const changeJournal = (direction: number) => setJournalIndex(value => value === null || !photos.length ? null : (value + direction + photos.length) % photos.length);
  useEffect(() => {
    if (!menuOpen) return;
    const original = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const close = (event: KeyboardEvent) => { if (event.key === 'Escape') setMenuOpen(false); };
    window.addEventListener('keydown', close);
    return () => { document.body.style.overflow = original; window.removeEventListener('keydown', close); };
  }, [menuOpen]);
  useEffect(() => { photosRef.current = photos; }, [photos]);
  useEffect(() => () => { photosRef.current.forEach(photo => { if (photo.src.startsWith('blob:')) URL.revokeObjectURL(photo.src); }); }, []);

  return <main className="journey" ref={journey}>
    <a className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-background focus:p-4" href="#chef">Skip to content</a>
    <motion.div className="ambient" aria-hidden="true" style={reduced ? {} : { scale: ambientScale, rotate: ambientRotate }} />
    <motion.div className="scroll-progress" style={{ scaleX: progressScale }} />
    <header className={`site-header ${scrolled ? 'site-header-scrolled' : ''}`}>
      <a href="#top" className="monogram" aria-label="Adem Jmel home">A<em>j.</em></a>
      <nav className="desktop-nav" aria-label="Main navigation">{navigation.map(item => <a className="nav-link" href={item.href} key={item.href}>{item.label}</a>)}</nav>
      <Button variant="outline" className="header-contact" asChild><a href="#contact">Let’s connect <ArrowUpRight /></a></Button>
      <Button variant="quiet" size="icon" className="menu-trigger" aria-label="Open menu" onClick={() => setMenuOpen(true)}><Menu /></Button>
    </header>
    <AnimatePresence>{menuOpen && <motion.nav className="mobile-menu" aria-label="Mobile navigation" initial={reduced ? false : { opacity: 0, clipPath: 'inset(0 0 100% 0)' }} animate={{ opacity: 1, clipPath: 'inset(0 0 0% 0)' }} exit={reduced ? {} : { opacity: 0, clipPath: 'inset(0 0 100% 0)' }} transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}>
      <Button className="menu-close" variant="quiet" size="icon" aria-label="Close menu" onClick={() => setMenuOpen(false)}><X /></Button>
      <p className="eyebrow text-champagne">Adem Jmel / A culinary world</p>
      {[...navigation, { label: 'The journal', href: '#journal' }, { label: 'Let’s connect', href: '#contact' }].map((item, index) => <motion.a href={item.href} key={item.href} onClick={() => setMenuOpen(false)} initial={reduced ? false : { opacity: 0, y: 35 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 + index * 0.06 }}>{item.label}<ArrowUpRight /></motion.a>)}
    </motion.nav>}</AnimatePresence>

    <div className="visual-story" ref={visualStory}>
      <SceneBoundary><ClientOnly fallback={<SceneFallback />}><Suspense fallback={<SceneFallback />}><CulinaryScene progress={smoothVisual} /></Suspense></ClientOnly></SceneBoundary>
      <section className="hero" id="top" ref={hero} aria-label="Adem Jmel — Chef and culinary artist">
        {dishes[0] && <motion.img className="hero-photo" src={dishes[0].src} alt="" style={reduced ? {} : { scale: heroPhotoScale, opacity: heroPhotoOpacity }} />}
        <div className="hero-shade" />
        <motion.div className="hero-copy" style={reduced ? {} : { y: heroCopyY, scale: heroCopyScale, opacity: heroCopyOpacity }}>
          <motion.p className="hero-kicker eyebrow" initial={reduced ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.2 }}>The art of culinary creation</motion.p>
          <h1 className="hero-title"><span className="title-mask"><motion.span initial={reduced ? false : { y: '110%' }} animate={{ y: '0%' }} transition={{ duration: 1.25, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}>ADEM</motion.span></span><span className="title-mask surname"><motion.span initial={reduced ? false : { y: '110%' }} animate={{ y: '0%' }} transition={{ duration: 1.25, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}>JMEL</motion.span></span></h1>
          <motion.div className="hero-intro" initial={reduced ? false : { opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.1, delay: 0.85 }}><p>Chef & culinary artist</p><span>A dialogue between instinct,<br />precision, and the unexpected.</span></motion.div>
        </motion.div>
        <div className="scene-caption"><span>Interactive sculpture</span><span className="text-champagne">Move / Scroll</span></div>
        <div className="hero-footer"><a className="scroll-link" href="#chef"><ArrowDown /><span>Begin the journey</span></a><span className="eyebrow">Crafted with intention.<br /><span className="text-champagne">Created to be felt.</span></span></div>
      </section>
      <OpeningScene photo={dishes[0]} />
      <ChefChapter portrait={portrait} content={content} />
    </div>

    <CulinaryGallery photos={dishes} onAdd={() => setEditorOpen(true)} />
    <ProcessStory photo={processPhoto} />
    <VisualJournal photos={photos} onSelect={setJournalIndex} onAdd={() => setEditorOpen(true)} />
    <ContactSection portrait={contactPortrait} content={content} onMissing={() => setContactOpen(true)} />
    <div className="footer-line"><a href="#top" className="monogram" aria-label="Back to the beginning">A<em>j.</em></a><span>Adem Jmel / The art of culinary creation</span><div><Button variant="quiet" size="icon" aria-label="Edit portfolio content" title="Edit portfolio content" onClick={() => setEditorOpen(true)}><Pencil /></Button><Button variant="quiet" size="icon" asChild><a href="#top" title="Back to top" aria-label="Back to top"><ArrowUp /></a></Button></div></div>

    <PortfolioEditor open={editorOpen} onOpenChange={setEditorOpen} content={content} onSave={setContent} photos={photos} onPhotos={setPhotos} />
    <Dialog open={contactOpen} onOpenChange={setContactOpen}><DialogContent><DialogTitle className="display">A conversation with Adem</DialogTitle><DialogDescription>This contact detail hasn’t been provided yet.</DialogDescription><Button variant="editorial" onClick={() => { setContactOpen(false); setEditorOpen(true); }}>Add contact details <Plus /></Button></DialogContent></Dialog>
    <Dialog open={journalIndex !== null && Boolean(journalPhoto)} onOpenChange={open => { if (!open) setJournalIndex(null); }}><DialogContent className="lightbox" onKeyDown={event => { if (event.key === 'ArrowLeft') changeJournal(-1); if (event.key === 'ArrowRight') changeJournal(1); }}><DialogTitle className="sr-only">{journalPhoto?.title ?? 'The visual journal'}</DialogTitle><DialogDescription className="sr-only">{journalPhoto?.description || 'A photograph from the culinary journal'}</DialogDescription><div className="lightbox-image-wrap"><AnimatePresence mode="wait" initial={false}>{journalPhoto && <motion.img key={journalPhoto.id} src={journalPhoto.src} alt={journalPhoto.title} initial={reduced ? false : { opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={reduced ? {} : { opacity: 0, scale: 1.03 }} />}</AnimatePresence></div><div className="lightbox-bar"><p className="display">{journalPhoto?.title}</p><div className="lightbox-controls"><Button variant="quiet" size="icon" aria-label="Previous journal photograph" onClick={() => changeJournal(-1)}><ArrowLeft /></Button><span className="eyebrow">{(journalIndex ?? 0) + 1} / {photos.length}</span><Button variant="quiet" size="icon" aria-label="Next journal photograph" onClick={() => changeJournal(1)}><ArrowRight /></Button></div></div></DialogContent></Dialog>
  </main>;
}
