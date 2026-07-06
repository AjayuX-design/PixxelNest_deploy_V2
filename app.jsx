/* PixxelNest, main app */
const { useEffect } = React;

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "palette": "cream-coral",
  "headlineFont": "geist",
  "density": "comfy",
  "highlightedService": 0,
  "showMarquee": true
}/*EDITMODE-END*/;

// Palette presets
const PALETTES = {
  'cream-coral': {
    '--bg': '#F4EEE3',
    '--bg-soft': '#EFE6D6',
    '--card': '#FAF5EA',
    '--card-highlight': '#F2DFC4',
    '--ink': '#1C1814',
    '--ink-soft': '#3A332C',
    '--muted': '#8A8074',
    '--accent': '#E55A3C',
    '--accent-soft': '#F18F76',
    '--hairline': 'rgba(28, 24, 20, 0.10)',
    '--hairline-soft': 'rgba(28, 24, 20, 0.06)',
  },
  'sage-terracotta': {
    '--bg': '#EDEAE0',
    '--bg-soft': '#E3DFD2',
    '--card': '#F4F1E8',
    '--card-highlight': '#DDD2BD',
    '--ink': '#1F2520',
    '--ink-soft': '#3D453C',
    '--muted': '#7C8278',
    '--accent': '#C2562A',
    '--accent-soft': '#D88B66',
    '--hairline': 'rgba(31, 37, 32, 0.10)',
    '--hairline-soft': 'rgba(31, 37, 32, 0.06)',
  },
  'oat-plum': {
    '--bg': '#F2EDE5',
    '--bg-soft': '#EBE3D5',
    '--card': '#F8F3EA',
    '--card-highlight': '#E8DCC9',
    '--ink': '#241B22',
    '--ink-soft': '#46383F',
    '--muted': '#867A81',
    '--accent': '#8B3A5C',
    '--accent-soft': '#B86E8C',
    '--hairline': 'rgba(36, 27, 34, 0.10)',
    '--hairline-soft': 'rgba(36, 27, 34, 0.06)',
  },
  'ink-amber': {
    '--bg': '#E8E4DA',
    '--bg-soft': '#DDD7C9',
    '--card': '#F0ECE0',
    '--card-highlight': '#D4CCB8',
    '--ink': '#111111',
    '--ink-soft': '#2E2E2E',
    '--muted': '#787064',
    '--accent': '#D97706',
    '--accent-soft': '#F0A24A',
    '--hairline': 'rgba(17, 17, 17, 0.10)',
    '--hairline-soft': 'rgba(17, 17, 17, 0.06)',
  },
};

// Font presets
const FONTS = {
  geist: { display: "'Geist', 'Inter', system-ui, sans-serif" },
  manrope: { display: "'Manrope', 'Inter', system-ui, sans-serif" },
  fraunces: { display: "'Fraunces', Georgia, serif" },
};

// Density presets
const DENSITY = {
  compact: { '--section-py': 'clamp(60px, 7vw, 100px)', '--container-px': 'clamp(20px, 3vw, 40px)' },
  comfy: { '--section-py': 'clamp(80px, 10vw, 140px)', '--container-px': 'clamp(20px, 4vw, 56px)' },
  spacious: { '--section-py': 'clamp(100px, 13vw, 180px)', '--container-px': 'clamp(20px, 5vw, 72px)' },
};

// Palette swatch arrays used for the TweakColor chip UI, also serve as the
// stored value. Order: [bg, accent, ink]. Maps 1:1 with PALETTES via index.
const PALETTE_KEYS = ['cream-coral', 'sage-terracotta', 'oat-plum', 'ink-amber'];
const PALETTE_SWATCHES = [
  ['#F4EEE3', '#E55A3C', '#1C1814'],
  ['#EDEAE0', '#C2562A', '#1F2520'],
  ['#F2EDE5', '#8B3A5C', '#241B22'],
  ['#E8E4DA', '#D97706', '#111111'],
];

function App() {
  const [tweaks, setTweak] = useTweaks(TWEAK_DEFAULTS);

  // Apply palette + font + density to :root vars
  useEffect(() => {
    const root = document.documentElement;
    const palette = PALETTES[tweaks.palette] || PALETTES['cream-coral'];
    Object.entries(palette).forEach(([k, v]) => root.style.setProperty(k, v));

    const font = FONTS[tweaks.headlineFont] || FONTS.geist;
    root.style.setProperty('--font-display', font.display);

    const density = DENSITY[tweaks.density] || DENSITY.comfy;
    Object.entries(density).forEach(([k, v]) => root.style.setProperty(k, v));
  }, [tweaks.palette, tweaks.headlineFont, tweaks.density]);

  // Convert stored palette key <-> swatch array for TweakColor
  const paletteIdx = Math.max(0, PALETTE_KEYS.indexOf(tweaks.palette));
  const currentSwatch = PALETTE_SWATCHES[paletteIdx];

  return (
    <>
      <CustomCursor />
      <Nav />
      <Hero />
      {tweaks.showMarquee && <Marquee />}
      <Services highlightedIdx={tweaks.highlightedService} />
      <Manifesto />
      <Numbers />
      <Process />
      <Testimonials />
      <CaseStudies />
      <PressStrip />
      <Pricing />
      <FAQ />
      <FinalCTA />
      <NowWidget />

      <TweaksPanel title="Tweaks">
        <TweakSection title="Palette">
          <TweakColor
            label="Color theme"
            value={currentSwatch}
            onChange={(swatch) => {
              const idx = PALETTE_SWATCHES.findIndex(s => s[0] === swatch[0] && s[1] === swatch[1]);
              if (idx >= 0) setTweak('palette', PALETTE_KEYS[idx]);
            }}
            options={PALETTE_SWATCHES}
          />
        </TweakSection>

        <TweakSection title="Typography">
          <TweakSelect
            label="Headline font"
            value={tweaks.headlineFont}
            onChange={(v) => setTweak('headlineFont', v)}
            options={[
              { value: 'geist', label: 'Geist, Modern Sans' },
              { value: 'manrope', label: 'Manrope, Geometric' },
              { value: 'fraunces', label: 'Fraunces, Editorial Serif' },
            ]}
          />
        </TweakSection>

        <TweakSection title="Layout">
          <TweakRadio
            label="Density"
            value={tweaks.density}
            onChange={(v) => setTweak('density', v)}
            options={[
              { value: 'compact', label: 'Compact' },
              { value: 'comfy', label: 'Comfy' },
              { value: 'spacious', label: 'Spacious' },
            ]}
          />
          <TweakSelect
            label="Featured service"
            value={tweaks.highlightedService}
            onChange={(v) => setTweak('highlightedService', Number(v))}
            options={[
              { value: 0, label: '01, Landing Pages' },
              { value: 1, label: '02, Brand-in-a-Week' },
              { value: 2, label: '03, Monthly Social Pack' },
              { value: 3, label: '04, Ads Management' },
              { value: 4, label: '05, SEO Starter' },
              { value: 5, label: '06, Website Care Plan' },
            ]}
          />
          <TweakToggle
            label="Show marquee strip"
            value={tweaks.showMarquee}
            onChange={(v) => setTweak('showMarquee', v)}
          />
        </TweakSection>
      </TweaksPanel>
    </>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
