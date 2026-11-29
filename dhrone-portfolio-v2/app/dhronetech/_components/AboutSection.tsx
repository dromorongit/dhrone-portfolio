import Image from 'next/image'
import Link from 'next/link'
import { FiArrowRight } from 'react-icons/fi'
import { FaCheckCircle } from 'react-icons/fa'
import { dhronetechContent } from '@/app/data/dhronetech'

export default function AboutSection() {
  const { about, assets } = dhronetechContent
  const h2Lines: string[] = Array.isArray(about.h2) ? about.h2 : [about.h2]

  return (
    <section
      id="about"
      className="dt-section relative dt-about-section"
      style={{ background: 'white', overflow: 'hidden' }}
      aria-labelledby="about-title"
    >
      <div className="dt-about-row">
        <div className="dt-about-photo">
          <Image
            src={assets.building}
            alt="DhroneTech Solutions headquarters building"
            fill
            sizes="(min-width: 1280px) 38vw, 100vw"
            className="object-cover"
            style={{ objectPosition: 'center', width: '100%', height: '100%', display: 'block' }}
          />
        </div>

        <div className="dt-about-text">
          <p className="dt-eyebrow dt-services-eyebrow" style={{ color: '#0B1530', fontSize: '13px', fontWeight: 700, letterSpacing: '0.22em', gap: '14px', marginBottom: '8px' }}>
            <span style={{ display: 'inline-block', width: '40px', height: '2px', background: '#F5B921', flexShrink: 0 }} />
            {about.eyebrow}
          </p>
          <h2 id="about-title" className="dt-h2 dt-about-h2" style={{ fontSize: 'clamp(1.6rem, 2.5vw, 2.2rem)', lineHeight: 1.15, margin: '12px 0 14px', color: '#0B1530', fontWeight: 800, letterSpacing: '-0.01em' }}>
            {h2Lines.map((line, index) => (
              <span key={index} style={{ display: 'block', width: 'fit-content' }}>
                {line}
              </span>
            ))}
          </h2>
          <p className="dt-about-p" style={{ fontSize: 'clamp(0.85rem, 1.05vw, 0.95rem)', lineHeight: 1.55, color: '#5B6785', maxWidth: '23rem' }}>
            {about.paragraph}
          </p>
          <Link
            href={about.link.href}
            className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F5BFF] focus-visible:ring-offset-2 focus-visible:ring-offset-white"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              marginTop: '14px',
              color: '#1F5BFF',
              fontSize: '14px',
              fontWeight: 600,
              textDecoration: 'none',
            }}
          >
            {about.link.label}
            <FiArrowRight size={16} />
          </Link>
        </div>

        <div className="dt-about-card">
          <h3 style={{ fontSize: 'clamp(1.05rem, 1.45vw, 1.25rem)', fontWeight: 700, color: '#0B1530', margin: '0 0 16px 0', whiteSpace: 'nowrap' }}>
            {about.whyChoose.title}
          </h3>
          <div className="dt-why-list">
            {about.whyChoose.items.map((item) => (
              <div key={item} className="dt-why-item">
                <FaCheckCircle size={20} style={{ color: '#1F5BFF', width: 20, height: 20, flexShrink: 0 }} />
                <span style={{ fontSize: 'clamp(0.8rem, 1vw, 0.9rem)', fontWeight: 500, color: '#0B1530', lineHeight: 1.3, whiteSpace: 'nowrap' }}>
                  {item}
                </span>
              </div>
            ))}
          </div>
          <svg
            className="dt-about-decoration"
            aria-hidden="true"
            width="44"
            height="44"
            viewBox="0 0 100 100"
            style={{ position: 'absolute', right: '18px', bottom: '16px', pointerEvents: 'none' }}
          >
            <rect x="7" y="84" width="9" height="9" rx="2" fill="#1F5BFF" opacity="0.3" />
            <rect x="45" y="48" width="9" height="9" rx="2" fill="#1F5BFF" opacity="0.6" />
            <rect x="84" y="7" width="9" height="9" rx="2" fill="#1F5BFF" opacity="1" />
          </svg>
        </div>
      </div>
    </section>
  )
}
