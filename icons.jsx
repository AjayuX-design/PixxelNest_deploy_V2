// Hand-crafted line icons matching reference aesthetic — thin 1.6 stroke
const Icon = ({ children, size = 28 }) => (
  <svg width={size} height={size} viewBox="0 0 28 28" fill="none" stroke="currentColor"
       strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
);

const IconGlobe = ({ size }) => (
  <Icon size={size}>
    <circle cx="14" cy="14" r="10" />
    <path d="M4 14h20" />
    <path d="M14 4c2.5 2.7 4 6.4 4 10s-1.5 7.3-4 10c-2.5-2.7-4-6.4-4-10s1.5-7.3 4-10z" />
  </Icon>
);

const IconPalette = ({ size }) => (
  <Icon size={size}>
    <path d="M14 4a10 10 0 1 0 0 20 2.5 2.5 0 0 0 2.5-2.5c0-.7-.3-1.3-.7-1.8-.4-.5-.7-1.1-.7-1.8a2.5 2.5 0 0 1 2.5-2.5H20a4 4 0 0 0 4-4C24 7.6 19.5 4 14 4z" />
    <circle cx="8.5" cy="11" r="1.2" fill="currentColor" />
    <circle cx="13" cy="8" r="1.2" fill="currentColor" />
    <circle cx="18" cy="10.5" r="1.2" fill="currentColor" />
  </Icon>
);

const IconImage = ({ size }) => (
  <Icon size={size}>
    <rect x="3.5" y="5" width="21" height="18" rx="2.5" />
    <circle cx="10" cy="11.5" r="2" />
    <path d="M3.5 19l6-5.5 6 5 4-3.5 5 4" />
  </Icon>
);

const IconChart = ({ size }) => (
  <Icon size={size}>
    <path d="M4 22V10" />
    <path d="M11 22V4" />
    <path d="M18 22v-9" />
    <path d="M25 22v-5" />
  </Icon>
);

const IconSearch = ({ size }) => (
  <Icon size={size}>
    <circle cx="12" cy="12" r="7.5" />
    <path d="M17.5 17.5L24 24" />
  </Icon>
);

const IconShield = ({ size }) => (
  <Icon size={size}>
    <path d="M14 3l9 3v8c0 5.5-3.8 9.5-9 11-5.2-1.5-9-5.5-9-11V6l9-3z" />
  </Icon>
);

const IconArrow = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 14 14" fill="none" stroke="currentColor"
       strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M2 7h10M8 3l4 4-4 4" />
  </svg>
);

const IconPlus = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor"
       strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
    <path d="M8 3v10M3 8h10" />
  </svg>
);

Object.assign(window, {
  Icon, IconGlobe, IconPalette, IconImage, IconChart, IconSearch, IconShield,
  IconArrow, IconPlus,
});
