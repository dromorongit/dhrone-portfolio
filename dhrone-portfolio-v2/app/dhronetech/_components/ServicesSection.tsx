import Link from 'next/link'
import { LuCodeXml, LuChartNoAxesCombined } from 'react-icons/lu'
import { FaMobileAlt, FaLaptop, FaBullhorn, FaVideo, FaGraduationCap } from 'react-icons/fa'
import { FiArrowRight } from 'react-icons/fi'
import { dhronetechContent, kaushanScript } from '@/app/data/dhronetech'

const serviceIcons = {
  code: LuCodeXml,
  smartphone: FaMobileAlt,
  laptop: FaLaptop,
  'bar-chart': LuChartNoAxesCombined,
  megaphone: FaBullhorn,
  video: FaVideo,
  'graduation-cap': FaGraduationCap,
}

function hexToRgba(hex: string, alpha: number) {
  const h = hex.replace('#', '')
  const r = parseInt(h.slice(0, 2), 16)
  const g = parseInt(h.slice(2, 4), 16)
  const b = parseInt(h.slice(4, 6), 16)
  return `rgba(${r}, ${g}, ${b}, ${alpha})`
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
        padding: 'clamp(40px, 4vw, 56px) 0 clamp(24px, 2.4vw, 36px)',
      }}
      aria-labelledby="services-title"
    >
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 z-0 w-[300px] h-[260px] md:w-[520px] md:h-[360px] xl:w-[760px] xl:h-[440px]"
        style={{
          transform: 'translate(10%, 14%)',
          maskImage: 'linear-gradient(to bottom, #000 0%, #000 50%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to bottom, #000 0%, #000 50%, transparent 100%)',
        }}
        viewBox="0 0 760 440"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="dt-wave-1" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0%" stopColor="rgba(31, 91, 255, 0.16)" />
            <stop offset="100%" stopColor="rgba(147, 180, 255, 0.05)" />
          </linearGradient>
          <linearGradient id="dt-wave-2" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0%" stopColor="rgba(31, 91, 255, 0.10)" />
            <stop offset="100%" stopColor="rgba(147, 180, 255, 0.03)" />
          </linearGradient>
          <linearGradient id="dt-wave-fade" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="black" stopOpacity="0" />
            <stop offset="38%" stopColor="white" stopOpacity="1" />
            <stop offset="100%" stopColor="white" stopOpacity="1" />
          </linearGradient>
          <mask id="dt-wave-mask">
            <rect width="760" height="440" fill="url(#dt-wave-fade)" />
          </mask>
        </defs>
        <g mask="url(#dt-wave-mask)">
          <path d="M 0 380 C 200 320 400 280 760 200 L 760 440 L 0 440 Z" fill="url(#dt-wave-1)" />
          <path d="M 0 410 C 240 350 440 310 760 240 L 760 440 L 0 440 Z" fill="url(#dt-wave-2)" />
          <path d="M 60 320 Q 380 220 740 140" fill="none" stroke="rgba(255, 255, 255, 0.7)" strokeWidth="2" />
        </g>
      </svg>

      <div className="relative z-10" style={{ maxWidth: 1600, margin: '0 auto', padding: '0 var(--dt-gutter)' }}>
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
              className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B921] focus-visible:ring-offset-2 focus-visible:ring-offset-white hover:-translate-y-0.5 hover:brightness-[1.08] hover:bg-right transition-all duration-200 dt-discover-btn"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '10px',
                height: '45px',
                paddingInline: '26px',
                fontSize: '15px',
                fontWeight: 600,
                color: '#fff',
                background: 'linear-gradient(135deg, #0B2A82 0%, #1747D6 55%, #2A6BFF 100%)',
                backgroundSize: '200% 100%',
                backgroundPosition: '0% 50%',
                borderRadius: '9999px',
                textDecoration: 'none',
                boxShadow: '0 10px 24px rgba(23, 71, 214, 0.35)',
                transition: 'transform 0.2s ease, filter 0.2s ease, background-position 0.3s ease',
              }}
            >
              {services.cta.label}
              <FiArrowRight size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-[13px] min-w-0 w-full">
            {services.tiles.map((tile) => {
              const Icon = serviceIcons[tile.icon as keyof typeof serviceIcons]
              const accent = tile.accent
              return (
                <Link
                  key={tile.title}
                  href={tile.href || '#services'}
                  aria-label={tile.title}
                  className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B921] focus-visible:ring-offset-2 focus-visible:ring-offset-white hover:-translate-y-1 transition-all duration-200 hover:shadow-[0_14px_36px_rgba(11,31,75,0.12)] dt-service-tile"
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'flex-start',
                    textAlign: 'center',
                    minWidth: 0,
                    width: '100%',
                    background: 'linear-gradient(155deg, #FFFFFF 0%, var(--tile-tint) 100%)',
                    border: '1px solid color-mix(in srgb, var(--tile-accent) 12%, transparent)',
                    borderRadius: '20px',
                    boxShadow: '0 10px 28px rgba(11, 31, 75, 0.07)',
                    backdropFilter: 'blur(6px)',
                    WebkitBackdropFilter: 'blur(6px)',
                    padding: '12px 14px 16px',
                    ['--tile-tint' as string]: tile.tint,
                    ['--tile-accent' as string]: tile.accent,
                  }}
                >
                  <div
                    className="flex items-center justify-center min-w-0"
                    style={{ width: '100%', height: '56px', marginBottom: '0px' }}
                  >
                    <div
                      style={{
                        width: '52px',
                        height: '52px',
                        borderRadius: '50%',
                        background: `radial-gradient(circle, #FFFFFF 0%, ${hexToRgba(accent, 0.14)} 100%)`,
                        boxShadow: `0 0 0 6px ${hexToRgba(accent, 0.06)}`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <Icon
                        className="w-[30px] h-[30px] md:w-[34px] md:h-[34px]"
                        style={{ color: accent, filter: `drop-shadow(0 4px 6px ${hexToRgba(accent, 0.25)})` }}
                        strokeWidth={2.5}
                      />
                    </div>
                  </div>
                  <h3 style={{ width: '100%', minWidth: 0, textAlign: 'center', fontSize: '15px', fontWeight: 700, lineHeight: 1.25, color: '#0B1530', marginTop: '10px', marginBottom: 0, textWrap: 'balance' }}>
                    {tile.title}
                  </h3>
                  <p style={{ width: '100%', minWidth: 0, textAlign: 'center', fontSize: '13px', lineHeight: 1.35, color: '#5B6785', marginTop: '6px', marginBottom: 0, textWrap: 'balance' }}>
                    {tile.text}
                  </p>
                </Link>
              )
            })}
            <div className="col-span-full xl:col-span-1 self-center min-w-0">
<div
  className={`text-center xl:text-right ${kaushanScript.className}`}
  style={{
    transform: 'rotate(-6deg)',
    display: 'inline-block',
    color: '#0B1530',
    fontSize: 'clamp(1.7rem, 2.5vw, 2.3rem)',
    lineHeight: 1.12,
    fontWeight: 400,
  }}
>
                <div style={{ marginLeft: '0px' }}>Innovate.</div>
                <div style={{ marginLeft: '14px' }}>Build.</div>
                <div style={{ marginLeft: '28px' }}>Transform.</div>
                <svg
                  width="120"
                  height="14"
                  viewBox="0 0 160 14"
                  fill="none"
                  className="mt-2 ml-auto"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id="dt-gold-brush" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#F5B921" />
                      <stop offset="100%" stopColor="#FFCB45" />
                    </linearGradient>
                  </defs>
                  <path d="M 4 8 Q 80 2 156 9" stroke="url(#dt-gold-brush)" strokeWidth="4" strokeLinecap="round" fill="none" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
