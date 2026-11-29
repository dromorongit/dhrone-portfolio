'use client'

import { useState, useCallback, useEffect, useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { FiArrowRight, FiChevronLeft, FiChevronRight } from 'react-icons/fi'
import { dhronetechContent } from '@/app/data/dhronetech'
import { projects } from '@/app/data/projects'

interface ProjectCard {
  slug: string
  title: string
  label: string
  image: string
}

function cardsPerViewFor(width: number): number {
  if (width >= 1360) return 4
  if (width >= 1100) return 3
  if (width >= 768) return 2
  return 1
}

export default function ProjectsCarousel() {
  const { projects: projectsSection } = dhronetechContent
  const [currentIndex, setCurrentIndex] = useState(0)
  const [cardsPerView, setCardsPerView] = useState(() =>
    cardsPerViewFor(typeof window !== 'undefined' ? window.innerWidth : 1360),
  )
  const carouselRef = useRef<HTMLDivElement>(null)

  const projectData: ProjectCard[] = projectsSection.cards.map((config) => {
    const project = projects.find((p) => p.slug === config.slug)
    return { ...config, image: project?.image || '' }
  })

  const maxIndex = Math.max(0, projectData.length - cardsPerView)

  useEffect(() => {
    const updateCardsPerView = () => {
      const next = cardsPerViewFor(window.innerWidth)
      setCardsPerView(next)
      setCurrentIndex((prev) => Math.min(prev, Math.max(0, projectData.length - next)))
    }
    updateCardsPerView()
    window.addEventListener('resize', updateCardsPerView)
    return () => window.removeEventListener('resize', updateCardsPerView)
  }, [projectData.length])

  const trackPitch = useCallback((): number => {
    const card = carouselRef.current?.querySelector<HTMLElement>('.dt-projects-card')
    return (card?.offsetWidth || 0) + 24
  }, [])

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
      const pitch = trackPitch()
      if (pitch <= 0) return
      const idx = Math.round(el.scrollLeft / pitch)
      setCurrentIndex(Math.max(0, Math.min(idx, maxIndex)))
    }
    el.addEventListener('scroll', handleScroll, { passive: true })
    return () => el.removeEventListener('scroll', handleScroll)
  }, [maxIndex, trackPitch])

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault()
      scrollToIndex(currentIndex - 1)
    } else if (e.key === 'ArrowRight') {
      e.preventDefault()
      scrollToIndex(currentIndex + 1)
    }
  }

  const canPrev = currentIndex > 0
  const canNext = currentIndex < maxIndex

  const [h2First, h2Rest] = projectsSection.h2
  const [h2RestFirst, h2RestSecond] = h2Rest.split(' ')

  return (
    <section
      id="projects"
      className="dt-section relative overflow-hidden"
      style={{ backgroundColor: 'var(--dt-navy-900)' }}
      aria-labelledby="projects-title"
      onKeyDown={handleKeyDown}
    >
      <div className="dt-container-lg">
        <div className="dt-projects-grid">
          <div className="dt-projects-body" style={{ minWidth: 0 }}>
            <p className="dt-projects-eyebrow">{projectsSection.eyebrow}</p>
            <h2 id="projects-title" className="dt-projects-h2">
              <span className="dt-projects-h2-line">{h2First}</span>
              <span className="dt-projects-h2-line">
                {h2RestFirst} <span className="dt-projects-h2-gold">{h2RestSecond}</span>
              </span>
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
                      sizes="(max-width: 768px) 86vw, (max-width: 1099px) 48vw, (max-width: 1359px) 30vw, 204px"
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
                  <FiChevronLeft size={16} />
                </button>
                <button
                  onClick={() => canNext && scrollToIndex(currentIndex + 1)}
                  disabled={!canNext}
                  aria-disabled={!canNext}
                  aria-label="Next project"
                  className={`dt-projects-arrow ${!canNext ? 'dt-projects-arrow-disabled' : ''}`}
                >
                  <FiChevronRight size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
