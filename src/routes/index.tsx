import { ClientOnly, createFileRoute } from '@tanstack/react-router';
import { Component, lazy, Suspense, useEffect, useState, type ReactNode } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, ArrowUpRight, Menu, Pencil, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';
import { Reveal } from '@/components/animations/Reveal';
import { CulinaryGallery } from '@/components/gallery/CulinaryGallery';
import { PortfolioEditor } from '@/components/layout/PortfolioEditor';
import { photographs, portfolio } from '@/lib/portfolio';

const CulinaryScene = lazy(() => import('@/components/3d/CulinaryScene'));
const navigation = [{ label: 'The chef', href: '#chef' }, { label: 'Creations', href: '#creations' }, { label: 'The process', href: '#process' }];

export const Route = createFileRoute('/')({
  head: () => ({ meta: [
    { title: 'Adem Jmel — The Art of Culinary Creation' },
    { name: 'description', content: 'Enter the culinary world of Adem Jmel. An immersive portfolio of creative gastronomy, signature dishes and the art of culinary creation.' },
    { property: 'og:title', content: 'Adem Jmel — The Art of Culinary Creation' },
    { property: 'og:description', content: 'The personal culinary portfolio of Adem Jmel, chef and culinary artist.' },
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

function Index() {
  const [content, setContent] = useState(portfolio);
  const [photos, setPhotos] = useState(photographs);
  const [menuOpen, setMenuOpen] = useState(false);
  const [editorOpen, setEditorOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [journalIndex, setJournalIndex] = useState<number | null>(null);
  const reduced = useReducedMotion();
  const portrait = photos.find(photo => photo.category === 'Portrait');
  const processPhotos = photos.filter(photo => photo.category === 'Process');
  const dishes = photos.filter(photo => photo.category === 'Dish');
  const journalPhoto = journalIndex === null ? undefined : photos[journalIndex];
  const changeJournal = (direction: number) => setJournalIndex(value => value === null || !photos.length ? null : (value + direction + photos.length) % photos.length);
  useEffect(() => {
    if (!menuOpen) return;
    const original = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const close = (event: KeyboardEvent) => { if (event.key === 'Escape') setMenuOpen(false); };
    window.addEventListener('keydown', close);
    return () => { document.body.style.overflow = original; window.removeEventListener('keydown', close); };
  }, [menuOpen]);
  useEffect(() => () => { photos.forEach(photo => { if (photo.src.startsWith('blob:')) URL.revokeObjectURL(photo.src); }); }, []);
  const instagram = /^https:\/\/(www\.)?instagram\.com\//i.test(content.instagram) ? content.instagram : '';
  const whatsapp = content.whatsapp.replace(/\D/g, '');
  return <main>
    <a className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-background focus:p-4" href="#chef">Skip to content</a>
    <header className="site-header">
      <a href="#top" className="monogram" aria-label="Adem Jmel home">A<em>j.</em></a>
      <nav className="hidden items-center gap-10 md:flex" aria-label="Main navigation">{navigation.map(item => <a className="nav-link" href={item.href} key={item.href}>{item.label}</a>)}</nav>
      <Button variant="outline" className="hidden rounded-none text-[10px] uppercase md:inline-flex" asChild><a href="#contact">Let’s connect <ArrowUpRight /></a></Button>
      <Button variant="quiet" size="icon" className="md:hidden" aria-label="Open menu" onClick={() => setMenuOpen(true)}><Menu /></Button>
    </header>
    {menuOpen && <nav className="mobile-menu" aria-label="Mobile navigation"><Button className="menu-close" variant="quiet" size="icon" aria-label="Close menu" onClick={() => setMenuOpen(false)}><X /></Button>{[...navigation, { label: 'The journal', href: '#journal' }, { label: 'Let’s connect', href: '#contact' }].map(item => <a href={item.href} key={item.href} onClick={() => setMenuOpen(false)}>{item.label}</a>)}<span className="eyebrow mt-10 text-champagne">Adem Jmel / Chef & culinary artist</span></nav>}

    <section className="hero" id="top" aria-label="Adem Jmel — Chef and culinary artist">
      {dishes[0] && <img className="hero-photo" src={dishes[0].src} alt={dishes[0].title} />}
      <SceneBoundary><ClientOnly fallback={<SceneFallback />}><Suspense fallback={<SceneFallback />}><CulinaryScene /></Suspense></ClientOnly></SceneBoundary>
      <div className="hero-copy">
        <motion.p className="hero-kicker eyebrow" initial={reduced ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.2 }}>The art of culinary creation</motion.p>
        <h1 className="hero-title"><motion.span initial={reduced ? false : { opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.2, delay: 0.15 }}>ADEM</motion.span><motion.span className="surname" initial={reduced ? false : { opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.2, delay: 0.3 }}>JMEL</motion.span></h1>
        <motion.div initial={reduced ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.2, delay: 0.7 }}><p className="hero-subtitle">Chef & culinary artist</p><p className="hero-note">A dialogue between instinct,<br />precision, and the unexpected.</p></motion.div>
      </div>
      <div className="scene-caption">A sculptural study <span className="text-champagne">/ 001</span></div>
      <div className="hero-footer"><a className="scroll-link" href="#chef"><ArrowDown />Discover the world of Adem</a><div className="eyebrow text-muted-foreground">Crafted with intention.<br /><span className="text-champagne">Created to be felt.</span></div></div>
    </section>
    <div className="marquee-band" aria-hidden="true"><span>Instinct</span><i>✳</i><span>Precision</span><i>✳</i><span>Texture</span><i>✳</i><span>Emotion</span><i>✳</i><span>The art of culinary creation</span><i>✳</i></div>

    <section className="section" id="chef">
      <div className="about-layout">
        <Reveal><div className="portrait-frame">{portrait ? <img src={portrait.src} alt={portrait.title} loading="lazy" /> : <div className="portrait-mark"><span className="display">Aj.</span><span className="eyebrow">Portrait forthcoming</span></div>}</div><div className="portrait-caption"><span>Adem Jmel</span><span>The person behind the plate</span></div></Reveal>
        <Reveal delay={0.15}><div className="section-label"><span>01</span><span>The chef</span></div><h2 className="section-heading">Beyond the plate.<br /><em>Within the soul.</em></h2><p className="mt-8 text-sm">Adem Jmel — Chef & Culinary Artist</p><p className="section-text mt-5 whitespace-pre-line">{content.biography || 'A personal story, in the making.'}</p>{content.philosophy && <p className="display mt-8 text-3xl text-champagne">{content.philosophy}</p>}<a href="#process" className="scroll-link mt-9 text-champagne">Explore the process <ArrowUpRight /></a></Reveal>
      </div>
    </section>

    <CulinaryGallery photos={dishes} onAdd={() => setEditorOpen(true)} />

    <section className="section process" id="process">
      <Reveal><div className="section-label"><span>03</span><span>The creative process</span></div><h2 className="section-heading">An idea.<br />An ingredient.<br /><em>An expression.</em></h2>{processPhotos[0] && <img className="process-photo" src={processPhotos[0].src} alt={processPhotos[0].title} loading="lazy" />}</Reveal>
      <div className="process-steps">{[{ title: 'Inspiration', text: 'The beginning of a culinary idea.' }, { title: 'Composition', text: 'A conversation between flavour, texture, and form.' }, { title: 'The final gesture', text: 'The details that bring a creation together.' }].map((step, index) => <Reveal key={step.title} delay={index * 0.1}><div className="process-step"><span className="eyebrow pt-2 text-champagne">0{index + 1}</span><div><h3 className="display">{step.title}</h3><p>{step.text}</p></div></div></Reveal>)}{processPhotos[1] && <img className="process-photo" src={processPhotos[1].src} alt={processPhotos[1].title} loading="lazy" />}</div>
    </section>

    <section className="section experience" id="experience"><Reveal><div className="section-label"><span>04</span><span>The journey</span></div><h2 className="section-heading">A path of <em>creation.</em></h2><div className="timeline"><div><span className="eyebrow text-champagne">{content.period || 'Professional experience'}</span></div><div><h3>{content.restaurant || 'The story continues.'}</h3><p>{content.location || 'Details forthcoming'}</p></div><div><h3>{content.position || 'Adem Jmel'}</h3><p>{content.achievements || 'Chef & Culinary Artist'}</p></div></div></Reveal></section>

    <section className="section bg-surface" id="journal"><Reveal><div className="flex items-end justify-between gap-5"><div><div className="section-label"><span>05</span><span>The visual journal</span></div><h2 className="section-heading">Moments, <em>composed.</em></h2></div><Button variant="quiet" size="icon" aria-label="Add journal photographs" title="Add journal photographs" onClick={() => setEditorOpen(true)}><ArrowUpRight /></Button></div>{photos.length ? <div className="journal-grid">{photos.map((photo, index) => <Button variant="quiet" className="gallery-image-button" aria-label={`Open journal photograph ${photo.title}`} key={photo.id} onClick={() => setJournalIndex(index)}><img src={photo.src} alt={photo.title} loading="lazy" /></Button>)}</div> : <div className="mt-10 flex items-center justify-between gap-6 border-y border-border py-10"><p className="display text-3xl text-muted-foreground">A collection of real moments.<br />Soon to be revealed.</p><span className="display text-7xl text-champagne">AJ.</span></div>}</Reveal></section>

    <footer className="contact" id="contact"><Reveal><div className="section-label"><span>06</span><span>Start a conversation</span></div><h2 className="contact-heading">The next creation<br />begins with <em>hello.</em></h2><p className="section-text">For professional opportunities and creative collaborations.</p><div className="contact-links">
      {content.email ? <Button variant="editorial" asChild><a href={`mailto:${content.email}`}>Email <ArrowUpRight /></a></Button> : <Button variant="editorial" onClick={() => setContactOpen(true)}>Email <ArrowUpRight /></Button>}
      {instagram ? <Button variant="editorial" asChild><a href={instagram} target="_blank" rel="noopener noreferrer">Instagram <ArrowUpRight /></a></Button> : <Button variant="editorial" onClick={() => setContactOpen(true)}>Instagram <ArrowUpRight /></Button>}
      {whatsapp ? <Button variant="editorial" asChild><a href={`https://wa.me/${whatsapp}`} target="_blank" rel="noopener noreferrer">WhatsApp <ArrowUpRight /></a></Button> : <Button variant="editorial" onClick={() => setContactOpen(true)}>WhatsApp <ArrowUpRight /></Button>}
    </div></Reveal><div className="footer-line"><a href="#top" className="monogram text-foreground">A<em>j.</em></a><span>Adem Jmel / The art of culinary creation</span><div className="flex items-center gap-4"><Button variant="quiet" size="icon" aria-label="Edit portfolio content" title="Edit portfolio content" onClick={() => setEditorOpen(true)}><Pencil /></Button><Button variant="quiet" size="icon" asChild><a href="#top" title="Back to top" aria-label="Back to top"><ArrowUp /></a></Button></div></div></footer>

    <PortfolioEditor open={editorOpen} onOpenChange={setEditorOpen} content={content} onSave={setContent} photos={photos} onPhotos={setPhotos} />
    <Dialog open={contactOpen} onOpenChange={setContactOpen}><DialogContent><DialogTitle className="display text-3xl">A conversation with Adem</DialogTitle><DialogDescription>Adem’s professional contact details haven’t been provided yet.</DialogDescription><Button variant="editorial" onClick={() => { setContactOpen(false); setEditorOpen(true); }}>Add contact details <Pencil /></Button></DialogContent></Dialog>
    <Dialog open={journalIndex !== null && Boolean(journalPhoto)} onOpenChange={open => { if (!open) setJournalIndex(null); }}><DialogContent className="lightbox" onKeyDown={event => { if (event.key === 'ArrowLeft') changeJournal(-1); if (event.key === 'ArrowRight') changeJournal(1); }}><DialogTitle className="sr-only">{journalPhoto?.title ?? 'The visual journal'}</DialogTitle><DialogDescription className="sr-only">{journalPhoto?.description || 'A photograph from the culinary journal'}</DialogDescription>{journalPhoto && <img src={journalPhoto.src} alt={journalPhoto.title} />}<div className="lightbox-bar"><p className="display text-2xl">{journalPhoto?.title}</p><div className="flex items-center gap-3"><Button variant="quiet" size="icon" aria-label="Previous journal photograph" onClick={() => changeJournal(-1)}><ArrowLeft /></Button><span className="eyebrow">{(journalIndex ?? 0) + 1} / {photos.length}</span><Button variant="quiet" size="icon" aria-label="Next journal photograph" onClick={() => changeJournal(1)}><ArrowRight /></Button></div></div></DialogContent></Dialog>
  </main>;
}
