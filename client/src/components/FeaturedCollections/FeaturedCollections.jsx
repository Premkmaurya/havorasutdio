import React, { Suspense, lazy, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { FEATURED_COLLECTIONS } from './collections.js';
import { CollectionCard } from './CollectionCard.jsx';
import './featured-collections.css';

const SculpturalCanvas = lazy(() => import('./SculpturalCanvas.jsx'));

export function FeaturedCollections({
  isActive = false,
  collections = FEATURED_COLLECTIONS,
  onSelectCollection,
  onViewAll,
}) {
  const sectionRef = useRef(null);
  const hasAnimatedRef = useRef(false);
  const reducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  useEffect(() => {
    if (!isActive || hasAnimatedRef.current || reducedMotion || !sectionRef.current) return;
    hasAnimatedRef.current = true;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      tl.from('.fc-anim-head', {
        y: 22,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
      }).from(
        '.fc-reveal',
        {
          clipPath: 'inset(12% 0% 0% 0%)',
          y: 26,
          opacity: 0,
          duration: 0.9,
          stagger: 0.12,
        },
        '-=0.45'
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [isActive, reducedMotion]);

  return (
    <section id="s3" ref={sectionRef} className="sec sec-flow fc-section">
      <div className="fc-wrap">
        <div className="fc-top">
          <div className="fc-head-copy">
            <span className="fc-eyebrow fc-anim-head">EXPLORE OUR COLLECTIONS</span>
            <h2 className="fc-title fc-anim-head">Objects that define your space.</h2>
            <p className="fc-desc fc-anim-head">
              Discover thoughtfully selected furniture designed to bring character, comfort, and timeless appeal to your interiors.
            </p>
          </div>

          <div className="fc-top-right">
            {isActive && (
              <Suspense fallback={null}>
                <SculpturalCanvas reducedMotion={reducedMotion} />
              </Suspense>
            )}
            <a
              href="#"
              className="fc-view-all fc-anim-head"
              onClick={(e) => {
                e.preventDefault();
                if (onViewAll) onViewAll();
              }}
            >
              <span>View All Collections</span>
              <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path
                  d="M2 8h11M9 4l4 4-4 4"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
          </div>
        </div>

        <div className="fc-grid">
          {collections.map((col) => (
            <CollectionCard
              key={col.id}
              collection={col}
              reducedMotion={reducedMotion}
              onSelect={(item) => {
                if (onSelectCollection) onSelectCollection(item);
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
