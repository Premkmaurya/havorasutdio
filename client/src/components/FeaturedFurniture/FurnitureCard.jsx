import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { formatProductPrice } from './furnitureData.js';

function HeartIcon({ filled }) {
  return (
    <svg viewBox="0 0 18 18" fill={filled ? 'currentColor' : 'none'} aria-hidden="true">
      <path
        d="M9 15.1s-5.7-3.4-6.9-7.1C1.3 5.5 2.9 3.2 5.4 3.2c1.5 0 2.8.8 3.6 2 .8-1.2 2.1-2 3.6-2 2.5 0 4.1 2.3 3.3 4.8-1.2 3.7-6.9 7.1-6.9 7.1Z"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M2.5 8h10.5M9.5 4.2 13.3 8l-3.8 3.8"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Unboxed editorial furniture plate.
 * GSAP owns the outer `.ff-reveal` wrapper entrance choreography;
 * Framer Motion owns the inner interactive hover, image crossfade,
 * wishlist spring feedback, and quick-view cue.
 * No nested interactive elements: the image trigger button and wishlist button
 * are siblings inside `.ff-media`.
 */
export function FurnitureCard({
  product,
  isWished,
  onToggleWishlist,
  onQuickView,
  onViewDetails,
  reducedMotion,
}) {
  const [isActiveState, setIsActiveState] = useState(false);
  const priceLabel = formatProductPrice(product);
  const hasSecondary = Boolean(product.secondaryImage);

  return (
    <div className={`ff-reveal ff-slot-${product.layoutSlot}`}>
      <motion.article
        className={`ff-card ff-card-${product.layoutSlot}`}
        onPointerEnter={(e) => {
          if (e.pointerType !== 'touch') setIsActiveState(true);
        }}
        onPointerLeave={() => setIsActiveState(false)}
        onMouseLeave={() => setIsActiveState(false)}
        onFocus={(e) => {
          if (e.target.matches?.(':focus-visible')) setIsActiveState(true);
        }}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) {
            setIsActiveState(false);
          }
        }}
        initial="rest"
        animate={isActiveState && !reducedMotion ? 'hover' : 'rest'}
      >
        {/* Pure, unobstructed product photograph plate */}
        <div className="ff-media">
          <button
            type="button"
            className="ff-media-trigger"
            aria-label={`Quick view ${product.name}`}
            onClick={(e) => onQuickView(product, e.currentTarget)}
          >
            <motion.img
              src={product.primaryImage}
              alt={product.primaryAlt}
              loading="lazy"
              className="ff-img ff-img-primary"
              variants={{
                rest: { scale: 1, opacity: 1 },
                hover: { scale: 1.045, opacity: hasSecondary ? 0 : 1 },
              }}
              transition={{ duration: 0.65, ease: [0.22, 0.8, 0.3, 1] }}
            />

            {hasSecondary && (
              <motion.img
                src={product.secondaryImage}
                alt=""
                loading="lazy"
                aria-hidden="true"
                className="ff-img ff-img-secondary"
                variants={{
                  rest: { scale: 1.04, opacity: 0 },
                  hover: { scale: 1, opacity: 1 },
                }}
                transition={{ duration: 0.6, ease: [0.22, 0.8, 0.3, 1] }}
              />
            )}

            {/* Subtle bottom Quick View micro-cue on hover (does not cover the furniture) */}
            <motion.span
              className="ff-qv-cue"
              aria-hidden="true"
              variants={{
                rest: { y: 8, opacity: 0 },
                hover: { y: 0, opacity: 1 },
              }}
              transition={{ duration: 0.28, ease: [0.22, 0.8, 0.3, 1] }}
            >
              Quick View
            </motion.span>
          </button>

          {/* Optional editorial badge — only rendered when backed by product data */}
          {product.badge && (
            <span className="ff-badge">{product.badge}</span>
          )}

          {/* Minimal Wishlist button (sibling, never nested inside another button) */}
          <motion.button
            type="button"
            className={`ff-wish ${isWished ? 'is-wished' : ''}`}
            aria-label={isWished ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
            aria-pressed={isWished}
            whileTap={reducedMotion ? undefined : { scale: 0.86 }}
            transition={{ type: 'spring', stiffness: 420, damping: 24 }}
            onClick={() => onToggleWishlist(product.id)}
          >
            <HeartIcon filled={isWished} />
          </motion.button>
        </div>

        {/* Clean architectural metadata outside the photograph */}
        <div className="ff-meta">
          <div className="ff-meta-top">
            <span className="ff-cat">
              <span className="ff-idx">{product.index}</span>
              <span className="ff-sep" aria-hidden="true">/</span>
              <span>{product.category}</span>
            </span>
          </div>

          <h3 className="ff-name">
            <a
              href={product.href}
              onClick={(e) => {
                e.preventDefault();
                onViewDetails(product, e.currentTarget);
              }}
            >
              {product.name}
            </a>
          </h3>

          {product.layoutSlot === 'editorial' && (
            <div className="ff-editorial-copy">
              <p className="ff-editorial-note">
                {product.materials?.[0]?.name}
                {product.materials?.[1] ? ` · ${product.materials[1].name}` : ''}
              </p>
              <span className="ff-avail-sub">{product.availabilityLabel}</span>
            </div>
          )}

          {product.layoutSlot === 'hero' && (
            <p className="ff-hero-note">
              {product.materials?.[0]?.name} &amp; {product.materials?.[2]?.name || product.materials?.[1]?.name} · {product.availabilityLabel}
            </p>
          )}

          <div className="ff-meta-foot">
            <span className={`ff-price ${product.price === null ? 'is-muted' : ''}`}>
              {priceLabel}
            </span>

            <div className="ff-actions">
              <button
                type="button"
                className="ff-details-link"
                onClick={(e) => onViewDetails(product, e.currentTarget)}
              >
                <span>Details</span>
                <motion.span
                  className="ff-arrow"
                  variants={{
                    rest: { x: 0 },
                    hover: { x: 4 },
                  }}
                  transition={{ duration: 0.28, ease: [0.22, 0.8, 0.3, 1] }}
                >
                  <ArrowIcon />
                </motion.span>
              </button>
            </div>
          </div>
        </div>
      </motion.article>
    </div>
  );
}
