/* PixxelNest extras, upgraded amazing sections */
const { useEffect: useEffectX, useRef: useRefX, useState: useStateX } = React;
// Pull helpers shared from sections.jsx (they live on window).
const useReveal = window.useReveal;
const Container = window.Container;
const Eyebrow = window.Eyebrow;

// ============================================================
// ROTATING WORD (used inside hero headline)
// ============================================================
const RotatingWord = ({ words, accent }) => {
  const [idx, setIdx] = useStateX(0);
  useEffectX(() => {
    const id = setInterval(() => setIdx(i => (i + 1) % words.length), 2400);
    return () => clearInterval(id);
  }, [words.length]);

  return (
    <span style={{
      position: 'relative',
      display: 'inline-block',
      verticalAlign: 'baseline',
      whiteSpace: 'nowrap',
    }}>
      {/* Reserve max width using widest word as a ghost */}
      <span aria-hidden="true" style={{ visibility: 'hidden', display: 'inline-block' }}>
        {words.reduce((a, b) => (a.length > b.length ? a : b), '')}
      </span>
      {words.map((w, i) => (
        <span key={i} style={{
          position: 'absolute', left: 0, top: 0,
          fontFamily: 'var(--font-serif)',
          fontStyle: 'italic',
          fontWeight: 400,
          color: accent || 'var(--accent)',
          opacity: idx === i ? 1 : 0,
          transform: idx === i ? 'translateY(0)' : 'translateY(0.25em)',
          transition: 'opacity 0.55s var(--ease), transform 0.55s var(--ease)',
          willChange: 'opacity, transform',
        }}>{w}.</span>
      ))}
    </span>
  );
};

// ============================================================
// TRUSTED BY — inline wordmark row
// ============================================================
const TrustedBy = () => {
  const logos = ['FORELAND', 'Northbound', 'Maison Vie', 'Halcyon', 'Ortega&Co', 'Quiet Studio'];
  return (
    <div style={{
      display: 'flex', alignItems: 'center', flexWrap: 'wrap',
      gap: 'clamp(20px, 3vw, 40px)',
      paddingTop: 24,
      borderTop: '1px solid var(--hairline)',
    }}>
      <span style={{
        fontSize: 11, letterSpacing: '0.18em', textTransform: 'uppercase',
        color: 'var(--muted)', fontWeight: 500,
      }}>Trusted by</span>
      {logos.map((l, i) => (
        <span key={l} style={{
          fontFamily: i % 2 === 0 ? 'var(--font-display)' : 'var(--font-serif)',
          fontStyle: i % 2 === 0 ? 'normal' : 'italic',
          fontSize: 18,
          fontWeight: i % 2 === 0 ? 600 : 400,
          letterSpacing: i % 2 === 0 ? '-0.02em' : '-0.01em',
          color: 'var(--ink-soft)',
          opacity: 0.65,
          transition: 'opacity 0.3s',
          cursor: 'default',
        }}
        onMouseOver={e => e.currentTarget.style.opacity = '1'}
        onMouseOut={e => e.currentTarget.style.opacity = '0.65'}>
          {l}
        </span>
      ))}
    </div>
  );
};

// ============================================================
// MANIFESTO — big editorial belief statements
// ============================================================
const Manifesto = () => {
  const revealRef = useReveal();
  const beliefs = [
    { n: '01', t: 'Craft over volume.', d: 'We take two projects a month. Each one gets all of us.' },
    { n: '02', t: 'Strategy lives in the work.', d: 'Not in a 40-slide deck nobody reads twice.' },
    { n: '03', t: 'Direct, always.', d: 'You talk to the people doing the work. No account managers in the middle.' },
    { n: '04', t: 'Beautiful does the work.', d: 'Good taste is a real advantage. We mean it.' },
  ];

  return (
    <section ref={revealRef} style={{
      paddingTop: 'var(--section-py)',
      paddingBottom: 'var(--section-py)',
      position: 'relative',
      overflow: 'hidden',
    }}>
      <Container>
        <div className="reveal" style={{
          textAlign: 'center', marginBottom: 96,
        }}>
          <Eyebrow>What we believe</Eyebrow>
          <h2 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(40px, 5.5vw, 80px)',
            lineHeight: 0.98,
            letterSpacing: '-0.04em',
            fontWeight: 500,
            marginTop: 20,
            maxWidth: '20ch',
            marginLeft: 'auto', marginRight: 'auto',
          }}>
            Four things we <span style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', color: 'var(--accent)', fontWeight: 400 }}>always</span> stand by.
          </h2>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {beliefs.map((b, i) => (
            <ManifestoLine key={b.n} b={b} delay={i} />
          ))}
        </div>
      </Container>
    </section>
  );
};

const ManifestoLine = ({ b, delay }) => {
  const [hover, setHover] = useStateX(false);
  return (
    <div
      className={`reveal reveal-delay-${Math.min(delay + 1, 5)}`}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        borderTop: '1px solid var(--hairline)',
        padding: 'clamp(36px, 5vw, 72px) 0',
        display: 'grid',
        gridTemplateColumns: '80px 1fr 1.2fr',
        gap: 'clamp(20px, 4vw, 64px)',
        alignItems: 'baseline',
        position: 'relative',
        transition: 'background 0.4s var(--ease)',
        background: hover ? 'var(--card)' : 'transparent',
        margin: '0 calc(var(--container-px) * -1)',
        paddingLeft: 'var(--container-px)',
        paddingRight: 'var(--container-px)',
      }}
    >
      <div style={{
        fontFamily: 'var(--font-display)',
        fontSize: 14,
        color: 'var(--accent)',
        fontWeight: 500,
        letterSpacing: '0.05em',
      }}>{b.n}</div>

      <h3 style={{
        fontFamily: 'var(--font-display)',
        fontSize: 'clamp(36px, 5vw, 72px)',
        fontWeight: 500,
        letterSpacing: '-0.035em',
        color: 'var(--ink)',
        lineHeight: 1.0,
        transform: hover ? 'translateX(8px)' : 'translateX(0)',
        transition: 'transform 0.5s var(--ease)',
      }}>{b.t}</h3>

      <p style={{
        fontSize: 'clamp(16px, 1.4vw, 19px)',
        color: 'var(--ink-soft)',
        lineHeight: 1.5,
        maxWidth: '32ch',
        opacity: 0.85,
      }}>{b.d}</p>
    </div>
  );
};

// ============================================================
// TESTIMONIALS — pull quote scroller with snap
// ============================================================
const quotes = [
  { q: 'They shipped our whole brand in seven days. Seven. Nothing felt rushed, nothing felt off.',
    a: 'Maya', r: 'Founder, Foreland Coffee', t: 'Brand sprint, 7 days' },
  { q: 'The first agency we have worked with that actually cared about our sales numbers, not their next case study.',
    a: 'Daniel Raju', r: 'CEO, Northbound Outdoor', t: 'Landing + Ads, 6 weeks' },
  { q: 'Our feed went from a boring task to our favorite part of the week. They write in our voice better than we do.',
    a: 'Vikram', r: 'Creative Director, Maison Vie', t: 'Social retainer, 12 months' },
  { q: 'I have hired four studios in my career. PixxelNest is the only one I have hired back three times.',
    a: 'James Hwang', r: 'COO, Halcyon Health', t: 'Multi-project partner' },
];

const Testimonials = () => {
  const revealRef = useReveal();
  return (
    <section ref={revealRef} style={{
      paddingTop: 'var(--section-py)',
      paddingBottom: 'var(--section-py)',
      background: 'var(--bg-soft)',
      borderTop: '1px solid var(--hairline-soft)',
      borderBottom: '1px solid var(--hairline-soft)',
      overflow: 'hidden',
    }}>
      <Container>
        <div className="reveal" style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'end',
          marginBottom: 56, flexWrap: 'wrap', gap: 24,
        }}>
          <div>
            <Eyebrow>Testimonials</Eyebrow>
            <h2 style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(40px, 5.5vw, 76px)',
              lineHeight: 0.98,
              letterSpacing: '-0.04em',
              fontWeight: 500,
              marginTop: 20,
              maxWidth: '14ch',
            }}>
              From people <br />
              who'd know.
            </h2>
          </div>
          <div style={{
            fontSize: 14, color: 'var(--muted)', maxWidth: '32ch', lineHeight: 1.55,
          }}>
            Pulled from kickoff emails, Slack messages, and the odd 11pm voice note.
          </div>
        </div>
      </Container>

      {/* Full-bleed scrolling row */}
      <div className="reveal reveal-delay-1" style={{
        display: 'flex',
        gap: 20,
        overflowX: 'auto',
        scrollSnapType: 'x mandatory',
        padding: '8px clamp(20px, 4vw, 56px) 32px',
        scrollbarWidth: 'none',
        WebkitOverflowScrolling: 'touch',
      }}>
        <style>{`
          section .quote-scroll::-webkit-scrollbar { display: none; }
        `}</style>
        {quotes.map((qq, i) => (
          <article key={i} style={{
            flex: '0 0 clamp(320px, 42vw, 560px)',
            scrollSnapAlign: 'start',
            background: 'var(--card)',
            border: '1px solid var(--hairline-soft)',
            borderRadius: 'var(--radius-lg)',
            padding: 'clamp(28px, 3vw, 44px)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            minHeight: 360,
            position: 'relative',
          }}>
            <div>
              <div style={{
                fontFamily: 'var(--font-serif)',
                fontSize: 88,
                lineHeight: 0.5,
                color: 'var(--accent)',
                marginBottom: 8,
                fontStyle: 'italic',
              }}>"</div>
              <blockquote style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(20px, 1.7vw, 26px)',
                lineHeight: 1.3,
                letterSpacing: '-0.02em',
                fontWeight: 500,
                color: 'var(--ink)',
                margin: 0,
              }}>{qq.q}</blockquote>
            </div>

            <footer style={{
              marginTop: 32,
              paddingTop: 24,
              borderTop: '1px solid var(--hairline)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              gap: 16,
            }}>
              <div>
                <div style={{ fontSize: 15, fontWeight: 600, color: 'var(--ink)' }}>{qq.a}</div>
                <div style={{ fontSize: 13, color: 'var(--muted)', marginTop: 2 }}>{qq.r}</div>
              </div>
              <div style={{
                fontSize: 11, color: 'var(--accent)',
                letterSpacing: '0.1em', textTransform: 'uppercase',
                fontWeight: 500, textAlign: 'right',
                maxWidth: 120,
              }}>{qq.t}</div>
            </footer>
          </article>
        ))}
        {/* Spacer at end */}
        <div style={{ flex: '0 0 clamp(20px, 4vw, 56px)' }} />
      </div>
    </section>
  );
};

// ============================================================
// NOW WIDGET — floating "currently working on" pill
// ============================================================
const NowWidget = () => {
  const [open, setOpen] = useStateX(false);
  const [mounted, setMounted] = useStateX(false);
  useEffectX(() => {
    const id = setTimeout(() => setMounted(true), 2000);
    return () => clearTimeout(id);
  }, []);

  return (
    <div style={{
      position: 'fixed',
      bottom: 24, left: 24,
      zIndex: 60,
      transform: mounted ? 'translateY(0)' : 'translateY(20px)',
      opacity: mounted ? 1 : 0,
      transition: 'all 0.6s var(--ease)',
    }}
    className="now-widget"
    >
      <button
        onClick={() => setOpen(!open)}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          padding: '10px 16px 10px 12px',
          background: 'var(--ink)',
          color: 'var(--bg)',
          borderRadius: 999,
          fontSize: 13,
          fontWeight: 500,
          boxShadow: '0 12px 32px -12px rgba(28,24,20,0.4)',
          border: '1px solid rgba(244,238,227,0.08)',
        }}
      >
        <span style={{ position: 'relative', display: 'inline-block', width: 8, height: 8 }}>
          <span style={{
            position: 'absolute', inset: 0, borderRadius: '50%',
            background: '#3ABE7A',
          }} />
          <span style={{
            position: 'absolute', inset: -4, borderRadius: '50%',
            background: 'rgba(58,190,122,0.3)',
            animation: 'pulse 2s ease-out infinite',
          }} />
        </span>
        Now: shipping a coffee brand
        <span style={{
          opacity: 0.5, marginLeft: 4,
          transform: open ? 'rotate(180deg)' : 'rotate(0deg)',
          transition: 'transform 0.3s',
        }}>⌃</span>
      </button>

      {open && (
        <div style={{
          position: 'absolute',
          bottom: 'calc(100% + 8px)',
          left: 0,
          width: 280,
          padding: 20,
          background: 'var(--ink)',
          color: 'var(--bg)',
          borderRadius: 16,
          fontSize: 13,
          lineHeight: 1.5,
          boxShadow: '0 24px 48px -16px rgba(28,24,20,0.4)',
          border: '1px solid rgba(244,238,227,0.08)',
        }}>
          <div style={{
            fontSize: 11, letterSpacing: '0.18em', textTransform: 'uppercase',
            opacity: 0.55, marginBottom: 12, fontWeight: 500,
          }}>This week at the studio</div>
          <div style={{ display: 'flex', gap: 8, padding: '6px 0' }}>
            <span style={{ color: 'var(--accent-soft)' }}>○</span>
            <span style={{ opacity: 0.85 }}>Foreland Coffee, site final review</span>
          </div>
          <div style={{ display: 'flex', gap: 8, padding: '6px 0' }}>
            <span style={{ color: 'var(--accent-soft)' }}>○</span>
            <span style={{ opacity: 0.85 }}>Maison Vie, Q3 social drop</span>
          </div>
          <div style={{ display: 'flex', gap: 8, padding: '6px 0' }}>
            <span style={{ color: 'var(--accent-soft)' }}>○</span>
            <span style={{ opacity: 0.85 }}>Northbound, ad creative round 2</span>
          </div>
          <div style={{
            marginTop: 12, paddingTop: 12,
            borderTop: '1px solid rgba(244,238,227,0.1)',
            fontSize: 12, opacity: 0.5,
          }}>
            Updated Mon, 9:42am ET
          </div>
        </div>
      )}

      <style>{`
        @media (max-width: 720px) {
          .now-widget { display: none; }
        }
      `}</style>
    </div>
  );
};

// ============================================================
// AWARDS / PRESS STRIP
// ============================================================
const PressStrip = () => {
  const items = [
    { tag: 'Awwwards', label: 'Site of the Day, 3x' },
    { tag: 'Brand New', label: 'Featured rebrand, 2024' },
    { tag: 'It\'s Nice That', label: 'Studio of the Week' },
    { tag: 'CSS Design', label: 'Best Studio Site, 2025' },
  ];
  return (
    <div style={{
      padding: '32px 0',
      borderTop: '1px solid var(--hairline)',
      borderBottom: '1px solid var(--hairline)',
      background: 'var(--bg)',
    }}>
      <Container>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: 24,
        }} className="press-grid">
          {items.map((it, i) => (
            <div key={it.tag} style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 4,
              paddingLeft: i > 0 ? 24 : 0,
              borderLeft: i > 0 ? '1px solid var(--hairline)' : 'none',
            }}>
              <div style={{
                fontSize: 11, letterSpacing: '0.18em', textTransform: 'uppercase',
                color: 'var(--accent)', fontWeight: 600,
              }}>{it.tag}</div>
              <div style={{
                fontFamily: 'var(--font-display)',
                fontSize: 16, fontWeight: 500,
                color: 'var(--ink)',
                letterSpacing: '-0.01em',
              }}>{it.label}</div>
            </div>
          ))}
        </div>
      </Container>
      <style>{`
        @media (max-width: 720px) {
          .press-grid { grid-template-columns: 1fr 1fr !important; gap: 20px !important; }
          .press-grid > div { padding-left: 0 !important; border-left: none !important; }
        }
      `}</style>
    </div>
  );
};

// ============================================================
// CUSTOM CURSOR FOLLOWER
// ============================================================
const CustomCursor = () => {
  const dotRef = useRefX(null);
  const ringRef = useRefX(null);
  const [hoverLabel, setHoverLabel] = useStateX('');
  const labelRef = useRefX(null);

  useEffectX(() => {
    // Disable on touch / small screens
    if (window.matchMedia('(pointer: coarse)').matches) return;

    let mouseX = 0, mouseY = 0;
    let ringX = 0, ringY = 0;
    let rafId;

    const onMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX - 3}px, ${mouseY - 3}px, 0)`;
      }
      if (labelRef.current) {
        labelRef.current.style.transform = `translate3d(${mouseX + 18}px, ${mouseY + 18}px, 0)`;
      }
    };

    const tick = () => {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX - 16}px, ${ringY - 16}px, 0)`;
      }
      rafId = requestAnimationFrame(tick);
    };
    tick();

    const onOver = (e) => {
      const t = e.target.closest('a, button, [data-cursor]');
      if (t) {
        const label = t.getAttribute('data-cursor');
        if (ringRef.current) {
          ringRef.current.style.width = '52px';
          ringRef.current.style.height = '52px';
          ringRef.current.style.marginLeft = '-10px';
          ringRef.current.style.marginTop = '-10px';
          ringRef.current.style.borderColor = 'var(--accent)';
          ringRef.current.style.background = 'rgba(229,90,60,0.06)';
        }
        if (label) setHoverLabel(label);
      } else {
        if (ringRef.current) {
          ringRef.current.style.width = '32px';
          ringRef.current.style.height = '32px';
          ringRef.current.style.marginLeft = '0';
          ringRef.current.style.marginTop = '0';
          ringRef.current.style.borderColor = 'var(--ink)';
          ringRef.current.style.background = 'transparent';
        }
        setHoverLabel('');
      }
    };

    window.addEventListener('mousemove', onMove);
    document.addEventListener('mouseover', onOver);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseover', onOver);
    };
  }, []);

  return (
    <>
      <style>{`
        @media (pointer: fine) {
          body { cursor: none; }
          a, button, [data-cursor] { cursor: none !important; }
        }
        @media (pointer: coarse) {
          .custom-cursor { display: none !important; }
        }
      `}</style>
      <div ref={dotRef} className="custom-cursor" style={{
        position: 'fixed', top: 0, left: 0,
        width: 6, height: 6, borderRadius: '50%',
        background: 'var(--accent)',
        pointerEvents: 'none', zIndex: 9999,
        willChange: 'transform',
      }} />
      <div ref={ringRef} className="custom-cursor" style={{
        position: 'fixed', top: 0, left: 0,
        width: 32, height: 32, borderRadius: '50%',
        border: '1.5px solid var(--ink)',
        pointerEvents: 'none', zIndex: 9998,
        willChange: 'transform, width, height',
        transition: 'width 0.3s var(--ease), height 0.3s var(--ease), border-color 0.3s, background 0.3s, margin 0.3s var(--ease)',
        mixBlendMode: 'difference',
        opacity: 0.55,
      }} />
      {hoverLabel && (
        <div ref={labelRef} className="custom-cursor" style={{
          position: 'fixed', top: 0, left: 0,
          padding: '4px 10px',
          background: 'var(--ink)', color: 'var(--bg)',
          borderRadius: 999, fontSize: 11, fontWeight: 500,
          letterSpacing: '0.05em', textTransform: 'uppercase',
          pointerEvents: 'none', zIndex: 9999,
          willChange: 'transform',
          whiteSpace: 'nowrap',
        }}>{hoverLabel}</div>
      )}
    </>
  );
};

Object.assign(window, {
  RotatingWord, TrustedBy, Manifesto, Testimonials, NowWidget, PressStrip,
  CustomCursor,
});
