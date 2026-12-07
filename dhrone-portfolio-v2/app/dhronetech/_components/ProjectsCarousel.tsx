'use client'

import { useState, useCallback, useEffect, useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { FiArrowLeft, FiArrowRight } from 'react-icons/fi'
import { dhronetechContent } from '@/app/data/dhronetech'
import { projects } from '@/app/data/projects'

interface ProjectCard {
  slug: string
  title: string
  label: string
  image: string
}

export default function ProjectsCarousel() {
  const { projects: projectsSection } = dhronetechContent
  const [currentIndex, setCurrentIndex] = useState(0)
  const carouselRef = useRef<HTMLDivElement>(null)

  const projectData: ProjectCard[] = projectsSection.cards.map((config) => {
    const project = projects.find((p) => p.slug === config.slug)
    return { ...config, image: project?.image || '' }
  })

  const maxIndex = projectData.length - 1

  const trackPitch = useCallback((): number => {
    const card = carouselRef.current?.querySelector<HTMLElement>('.dt-projects-card')
    return (card?.offsetWidth || 0) + 24
  }, [])

  const syncIndex = useCallback(() => {
    const el = carouselRef.current
    if (!el) return
    const pitch = trackPitch()
    if (pitch <= 0) return
    const idx = Math.round(el.scrollLeft / pitch)
    setCurrentIndex(Math.max(0, Math.min(idx, maxIndex)))
    setCanPrev(el.scrollLeft > 1)
    setCanNext(el.scrollLeft + el.clientWidth + 1 < el.scrollWidth)
  }, [maxIndex, trackPitch])

  const scrollToIndex = useCallback(
    (index: number) => {
      const clamped = Math.max(0, Math.min(index, maxIndex))
      setCurrentIndex(clamped)
      const el = carouselRef.current
      if (!el) return
      const pitch = trackPitch()
      if (pitch <= 0) return
      el.scrollTo({ left: clamped * pitch, behavior: 'smooth' })
    },
    [maxIndex, trackPitch],
  )

  useEffect(() => {
    const el = carouselRef.current
    if (!el) return
    const handleScroll = () => {
      syncIndex()
    }
    el.addEventListener('scroll', handleScroll, { passive: true })
    syncIndex()
    return () => el.removeEventListener('scroll', handleScroll)
  }, [syncIndex])

  useEffect(() => {
    const el = carouselRef.current
    if (!el) return
    const ro = new ResizeObserver(() => {
      el.scrollLeft = 0
      syncIndex()
    })
    ro.observe(el)
    return () => ro.disconnect()
  }, [syncIndex])

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault()
      scrollToIndex(currentIndex - 1)
    } else if (e.key === 'ArrowRight') {
      e.preventDefault()
      scrollToIndex(currentIndex + 1)
    }
  }

  const [canPrev, setCanPrev] = useState(false)
  const [canNext, setCanNext] = useState(false)

  const [h2First, h2Rest] = projectsSection.h2

  return (
    <section
      id="projects"
      className="dt-section relative overflow-hidden"
      style={{
        backgroundImage:
          'radial-gradient(ellipse 55% 85% at 14% 42%, rgba(46,107,255,0.32) 0%, rgba(46,107,255,0.12) 38%, rgba(46,107,255,0) 70%),radial-gradient(ellipse 40% 70% at 88% 105%, rgba(31,91,255,0.20) 0%, rgba(31,91,255,0) 65%),linear-gradient(115deg, #071636 0%, #0B2358 48%, #08193F 100%)',
      }}
      aria-labelledby="projects-title"
      onKeyDown={handleKeyDown}
    >
      <div className="dt-container-lg">
        <div className="dt-projects-grid">
          <div className="dt-projects-body" style={{ minWidth: 0 }}>
            <p className="dt-projects-eyebrow">{projectsSection.eyebrow}</p>
            <h2 id="projects-title" className="dt-projects-h2">
              <span className="dt-projects-h2-line">{h2First}</span>
              <span className="dt-projects-h2-line dt-projects-h2-gold">{h2Rest}</span>
            </h2>
            <p className="dt-projects-p">{projectsSection.paragraph}</p>
            <Link href={projectsSection.cta.href} className="dt-projects-btn">
              {projectsSection.cta.label}
              <FiArrowRight size={14} />
            </Link>
          </div>
          <div className="dt-projects-carousel" style={{ minWidth: 0 }}>
            <div
              ref={carouselRef}
              className="dt-projects-track"
              role="region"
              aria-label="Projects carousel"
              aria-roledescription="carousel"
              style={{
                scrollbarWidth: 'none',
                msOverflowStyle: 'none',
              }}
            >
              {projectData.map((project) => (
                <Link
                  key={project.slug}
                  href={`/projects/${project.slug}`}
                  className="dt-projects-card"
                  aria-label={`View ${project.title} project`}
                >
                  <div className="dt-projects-image">
                    <Image
                      src={project.image}
                      alt={`${project.title} preview`}
                      fill
                      sizes="(max-width: 767px) 80vw, (max-width: 1099px) 45vw, (max-width: 1279px) 24vw, 18vw"
                      className="object-cover object-top"
                      loading="lazy"
                    />
                  </div>
                  <div className="dt-projects-bar">
                    <div className="dt-projects-info">
                      <h3 className="dt-projects-title" title={project.title}>
                        {project.title}
                      </h3>
                      <p className="dt-projects-label">{project.label}</p>
                    </div>
                    <div className="dt-projects-arrow-circle">
                      <FiArrowRight size={14} />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
            <div className="dt-projects-controls">
              <div className="dt-projects-dots" role="tablist" aria-label="Project pagination">
                {projectData.map((__, index) => (
                  <button
                    key={index}
                    role="tab"
                    aria-label={`Go to project ${index + 1}`}
                    aria-current={index === currentIndex ? 'true' : undefined}
                    onClick={() => scrollToIndex(index)}
                    className={`dt-projects-dot ${index === currentIndex ? 'dt-projects-dot-active' : ''}`}
                  />
                ))}
              </div>
              <div className="dt-projects-arrows">
                <button
                  onClick={() => canPrev && scrollToIndex(currentIndex - 1)}
                  disabled={!canPrev}
                  aria-disabled={!canPrev}
                  aria-label="Previous project"
                  className={`dt-projects-arrow ${!canPrev ? 'dt-projects-arrow-disabled' : ''}`}
                >
                  <FiArrowLeft size={16} strokeWidth={2} />
                </button>
                <button
                  onClick={() => canNext && scrollToIndex(currentIndex + 1)}
                  disabled={!canNext}
                  aria-disabled={!canNext}
                  aria-label="Next project"
                  className={`dt-projects-arrow ${!canNext ? 'dt-projects-arrow-disabled' : ''}`}
                >
                  <FiArrowRight size={16} strokeWidth={2} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
