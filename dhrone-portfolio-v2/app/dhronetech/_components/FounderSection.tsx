'use client'

import Image from 'next/image'
import Link from 'next/link'
import { FiArrowRight, FiPhone, FiMail } from 'react-icons/fi'
import { FaQuoteLeft } from 'react-icons/fa'
import { useState, useEffect } from 'react'
import { dhronetechContent } from '@/app/data/dhronetech'

export default function FounderSection() {
  const { founder, testimonial, contact, assets } = dhronetechContent
  const [founderCutout, setFounderCutout] = useState(false)

  useEffect(() => {
    const img = new window.Image()
    img.onload = () => setFounderCutout(true)
    img.onerror = () => setFounderCutout(false)
    img.src = '/images/dhronetech/founder.webp'
  }, [])

  const founderSrc = founderCutout ? '/images/dhronetech/founder.webp' : assets.founder
  const founderFit = founderCutout ? 'object-contain object-bottom' : 'object-cover'
  const founderObjectPosition = founderCutout ? '50% 100%' : '50% 10%'
  const founderMask = founderCutout
    ? 'none'
    : 'linear-gradient(to right, transparent 0%, #000 32%), linear-gradient(to bottom, transparent 0%, #000 24%)'

  return (
    <section
      id="contact"
      className="dt-section relative"
      style={{ backgroundColor: 'white' }}
      aria-labelledby="founder-title"
    >
      <div className="dt-container-lg">
        <div className="dt-founder-row">
          {/* Founder card */}
          <article className="dt-founder-card">
            <div className="dt-founder-text">
              <p className="dt-founder-eyebrow">
                <span className="dt-founder-eyebrow-line" aria-hidden="true"></span>
                {founder.eyebrow}
              </p>
              <h2 id="founder-title" className="dt-founder-name">
                {founder.name}
              </h2>
              <p className="dt-founder-desc">{founder.text}</p>
              <Link href={founder.cta.href} className="dt-founder-btn">
                {founder.cta.label}
                <FiArrowRight size={14} />
              </Link>
            </div>
            <div className="dt-founder-photo">
              <Image
                src={founderSrc}
                alt=""
                fill
                sizes="(min-width:1100px) 20vw, 50vw"
                className={founderFit}
                style={{
                  objectPosition: founderObjectPosition,
                  maskImage: founderMask,
                  WebkitMaskImage: founderMask,
                  maskComposite: founderCutout ? 'auto' : 'intersect',
                  WebkitMaskComposite: founderCutout ? 'auto' : 'source-in',
                }}
              />
            </div>
          </article>

          {/* Testimonial card */}
          <article className="dt-testimonial-card">
            <div className="dt-testimonial-content">
              <p className="dt-testimonial-eyebrow">
                <span className="dt-testimonial-eyebrow-line" aria-hidden="true"></span>
                {testimonial.eyebrow}
              </p>
              <div className="dt-testimonial-quote">
                <FaQuoteLeft size={30} className="dt-testimonial-quote-mark" aria-hidden="true" />
                <p className="dt-testimonial-text">{testimonial.quote}</p>
              </div>
              <p className="dt-testimonial-attribution">— {testimonial.attribution}</p>
            </div>
          </article>

          {/* Contact card */}
          <article className="dt-contact-card">
            <div className="dt-contact-bg">
              <Image
                src={assets.contactBg}
                alt=""
                fill
                sizes="(min-width:1100px) 32vw, 100vw"
                className="object-cover"
                style={{ objectPosition: 'right center' }}
              />
              <div className="dt-contact-overlay" aria-hidden="true" />
            </div>
            <div className="dt-contact-content">
              <h2 className="dt-contact-title">{contact.title}</h2>
              <p className="dt-contact-text">{contact.text}</p>
              <div className="dt-contact-rows">
                {contact.rows.map((row) => (
                  <a key={row.icon} href={row.href} className="dt-contact-row">
                    <span className="dt-contact-row-icon">
                      {row.icon === 'phone' && <FiPhone size={15} />}
                      {row.icon === 'mail' && <FiMail size={15} />}
                    </span>
                    <span className="dt-contact-row-text">{row.text}</span>
                  </a>
                ))}
              </div>
              <Link href={contact.cta.href} className="dt-contact-btn">
                {contact.cta.label}
                <FiArrowRight size={14} />
              </Link>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
