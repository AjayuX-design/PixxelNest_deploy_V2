/* PixxelNest sections, editorial premium */
const { useEffect, useRef, useState } = React;

// ============================================================
// Shared primitives
// ============================================================

const Container = ({ children, style, className }) =>
<div className={className} style={{
  maxWidth: 'var(--container-max)',
  margin: '0 auto',
  paddingLeft: 'var(--container-px)',
  paddingRight: 'var(--container-px)',
  position: 'relative',
  ...style
}}>{children}</div>;


const Eyebrow = ({ children, dark }) =>
<div style={{
  display: 'inline-flex',
  alignItems: 'center',
  gap: 10,
  fontSize: 12,
  letterSpacing: '0.18em',
  textTransform: 'uppercase',
  fontWeight: 500,
  color: dark ? 'rgba(244,238,227,0.65)' : 'var(--muted)'
}}>
    <span style={{
    width: 6, height: 6, borderRadius: '50%',
    background: 'var(--accent)'
  }} />
    {children}
  </div>;


const MagneticButton = ({ children, primary, dark, href = '#', onClick, style }) => {
  const ref = useRef(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  const handleMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    setPos({ x: x * 0.25, y: y * 0.35 });
  };
  const handleLeave = () => setPos({ x: 0, y: 0 });

  const bg = primary ? 'var(--accent)' : dark ? 'var(--ink)' : 'transparent';
  const color = primary ? '#FFF7F0' : dark ? 'var(--bg)' : 'var(--ink)';
  const border = primary || dark ? 'transparent' : 'var(--hairline)';

  return (
    <a
      ref={ref}
      href={href}
      onClick={onClick}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 10,
        padding: '15px 24px',
        borderRadius: 999,
        background: bg,
        color: color,
        fontSize: 14,
        fontWeight: 500,
        letterSpacing: '-0.005em',
        border: `1px solid ${border}`,
        transform: `translate(${pos.x}px, ${pos.y}px)`,
        transition: 'transform 0.4s var(--ease), background 0.3s, color 0.3s',
        willChange: 'transform',
        ...style
      }}>

      {children}
    </a>);

};

// Reveal-on-scroll helper. Uses a generous rootMargin so anything in or
// near the viewport on mount reveals immediately (no flash of hidden content
// in the hero), while elements further down still animate as you scroll.
const useReveal = () => {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0, rootMargin: '0px 0px -10% 0px' });
    const nodes = el.querySelectorAll('.reveal');
    // First pass: anything already in/above the viewport on mount reveals now.
    nodes.forEach((n) => {
      const r = n.getBoundingClientRect();
      if (r.top < window.innerHeight * 0.95) {
        n.classList.add('in');
      } else {
        io.observe(n);
      }
    });
    return () => io.disconnect();
  }, []);
  return ref;
};

// ============================================================
// NAV
// ============================================================
const Nav = () => {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <header style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50,
      padding: scrolled ? '14px 0' : '24px 0',
      background: scrolled ? 'rgba(244,238,227,0.78)' : 'transparent',
      backdropFilter: scrolled ? 'blur(14px) saturate(140%)' : 'none',
      WebkitBackdropFilter: scrolled ? 'blur(14px) saturate(140%)' : 'none',
      borderBottom: scrolled ? '1px solid var(--hairline-soft)' : '1px solid transparent',
      transition: 'all 0.4s var(--ease)'
    }}>
      <Container style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <a href="#" style={{ display: 'flex', alignItems: 'center', gap: 10, fontWeight: 600, fontSize: 18, letterSpacing: '-0.02em' }}>
          <Logo />
          <span>PixxelNest</span>
        </a>
        <nav style={{ display: 'flex', gap: 32, alignItems: 'center' }} className="nav-links">
          {['Services', 'Work', 'Process', 'Pricing', 'FAQ'].map((l) =>
          <a key={l} href={`#${l.toLowerCase()}`} style={{
            fontSize: 14, color: 'var(--ink-soft)', fontWeight: 500,
            transition: 'color 0.2s'
          }}
          onMouseOver={(e) => e.currentTarget.style.color = 'var(--accent)'}
          onMouseOut={(e) => e.currentTarget.style.color = 'var(--ink-soft)'}>{l}</a>
          )}
        </nav>
        <MagneticButton primary href="book.html">
          Book a call <IconArrow />
        </MagneticButton>
      </Container>
      <style>{`
        @media (max-width: 860px) {
          .nav-links { display: none !important; }
        }
      `}</style>
    </header>);

};

const Logo = () =>
<svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
    <rect x="3" y="3" width="10" height="10" rx="2" fill="var(--ink)" />
    <rect x="15" y="3" width="10" height="10" rx="2" fill="var(--accent)" />
    <rect x="3" y="15" width="10" height="10" rx="2" fill="var(--accent)" />
    <rect x="15" y="15" width="10" height="10" rx="2" fill="var(--ink)" />
  </svg>;


// ============================================================
// HERO
// ============================================================
// Watches an <image-slot> element by id and returns true once it's filled
// with a user-dropped image. Uses MutationObserver on `data-filled` which
// the component toggles internally.
const useSlotFilled = (slotId) => {
  const [filled, setFilled] = useState(false);
  useEffect(() => {
    let cancelled = false;
    let obs = null;
    const attach = () => {
      const el = document.getElementById(slotId);
      if (!el) {if (!cancelled) requestAnimationFrame(attach);return;}
      const sync = () => setFilled(el.hasAttribute('data-filled'));
      sync();
      obs = new MutationObserver(sync);
      obs.observe(el, { attributes: true, attributeFilter: ['data-filled'] });
    };
    attach();
    return () => {cancelled = true;if (obs) obs.disconnect();};
  }, [slotId]);
  return filled;
};

const Hero = () => {
  const revealRef = useReveal();
  const [scrollY, setScrollY] = useState(0);
  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const coralFilled = useSlotFilled('hero-tile-coral');
  const inkFilled = useSlotFilled('hero-tile-ink');
  const creamFilled = useSlotFilled('hero-tile-cream');

  return (
    <section ref={revealRef} style={{
      paddingTop: 140,
      paddingBottom: 80,
      position: 'relative',
      overflow: 'hidden'
    }}>
      <Container>
        {/* Headline */}
        <h1 className="reveal reveal-delay-1" style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(56px, 9vw, 144px)',
          lineHeight: 0.92,
          letterSpacing: '-0.045em',
          fontWeight: 500,
          color: 'var(--ink)',
          maxWidth: '14ch',
          marginBottom: 32
        }}>
          A studio for <br />
          <RotatingWord words={['the details', 'the outliers', 'the quiet wins', 'the long game']} />
        </h1>

        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr auto',
          alignItems: 'end',
          gap: 48,
          marginBottom: 72
        }} className="hero-foot">
          <p className="reveal reveal-delay-2" style={{
            fontSize: 'clamp(18px, 1.6vw, 22px)',
            lineHeight: 1.45,
            color: 'var(--ink-soft)',
            maxWidth: '46ch',
            fontWeight: 400
          }}>
            We build brands, websites, and ad campaigns that help business grow
            through thoughtful strategy and timeless design.
          </p>

          <div className="reveal reveal-delay-3" style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <MagneticButton primary href="book.html">
              Book a call <IconArrow />
            </MagneticButton>
            <MagneticButton href="work.html">
              See our work
            </MagneticButton>
          </div>
        </div>

        {/* Hero visual band */}
        <div className="reveal reveal-delay-4" style={{
          display: 'grid',
          gridTemplateColumns: '1.4fr 1fr 1fr',
          gap: 20,
          height: 'clamp(220px, 30vw, 360px)'
        }}>
          {/* Big coral block with gradient (image-slot layers on top when filled) */}
          <div className="hero-tile" data-has-image={coralFilled ? 'true' : 'false'} style={{
            borderRadius: 'var(--radius-lg)',
            background: 'linear-gradient(135deg, #E55A3C 0%, #F2A07E 100%)',
            position: 'relative',
            overflow: 'hidden',
            transform: `translateY(${scrollY * -0.08}px)`,
            willChange: 'transform'
          }}>
            <div style={{
              position: 'absolute',
              inset: 0,
              background: 'radial-gradient(circle at 30% 30%, rgba(255,255,255,0.25), transparent 50%)'
            }} />
            {/* Optional overlay, drop a photo on top */}
            <image-slot
              id="hero-tile-coral"
              shape="rect"
              placeholder="Drop a photo"
              class="hero-slot"
              style={{
                position: 'absolute', inset: 0,
                width: '100%', height: '100%',
                borderRadius: 'var(--radius-lg)'
              }}>
            </image-slot>
            {/* Scrim keeps text legible when a photo is dropped in */}
            <div className="hero-tile-scrim dark" />
            <SlotControls slotId="hero-tile-coral" tone="dark" position={{ top: 12, right: 12 }} />
            <div className="hero-tile-overlay" style={{
              top: 28, left: 28, color: '#FFF7F0',
              fontSize: 12, letterSpacing: '0.18em', textTransform: 'uppercase', fontWeight: 500,
              opacity: 0.9,
              textShadow: coralFilled ? '0 1px 8px rgba(0,0,0,0.4)' : 'none'
            }}>Currently</div>
            <div className="hero-tile-overlay" style={{
              bottom: 28, left: 28, right: 28,
              fontFamily: 'var(--font-serif)', fontStyle: 'italic',
              fontSize: 'clamp(28px, 3.4vw, 48px)', color: '#FFF7F0',
              lineHeight: 1.05, fontWeight: 400, letterSpacing: '-0.01em',
              textShadow: coralFilled ? '0 2px 16px rgba(0,0,0,0.45)' : 'none'
            }}>
              Crafting a brand <br /> for a Lisbon café.
            </div>
            {/* deco circles — hide when a photo is filled in so they don't
                 fight the imagery */}
            {!coralFilled && <>
              <div style={{
                position: 'absolute', top: -60, right: -60,
                width: 220, height: 220, borderRadius: '50%',
                border: '1px solid rgba(255,255,255,0.25)'
              }} />
              <div style={{
                position: 'absolute', top: -100, right: -100,
                width: 320, height: 320, borderRadius: '50%',
                border: '1px solid rgba(255,255,255,0.15)'
              }} />
            </>}
          </div>

          {/* Ink block w/ mini stats */}
          <div className="hero-tile" data-has-image={inkFilled ? 'true' : 'false'} style={{
            borderRadius: 'var(--radius-lg)',
            background: 'var(--ink)',
            color: 'var(--bg)',
            position: 'relative',
            overflow: 'hidden',
            transform: 'translateY(-2.7px)',
            willChange: 'transform'
          }}>
            {/* Optional overlay, drop a photo on top */}
            <image-slot
              id="hero-tile-ink"
              shape="rect"
              placeholder="Drop a photo"
              class="hero-slot"
              style={{
                position: 'absolute', inset: 0,
                width: '100%', height: '100%',
                borderRadius: 'var(--radius-lg)'
              }}>
            </image-slot>
            <div className="hero-tile-scrim dark" />
            <SlotControls slotId="hero-tile-ink" tone="dark" position={{ top: 12, right: 12 }} />
            <div className="hero-tile-overlay" style={{
              top: 28, left: 28, right: 28,
              fontSize: 12, letterSpacing: '0.18em', textTransform: 'uppercase', opacity: 0.7,
              fontWeight: 500, color: 'var(--bg)',
              textShadow: inkFilled ? '0 1px 8px rgba(0,0,0,0.5)' : 'none'
            }}>
              By the numbers
            </div>
            <div className="hero-tile-overlay" style={{
              bottom: 28, left: 28, right: 28,
              display: 'flex', flexDirection: 'column', gap: 12,
              color: 'var(--bg)',
              textShadow: inkFilled ? '0 2px 12px rgba(0,0,0,0.5)' : 'none'
            }}>
              {[
              { n: '120+', l: 'Brands shipped' },
              { n: '4.2×', l: 'Avg. conversion lift' },
              { n: '7 days', l: 'Brand sprint average' }].
              map((row, i, arr) =>
              <div key={row.l} style={{
                display: 'flex', alignItems: 'baseline', justifyContent: 'space-between',
                gap: 12,
                paddingBottom: i < arr.length - 1 ? 12 : 0,
                borderBottom: i < arr.length - 1 ? '1px solid rgba(244,238,227,0.12)' : 'none'
              }}>
                  <div style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(20px, 2vw, 28px)',
                  lineHeight: 1, letterSpacing: '-0.03em', fontWeight: 500
                }}>
                    {row.n.includes('+') ?
                  <>{row.n.replace('+', '')}<span style={{ color: 'rgb(241, 235, 224)' }}>+</span></> :
                  row.n}
                  </div>
                  <div style={{ fontSize: 12, opacity: 0.65, textAlign: 'right', maxWidth: '55%', lineHeight: 1.3 }}>
                    {row.l}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Cream block, editorial "The studio" card */}
          <div className="hero-tile" data-has-image={creamFilled ? 'true' : 'false'} style={{
            borderRadius: 'var(--radius-lg)',
            background: 'var(--card-highlight)',
            position: 'relative',
            overflow: 'hidden',
            transform: 'translateY(-4.05px)',
            willChange: 'transform'
          }}>
            {/* Optional overlay, drop a studio photo */}
            <image-slot
              id="hero-tile-cream"
              shape="rect"
              placeholder="Drop a photo"
              class="hero-slot"
              style={{
                position: 'absolute', inset: 0,
                width: '100%', height: '100%',
                borderRadius: 'var(--radius-lg)'
              }}>
            </image-slot>
            {/* Light scrim so dark editorial text stays legible over a photo */}
            <div className="hero-tile-scrim light" />
            <SlotControls slotId="hero-tile-cream" tone="light" position={{ top: 12, right: 12 }} />

            {/* deco arcs, mirror the coral tile's language — hidden when a
                 photo is dropped in */}
            {!creamFilled && <>
              <div style={{
                position: 'absolute', top: -80, left: -80,
                width: 240, height: 240, borderRadius: '50%',
                border: '1px solid rgba(28,24,20,0.10)',
                pointerEvents: 'none'
              }} />
              <div style={{
                position: 'absolute', top: -120, left: -120,
                width: 340, height: 340, borderRadius: '50%',
                border: '1px solid rgba(28,24,20,0.06)',
                pointerEvents: 'none'
              }} />
            </>}

            <div className="hero-tile-overlay" style={{
              top: 28, left: 28, right: 28,
              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
              color: 'var(--ink-soft)',
              fontSize: 12, letterSpacing: '0.18em', textTransform: 'uppercase', fontWeight: 500,
              opacity: 0.85
            }}>
              <span style={{ color: 'rgb(244, 238, 227)' }}>The studio</span>
              <span style={{ opacity: 0.75 }}></span>
            </div>

            <div className="hero-tile-overlay" style={{
              bottom: 28, left: 28, right: 28,
              fontFamily: 'var(--font-serif)', fontStyle: 'italic',
              fontSize: 'clamp(24px, 2.6vw, 38px)', color: 'var(--ink)',
              lineHeight: 1.05, fontWeight: 400, letterSpacing: '-0.01em'
            }}>
              Small team, <br /> long hours, <br /> quiet rooms.
            </div>
          </div>
        </div>

        {/* Trusted by row */}
        <div className="reveal reveal-delay-5" style={{ marginTop: 64 }}>
          <TrustedBy />
        </div>
      </Container>

      <style>{`
        @keyframes pulse {
          0% { transform: scale(0.6); opacity: 0.8; }
          100% { transform: scale(1.8); opacity: 0; }
        }
        @media (max-width: 820px) {
          .hero-foot { grid-template-columns: 1fr !important; align-items: start !important; }
        }
        @media (max-width: 720px) {
          section .hero-foot + div { grid-template-columns: 1fr !important; height: auto !important; }
          section .hero-foot + div > * { height: 220px; }
        }
      `}</style>
    </section>);

};

// ============================================================
// MARQUEE
// ============================================================
const Marquee = () => {
  const items = [
  'Landing pages', 'Brand identity', 'Social content',
  'Performance ads', 'SEO strategy', 'Site care',
  'Landing pages', 'Brand identity', 'Social content',
  'Performance ads', 'SEO strategy', 'Site care'];

  return (
    <div style={{
      padding: '40px 0',
      borderTop: '1px solid var(--hairline)',
      borderBottom: '1px solid var(--hairline)',
      overflow: 'hidden',
      whiteSpace: 'nowrap',
      background: 'var(--bg-soft)'
    }}>
      <div style={{
        display: 'inline-flex',
        gap: 56,
        animation: 'marquee 40s linear infinite',
        fontFamily: 'var(--font-display)',
        fontSize: 'clamp(28px, 3.5vw, 48px)',
        fontWeight: 500,
        letterSpacing: '-0.02em',
        color: 'var(--ink)'
      }}>
        {items.map((t, i) =>
        <span key={i} style={{ display: 'inline-flex', alignItems: 'center', gap: 56 }}>
            {t}
            <span style={{
            display: 'inline-block', width: 12, height: 12, borderRadius: '50%',
            background: i % 2 === 0 ? 'var(--accent)' : 'var(--ink)',
            opacity: i % 2 === 0 ? 1 : 0.85
          }} />
          </span>
        )}
      </div>
      <style>{`
        @keyframes marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
      `}</style>
    </div>);

};

// ============================================================
// SERVICES, the 6-card grid
// ============================================================
const services = [
{ slug: 'landing-pages', image: 'assets/service-landing.jpg', title: 'Landing Pages', subtitle: 'Built to get clicks, not just look nice.',
  body: 'Design, copy, and build done in one quick sprint. A page that looks great and turns visitors into buyers.' },
{ slug: 'brand-in-a-week', image: 'assets/service-brand.jpg', title: 'Brand-in-a-Week', subtitle: 'A full new look in seven days.',
  body: 'Logo, brand guide, and ready-to-post social templates. All set before your next Monday.' },
{ slug: 'monthly-social-pack', image: 'assets/service-social.jpg', title: 'Monthly Social Pack', subtitle: 'Your feed, fully handled.',
  body: '12 posts, 4 reels, and captions that sound like you on your best day. New batch every month.' },
{ slug: 'ads-management', image: 'assets/service-ads.jpg', title: 'Ads Management', subtitle: 'Ad spend that pays for itself.',
  body: 'We set up, write, and tune your ads each month. We treat your budget like it is our own.' },
{ slug: 'seo-starter', image: 'assets/service-seo.jpg', title: 'SEO Starter', subtitle: 'Show up for the searches that matter.',
  body: 'Keyword plan, on-page fixes, and the tech work that helps your site climb the rankings.' },
{ slug: 'website-care-plan', image: 'assets/service-care.jpg', title: 'Website Care Plan', subtitle: 'Build it once, we keep it healthy.',
  body: 'Hosting, updates, backups, and small edits. Your site stays fast, safe, and fresh as you grow.' }];


// Small helper — programmatically triggers the built-in Replace/Remove
// actions on an <image-slot> without needing users to discover the hover
// UI hidden below the frame.
const triggerSlotAction = (slotId, action) => {
  const el = document.getElementById(slotId);
  if (!el || !el.shadowRoot) return;
  const btn = el.shadowRoot.querySelector(`[data-act="${action}"]`);
  if (btn) btn.click();
};

// Corner controls overlay for a filled image-slot. Renders nothing until
// the slot has a photo. Sits above the image (z:5) so it's always clickable.
// Pass `visible` to gate on parent hover; `tone` picks light/dark chrome.
const SlotControls = ({ slotId, visible = true, tone = 'dark', position = { top: 10, right: 10 } }) => {
  const filled = useSlotFilled(slotId);
  if (!filled) return null;
  const dark = tone === 'dark';
  const bg = dark ? 'rgba(28,24,20,0.78)' : 'rgba(246,244,239,0.88)';
  const fg = dark ? '#f6f4ef' : '#1c1814';
  const btnStyle = {
    appearance: 'none', border: 0, background: bg, color: fg,
    fontSize: 11, fontWeight: 500, letterSpacing: '0.02em',
    padding: '6px 10px', borderRadius: 999, cursor: 'pointer',
    backdropFilter: 'blur(6px)'
  };
  return (
    <div style={{
      position: 'absolute', ...position,
      display: 'flex', gap: 6,
      opacity: visible ? 1 : 0,
      transform: visible ? 'translateY(0)' : 'translateY(-4px)',
      transition: 'opacity 0.25s var(--ease), transform 0.25s var(--ease)',
      zIndex: 5
    }}>
      <button type="button"
      onClick={(e) => {e.stopPropagation();triggerSlotAction(slotId, 'replace');}}
      style={btnStyle}>Change image</button>
      <button type="button"
      onClick={(e) => {e.stopPropagation();triggerSlotAction(slotId, 'clear');}}
      title="Remove image"
      style={{ ...btnStyle, width: 26, height: 26, padding: 0, display: 'grid', placeItems: 'center' }}>×</button>
    </div>);

};

const ServiceCard = ({ s, highlighted, idx }) => {
  const [hover, setHover] = useState(false);
  const slotId = `service-${s.slug}`;
  return (
    <div
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        background: highlighted ? 'var(--card-highlight)' : 'var(--card)',
        borderRadius: 'var(--radius-lg)',
        padding: 'clamp(28px, 3vw, 40px)',
        border: '1px solid var(--hairline-soft)',
        position: 'relative',
        overflow: 'hidden',
        transition: 'transform 0.4s var(--ease), box-shadow 0.4s var(--ease)',
        transform: hover ? 'translateY(-4px)' : 'translateY(0)',
        boxShadow: hover ? '0 24px 48px -24px rgba(28,24,20,0.15)' : '0 0 0 transparent',
        cursor: 'pointer',
        minHeight: 280,
        display: 'flex', flexDirection: 'column'
      }}>

      {/* Editorial image. Drop your own image on top to replace it. */}
      <div style={{
        position: 'relative',
        width: '100%',
        aspectRatio: '4 / 3',
        borderRadius: 'var(--radius-md)',
        overflow: 'hidden',
        marginBottom: 28,
        background: 'var(--bg-soft)',
        transform: hover ? 'scale(1.02)' : 'scale(1)',
        transition: 'transform 0.6s var(--ease)'
      }}>
        <image-slot
          id={slotId}
          src={s.image}
          shape="rect"
          fit="cover"
          placeholder={`Click to upload your ${s.title.toLowerCase()} image`}
          style={{
            position: 'absolute', inset: 0,
            width: '100%', height: '100%',
            display: 'block'
          }}>
        </image-slot>

        <SlotControls slotId={slotId} visible={hover} tone="dark" />
      </div>

      <h3 style={{
        fontFamily: 'var(--font-display)',
        fontSize: 'clamp(24px, 2.1vw, 30px)',
        fontWeight: 600,
        letterSpacing: '-0.025em',
        color: 'var(--ink)',
        marginBottom: 8,
        lineHeight: 1.1
      }}>{s.title}</h3>

      <div style={{
        color: 'var(--accent)',
        fontSize: 14,
        fontWeight: 500,
        marginBottom: 18,
        letterSpacing: '-0.005em'
      }}>{s.subtitle}</div>

      <p style={{
        color: 'var(--ink-soft)',
        fontSize: 15,
        lineHeight: 1.55,
        marginBottom: 28,
        flex: 1,
        opacity: 0.85
      }}>{s.body}</p>

      <a href={`service.html?id=${s.slug}`} style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 8,
        fontSize: 14,
        fontWeight: 500,
        color: highlighted ? 'var(--accent)' : 'var(--ink)',
        alignSelf: 'flex-start',
        transition: 'gap 0.3s var(--ease)',
        ...(hover ? { gap: 14 } : {})
      }}>
        Know more <IconArrow />
      </a>

    </div>);

};

const Services = ({ highlightedIdx = 0 }) => {
  const revealRef = useReveal();
  return (
    <section id="services" ref={revealRef} style={{ paddingTop: 'var(--section-py)', paddingBottom: 'var(--section-py)' }}>
      <Container>
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 48,
          marginBottom: 72,
          alignItems: 'end'
        }} className="services-head">
          <div className="reveal">
            <Eyebrow>Services</Eyebrow>
            <h2 style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(40px, 5.5vw, 80px)',
              lineHeight: 0.98,
              letterSpacing: '-0.04em',
              fontWeight: 500,
              marginTop: 20,
              maxWidth: '14ch'
            }}>
              Everything you need.<br />
              <span style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontWeight: 400, color: 'var(--accent)' }}>
                Nothing you don't.
              </span>
            </h2>
          </div>
          <p className="reveal reveal-delay-1" style={{
            fontSize: 17,
            color: 'var(--ink-soft)',
            maxWidth: '38ch',
            lineHeight: 1.55,
            justifySelf: 'end'
          }}>
            Six things we do well, all shaped by years of doing the work.
            Pick one, or stack a few. We move fast and we don't waste your money.
          </p>
        </div>

        <div className="services-grid" style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: 16
        }}>
          {services.map((s, i) =>
          <div key={s.title} className={`reveal reveal-delay-${i % 3 + 1}`}>
              <ServiceCard s={s} idx={i} highlighted={i === highlightedIdx} />
            </div>
          )}
        </div>
      </Container>
      <style>{`
        @media (max-width: 980px) {
          .services-grid { grid-template-columns: repeat(2, 1fr) !important; }
          .services-head { grid-template-columns: 1fr !important; }
          .services-head p { justify-self: start !important; }
        }
        @media (max-width: 640px) {
          .services-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>);

};

// ============================================================
// NUMBERS / PROOF
// ============================================================
const Numbers = () => {
  const revealRef = useReveal();
  const stats = [
  { n: '120+', l: 'Brands shipped' },
  { n: '7 days', l: 'Average brand sprint' },
  { n: '4.2×', l: 'Average sales lift' },
  { n: '98%', l: 'Clients who stay' }];

  return (
    <section ref={revealRef} style={{
      background: 'var(--ink)',
      color: 'var(--bg)',
      paddingTop: 'var(--section-py)',
      paddingBottom: 'var(--section-py)',
      borderRadius: 0,
      position: 'relative'
    }}>
      <Container>
        <div className="reveal" style={{ marginBottom: 64, display: 'flex', justifyContent: 'space-between', alignItems: 'end', flexWrap: 'wrap', gap: 32 }}>
          <div>
            <Eyebrow dark>Receipts</Eyebrow>
            <h2 style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(40px, 5vw, 72px)',
              lineHeight: 0.98,
              letterSpacing: '-0.04em',
              fontWeight: 500,
              marginTop: 20,
              maxWidth: '18ch'
            }}>
              Numbers we're <span style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', color: 'var(--accent-soft)', fontWeight: 400 }}>quietly</span> proud of.
            </h2>
          </div>
          <p style={{ fontSize: 15, opacity: 0.6, maxWidth: '30ch', lineHeight: 1.55 }}>
            Updated every three months. We would rather show the work than talk about it.
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: 0,
          borderTop: '1px solid rgba(244,238,227,0.15)'
        }} className="stats-grid">
          {stats.map((s, i) =>
          <div key={s.l} className={`reveal reveal-delay-${i + 1}`} style={{
            padding: '40px 24px 40px 0',
            borderRight: i < 3 ? '1px solid rgba(244,238,227,0.15)' : 'none',
            paddingLeft: i > 0 ? 32 : 0
          }}>
              <div style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(48px, 6vw, 88px)',
              fontWeight: 500,
              letterSpacing: '-0.04em',
              lineHeight: 0.95,
              marginBottom: 16
            }}>
                {s.n}
              </div>
              <div style={{ fontSize: 14, opacity: 0.65, letterSpacing: '-0.005em' }}>{s.l}</div>
            </div>
          )}
        </div>
      </Container>
      <style>{`
        @media (max-width: 900px) {
          .stats-grid { grid-template-columns: repeat(2, 1fr) !important; }
          .stats-grid > div:nth-child(2) { border-right: none !important; }
          .stats-grid > div:nth-child(3),
          .stats-grid > div:nth-child(4) { border-top: 1px solid rgba(244,238,227,0.15); }
        }
      `}</style>
    </section>);

};

// ============================================================
// PROCESS
// ============================================================
const Process = () => {
  const revealRef = useReveal();
  const steps = [
  { n: '01', t: 'Listen', d: 'A real call. We learn what you sell, who you sell to, and what is hurting.' },
  { n: '02', t: 'Shape', d: 'A short plan: the look, the structure, and the few choices we feel strongly about.' },
  { n: '03', t: 'Make', d: 'We design and build in short, focused bursts. You see real work, not slides.' },
  { n: '04', t: 'Ship', d: 'Launch, watch the numbers, fix what does not work. We stay until the numbers move.' }];

  return (
    <section id="process" ref={revealRef} style={{ paddingTop: 'var(--section-py)', paddingBottom: 'var(--section-py)' }}>
      <Container>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: 0,
          borderTop: '1px solid var(--hairline)'
        }} className="process-grid">
          {steps.map((s, i) =>
          <div key={s.n} className={`reveal reveal-delay-${i + 1}`} style={{
            padding: '40px 24px 0 0',
            borderRight: i < 3 ? '1px solid var(--hairline)' : 'none',
            paddingLeft: i > 0 ? 32 : 0,
            position: 'relative'
          }}>
              <div style={{
              fontFamily: 'var(--font-display)',
              fontSize: 14,
              color: 'var(--accent)',
              fontWeight: 500,
              marginBottom: 20,
              letterSpacing: '0.02em'
            }}>{s.n}</div>
              <h3 style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(28px, 2.6vw, 40px)',
              fontWeight: 500,
              letterSpacing: '-0.03em',
              marginBottom: 16,
              lineHeight: 1
            }}>{s.t}</h3>
              <p style={{ fontSize: 15, color: 'var(--ink-soft)', lineHeight: 1.55, opacity: 0.85 }}>
                {s.d}
              </p>
            </div>
          )}
        </div>
      </Container>
      <style>{`
        @media (max-width: 900px) {
          .process-grid { grid-template-columns: repeat(2, 1fr) !important; }
          .process-grid > div:nth-child(2) { border-right: none !important; }
          .process-grid > div:nth-child(3),
          .process-grid > div:nth-child(4) {
            padding-top: 40px !important;
            border-top: 1px solid var(--hairline);
            margin-top: 32px;
          }
        }
        @media (max-width: 540px) {
          .process-grid { grid-template-columns: 1fr !important; }
          .process-grid > div { border-right: none !important; padding-left: 0 !important; }
          .process-grid > div + div { border-top: 1px solid var(--hairline); margin-top: 0; padding-top: 40px !important; }
        }
      `}</style>
    </section>);

};

// ============================================================
// CASE STUDIES
// ============================================================
const cases = [
{ tag: 'Brand · Web', client: 'Foreland Coffee', desc: 'A specialty roaster\'s rebrand and DTC site that 3.4×\'d email signups.',
  bg: 'linear-gradient(135deg, #D4623F 0%, #8B3A22 100%)', big: true, slotId: 'case-1',
  src: 'assets/case-foreland-coffee.jpg',
  metrics: [{ n: '3.4×', l: 'Email signups' }, { n: '+62%', l: 'AOV lift' }, { n: '14d', l: 'Sprint' }] },
{ tag: 'Landing · Ads', client: 'Northbound Outdoor', desc: 'A campaign page + ads that cut CAC by 41% across three quarters.',
  bg: '#1F2A24', slotId: 'case-2',
  src: 'assets/case-northbound-outdoor.jpg?v=2',
  dim: 0.6,
  metrics: [{ n: '-41%', l: 'CAC' }, { n: '2.8×', l: 'CTR' }] },
{ tag: 'Social', client: 'Maison Vie', desc: '12 months of editorial-grade Instagram for a Paris-based atelier.',
  bg: '#EFE6D6', slotId: 'case-3',
  src: 'assets/case-maison-vie.jpg?v=2',
  metrics: [{ n: '4.1×', l: 'Followers' }, { n: '12mo', l: 'Retainer' }] }];


const CaseCard = ({ c, big }) => {
  const [hover, setHover] = useState(false);
  return (
    <div
      onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      style={{
        display: 'block',
        borderRadius: 'var(--radius-lg)',
        overflow: 'hidden',
        position: 'relative',
        background: c.bg,
        width: '100%',
        height: '100%',
        transition: 'transform 0.5s var(--ease)', transform: "translateY(0px)",

        minHeight: big ? 540 : 262
      }}>
      {/* image-slot for real photos — click or drop to upload/replace */}
      <image-slot
        id={c.slotId}
        shape="rect"
        src={c.src}
        placeholder="Click or drop to upload case image"
        style={{
          position: 'absolute', inset: 0,
          width: '100%', height: '100%'
        }}>
      </image-slot>

      {/* Optional flat dim overlay for images that need extra contrast */}
      {c.dim ? (
        <div style={{
          position: 'absolute', inset: 0,
          background: `rgba(0,0,0,${c.dim})`,
          pointerEvents: 'none'
        }} />
      ) : null}

      <div style={{
        position: 'absolute', inset: 0,
        background: 'linear-gradient(to top, rgba(0,0,0,0.82) 0%, rgba(0,0,0,0.55) 30%, rgba(0,0,0,0.15) 60%, transparent 100%)',
        pointerEvents: 'none'
      }} />

      <div style={{
        position: 'absolute', top: 24, left: 28,
        display: 'inline-flex', gap: 8
      }}>
        <span style={{
          padding: '6px 12px',
          background: 'rgba(255,255,255,0.15)',
          backdropFilter: 'blur(10px)',
          WebkitBackdropFilter: 'blur(10px)',
          borderRadius: 999,
          fontSize: 11, fontWeight: 500,
          letterSpacing: '0.1em', textTransform: 'uppercase',
          color: '#FFF7F0',
          border: '1px solid rgba(255,255,255,0.2)'
        }}>{c.tag}</span>
      </div>

      <div style={{
        position: 'absolute', bottom: 28, left: 28, right: 28,
        color: '#FFF7F0'
      }}>
        <div style={{
          fontFamily: 'var(--font-display)',
          fontSize: big ? 'clamp(28px, 3vw, 42px)' : 'clamp(22px, 2vw, 28px)',
          fontWeight: 500,
          letterSpacing: '-0.025em',
          marginBottom: 10,
          lineHeight: 1.05
        }}>{c.client}</div>
        <div style={{ fontSize: 14, opacity: 0.85, lineHeight: 1.45, maxWidth: '42ch' }}>
          {c.desc}
        </div>
        <a
          href={c.href || '#'}
          onClick={(e) => {if (!c.href || c.href === '#') e.preventDefault();}}
          style={{
            marginTop: 20,
            display: 'inline-flex',
            alignItems: 'center', gap: 8,
            fontSize: 13, fontWeight: 500,
            color: '#FFF7F0',
            textDecoration: 'none',
            transition: 'gap 0.3s var(--ease)',
            position: 'relative',
            zIndex: 3,
            ...(hover ? { gap: 14 } : {})
          }}>
          View case <IconArrow />
        </a>
      </div>

      {/* Metrics overlay, revealed on hover */}
      <div style={{
        position: 'absolute',
        top: 64, right: 28,
        display: 'flex',
        flexDirection: 'column',
        gap: 12,
        alignItems: 'flex-end',
        pointerEvents: 'none'
      }}>
        {(c.metrics || []).map((m, i) =>
        <div key={i} style={{
          padding: '10px 16px',
          background: 'rgba(255,255,255,0.12)',
          backdropFilter: 'blur(14px)',
          WebkitBackdropFilter: 'blur(14px)',
          border: '1px solid rgba(255,255,255,0.18)',
          borderRadius: 12,
          color: '#FFF7F0',
          opacity: hover ? 1 : 0,
          transform: hover ? 'translateX(0)' : 'translateX(20px)',
          transition: `opacity 0.45s var(--ease) ${i * 0.06}s, transform 0.45s var(--ease) ${i * 0.06}s`,
          minWidth: 110,
          textAlign: 'right'
        }}>
            <div style={{
            fontFamily: 'var(--font-display)',
            fontSize: big ? 24 : 20,
            fontWeight: 600,
            letterSpacing: '-0.02em',
            lineHeight: 1
          }}>{m.n}</div>
            <div style={{
            fontSize: 10, opacity: 0.7, marginTop: 4,
            letterSpacing: '0.08em', textTransform: 'uppercase', fontWeight: 500
          }}>{m.l}</div>
          </div>
        )}
      </div>
    </div>);

};

const CaseStudies = () => {
  const revealRef = useReveal();
  return (
    <section id="work" ref={revealRef} style={{ paddingTop: 'var(--section-py)', paddingBottom: 'var(--section-py)' }}>
      <Container>
        <div className="reveal" style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'end',
          marginBottom: 56, flexWrap: 'wrap', gap: 24
        }}>
          <div>
            <Eyebrow>Selected work</Eyebrow>
            <h2 style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(40px, 5.5vw, 80px)',
              lineHeight: 0.98,
              letterSpacing: '-0.04em',
              fontWeight: 500,
              marginTop: 20,
              maxWidth: '16ch'
            }}>
              The work, <span style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', color: 'var(--accent)', fontWeight: 400 }}>not the talk</span>.
            </h2>
          </div>
          <MagneticButton href="#">
            See full archive <IconArrow />
          </MagneticButton>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: '1.6fr 1fr',
          gap: 16,
          alignItems: 'stretch'
        }} className="cases-grid">
          <div className="reveal reveal-delay-1 case-cell">
            <CaseCard c={cases[0]} big />
          </div>
          <div style={{ display: 'grid', gridTemplateRows: '1fr 1fr', gap: 16 }} className="cases-stack">
            <div className="reveal reveal-delay-2 case-cell">
              <CaseCard c={cases[1]} />
            </div>
            <div className="reveal reveal-delay-3 case-cell">
              <CaseCard c={cases[2]} />
            </div>
          </div>
        </div>
      </Container>
      <style>{`
        .case-cell { display: flex; height: 100%; min-height: 0; }
        .case-cell > a { flex: 1; }
        @media (max-width: 900px) {
          .cases-grid { grid-template-columns: 1fr !important; }
          .case-cell > a { min-height: 360px !important; }
        }
      `}</style>
    </section>);

};

// ============================================================
// PRICING
// ============================================================
const tiers = [
{ name: 'Sprint', price: '99,000', unit: 'one-time',
  desc: 'A short, focused project to ship one thing fast.',
  features: ['One landing page or brand sprint', '7 days, start to ship', 'One round of revisions', 'Direct Slack channel'],
  highlighted: false },
{ name: 'Studio', price: '5,49,000', unit: '/month',
  desc: 'A monthly plan for brands that need ongoing work.',
  features: ['Anything in the services menu', 'Up to 80 hrs/month, async-first', 'Weekly check-ins, no standups', 'Founder + senior designer'],
  highlighted: true, badge: 'Most picked' },
{ name: 'Custom', price: 'Let\'s talk', unit: '',
  desc: 'For longer projects and full partnerships.',
  features: ['Multi-quarter engagement', 'Dedicated cross-functional team', 'Quarterly strategy planning', 'Custom scope, custom rate'],
  highlighted: false }];


const Pricing = () => {
  const revealRef = useReveal();
  return (
    <section id="pricing" ref={revealRef} style={{
      paddingTop: 'var(--section-py)',
      paddingBottom: 'var(--section-py)',
      background: 'var(--bg-soft)',
      borderTop: '1px solid var(--hairline-soft)',
      borderBottom: '1px solid var(--hairline-soft)'
    }}>
      <Container>
        <div className="reveal" style={{ textAlign: 'center', marginBottom: 64 }}>
          <Eyebrow>Pricing</Eyebrow>
          <h2 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(40px, 5.5vw, 80px)',
            lineHeight: 0.98,
            letterSpacing: '-0.04em',
            fontWeight: 500,
            marginTop: 20,
            maxWidth: '18ch',
            marginLeft: 'auto', marginRight: 'auto'
          }}>
            Straight rates, no <span style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', color: 'var(--accent)', fontWeight: 400 }}>surprises</span>.
          </h2>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: 16,
          alignItems: 'stretch'
        }} className="pricing-grid">
          {tiers.map((t, i) =>
          <div key={t.name} className={`reveal reveal-delay-${i + 1}`} style={{
            background: t.highlighted ? 'var(--ink)' : 'var(--card)',
            color: t.highlighted ? 'var(--bg)' : 'var(--ink)',
            borderRadius: 'var(--radius-lg)',
            padding: 'clamp(32px, 3vw, 44px)',
            border: t.highlighted ? '1px solid transparent' : '1px solid var(--hairline-soft)',
            position: 'relative',
            display: 'flex', flexDirection: 'column',
            transform: t.highlighted ? 'scale(1.02)' : 'scale(1)',
            boxShadow: t.highlighted ? '0 24px 64px -32px rgba(28,24,20,0.45)' : 'none'
          }}>
              {t.badge &&
            <div style={{
              position: 'absolute', top: -14, left: '50%', transform: 'translateX(-50%)',
              padding: '7px 14px',
              background: 'var(--accent)',
              color: '#FFF7F0',
              fontSize: 11,
              fontWeight: 500,
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              borderRadius: 999,
              whiteSpace: 'nowrap'
            }}>{t.badge}</div>
            }

              <div style={{
              fontFamily: 'var(--font-display)',
              fontSize: 22, fontWeight: 600, letterSpacing: '-0.02em',
              marginBottom: 8
            }}>{t.name}</div>

              <div style={{
              fontSize: 14,
              color: t.highlighted ? 'rgba(244,238,227,0.65)' : 'var(--muted)',
              marginBottom: 28, lineHeight: 1.5
            }}>{t.desc}</div>

              <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, marginBottom: 36 }}>
                {t.price !== "Let's talk" &&
              <span style={{ fontSize: 18, opacity: 0.6 }}>₹</span>
              }
                <span style={{
                fontFamily: 'var(--font-display)',
                fontSize: t.price === "Let's talk" ? 'clamp(36px, 4vw, 56px)' : 'clamp(48px, 5.5vw, 72px)',
                fontWeight: 500, letterSpacing: '-0.04em', lineHeight: 1
              }}>{t.price}</span>
                {t.unit && <span style={{ fontSize: 14, opacity: 0.6 }}>{t.unit}</span>}
              </div>

              <div style={{
              height: 1,
              background: t.highlighted ? 'rgba(244,238,227,0.15)' : 'var(--hairline)',
              marginBottom: 24
            }} />

              <ul style={{ listStyle: 'none', padding: 0, margin: 0, flex: 1, marginBottom: 32 }}>
                {t.features.map((f) =>
              <li key={f} style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: 12,
                fontSize: 14,
                padding: '10px 0',
                color: t.highlighted ? 'rgba(244,238,227,0.85)' : 'var(--ink-soft)'
              }}>
                    <span style={{
                  flexShrink: 0,
                  marginTop: 7,
                  width: 6, height: 6, borderRadius: '50%',
                  background: t.highlighted ? 'var(--accent-soft)' : 'var(--accent)'
                }} />
                    {f}
                  </li>
              )}
              </ul>

              <a href="book.html" style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 8,
              padding: '14px 22px',
              borderRadius: 999,
              background: t.highlighted ? 'var(--accent)' : 'var(--ink)',
              color: t.highlighted ? '#FFF7F0' : 'var(--bg)',
              fontSize: 14, fontWeight: 500,
              transition: 'transform 0.3s var(--ease)'
            }}
            onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
            onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
                {t.price === "Let's talk" ? 'Get in touch' : 'Start a project'} <IconArrow />
              </a>
            </div>
          )}
        </div>

        <div className="reveal reveal-delay-4" style={{
          textAlign: 'center', marginTop: 48,
          fontSize: 14, color: 'var(--muted)'
        }}>
          All projects start with a free 30-min call. No deck, no pitch, just a conversation.
        </div>
      </Container>
      <style>{`
        @media (max-width: 900px) {
          .pricing-grid { grid-template-columns: 1fr !important; max-width: 480px; margin-left: auto; margin-right: auto; }
        }
      `}</style>
    </section>);

};

// ============================================================
// FAQ
// ============================================================
const faqs = [
{ q: 'How long does a typical project take?',
  a: 'Sprints ship in 7 to 14 days. Brand-in-a-Week is exactly that. Bigger builds run 4 to 8 weeks. We tell you up front and we hit our dates.' },
{ q: 'Who actually does the work?',
  a: 'A founder and a senior designer, on every project. No juniors hidden behind account managers, and no quiet outsourcing.' },
{ q: 'Do you work with early-stage startups?',
  a: 'Yes. About half our clients are pre-Series A. We have a soft spot for founders who care about the small things.' },
{ q: 'What about ongoing edits after launch?',
  a: 'Our Website Care plan covers that. Or roll it into a Studio plan and we will keep improving the site with you.' },
{ q: 'Can I see a proposal before I commit?',
  a: 'Always. The first call is free, the written plan is free, and you only pay once you have read it all and said yes.' }];


const FAQItem = ({ q, a, open, onClick }) => {
  return (
    <div style={{
      borderBottom: '1px solid var(--hairline)'
    }}>
      <button onClick={onClick} style={{
        width: '100%',
        textAlign: 'left',
        padding: '32px 0',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 24
      }}>
        <span style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(20px, 1.9vw, 26px)',
          fontWeight: 500,
          letterSpacing: '-0.02em',
          color: 'var(--ink)'
        }}>{q}</span>
        <span style={{
          flexShrink: 0,
          width: 40, height: 40,
          borderRadius: '50%',
          background: open ? 'var(--accent)' : 'transparent',
          border: `1px solid ${open ? 'var(--accent)' : 'var(--hairline)'}`,
          color: open ? '#FFF7F0' : 'var(--ink)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          transition: 'all 0.4s var(--ease)',
          transform: open ? 'rotate(45deg)' : 'rotate(0deg)'
        }}>
          <IconPlus />
        </span>
      </button>
      <div style={{
        maxHeight: open ? 200 : 0,
        overflow: 'hidden',
        transition: 'max-height 0.5s var(--ease), padding 0.5s var(--ease)'
      }}>
        <p style={{
          fontSize: 16,
          color: 'var(--ink-soft)',
          lineHeight: 1.6,
          maxWidth: '62ch',
          paddingBottom: 32,
          paddingRight: 64
        }}>{a}</p>
      </div>
    </div>);

};

const FAQ = () => {
  const revealRef = useReveal();
  const [openIdx, setOpenIdx] = useState(0);
  return (
    <section id="faq" ref={revealRef} style={{ paddingTop: 'var(--section-py)', paddingBottom: 'var(--section-py)' }}>
      <Container>
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1.4fr',
          gap: 80,
          alignItems: 'start'
        }} className="faq-grid">
          <div className="reveal" style={{ position: 'sticky', top: 120 }}>
            <Eyebrow>FAQ</Eyebrow>
            <h2 style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(40px, 5vw, 72px)',
              lineHeight: 0.98,
              letterSpacing: '-0.04em',
              fontWeight: 500,
              marginTop: 20
            }}>
              Asked & <span style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', color: 'var(--accent)', fontWeight: 400 }}>answered</span>.
            </h2>
            <p style={{
              marginTop: 28,
              fontSize: 15,
              color: 'var(--ink-soft)',
              lineHeight: 1.6,
              maxWidth: '32ch'
            }}>
              Still wondering? Drop us a line and a human will write you back, usually same day.
            </p>
          </div>

          <div className="reveal reveal-delay-1">
            {faqs.map((f, i) =>
            <FAQItem
              key={i}
              q={f.q}
              a={f.a}
              open={openIdx === i}
              onClick={() => setOpenIdx(openIdx === i ? -1 : i)} />

            )}
          </div>
        </div>
      </Container>
      <style>{`
        @media (max-width: 880px) {
          .faq-grid { grid-template-columns: 1fr !important; gap: 48px !important; }
          .faq-grid > div:first-child { position: static !important; }
        }
      `}</style>
    </section>);

};

// ============================================================
// FINAL CTA + FOOTER
// ============================================================
const FinalCTA = () => {
  const revealRef = useReveal();
  return (
    <section id="contact" ref={revealRef} style={{
      paddingTop: 'var(--section-py)',
      paddingBottom: 80,
      background: 'var(--ink)',
      color: 'var(--bg)',
      position: 'relative',
      overflow: 'hidden'
    }}>
      <Container>
        <div className="reveal" style={{ textAlign: 'center' }}>
          <Eyebrow dark>Let's begin</Eyebrow>
          <h2 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(64px, 12vw, 200px)',
            lineHeight: 0.88,
            letterSpacing: '-0.05em',
            fontWeight: 500,
            margin: '32px 0 48px'
          }}>
            Let's work <br />
            <span style={{
              fontFamily: 'var(--font-serif)',
              fontStyle: 'italic',
              fontWeight: 400,
              color: 'var(--accent-soft)',
              letterSpacing: '-0.03em'
            }}>together.</span>
          </h2>

          <div style={{
            display: 'inline-flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 24
          }}>
            <a href="mailto:support@pixxelnest.com" style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(20px, 2.2vw, 30px)',
              fontWeight: 500,
              letterSpacing: '-0.02em',
              padding: '18px 40px',
              borderRadius: 999, border: "initial initial rgba(244, 238, 227, 0.25)",

              transition: 'all 0.4s var(--ease)',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 16, background: "transparent", color: "var(--bg)", borderWidth: "initial", borderStyle: "initial", borderColor: "initial", borderImage: "initial"
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.background = 'var(--accent)';
              e.currentTarget.style.borderColor = 'var(--accent)';
              e.currentTarget.style.color = '#FFF7F0';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.background = 'transparent';
              e.currentTarget.style.borderColor = 'rgba(244,238,227,0.25)';
              e.currentTarget.style.color = 'var(--bg)';
            }}>
              support@pixxelnest.com <IconArrow size={18} />
            </a>
            <div style={{ fontSize: 14, opacity: 0.5 }}>
              Or book a 30-minute intro call directly.
            </div>
          </div>
        </div>
      </Container>

      {/* Footer inside */}
      <Container style={{
        marginTop: 160,
        paddingTop: 40,
        borderTop: '1px solid rgba(244,238,227,0.15)'
      }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1.4fr 1fr 1fr 1fr',
          gap: 48
        }} className="footer-grid">
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontWeight: 600, fontSize: 18, letterSpacing: '-0.02em', marginBottom: 16 }}>
              <Logo />
              <span>PixxelNest</span>
            </div>
            <p style={{ fontSize: 14, opacity: 0.55, maxWidth: '32ch', lineHeight: 1.5 }}>
              A small studio building brands and websites with care.
              Brooklyn, NY. Working worldwide.
            </p>
          </div>
          <div>
            <div style={{ fontSize: 12, letterSpacing: '0.18em', textTransform: 'uppercase', opacity: 0.5, marginBottom: 16 }}>Studio</div>
            {['Services', 'Work', 'Process', 'Pricing'].map((l) =>
            <a key={l} href={`#${l.toLowerCase()}`} style={{ display: 'block', fontSize: 14, padding: '6px 0', opacity: 0.8 }}>{l}</a>
            )}
          </div>
          <div>
            <div style={{ fontSize: 12, letterSpacing: '0.18em', textTransform: 'uppercase', opacity: 0.5, marginBottom: 16 }}>Follow</div>
            {['Instagram', 'LinkedIn', 'Facebook', 'X / Twitter'].map((l) =>
            <a key={l} href="#" style={{ display: 'block', fontSize: 14, padding: '6px 0', opacity: 0.8 }}>{l} <span style={{ opacity: 0.4 }}>↗</span></a>
            )}
          </div>
          <div>
            <div style={{ fontSize: 12, letterSpacing: '0.18em', textTransform: 'uppercase', opacity: 0.5, marginBottom: 16 }}>Contact</div>
            <a href="mailto:support@pixxelnest.com" style={{ display: 'block', fontSize: 14, padding: '6px 0', opacity: 0.8 }}>support@pixxelnest.com</a>
            <div style={{ fontSize: 14, padding: '6px 0', opacity: 0.55 }}>241 Wythe Ave, BK</div>
            <div style={{ fontSize: 14, padding: '6px 0', opacity: 0.55 }}>Mon-Fri, 9 to 6 ET</div>
          </div>
        </div>

        <div style={{
          marginTop: 64,
          paddingTop: 32,
          borderTop: '1px solid rgba(244,238,227,0.1)',
          display: 'flex',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 16,
          fontSize: 13,
          opacity: 0.45
        }}>
          <span>© 2026 PixxelNest Studio. All rights reserved.</span>
          <span>Made slowly, on purpose, in Brooklyn.</span>
        </div>
      </Container>

      <style>{`
        @media (max-width: 820px) {
          .footer-grid { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 480px) {
          .footer-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>);

};

Object.assign(window, {
  Container, Eyebrow, MagneticButton, Logo, useReveal,
  Nav, Hero, Marquee, Services, Numbers, Process,
  CaseStudies, Pricing, FAQ, FinalCTA
});