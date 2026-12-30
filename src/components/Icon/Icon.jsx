/**
 * Lightweight inline SVG icon set (stroke-based, inherits currentColor).
 * Usage: <Icon name="leaf" size={24} />
 */
const PATHS = {
  leaf: (
    <>
      <path d="M5 19c0-8 5-14 15-15-1 10-7 15-15 15Z" />
      <path d="M5 19c3-4 6-7 10-10" />
    </>
  ),
  pin: (
    <>
      <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21Z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
  phone: (
    <path d="M5 4h3.5l1.8 4.4-2.3 1.4a11 11 0 0 0 6.2 6.2l1.4-2.3L20 15.5V19a1.5 1.5 0 0 1-1.6 1.5C10.6 20 4 13.4 3.5 5.6A1.5 1.5 0 0 1 5 4Z" />
  ),
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3.5 6 8.5 7 8.5-7" />
    </>
  ),
  calendar: (
    <>
      <rect x="3.5" y="5" width="17" height="15" rx="2" />
      <path d="M3.5 10h17M8 3v4M16 3v4" />
      <path d="M8 14h.01M12 14h.01M16 14h.01M8 17h.01M12 17h.01" strokeWidth="2.2" />
    </>
  ),
  arrowRight: <path d="M4 12h15m-6-6 6 6-6 6" />,
  chevronDown: <path d="m6 9 6 6 6-6" />,
  chevronRight: <path d="m9 6 6 6-6 6" />,
  home: (
    <>
      <path d="M3 10.5 12 3l9 7.5" />
      <path d="M5 9.5V20h5v-5.5h4V20h5V9.5" />
    </>
  ),
  skinDrop: (
    <>
      <path d="M12 3c2.5 3.5 5 6.8 5 10a5 5 0 0 1-10 0c0-3.2 2.5-6.5 5-10Z" />
      <path d="M9.5 13.5c0 1.4 1.1 2.5 2.5 2.5" />
    </>
  ),
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  close: <path d="M6 6l12 12M18 6 6 18" />,
  award: (
    <>
      <circle cx="12" cy="9" r="5.5" />
      <path d="m8.5 13.5-2 7 5.5-3 5.5 3-2-7" />
    </>
  ),
  users: (
    <>
      <circle cx="12" cy="8" r="3" />
      <circle cx="5.5" cy="10" r="2.3" />
      <circle cx="18.5" cy="10" r="2.3" />
      <path d="M6.5 20a5.5 5.5 0 0 1 11 0M1.5 19a4 4 0 0 1 5-3.8M22.5 19a4 4 0 0 0-5-3.8" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3 4.5 6v5.5c0 4.6 3.2 8.4 7.5 9.5 4.3-1.1 7.5-4.9 7.5-9.5V6L12 3Z" />
      <path d="m8.5 12 2.5 2.5 4.5-5" />
    </>
  ),
  star: (
    <path d="m12 3.5 2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8L3.5 9.7l5.9-.9L12 3.5Z" />
  ),
  heart: (
    <path d="M12 20s-7.5-4.6-8.8-9.5C2.3 7 4.6 4.5 7.4 4.5c2 0 3.6 1.2 4.6 2.8 1-1.6 2.6-2.8 4.6-2.8 2.8 0 5.1 2.5 4.2 6C19.5 15.4 12 20 12 20Z" />
  ),
  bottle: (
    <>
      <path d="M9.5 2.5h5v3h-5z" />
      <path d="M9 5.5h6l1.5 3v11a2 2 0 0 1-2 2h-5a2 2 0 0 1-2-2v-11L9 5.5Z" />
      <path d="M7.5 12h9v5h-9z" />
    </>
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3Z" />
    </>
  ),
  mortar: (
    <>
      <path d="M3 11h18a9 9 0 0 1-18 0Z" />
      <path d="M8.5 20.5h7M13 11l7-7.5" />
    </>
  ),
  lungs: (
    <>
      <path d="M12 3v8m0 0-3 2m3-2 3 2" />
      <path d="M8.5 7.5C6 7.5 3 12 3 17c0 2 1 3 2.5 3 2 0 4-1.2 4-3.5V9c0-.9-.4-1.5-1-1.5ZM15.5 7.5C18 7.5 21 12 21 17c0 2-1 3-2.5 3-2 0-4-1.2-4-3.5V9c0-.9.4-1.5 1-1.5Z" />
    </>
  ),
  joint: (
    <>
      <path d="M9 2.5c0 4 1.5 6 3 7.5s1.5 3.5 0 5-3 3.5-3 6.5" />
      <path d="M15 2.5c0 3-1 5-2 6.5M15 21.5c0-3 1-5 2-6.5" />
      <circle cx="13.5" cy="12.5" r="1.2" />
    </>
  ),
  child: (
    <>
      <circle cx="8" cy="7" r="3" />
      <circle cx="17" cy="9" r="2.3" />
      <path d="M2.5 20a5.5 5.5 0 0 1 11 0M13.5 20a3.5 3.5 0 0 1 7 0" />
    </>
  ),
  lotus: (
    <>
      <path d="M12 19c-2.5-2-3.5-4.5-3.5-7.5S10 6 12 4c2 2 3.5 4.5 3.5 7.5S14.5 17 12 19Z" />
      <path d="M12 19c-4 0-8-2.5-9-7 2.5-.3 4.5.3 6 1.4M12 19c4 0 8-2.5 9-7-2.5-.3-4.5.3-6 1.4" />
    </>
  ),
  ribbon: (
    <path d="M12 3a3.5 3.5 0 0 0-3.5 3.5c0 2.2 1.6 4.5 3.5 7 1.9-2.5 3.5-4.8 3.5-7A3.5 3.5 0 0 0 12 3ZM10 11.5 5.5 21l3-1 1.5 2.5L14 13.5m0-2L18.5 21l-3-1-1.5 2.5" />
  ),
  check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
  search: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </>
  ),
  alertCircle: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 8v4M12 16h.01" />
    </>
  ),
  send: (
    <>
      <path d="m22 2-7 20-4-9-9-4 20-7Z" />
      <path d="M22 2 11 13" />
    </>
  ),
  externalLink: (
    <>
      <path d="M15 3h6v6" />
      <path d="M10 14 21 3" />
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    </>
  ),
  arrowUpRight: <path d="M7 17 17 7M9 7h8v8" />,
  map: (
    <>
      <path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3V6Z" />
      <path d="M9 3v15M15 6v15" />
    </>
  ),
  skinHair: (
    <>
      <path d="M4 17c2.5-1.5 5-2 8-2s5.5.5 8 2" />
      <path d="M4 20c2.5-1.2 5-1.6 8-1.6s5.5.4 8 1.6" />
      <path d="M9 15V9c0-2 1-3.5 2-5" />
      <path d="M13 15v-4.5c0-1.5.8-2.8 1.8-4" />
      <path d="M16.5 15.2v-2.5" />
    </>
  ),
  childFace: (
    <>
      <circle cx="12" cy="12" r="7.5" />
      <path d="M9.5 10.5h.01M14.5 10.5h.01" strokeWidth="2.2" />
      <path d="M9.5 14.5c.7.9 1.6 1.3 2.5 1.3s1.8-.4 2.5-1.3" />
      <path d="M4.5 11.5c-1 0-1.5.6-1.5 1.5s.5 1.5 1.5 1.5M19.5 11.5c1 0 1.5.6 1.5 1.5s-.5 1.5-1.5 1.5" />
    </>
  ),
  female: (
    <>
      <circle cx="12" cy="9" r="5" />
      <path d="M12 14v7M9 18h6" />
    </>
  ),
  stomach: (
    <>
      <path d="M10 3v4c0 1.5-2 2.2-3 4-1.5 2.5-1 7 2 8.5 2.5 1.2 6.5.5 8.5-2 2.2-2.7 2-7.5-.5-9.5-1.5-1.2-3.5-.5-4 1" />
      <path d="M13 14.5c1.5-.2 2.5-1.2 2.5-2.5" />
    </>
  ),
  pollen: (
    <>
      <circle cx="12" cy="12" r="3" />
      <circle cx="12" cy="5.5" r="1.3" fill="currentColor" stroke="none" />
      <circle cx="12" cy="18.5" r="1.3" fill="currentColor" stroke="none" />
      <circle cx="5.5" cy="12" r="1.3" fill="currentColor" stroke="none" />
      <circle cx="18.5" cy="12" r="1.3" fill="currentColor" stroke="none" />
      <circle cx="7.4" cy="7.4" r="1.1" fill="currentColor" stroke="none" />
      <circle cx="16.6" cy="7.4" r="1.1" fill="currentColor" stroke="none" />
      <circle cx="7.4" cy="16.6" r="1.1" fill="currentColor" stroke="none" />
      <circle cx="16.6" cy="16.6" r="1.1" fill="currentColor" stroke="none" />
    </>
  ),
  headache: (
    <>
      <path d="M7 20v-2.2A7 7 0 1 1 18.8 11l.7 2.2a1 1 0 0 1-.9 1.3H17v2a2 2 0 0 1-2 2h-2v1.5" />
      <path d="m11 6.5 1.5 2-1.5 1.5 1.5 2" />
    </>
  ),
  hairFollicle: (
    <>
      <path d="M3 18h18" />
      <path d="M12 18V6c0-1.5.5-2.5 1.5-3.2" />
      <path d="M12 18c-1.8 0-2.8-1.4-2.8-3 0-1.3 1-2.5 2.8-3.8 1.8 1.3 2.8 2.5 2.8 3.8 0 1.6-1 3-2.8 3Z" />
      <path d="M7 14 5 11M17 14l2-3" />
    </>
  ),
  carePerson: (
    <>
      <circle cx="10.5" cy="7.5" r="3" />
      <path d="M4.5 19.5a6 6 0 0 1 12 0" />
      <path d="M16.5 11.5c1.8-.3 3.5.7 4 2.5-.5 2.2-2.2 3.8-4 4.5" />
    </>
  ),
};

export default function Icon({ name, size = 24, strokeWidth = 1.6, className, title, ...rest }) {
  const content = PATHS[name];
  if (!content) return null;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
      focusable="false"
      {...rest}
    >
      {title ? <title>{title}</title> : null}
      {content}
    </svg>
  );
}

/** Official Iqbal Clinic logo emblem. */
export function LeafEmblem({ size = 52, className }) {
  return (
    <img
      src="/images/iqbal-clinic-logo.png"
      alt="Iqbal Clinic logo"
      width={size}
      height={size}
      className={className}
      style={{
        objectFit: 'contain',
        flexShrink: 0,
        mixBlendMode: 'multiply',
      }}
    />
  );
}

export function GoogleLogo({ size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true" focusable="false">
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5Z" />
      <path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7Z" />
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2A11.9 11.9 0 0 1 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44Z" />
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3a12 12 0 0 1-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5Z" />
    </svg>
  );
}

export function Stars({ count = 5, size = 16, className }) {
  return (
    <span className={className} role="img" aria-label={`${count} out of 5 stars`} style={{ display: 'inline-flex', gap: 2 }}>
      {Array.from({ length: 5 }, (_, i) => (
        <svg key={i} width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
          <path
            d="m12 2.5 2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.3l-5.8 3.1 1.1-6.5-4.7-4.6 6.5-.9L12 2.5Z"
            fill={i < count ? '#F2B21B' : '#E3E7DE'}
          />
        </svg>
      ))}
    </span>
  );
}
