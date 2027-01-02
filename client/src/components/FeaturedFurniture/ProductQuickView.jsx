import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { formatProductPrice } from './furnitureData.js';

function CloseIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <line x1="5" y1="5" x2="19" y2="19" stroke="currentColor" strokeWidth="1.5" />
      <line x1="19" y1="5" x2="5" y2="19" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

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
 * Accessible right-side Quick View panel for inspecting a featured piece.
 * Supports keyboard navigation (Escape, focus trap, focus restore),
 * image switching, material/colour selection, wishlist, add-to-bag,
 * and custom quotation enquiry routing.
 */
export function ProductQuickView({
  product,
  isWished,
  onClose,
  onToggleWishlist,
  onAddToCart,
  onRequestQuote,
  onViewProduct,
  reducedMotion,
}) {
  const panelRef = useRef(null);
  const closeBtnRef = useRef(null);
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [selectedMaterialId, setSelectedMaterialId] = useState('');
  const [justAdded, setJustAdded] = useState(false);

  const images = product
    ? [
        { src: product.primaryImage, alt: product.primaryAlt, label: 'Overview' },
        ...(product.secondaryImage
          ? [{ src: product.secondaryImage, alt: product.secondaryAlt || product.primaryAlt, label: 'Detail' }]
          : []),
      ]
    : [];

  useEffect(() => {
    if (!product) return;
    setActiveImageIdx(0);
    setSelectedMaterialId(product.materials?.[0]?.id || '');
    setJustAdded(false);

    // Move initial focus to close button for immediate keyboard orientation
    const focusTimer = setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 30);

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        onClose();
        return;
      }

      if (e.key === 'Tab' && panelRef.current) {
        const focusable = Array.from(
          panelRef.current.querySelectorAll(
            'button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown, true);
    return () => {
      clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown, true);
    };
  }, [product, onClose]);

  const activeMaterial =
    product?.materials?.find((m) => m.id === selectedMaterialId) || product?.materials?.[0] || null;

  const handlePrimaryAction = () => {
    if (!product) return;
    if (product.purchaseMode === 'quote') {
      onRequestQuote(product, activeMaterial);
      return;
    }
    onAddToCart(product, activeMaterial);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1800);
  };

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          className="ff-qv-backdrop ff-portal-tokens"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.25 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <motion.aside
            ref={panelRef}
            className="ff-qv-panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="ff-qv-title"
            aria-describedby="ff-qv-desc"
            initial={reducedMotion ? { opacity: 0 } : { x: '100%' }}
            animate={reducedMotion ? { opacity: 1 } : { x: 0 }}
            exit={reducedMotion ? { opacity: 0 } : { x: '100%' }}
            transition={{ duration: reducedMotion ? 0 : 0.42, ease: [0.22, 0.8, 0.3, 1] }}
            onWheel={(e) => e.stopPropagation()}
            onTouchMove={(e) => e.stopPropagation()}
          >
            {/* Header bar */}
            <div className="ff-qv-header">
              <span className="ff-qv-eyebrow">
                <span>{product.index}</span>
                <span aria-hidden="true">/</span>
                <span>{product.category}</span>
                {product.badge && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="ff-qv-badge-text">{product.badge}</span>
                  </>
                )}
              </span>

              <button
                ref={closeBtnRef}
                type="button"
                className="ff-qv-close"
                aria-label="Close quick view"
                onClick={onClose}
              >
                <CloseIcon />
              </button>
            </div>

            {/* Scrollable body */}
            <div className="ff-qv-body">
              <div className="ff-qv-gallery">
                <div className="ff-qv-stage">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={images[activeImageIdx]?.src}
                      src={images[activeImageIdx]?.src}
                      alt={images[activeImageIdx]?.alt}
                      className="ff-qv-img"
                      initial={reducedMotion ? undefined : { opacity: 0, scale: 1.02 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={reducedMotion ? undefined : { opacity: 0 }}
                      transition={{ duration: 0.32, ease: [0.22, 0.8, 0.3, 1] }}
                    />
                  </AnimatePresence>
                </div>

                {images.length > 1 && (
                  <div className="ff-qv-thumbs" role="tablist" aria-label="Product images">
                    {images.map((img, idx) => (
                      <button
                        key={img.src}
                        type="button"
                        role="tab"
                        aria-selected={activeImageIdx === idx}
                        className={`ff-qv-thumb ${activeImageIdx === idx ? 'is-active' : ''}`}
                        onClick={() => setActiveImageIdx(idx)}
                      >
                        <img src={img.src} alt="" />
                        <span>{img.label}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="ff-qv-info">
                <div className="ff-qv-title-row">
                  <h2 id="ff-qv-title" className="ff-qv-title">
                    {product.name}
                  </h2>
                  <motion.button
                    type="button"
                    className={`ff-qv-wish ${isWished ? 'is-wished' : ''}`}
                    aria-label={isWished ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
                    aria-pressed={isWished}
                    whileTap={reducedMotion ? undefined : { scale: 0.88 }}
                    onClick={() => onToggleWishlist(product.id)}
                  >
                    <HeartIcon filled={isWished} />
                    <span>{isWished ? 'Saved' : 'Save'}</span>
                  </motion.button>
                </div>

                <div className="ff-qv-price-row">
                  <span className="ff-qv-price">{formatProductPrice(product)}</span>
                  <span className="ff-qv-stock">
                    <span className={`ff-stock-dot ${product.inStock ? 'is-available' : ''}`} aria-hidden="true" />
                    {product.availabilityLabel}
                  </span>
                </div>

                <p id="ff-qv-desc" className="ff-qv-desc">
                  {product.description}
                </p>

                {product.isPlaceholder && (
                  <p className="ff-qv-dev-note">
                    Development placeholder — connect your product catalogue API for verified SKUs, pricing, and live inventory.
                  </p>
                )}

                {/* Material & Finish selection */}
                {product.materials?.length > 0 && (
                  <div className="ff-qv-block">
                    <div className="ff-qv-label-row">
                      <span className="ff-qv-label">Material &amp; Finish</span>
                      <span className="ff-qv-selected">
                        {activeMaterial?.name} — {activeMaterial?.finish}
                      </span>
                    </div>
                    <div className="ff-qv-swatches" role="radiogroup" aria-label="Select material finish">
                      {product.materials.map((mat) => {
                        const selected = mat.id === selectedMaterialId;
                        return (
                          <button
                            key={mat.id}
                            type="button"
                            role="radio"
                            aria-checked={selected}
                            className={`ff-swatch ${selected ? 'is-selected' : ''}`}
                            onClick={() => setSelectedMaterialId(mat.id)}
                          >
                            <span
                              className="ff-swatch-chip"
                              style={{ backgroundColor: mat.swatch }}
                              aria-hidden="true"
                            />
                            <span className="ff-swatch-name">{mat.name}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Verified specifications */}
                <dl className="ff-qv-specs">
                  <div>
                    <dt>Dimensions</dt>
                    <dd>{product.dimensions}</dd>
                  </div>
                  <div>
                    <dt>Lead Time</dt>
                    <dd>{product.leadTime}</dd>
                  </div>
                </dl>
              </div>
            </div>

            {/* Pinned footer actions */}
            <div className="ff-qv-foot">
              <button
                type="button"
                className="ff-btn-primary ff-qv-primary"
                onClick={handlePrimaryAction}
                disabled={!product.inStock && product.purchaseMode === 'standard'}
              >
                <span>
                  {product.purchaseMode === 'quote'
                    ? 'Request Custom Quote'
                    : justAdded
                      ? 'Added to Bag ✓'
                      : product.price === null
                        ? 'Add to Bag (Preview)'
                        : 'Add to Bag'}
                </span>
                <ArrowIcon />
              </button>

              <div className="ff-qv-sub-actions">
                <a
                  href={product.href}
                  className="ff-qv-link"
                  onClick={(e) => {
                    e.preventDefault();
                    onViewProduct(product, activeMaterial);
                  }}
                >
                  <span>View Product</span>
                  <ArrowIcon />
                </a>

                <button
                  type="button"
                  className="ff-qv-link"
                  onClick={() => onToggleWishlist(product.id)}
                >
                  <HeartIcon filled={isWished} />
                  <span>{isWished ? 'In Wishlist' : 'Add to Wishlist'}</span>
                </button>
              </div>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
