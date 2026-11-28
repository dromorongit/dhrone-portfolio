import Link from 'next/link'
import { FiArrowRight, FiCode, FiSmartphone, FiMonitor, FiDatabase, FiVideo } from 'react-icons/fi'
import { FaBullhorn, FaGraduationCap } from 'react-icons/fa'
import { dhronetechContent } from '@/app/data/dhronetech'

const serviceIcons = {
  code: FiCode,
  smartphone: FiSmartphone,
  laptop: FiMonitor,
  'bar-chart': FiDatabase,
  megaphone: FaBullhorn,
  video: FiVideo,
  'graduation-cap': FaGraduationCap,
}

const iconColorBackgrounds: Record<string, string> = {
  blue: 'rgba(31, 91, 255, 0.12)',
  purple: 'rgba(168, 85, 247, 0.12)',
  green: 'rgba(34, 197, 94, 0.12)',
  pink: 'rgba(236, 72, 153, 0.12)',
  orange: 'rgba(249, 115, 22, 0.12)',
}

const iconColorForegrounds: Record<string, string> = {
  blue: '#1F5BFF',
  purple: '#A855F7',
  green: '#22C55E',
  pink: '#EC4899',
  orange: '#F97316',
}

export default function ServicesSection() {
  const { services } = dhronetechContent
  const h2Lines: string[] = Array.isArray(services.h2) ? services.h2 : [services.h2]

  return (
    <section
      id="services"
      className="dt-section relative overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, var(--dt-surface-light) 0%, white 100%)',
        padding: 'clamp(40px, 4vw, 56px) 0',
      }}
      aria-labelledby="services-title"
    >
      <div
        className="absolute -right-24 top-1/2 -translate-y-1/2 w-[560px] h-[560px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(31, 91, 255, 0.10) 0%, rgba(31, 91, 255, 0.04) 35%, transparent 70%)' }}
        aria-hidden="true"
      />
      <div className="relative" style={{ maxWidth: 1600, margin: '0 auto', padding: '0 var(--dt-gutter)' }}>
        <div
          className="grid lg:grid-cols-[minmax(300px,340px)_minmax(0,1fr)] gap-8 items-start min-w-0 w-full"
          style={{ columnGap: 'clamp(20px, 2vw, 28px)' }}
        >
          <div className="w-full max-w-lg min-w-0">
            <p className="dt-eyebrow dt-services-eyebrow" style={{ color: '#0B1530', fontSize: '13px', fontWeight: 700, letterSpacing: '0.22em', gap: '14px' }}>
              <span style={{ display: 'inline-block', width: '40px', height: '2px', background: '#F5B921', flexShrink: 0 }} />
              {services.eyebrow}
            </p>
            <h2
              id="services-title"
              className="dt-h2 mb-6"
              style={{
                fontSize: 'clamp(1.7rem, 2.56vw, 2.3rem)',
                color: '#0B1530',
              }}
            >
              {h2Lines.map((line, index) => (
                <span
                  key={index}
                  style={{
                    display: 'block',
                    width: 'fit-content',
                    whiteSpace: 'nowrap',
                    fontWeight: 800,
                    lineHeight: 1.2,
                    letterSpacing: '-0.01em',
                    color: '#0B1530',
                  }}
                >
                  {line}
                </span>
              ))}
            </h2>
            <p
              className="dt-p"
              style={{
                fontSize: 'clamp(0.95rem, 1.2vw, 1.05rem)',
                lineHeight: 1.5,
                color: '#5B6785',
                maxWidth: '20rem',
                marginTop: '16px',
                marginBottom: '24px',
              }}
            >
              {services.paragraph}
            </p>
            <Link
              href={services.cta.href}
              className="dt-btn-navy"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '10px',
                height: 'clamp(42px, 3.3vw, 48px)',
                paddingInline: '26px',
                fontSize: '15px',
                fontWeight: 600,
                color: '#fff',
                background: '#0B1530',
                border: '2px solid #0B1530',
                borderRadius: '9999px',
                textDecoration: 'none',
              }}
            >
              {services.cta.label}
              <FiArrowRight size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-[13px] min-w-0 w-full">
            {services.tiles.map((tile) => {
              const Icon = serviceIcons[tile.icon as keyof typeof serviceIcons]
              const bg = iconColorBackgrounds[tile.iconColor as keyof typeof iconColorBackgrounds]
              const fg = iconColorForegrounds[tile.iconColor as keyof typeof iconColorForegrounds]
              return (
                <Link
                  key={tile.title}
                  href={tile.href || '#services'}
                  aria-label={tile.title}
                  className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B921] focus-visible:ring-offset-2 focus-visible:ring-offset-white hover:-translate-y-[3px] transition-transform duration-200"
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'flex-start',
                    textAlign: 'center',
                    minWidth: 0,
                    width: '100%',
                    background: '#fff',
                    border: '1px solid rgba(31, 91, 255, 0.10)',
                    borderRadius: '20px',
                    boxShadow: '0 6px 20px rgba(11, 31, 75, 0.06)',
                    padding: '16px 14px',
                  }}
                >
                  <div
                    className="flex items-center justify-center min-w-0"
                    style={{ width: '100%', height: '44px', marginBottom: '0px' }}
                  >
                    <div
                      style={{ width: '44px', height: '44px', borderRadius: '50%', background: bg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                    >
                      <Icon size={22} style={{ color: fg }} />
                    </div>
                  </div>
                  <h3 style={{ width: '100%', minWidth: 0, textAlign: 'center', fontSize: '15px', fontWeight: 700, lineHeight: 1.25, color: '#0B1530', marginTop: '12px', marginBottom: 0, textWrap: 'balance' }}>
                    {tile.title}
                  </h3>
                  <p style={{ width: '100%', minWidth: 0, textAlign: 'center', fontSize: '13px', lineHeight: 1.35, color: '#5B6785', marginTop: '6px', marginBottom: 0, textWrap: 'balance' }}>
                    {tile.text}
                  </p>
                </Link>
              )
            })}
            <div className="col-span-full xl:col-span-1 self-center justify-center xl:justify-end min-w-0">
              <div
                className="dt-tagline-inner text-center xl:text-right"
                style={{
                  transform: 'rotate(-6deg)',
                  display: 'inline-block',
                  fontFamily: 'var(--font-caveat), Caveat, cursive',
                  color: '#0B1530',
                  fontSize: 'clamp(1.4rem, 2.1vw, 1.9rem)',
                  lineHeight: 1.15,
                }}
              >
                <div>Innovate.</div>
                <div>Build.</div>
                <div>Transform.</div>
                <svg
                  width="110"
                  height="12"
                  fill="none"
                  stroke="#F5B921"
                  strokeWidth="6"
                  strokeLinecap="round"
                  className="mt-2 mx-auto xl:ml-auto xl:mr-0"
                >
                  <path d="M 6 6 Q 55 1 104 6" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
