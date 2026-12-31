import React from 'react';
import { motion } from 'framer-motion';

export function CollectionCard({ collection, onSelect, reducedMotion }) {
  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onSelect(collection);
    }
  };

  return (
    <div className={`fc-reveal fc-slot-${collection.layout}`}>
      <motion.article
        className="fc-card"
        role="button"
        tabIndex={0}
        aria-label={`Discover ${collection.name} collection`}
        onClick={() => onSelect(collection)}
        onKeyDown={handleKeyDown}
        whileHover={reducedMotion ? undefined : 'hover'}
        initial="rest"
        animate="rest"
      >
        <div className="fc-img-wrap">
          <motion.img
            src={collection.image}
            alt={collection.alt}
            loading="lazy"
            variants={{
              rest: { scale: 1 },
              hover: { scale: 1.04 },
            }}
            transition={{ duration: 0.65, ease: [0.22, 0.8, 0.3, 1] }}
          />
          <div className="fc-img-scrim" aria-hidden="true" />
        </div>

        <div className="fc-card-overlay">
          <motion.div
            className="fc-card-text"
            variants={{
              rest: { y: 0 },
              hover: { y: -3 },
            }}
            transition={{ duration: 0.35, ease: [0.22, 0.8, 0.3, 1] }}
          >
            <span className="fc-idx">{collection.index}</span>
            <h3 className="fc-name">{collection.name}</h3>
            <p className="fc-sub">{collection.subtitle}</p>
          </motion.div>

          <span className="fc-discover">
            <span>Discover Collection</span>
            <motion.svg
              viewBox="0 0 16 16"
              fill="none"
              aria-hidden="true"
              variants={{
                rest: { x: 0 },
                hover: { x: 4 },
              }}
              transition={{ duration: 0.3, ease: [0.22, 0.8, 0.3, 1] }}
            >
              <path
                d="M2 8h11M9 4l4 4-4 4"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </motion.svg>
          </span>
        </div>
      </motion.article>
    </div>
  );
}
