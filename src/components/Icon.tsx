/* Ícones de linha (1.6px, cantos arredondados), desenhados para a EBM. */
const paths = {
  /* símbolo oficial do WhatsApp */
  whats: <path fill="currentColor" stroke="none" d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />,
  story: <><rect x="7" y="2.5" width="10" height="19" rx="2.5" /><path d="M10 5.5h4" /><circle cx="12" cy="13" r="3" /></>,
  reel: <><rect x="6" y="2.5" width="12" height="19" rx="2.5" /><path d="m10.5 9.5 4 2.5-4 2.5Z" /><path d="M6 6.5h12M6 17.5h12" /></>,
  site: <><rect x="2.5" y="4" width="19" height="15" rx="2.5" /><path d="M2.5 8.5h19M5.5 6.3h.01M8 6.3h.01" /><path d="M6 12h5v4H6ZM13.5 12H18M13.5 14.5H17" /></>,
  chart: <><path d="M4 20V10M10 20V4M16 20v-7M21 20H3" /><path d="m4 8 6-4 6 6 4-3" /></>,
  palette: <><path d="M12 3a9 9 0 1 0 0 18c1.2 0 1.8-.8 1.8-1.7 0-.5-.2-.9-.5-1.2-.3-.3-.5-.7-.5-1.2 0-.9.8-1.7 1.7-1.7H17a4 4 0 0 0 4-4C21 6.6 17 3 12 3Z" /><circle cx="7.5" cy="11" r="1.2" /><circle cx="10" cy="7.3" r="1.2" /><circle cx="14.5" cy="7.3" r="1.2" /></>,
  cart: <><path d="M3 4h2.2l2.1 11.2a1.5 1.5 0 0 0 1.5 1.3h8.4a1.5 1.5 0 0 0 1.5-1.2L20 8H6.2" /><circle cx="9.5" cy="20" r="1.3" /><circle cx="17" cy="20" r="1.3" /></>,
  minus: <path d="M5 12h14" />,
  trash: <><path d="M4.5 7h15M9.5 7V4.5h5V7M6.5 7l1 12.5a1.5 1.5 0 0 0 1.5 1.4h6a1.5 1.5 0 0 0 1.5-1.4l1-12.5M10 11v6M14 11v6" /></>,
  post: <><rect x="3.5" y="3.5" width="17" height="17" rx="3" /><path d="m3.5 16 4.5-4.5 4 4 3-3 5 5" /><circle cx="15.5" cy="8.5" r="1.6" /></>,
  carousel: <><rect x="6" y="3.5" width="12" height="15" rx="2.5" /><path d="M3 6v10M21 6v10" /><path d="M9.5 21.5h5" /></>,
  tag: <><path d="M3.5 12.2V4.5a1 1 0 0 1 1-1h7.7l8.3 8.3a1.5 1.5 0 0 1 0 2.1l-6.6 6.6a1.5 1.5 0 0 1-2.1 0Z" /><circle cx="8" cy="8" r="1.6" /></>,
  camera: <><path d="M3.5 8.5a2 2 0 0 1 2-2h2.2l1.6-2.5h5.4l1.6 2.5h2.2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2Z" /><circle cx="12" cy="13" r="3.6" /><path d="M18 3l.4 1M20.5 4.5l-.9.6" /></>,
  profile: <><circle cx="12" cy="12" r="9" /><circle cx="12" cy="10" r="3" /><path d="M6.6 18.2c1.2-2.2 3.1-3.2 5.4-3.2s4.2 1 5.4 3.2" /></>,
  pen: <><path d="M12 3 5 10l2.5 9h9L19 10Z" /><circle cx="12" cy="11.5" r="1.8" /><path d="M12 3v6.7M7.5 19h9" /></>,
  banner: <><rect x="2.5" y="6" width="19" height="12" rx="2.5" /><path d="M6 10h6M6 13.5h9" /><path d="M17.5 10.2l.6 1.2 1.2.6-1.2.6-.6 1.2-.6-1.2-1.2-.6 1.2-.6Z" /></>,
  flyer: <><path d="M6 2.5h8.5L19 7v13.5a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-17a1 1 0 0 1 1-1Z" /><path d="M14 2.5V7h5" /><path d="M8.5 12h7M8.5 15.5h7M8.5 19h4" /></>,
  menu: <><path d="M4 4.5h6.5a2.5 2.5 0 0 1 1.5.5 2.5 2.5 0 0 1 1.5-.5H20v15h-6.5a2.5 2.5 0 0 0-1.5.5 2.5 2.5 0 0 0-1.5-.5H4Z" /><path d="M12 5v15M7 9h2.5M7 12h2.5M14.5 9H17M14.5 12H17" /></>,
  bag: <><path d="M5 8h14l-1 12.5a1 1 0 0 1-1 .9H7a1 1 0 0 1-1-.9Z" /><path d="M9 10V6.5a3 3 0 0 1 6 0V10" /></>,
  cube: <><path d="m12 2.8 8 4.6v9.2l-8 4.6-8-4.6V7.4Z" /><path d="m4 7.4 8 4.6 8-4.6M12 12v9.2" /></>,
  card: <><rect x="2.5" y="5.5" width="19" height="13" rx="2.5" /><circle cx="8" cy="11" r="2" /><path d="M5.5 15.5c.6-1.2 1.4-1.8 2.5-1.8s1.9.6 2.5 1.8M13.5 10h5M13.5 13h3.5" /></>,
  nfc: <><rect x="6" y="2.5" width="12" height="19" rx="2.5" /><path d="M9.5 9.5a3.5 3.5 0 0 1 0 5M12 8a6 6 0 0 1 0 8M14.5 6.5a8.5 8.5 0 0 1 0 11" /></>,
  gift: <><rect x="3.5" y="8.5" width="17" height="4" rx="1" /><path d="M5 12.5v7a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-7M12 8.5v12" /><path d="M12 8.5S10.5 3.5 8 4.2C6 4.8 6.8 8.5 12 8.5Zm0 0s1.5-5 4-4.3c2 .6 1.2 4.3-4 4.3Z" /></>,
  heart: <><path d="M12 20s-7.5-4.6-7.5-10A4.2 4.2 0 0 1 12 7.6 4.2 4.2 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10Z" /><path d="M17.8 2.8l.5 1.1 1.1.5-1.1.5-.5 1.1-.5-1.1-1.1-.5 1.1-.5Z" /></>,
  tocar: <path d="M8 5.5v13l10-6.5Z" />,
  pause: <path d="M8.5 5.5v13M15.5 5.5v13" />,
  som: <><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5Z" /><path d="M15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a7.8 7.8 0 0 1 0 11" /></>,
  mudo: <><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5Z" /><path d="m16 9.5 5 5M21 9.5l-5 5" /></>,
  replay: <><path d="M4.5 12a7.5 7.5 0 1 0 2.2-5.3L4.5 9" /><path d="M4.5 4.5V9H9" /></>,
  play: <><rect x="2.5" y="5" width="19" height="14" rx="3.5" /><path d="m10 9 5 3-5 3Z" /></>,
  channel: <><rect x="2.5" y="4" width="19" height="16" rx="2.5" /><path d="M2.5 10h19" /><circle cx="7" cy="14.5" r="2" /><path d="M11 14h6.5M11 16.5h4" /></>,
  briefcase: <><rect x="3" y="7" width="18" height="13" rx="2.5" /><path d="M9 7V5.5a1.5 1.5 0 0 1 1.5-1.5h3A1.5 1.5 0 0 1 15 5.5V7M3 12.5h18M11 12.5v1.5h2v-1.5" /></>,
  shield: <><path d="M12 2.8 19.5 5.5v6c0 4.8-3.3 8.3-7.5 9.7-4.2-1.4-7.5-4.9-7.5-9.7v-6Z" /><path d="m12 8 1.2 2.5 2.7.3-2 1.8.6 2.7L12 14l-2.5 1.3.6-2.7-2-1.8 2.7-.3Z" /></>,
  slides: <><rect x="3" y="3.5" width="18" height="12" rx="2" /><path d="M12 15.5V20M8.5 21h7M7 11l3-3 2.5 2.5L17 7" /></>,
  flow: <><rect x="9" y="2.5" width="6" height="4.5" rx="1.2" /><rect x="3" y="16.5" width="6" height="4.5" rx="1.2" /><rect x="15" y="16.5" width="6" height="4.5" rx="1.2" /><path d="M12 7v4.5M6 16.5V13a1.5 1.5 0 0 1 1.5-1.5h9A1.5 1.5 0 0 1 18 13v3.5" /></>,
  grad: <><path d="M2.5 9 12 4.5 21.5 9 12 13.5Z" /><path d="M6.5 11v4.5c1.5 1.6 3.4 2.4 5.5 2.4s4-.8 5.5-2.4V11" /><path d="M21.5 9v5.5" /></>,
  book: <><path d="M4 5.5A1.5 1.5 0 0 1 5.5 4H11v15.5H5.5A1.5 1.5 0 0 0 4 21Z" /><path d="M20 5.5A1.5 1.5 0 0 0 18.5 4H13v15.5h5.5A1.5 1.5 0 0 1 20 21Z" /><path d="M4 19.5V21M20 19.5V21M7 8h1.5M15.5 8H17" /></>,
  doc: <><path d="M6 2.5h8.5L19 7v13.5a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-17a1 1 0 0 1 1-1Z" /><path d="M14 2.5V7h5M8.5 11h7M8.5 14h7M8.5 17h7" /></>,
  chat: <><path d="M4.5 19.5 5.6 16A8 8 0 1 1 8.4 18.6Z" /><path d="M9.2 9.4c.3 2.3 2 4.3 4.6 5.2l1-1.1 1.8.8-.3 1.7c-3.9.2-7.6-3.4-7.6-7.4l1.6-.4.9 1.7Z" /></>,
  insta: <><rect x="3.5" y="3.5" width="17" height="17" rx="5" /><circle cx="12" cy="12" r="3.8" /><circle cx="17" cy="7" r=".6" fill="currentColor" /></>,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2.5" /><path d="m3.5 6.5 8.5 6.5 8.5-6.5" /></>,
  pin: <><path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11Z" /><circle cx="12" cy="10" r="2.4" /></>,
  arrow: <path d="M5 12h14m-5-5 5 5-5 5" />,
  plus: <path d="M12 5v14M5 12h14" />,
  close: <path d="M6 6l12 12M18 6 6 18" />,
  left: <path d="m15 5-7 7 7 7" />,
  right: <path d="m9 5 7 7-7 7" />,
  menuBars: <path d="M4 7h16M4 12h16M4 17h10" />,
  check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
} as const

export type IconName = keyof typeof paths

export function Icon({ name, className = 'size-6', label }: { name: IconName; className?: string; label?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      focusable="false"
    >
      {paths[name]}
    </svg>
  )
}

/** ✦ estrela de 4 pontas da marca */
export function Sparkle({ className = 'size-3' }: { className?: string }) {
  return (
    <svg viewBox="-50 -50 100 100" className={className} aria-hidden="true" focusable="false">
      <path d="M0 -50 C5 -12 12 -5 50 0 C12 5 5 12 0 50 C-5 12 -12 5 -50 0 C-12 -5 -5 -12 0 -50Z" fill="currentColor" />
    </svg>
  )
}
