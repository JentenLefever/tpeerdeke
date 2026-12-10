import { useEffect, useRef, useState, type KeyboardEvent as ReactKeyboardEvent, type ReactNode } from 'react';
import { initMotion, lockScroll, motion } from './motion';
import { LOGO_DARK, LOGO_LIGHT, LOGO_VIEWBOX } from './logo';
import { KAART } from './kaart';
import { Reserveer, openReserveer } from './Reserveer';

const contact = {
  phoneDisplay: '0487 79 71 95',
  phoneHref: 'tel:+32487797195',
  email: 'eetcafe.denhertog@gmail.com',
  street: 'Lenestraat 27',
  city: '8970 Poperinge',
  route: 'https://www.google.com/maps/dir/?api=1&destination=Lenestraat+27,+8970+Poperinge',
  map: 'https://www.google.com/maps?q=Lenestraat+27,+8970+Poperinge&output=embed',
};

// Social media links
const socials = {
  fb: 'https://www.facebook.com/share/1EeUJkyH7Q/',
  insta: 'https://www.instagram.com/eetcafedenhertog',
};

// Seizoensgebonden openingsuren (winter = sept-feb, zomer = maart-aug)
// js = Date.getDay(), 0 = zondag
function getSeason() {
  const m = new Date().getMonth(); // 0 = jan
  return m >= 2 && m <= 7 ? 'zomer' : 'winter'; // maart(2) t/m aug(7) = zomer
}

const urenWinter: { dag: string; tijd: string | null; js: number }[] = [
  { dag: 'Maandag', tijd: null, js: 1 },
  { dag: 'Dinsdag', tijd: null, js: 2 },
  { dag: 'Woensdag', tijd: '10:30 – 18:30', js: 3 },
  { dag: 'Donderdag', tijd: '10:30 – 18:30', js: 4 },
  { dag: 'Vrijdag', tijd: '10:30 – 21:00', js: 5 },
  { dag: 'Zaterdag', tijd: '10:30 – 21:00', js: 6 },
  { dag: 'Zondag', tijd: '10:30 – 21:00', js: 0 },
];

const urenZomer: { dag: string; tijd: string | null; js: number }[] = [
  { dag: 'Maandag', tijd: '10:30 – 21:00', js: 1 },
  { dag: 'Dinsdag', tijd: null, js: 2 },
  { dag: 'Woensdag', tijd: '10:30 – 21:00', js: 3 },
  { dag: 'Donderdag', tijd: '10:30 – 21:00', js: 4 },
  { dag: 'Vrijdag', tijd: '10:30 – 21:00', js: 5 },
  { dag: 'Zaterdag', tijd: '10:30 – 21:00', js: 6 },
  { dag: 'Zondag', tijd: '10:30 – 21:00', js: 0 },
];

const uren = getSeason() === 'zomer' ? urenZomer : urenWinter;

const nav: [string, string][] = [
  ['Over', '#over'],
  ['Sfeer', '#sfeer'],
  ['Kaart', '#kaart'],
  ['Voorzieningen', '#voorzieningen'],
  ['Uren', '#uren'],
  ['Contact', '#contact'],
];

function brusselsDag(): number {
  const naam = new Intl.DateTimeFormat('en-GB', { weekday: 'short', timeZone: 'Europe/Brussels' }).format(new Date());
  return ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(naam);
}

/* Titel die woord per woord uit een masker schuift */
function Split({ as: Tag = 'h2', className, children, hero = false }: { as?: 'h1' | 'h2' | 'h3' | 'p'; className: string; children: string; hero?: boolean }) {
  const woorden = children.split(' ');
  return (
    <Tag className={className} data-split="" data-hero={hero ? '' : undefined}>
      {woorden.map((w, i) => (
        <span key={i}>
          <span className="w">
            <span className="wi">{w}</span>
          </span>
          {i < woorden.length - 1 ? ' ' : ''}
        </span>
      ))}
    </Tag>
  );
}

function Arrow() {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M2 8h11M8.5 3.5 13 8l-4.5 4.5" stroke="currentColor" strokeWidth="1.3" />
    </svg>
  );
}

function Btn({ href, children, dark = false, ext = false }: { href: string; children: ReactNode; dark?: boolean; ext?: boolean }) {
  return (
    <a href={href} className={`btn ${dark ? 'btn--dark' : ''}`} {...(ext ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
      <span className="btn__l">{children}</span>
      <span className="btn__c">
        <Arrow />
      </span>
    </a>
  );
}

// Social links moved to socials object above

// Echte foto's van de zaak (WebP, meerdere breedtes).
const IMG: Record<string, { w: number[]; alt: string }> = {
  hero: { w: [480, 800, 1280, 1920], alt: 'Voorgevel van Eetcafé Den Hertog, Poperinge' },
  'hero-m': { w: [480, 800, 1280, 1920], alt: 'Rustiek interieur Den Hertog' },
  'interieur-dressoir': { w: [480, 800, 1280], alt: 'Antiek dressoir met spiegel' },
  'interieur-bank': { w: [480, 800, 1280], alt: 'Gezellig interieur met houten bank' },
  toog: { w: [480, 800, 1280], alt: 'Bar met bierkranen en glazen' },
  bediening: { w: [480, 800, 1280], alt: 'Vriendelijke bediening' },
  'terras-blauw': { w: [480, 800, 1280, 1920], alt: 'Zonnig terras met blauwe stoelen' },
  'terras-tuin': { w: [480, 800, 1280], alt: 'Terras met parasol en speeltuin' },
  'terras-gevel': { w: [480, 800, 1280], alt: 'Terras voor de gevel' },
  speeltoren: { w: [480, 800, 1280], alt: 'Houten speeltoren met glijbaan' },
  dino: { w: [480, 800, 1280], alt: 'Dinosaurus springkasteel' },
  speeltuin: { w: [480, 800, 1280], alt: 'Speeltuin met springkastelen' },
  'food-zalm': { w: [480, 800, 1280], alt: 'Zalm met frieten en salade' },
  'food-gratinee': { w: [480, 800, 1280], alt: 'Gegratineerd gerecht' },
  'food-sliders': { w: [480, 800, 1280], alt: 'Mini-burgers met frieten' },
  'food-stoofvlees': { w: [480, 800, 1086], alt: 'Vlaams stoofvlees' },
  'food-burger': { w: [480, 800, 1086], alt: 'Burger met uienringen' },
  'food-hapjes': { w: [480, 800, 1086], alt: 'Hapjesplank' },
  'drinks-cocktail': { w: [480, 800, 1086], alt: 'Cocktail aan de toog' },
  'drinks-moscow': { w: [480, 800, 1086], alt: 'Moscow Mules' },
  tearoom: { w: [480, 800, 1086], alt: 'Koffie en gebak' },
};
const srcSet = (n: string) => IMG[n]?.w?.map((w) => `/img/${n}-${w}.webp ${w}w`).join(', ');
const src = (n: string) => IMG[n]?.w ? `/img/${n}-${IMG[n].w[IMG[n].w.length - 1]}.webp` : '';

function Foto({ img, mobile, sizes = '100vw', mode = 'parallax', shade = false, eager = false, decorative = false }: { img: string; mobile?: string; sizes?: string; mode?: 'parallax' | 'zoom' | 'static'; shade?: boolean; eager?: boolean; decorative?: boolean }) {
  const data = mode === 'parallax' ? { 'data-parallax': '' } : mode === 'zoom' ? { 'data-zoom': '' } : {};
  return (
    <figure className={`ph ${shade ? 'shade' : ''}`} style={{ margin: 0 }} {...data}>
      <div className="ph__m">
        <picture>
          {mobile && <source media="(max-width: 767px)" srcSet={srcSet(mobile)} sizes="100vw" />}
          <img
            src={src(img)}
            srcSet={srcSet(img)}
            sizes={sizes}
            alt={decorative ? '' : (IMG[img]?.alt || '')}
            loading={eager ? 'eager' : 'lazy'}
            decoding={eager ? 'sync' : 'async'}
            {...(eager ? { fetchPriority: 'high' as const } : {})}
          />
        </picture>
      </div>
    </figure>
  );
}

/* Den Hertog logo (variant A: Cormorant wordmark met 'EETCAFÉ' tussen lijnen) */
function Logo({ className, light = false }: { className?: string; light?: boolean }) {
  return (
    <svg className={`logo ${className ?? ''}`} viewBox={LOGO_VIEWBOX} aria-label="Den Hertog" role="img">
      <g dangerouslySetInnerHTML={{ __html: light ? LOGO_LIGHT : LOGO_DARK }} />
    </svg>
  );
}

function Preloader() {
  return (
    <div className="pre" aria-hidden="true">
      <div className="pre__in">
        <Logo className="pre__logo" />
        <div className="pre__row">
          <div className="pre__half">
            <span className="eyebrow">Warm</span>
          </div>
          <div className="pre__mark">
            <span className="t-s">Den Hertog</span>
          </div>
          <div className="pre__half">
            <span className="eyebrow">Gezellig</span>
          </div>
        </div>
      </div>
      <p className="pre__line eyebrow">
        <span style={{ display: 'block' }}>Eetcafé · Poperinge</span>
      </p>
    </div>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [dark, setDark] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const togRef = useRef<HTMLButtonElement>(null);

  // Verbergen bij naar beneden scrollen, tonen bij naar boven; donkerder over lichte secties
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      const vh = window.innerHeight;
      setDark(y > vh * 0.85);
      if (Math.abs(y - last) > 6) {
        setHidden(y > last && y > vh * 0.6);
        last = y;
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Menu openen/sluiten met GSAP (hoogte + gestaffelde links)
  useEffect(() => {
    const el = menuRef.current;
    if (!el) return;
    const gsap = window.gsap;
    const links = el.querySelectorAll('.menu__nav a, .menu__aside > *');
    lockScroll(open);
    if (gsap && motion.on) {
      gsap.killTweensOf([el, links]);
      if (open) {
        gsap.set(el, { visibility: 'visible' });
        gsap.to(el, { height: 'auto', duration: 0.7, ease: 'power3.inOut' });
        gsap.fromTo(links, { y: 24, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.7, ease: 'power3.out', stagger: 0.05, delay: 0.2 });
      } else {
        gsap.to(links, { autoAlpha: 0, duration: 0.2 });
        gsap.to(el, { height: 0, duration: 0.55, ease: 'power3.inOut', onComplete: () => gsap.set(el, { visibility: 'hidden' }) });
      }
    } else {
      el.style.height = open ? 'auto' : '0px';
      el.style.visibility = open ? 'visible' : 'hidden';
    }
    if (open) el.querySelector<HTMLAnchorElement>('.menu__nav a')?.focus({ preventScroll: true });
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        togRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const cls = ['hdr', open && 'is-open', !open && hidden && 'is-hidden', dark && 'is-dark'].filter(Boolean).join(' ');

  return (
    <>
      <div className={`scrim ${open ? 'is-on' : ''}`} onClick={() => setOpen(false)} aria-hidden="true" />
      <header className={cls}>
        <div className="hdr__in">
          <button type="button" className="hdr__call" aria-haspopup="dialog" onClick={() => { setOpen(false); openReserveer(); }}>
            Reserveer
          </button>
          <a href="#top" className="hdr__logo" aria-label="Den Hertog, naar boven" onClick={() => setOpen(false)}>
            <Logo className="hdr__logo-mark" />
            <span>Den Hertog</span>
          </a>
          <button ref={togRef} type="button" className="hdr__tog" aria-expanded={open} aria-controls="menu" aria-label={open ? 'Menu sluiten' : 'Menu openen'} onClick={() => setOpen((o) => !o)}>
            <i />
            <i />
            <i />
          </button>
        </div>
        <div id="menu" ref={menuRef} className={`menu ${open ? 'is-open' : ''}`} aria-hidden={!open}>
          <div className="menu__in">
            <ul className="menu__nav">
              {nav.map(([label, href], i) => (
                <li key={href}>
                  <a href={href} className="t-s" onClick={() => setOpen(false)} tabIndex={open ? 0 : -1}>
                    <small>0{i + 1}</small>
                    {label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="menu__aside">
              <div className="menu__img">
                <Foto img="interieur-bank" mode="static" sizes="360px" decorative />
              </div>
              <div className="menu__meta">
                <span className="eyebrow dim">Eetcafé in Poperinge</span>
                <span>
                  {contact.street}, {contact.city}
                </span>
                <a href={contact.phoneHref} tabIndex={open ? 0 : -1}>
                  {contact.phoneDisplay}
                </a>
                <span className="dim">Dinsdag gesloten</span>
              </div>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}

function brusselsMinuten(): number {
  const [h, m] = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: 'Europe/Brussels' }).format(new Date()).split(':').map(Number);
  return (h % 24) * 60 + m;
}

function useNuOpen(tijd: string | null | undefined) {
  const [open, setOpen] = useState<boolean | null>(null);
  useEffect(() => {
    if (tijd === undefined) return;
    const check = () => {
      if (!tijd) return setOpen(false);
      const [van, tot] = tijd.split(' – ').map((t) => {
        const [h, m] = t.split(':').map(Number);
        return h * 60 + m;
      });
      const nu = brusselsMinuten();
      setOpen(nu >= van && nu < tot);
    };
    check();
    const id = window.setInterval(check, 60000);
    return () => window.clearInterval(id);
  }, [tijd]);
  return open;
}

/* Sfeerbeelden video sectie (muted autoplay loop) */
function VideoSection() {
  const vidRef = useRef<HTMLVideoElement>(null);
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  
  useEffect(() => {
    const video = vidRef.current;
    if (!video || prefersReducedMotion) return;
    
    // Ensure video plays when in view
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            video.play().catch(() => {});
          }
        });
      },
      { threshold: 0.25 }
    );
    
    observer.observe(video);
    return () => observer.disconnect();
  }, [prefersReducedMotion]);
  
  return (
    <section id="sfeer" className="full full--video" aria-label="Sfeerbeelden">
      {!prefersReducedMotion ? (
        <video
          ref={vidRef}
          className="video-bg"
          autoPlay
          muted
          loop
          playsInline
          poster="/video/sfeer-poster.jpg"
        >
          <source src="/video/sfeer.webm" type="video/webm" />
          <source src="/video/sfeer.mp4" type="video/mp4" />
        </video>
      ) : (
        <img src="/video/sfeer-poster.jpg" alt="Eetcafé Den Hertog sfeerbeeld" className="video-poster" />
      )}
    </section>
  );
}

function Hero({ vandaag }: { vandaag: number | null }) {
  const u = vandaag === null ? undefined : uren.find((x) => x.js === vandaag);
  const open = useNuOpen(u ? u.tijd : undefined);
  return (
    <section id="top" className="hero">
      <Foto img="hero" mobile="hero-m" mode="static" shade eager />
      <div className="hero__c">
        <p className="eyebrow" data-fade="">
          Eetcafé · Poperinge
        </p>
        <Split as="h1" className="t-xl" hero>
          Warm, gezellig en goed eten.
        </Split>
      </div>
      <div className="hero__info">
        <div className="hi">
          <span className="hi__l">
            Vandaag{open !== null && <span className="hi__s"> · {open ? 'Nu open' : 'Nu gesloten'}</span>}
          </span>
          <span className="hi__v">
            {open !== null && <i className={`dot ${open ? 'is-open' : ''}`} aria-hidden="true" />}
            {u ? (u.tijd ? u.tijd : 'Gesloten') : '—'}
          </span>
        </div>
        <div className="hi">
          <span className="hi__l">Adres</span>
          <span className="hi__v">{contact.street}, {contact.city}</span>
        </div>
        <div className="hi hi--x">
          <span className="hi__l">Terras & speeltuin</span>
          <span className="hi__v">Familie-vriendelijk</span>
        </div>
      </div>
    </section>
  );
}

function Intro() {
  return (
    <section id="over" className="wrap intro">
      <p className="eyebrow" data-reveal="">
        Den Hertog
      </p>
      <Split className="t-m">Geniet van huisgemaakte gerechten, een gezellig terras en warme sfeer in hartje Poperinge.</Split>
      <div className="intro__q" data-reveal="">
        <p className="p">
          Eetcafé Den Hertog is een familie-zaak in het hart van Poperinge. Bij ons vind je huisgemaakte gerechten, een zonnig terras met speeltuin voor de kids, en een warme sfeer waar iedereen welkom is – inclusief je trouwe viervoeter.
        </p>
        <p className="p">Van een gezellige lunch tot een avondmaal met vrienden: wij zorgen ervoor dat je je thuis voelt.</p>
      </div>
      <div data-reveal="">
        <Btn href="#uren" dark>
          Bekijk de uren
        </Btn>
      </div>
      <div className="intro__img">
        <Foto img="interieur-dressoir" mode="zoom" sizes="(max-width: 767px) 90vw, (max-width: 1024px) 60vw, 560px" />
      </div>
    </section>
  );
}

function Aanbod() {
  const items: [string, ReactNode][] = [
    ['Koffie', 'Vanaf 9 uur ’s morgens. Op zondag vanaf 10 uur.'],
    ['Van ’t vat', 'Een vers getapt pintje, binnen of op het terras.'],
    [
      'Honger?',
      <>
        Bestel iets om je honger te stillen.{' '}
        <a href="#kaart" className="lnk">
          Bekijk de kaart
        </a>
      </>,
    ],
  ];
  return (
    <section id="aanbod" className="split">
      <div className="split__img">
        <Foto img="food-zalm" sizes="(max-width: 1024px) 100vw, 50vw" />
      </div>
      <div className="split__txt">
        <div className="split__top">
          <p className="eyebrow" data-reveal="">
            Aanbod
          </p>
          <Split className="t-l">Koffie, pintje, honger.</Split>
          <p className="p split__lead" data-reveal="">
            Den Hertog is een eetcafé in hartje Poperinge met een gezellig terras en speeltuin voor de kids. Bij ons vind je huisgemaakte gerechten, een warme sfeer waar iedereen welkom is – inclusief je trouwe viervoeter.
          </p>
        </div>
        <div className="split__bottom">
          {items.map(([t, p]) => (
            <div key={t} className="item" data-reveal="">
              <h3 className="t-xs">{t}</h3>
              <p className="p">{p}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* Kaart met tabs (WAI-ARIA tabs-patroon: pijltjes, Home/End, roving tabindex), lichte stijl */
function Kaart() {
  const [actief, setActief] = useState(0);
  const tabsRef = useRef<(HTMLButtonElement | null)[]>([]);
  const lijstRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const kies = (i: number, focus = false) => {
    const n = (i + KAART.length) % KAART.length;
    setActief(n);
    const tab = tabsRef.current[n];
    if (focus) tab?.focus({ preventScroll: true });
    const lijst = lijstRef.current;
    if (tab && lijst && lijst.scrollWidth > lijst.clientWidth) {
      lijst.scrollTo({ left: tab.offsetLeft - (lijst.clientWidth - tab.offsetWidth) / 2, behavior: 'smooth' });
    }
  };

  const onKey = (e: ReactKeyboardEvent) => {
    const map: Record<string, number> = { ArrowRight: actief + 1, ArrowLeft: actief - 1, Home: 0, End: KAART.length - 1 };
    if (e.key in map) {
      e.preventDefault();
      kies(map[e.key], true);
    }
  };

  useEffect(() => {
    const g = window.gsap;
    if (!motion.on || !g || !panelRef.current) return;
    const els = panelRef.current.querySelectorAll('.kl__groep-kop, .kl__item');
    g.fromTo(els, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out', stagger: { amount: Math.min(0.5, els.length * 0.025) }, overwrite: true });
  }, [actief]);

  // Fade-hint op mobiel: randen enkel tonen als er links/rechts nog tabs zijn
  const [rand, setRand] = useState({ start: true, end: false });
  const meetRand = () => {
    const l = lijstRef.current;
    if (!l) return;
    setRand({ start: l.scrollLeft < 4, end: l.scrollLeft + l.clientWidth >= l.scrollWidth - 4 });
  };
  useEffect(() => {
    meetRand();
    window.addEventListener('resize', meetRand);
    return () => window.removeEventListener('resize', meetRand);
  }, []);

  const r = KAART[actief];
  return (
    <section id="kaart" className="kl" aria-label="De kaart">
      <div className="kl__in wrap">
        <header className="kl__head">
          <p className="kl__eyebrow" data-reveal="">
            <span>De kaart</span>
          </p>
          <Split className="t-l kl__titel">Iets om je honger te stillen.</Split>
          <p className="kl__note" data-reveal="">
            Prijzen in euro, onder voorbehoud van wijzigingen
          </p>
        </header>
        <div className={`kl__tabwrap${rand.start ? ' is-start' : ''}${rand.end ? ' is-end' : ''}`}>
          <div className="kl__tabs" ref={lijstRef} role="tablist" aria-label="Rubrieken van de kaart" onKeyDown={onKey} onScroll={meetRand}>
            {KAART.map((k, i) => (
              <button
                key={k.id}
                ref={(el) => {
                  tabsRef.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`tab-${k.id}`}
                aria-selected={i === actief}
                aria-controls={`paneel-${k.id}`}
                tabIndex={i === actief ? 0 : -1}
                className={`kl__tab ${i === actief ? 'is-on' : ''}`}
                onClick={() => kies(i)}
              >
                {k.tab}
              </button>
            ))}
          </div>
        </div>
        <div ref={panelRef} className="kl__panel" role="tabpanel" id={`paneel-${r.id}`} aria-labelledby={`tab-${r.id}`} tabIndex={0}>
          {r.groepen.map((gr) => (
            <div key={gr.titel} className="kl__groep">
              <h3 className="kl__groep-kop">
                <span>{gr.titel}</span>
              </h3>
              <ul className="kl__lijst">
                {gr.items.map((g) => (
                  <li key={g.n} className="kl__item">
                    <div className="kl__r">
                      <span className="kl__n">{g.n}</span>
                      <span className="kl__p">
                        <span className="sr">Prijs: </span>€&nbsp;{g.p}
                      </span>
                    </div>
                    {g.o && <p className="kl__o">{g.o}</p>}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Toog() {
  return (
    <section className="full full--toog" aria-label="Aan de toog">
      <Foto img="terras-tuin" mobile="toog" />
      <div className="full__c">
        <p className="eyebrow" data-reveal="">
          De toog
        </p>
        <Split className="t-xl">Aan de toog.</Split>
        <p className="full__slogan" data-reveal="">
          Vers getapt, met de glimlach erbij.
        </p>
      </div>
    </section>
  );
}

function Troeven() {
  return (
    <section id="troeven" className="split split--rev split--salie">
      <div className="split__img">
        <Foto img="interieur-bank" sizes="(max-width: 1024px) 100vw, 50vw" />
      </div>
      <div className="split__txt">
        <div className="split__top">
          <p className="eyebrow" data-reveal="">
            Goed om te weten
          </p>
          <Split className="t-l">Binnen, buiten, voor iedereen.</Split>
          <p className="p split__lead" data-reveal="">
            Binnen zit je warm en knus aan tafel, bij mooi weer lokt het terras. Of je nu alleen even binnenspringt, met het gezin komt of met een hele bende vrienden afspreekt: bij ons ben je altijd welkom, zonder poespas.
          </p>
        </div>
        <div className="split__bottom">
          <div className="item" data-reveal="">
            <h3 className="t-xs">Terras & Speeltuin</h3>
            <p className="p">Gezellig terras en speeltoestellen voor de kids</p>
          </div>
          <div className="item" data-reveal="">
            <h3 className="t-xs">Groepen & feestjes</h3>
            <p className="p">Groepen en privéfeesten welkom</p>
          </div>
          <div className="item" data-reveal="">
            <h3 className="t-xs">Honden welkom</h3>
            <p className="p">Je trouwe viervoeter mag mee</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Uren({ vandaag }: { vandaag: number | null }) {
  return (
    <section id="uren" className="wrap uren">
      <div className="uren__head">
        <p className="eyebrow" data-reveal="">
          Openingsuren
        </p>
        <Split className="t-l">{getSeason() === 'winter' ? 'Van woensdag tot zondag open.' : 'Elke dag open, behalve dinsdag.'}</Split>
        <p className="p dim" data-reveal="">
          {getSeason() === 'winter' ? 'In de winter zijn we op maandag en dinsdag gesloten.' : 'Op dinsdag zijn we gesloten.'}
        </p>
        <div data-reveal="">
          <Btn href={contact.phoneHref} dark>
            {contact.phoneDisplay}
          </Btn>
        </div>
      </div>
      <ul className="uren__list" data-rows="">
        {uren.map((u) => (
          <li key={u.dag} className={u.js === vandaag ? 'nu' : ''}>
            <span className="d">{u.dag}</span>
            <span className={`u ${u.tijd ? '' : 'dicht'}`}>{u.tijd ?? 'Gesloten'}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Locatie() {
  return (
    <section id="locatie" className="loc">
      <div className="loc__txt">
        <div style={{ display: 'grid', gap: '1.75em' }}>
          <p className="eyebrow" data-reveal="">
            Locatie & contact
          </p>
          <Split className="t-l">Lenestraat 27, Poperinge.</Split>
        </div>
        <div className="loc__rows" data-rows="">
          <div>
            <span className="eyebrow dim">Adres</span>
            <span>
              {contact.street}
              <br />
              {contact.city}
            </span>
          </div>
          <div>
            <span className="eyebrow dim">Telefoon</span>
            <a href={contact.phoneHref}>{contact.phoneDisplay}</a>
          </div>
          <div>
            <span className="eyebrow dim">E-mail</span>
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
          </div>
          <div>
            <span className="eyebrow dim">Socials</span>
            <span className="socials">
              <a href={socials.fb} target="_blank" rel="noopener" aria-label="Den Hertog op Facebook (opent in een nieuw venster)">
                Facebook
              </a>
            </span>
          </div>
        </div>
        <div data-reveal="">
          <Btn href={contact.route} dark ext>
            Plan je route
          </Btn>
        </div>
      </div>
      <div className="loc__map" data-zoom="">
        <iframe title="Kaart: Den Hertog, Lenestraat 27, Poperinge" src={contact.map} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
      </div>
    </section>
  );
}

function Footer() {
  const merk = 'Den Hertog';
  const markRef = useRef<HTMLDivElement>(null);
  // Woordmerk exact binnen de container laten passen (nooit tegen of over de rand)
  useEffect(() => {
    const el = markRef.current;
    if (!el) return;
    // Vroeger: max-width:100% kapte de max-content-meting af, waardoor de tekst nooit kleiner werd.
    // Nu meten we de breedte van de binnenste inline-block-span (niet begrensd door de container).
    const inner = el.firstElementChild as HTMLElement | null;
    const fit = () => {
      if (!inner) return;
      el.style.fontSize = '100px';
      const nodig = inner.getBoundingClientRect().width;
      const cs = getComputedStyle(el);
      const beschikbaar = el.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
      if (nodig > 0) el.style.fontSize = `${Math.max(12, Math.floor((100 * beschikbaar * 0.985) / nodig))}px`;
    };
    fit();
    document.fonts?.ready.then(fit);
    document.fonts?.addEventListener?.('loadingdone', fit);
    let lastW = 0;
    const ro = new ResizeObserver(() => {
      if (el.clientWidth === lastW) return;
      lastW = el.clientWidth;
      fit();
    });
    ro.observe(el);
    return () => {
      ro.disconnect();
      document.fonts?.removeEventListener?.('loadingdone', fit);
    };
  }, []);
  return (
    <footer className="foot">
      <div className="foot__brand">
        <Logo className="foot__logo" light />
        <span className="t-s">Den Hertog</span>
      </div>
      <div className="foot__top">
        <div>
          <p className="eyebrow">Adres</p>
          <span>{contact.street}</span>
          <span>{contact.city}</span>
        </div>
        <div>
          <p className="eyebrow">Contact</p>
          <a href={contact.phoneHref}>{contact.phoneDisplay}</a>
          <a href={`mailto:${contact.email}`}>{contact.email}</a>
          <a href={socials.fb} target="_blank" rel="noopener" className="fb" aria-label="Facebook">
            <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <path fill="currentColor" d="M13.4 21v-7.6h2.6l.4-3h-3V8.5c0-.9.3-1.5 1.5-1.5h1.6V4.3c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H7.7v3h2.6V21h3.1z" />
            </svg>
          </a>
        </div>
        <div>
          <p className="eyebrow">Uren</p>
          {getSeason() === 'winter' ? (
            <>
              <span>Wo, do 10:30–18:30</span>
              <span>Vr–zo 10:30–21:00</span>
            </>
          ) : (
            <>
              <span>Ma, wo–zo 10:30–21:00</span>
              <span>Di gesloten</span>
            </>
          )}
        </div>
        <div>
          <p className="eyebrow">Menu</p>
          {nav.map(([l, h]) => (
            <a key={h} href={h}>
              {l}
            </a>
          ))}
        </div>
      </div>
      <div ref={markRef} className="foot__mark" data-chars="" role="img" aria-label={merk}>
        <span className="foot__mark-in">
          {[...merk].map((c, i) => (
            <span key={i} className="w" aria-hidden="true">
              <span className="wi ci">{c === ' ' ? '\u00a0' : c}</span>
            </span>
          ))}
        </span>
      </div>
      <div className="foot__bot">
        <span>© {new Date().getFullYear()} Den Hertog · Eetcafé in Poperinge</span>
        <span>BTW BE1037.576.039</span>
        <span className="foot__credit">
          Gebrouwen door{' '}
          <a href="https://onlinedesign.be" target="_blank" rel="noopener">
            onlinedesign.be
          </a>
        </span>
      </div>
    </footer>
  );
}

export default function App() {
  const [vandaag, setVandaag] = useState<number | null>(null);
  useEffect(() => setVandaag(brusselsDag()), []);
  useEffect(() => initMotion(), []);
  return (
    <>
      <Preloader />
      <Header />
      <main>
        <Hero vandaag={vandaag} />
        <Intro />
        <VideoSection />
        <Aanbod />
        <Kaart />
        <Toog />
        <Troeven />
        <Uren vandaag={vandaag} />
        <Locatie />
      </main>
      <Footer />
      <Reserveer email={contact.email} phoneDisplay={contact.phoneDisplay} phoneHref={contact.phoneHref} uren={uren} />
    </>
  );
}
