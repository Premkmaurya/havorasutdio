import React, { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  fetchFeaturedFurniture,
  loadCartItems,
  loadWishlistIds,
  saveCartItems,
  saveWishlistIds,
} from './furnitureData.js';
import { ProductGrid } from './ProductGrid.jsx';
import { ProductQuickView } from './ProductQuickView.jsx';
import './featured-furniture.css';

gsap.registerPlugin(ScrollTrigger);

const SculpturalObject3D = lazy(() => import('./SculpturalObject3D.jsx'));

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

function BagIcon() {
  return (
    <svg viewBox="0 0 18 18" fill="none" aria-hidden="true">
      <path
        d="M4.2 6h9.6l.9 9.2H3.3L4.2 6Z"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      <path
        d="M6.4 6V4.8a2.6 2.6 0 0 1 5.2 0V6"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Section: Featured Furniture — Premium Editorial Product Showcase
 * Designed as an airy architectural catalogue spread visually distinct from
 * the dark-overlay Featured Collections section while preserving Havorastudio tokens.
 */
export function FeaturedFurniture({
  isActive = false,
  onExploreAll,
  onRequestQuote,
  onNavigateProduct,
  onQuickViewOpenChange,
}) {
  const sectionRef = useRef(null);
  const triggerElRef = useRef(null);
  const toastTimerRef = useRef(null);
  const hasAnimatedRef = useRef(false);

  const [products, setProducts] = useState([]);
  const [dataSource, setDataSource] = useState('development');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [inView, setInView] = useState(false);

  const [wishlistIds, setWishlistIds] = useState(() => loadWishlistIds());
  const [cartItems, setCartItems] = useState(() => loadCartItems());
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [toast, setToast] = useState(null);

  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );

  // Respect dynamic changes to prefers-reduced-motion
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e) => setReducedMotion(e.matches);
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);

  // Load featured products from catalogue API (or clearly flagged dev placeholders)
  const loadProducts = useCallback(async (signal) => {
    setLoading(true);
    setError('');
    try {
      const result = await fetchFeaturedFurniture({ signal });
      setProducts(result.products);
      setDataSource(result.source);
    } catch (err) {
      if (err?.name === 'AbortError') return;
      setError(err?.message || 'Unable to load featured furniture right now.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    loadProducts(controller.signal);
    return () => controller.abort();
  }, [loadProducts]);

  // Persist wishlist & bag changes
  useEffect(() => {
    saveWishlistIds(wishlistIds);
  }, [wishlistIds]);

  useEffect(() => {
    saveCartItems(cartItems);
  }, [cartItems]);

  // Notify parent track controller when Quick View is open so wheel/key input pauses
  useEffect(() => {
    if (onQuickViewOpenChange) {
      onQuickViewOpenChange(Boolean(quickViewProduct));
    }
  }, [quickViewProduct, onQuickViewOpenChange]);

  // Observe visibility so 3D object & assets hydrate lazily
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setInView(true);
      },
      { threshold: 0.1 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // GSAP + ScrollTrigger editorial choreography (strictly separated from Framer Motion)
  useEffect(() => {
    const shouldRun = (isActive || inView) && !loading && !error && products.length > 0;
    if (!shouldRun || hasAnimatedRef.current || reducedMotion || !sectionRef.current) return;
    hasAnimatedRef.current = true;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.from('.ff-anim-head', {
        y: 20,
        opacity: 0,
        duration: 0.72,
        stagger: 0.08,
        clearProps: 'transform,opacity',
      })
        .from(
          '.ff-anim-rule',
          {
            scaleX: 0,
            transformOrigin: 'left center',
            duration: 0.85,
            ease: 'power2.inOut',
            clearProps: 'transform',
          },
          '-=0.45'
        )
        .from(
          '.ff-reveal',
          {
            clipPath: 'inset(9% 0% 0% 0%)',
            y: 28,
            opacity: 0,
            duration: 0.92,
            stagger: 0.11,
            clearProps: 'clipPath,transform,opacity',
          },
          '-=0.52'
        );

      // Subtle scroll-linked parallax inside the section scroller when scrollable
      ScrollTrigger.create({
        trigger: sectionRef.current,
        scroller: sectionRef.current,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.6,
        onUpdate: (self) => {
          const offset = (self.progress - 0.5) * 14;
          gsap.set('.ff-slot-portrait .ff-media', { y: offset * -0.5 });
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [isActive, inView, loading, error, products.length, reducedMotion]);

  const showToast = useCallback((message) => {
    setToast(message);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToast(null), 2800);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  const handleToggleWishlist = useCallback(
    (productId) => {
      const target = products.find((p) => p.id === productId);
      setWishlistIds((prev) => {
        const exists = prev.includes(productId);
        const next = exists ? prev.filter((id) => id !== productId) : [...prev, productId];
        if (target) {
          showToast(exists ? `Removed ${target.name} from wishlist` : `Saved ${target.name} to wishlist`);
        }
        return next;
      });
    },
    [products, showToast]
  );

  const handleAddToCart = useCallback(
    (product, material) => {
      setCartItems((prev) => {
        const key = `${product.id}::${material?.id || 'default'}`;
        const existing = prev.find((item) => item.key === key);
        if (existing) {
          return prev.map((item) =>
            item.key === key ? { ...item, qty: item.qty + 1 } : item
          );
        }
        return [
          ...prev,
          {
            key,
            id: product.id,
            name: product.name,
            material: material?.name || null,
            price: product.price,
            currency: product.currency,
            qty: 1,
            isPlaceholder: product.isPlaceholder,
          },
        ];
      });
      showToast(
        `${product.name}${material ? ` (${material.name})` : ''} added to bag${product.isPlaceholder ? ' · preview' : ''}`
      );
    },
    [showToast]
  );

  const handleOpenQuickView = useCallback((product, triggerEl) => {
    triggerElRef.current = triggerEl || document.activeElement;
    setQuickViewProduct(product);
  }, []);

  const handleCloseQuickView = useCallback(() => {
    setQuickViewProduct(null);
    // Restore keyboard focus cleanly to the card element that opened the drawer
    requestAnimationFrame(() => {
      triggerElRef.current?.focus?.();
    });
  }, []);

  const handleRequestQuote = useCallback(
    (product, material) => {
      setQuickViewProduct(null);
      const summary = `${product.name}${material ? ` — ${material.name} (${material.finish})` : ''}`;
      if (onRequestQuote) {
        onRequestQuote({
          interest: 'Custom Furniture',
          note: `Enquiry regarding ${summary}.`,
          product,
        });
      }
    },
    [onRequestQuote]
  );

  const handleViewProduct = useCallback(
    (product, material) => {
      if (onNavigateProduct) {
        onNavigateProduct(product, material);
      } else {
        setQuickViewProduct(product);
      }
    },
    [onNavigateProduct]
  );

  const totalBagCount = cartItems.reduce((sum, item) => sum + item.qty, 0);

  return (
    <section
      id="s4"
      ref={sectionRef}
      className="sec sec-flow ff-section"
      aria-labelledby="ff-heading"
    >
      <div className="ff-wrap">
        {/* Editorial Introduction */}
        <header className="ff-top">
          <div className="ff-intro">
            <div className="ff-eyebrow-row ff-anim-head">
              <span className="ff-eyebrow-num" aria-hidden="true">03</span>
              <span className="ff-eyebrow">THE COLLECTION</span>
            </div>

            <h2 id="ff-heading" className="ff-heading ff-anim-head">
              Furniture with a point of view.
            </h2>

            <p className="ff-lead ff-anim-head">
              Explore thoughtfully selected pieces that bring form, function and character into everyday spaces.
            </p>
          </div>

          <div className="ff-top-right">
            {(isActive || inView) && (
              <div className="ff-3d-wrap" aria-hidden="true">
                <Suspense fallback={null}>
                  <SculpturalObject3D reducedMotion={reducedMotion} />
                </Suspense>
              </div>
            )}

            <div className="ff-top-actions ff-anim-head">
              {totalBagCount > 0 && (
                <span className="ff-bag-indicator" aria-live="polite">
                  <BagIcon />
                  <span>{totalBagCount} in bag</span>
                </span>
              )}

              <a
                href="#all-furniture"
                className="ff-explore-link"
                onClick={(e) => {
                  e.preventDefault();
                  if (onExploreAll) onExploreAll();
                }}
              >
                <span>Explore All Furniture</span>
                <span className="ff-explore-arrow">
                  <ArrowIcon />
                </span>
              </a>
            </div>
          </div>
        </header>

        <div className="ff-rule ff-anim-rule" aria-hidden="true" />

        {/* Asymmetric 4-Product Exhibition Grid */}
        <ProductGrid
          products={products}
          loading={loading}
          error={error}
          onRetry={() => loadProducts()}
          wishlistIds={wishlistIds}
          onToggleWishlist={handleToggleWishlist}
          onQuickView={handleOpenQuickView}
          onViewDetails={handleViewProduct}
          reducedMotion={reducedMotion}
        />

        {/* Quiet provenance strip */}
        <footer className="ff-foot-note">
          <span className="ff-source-label">
            {dataSource === 'api'
              ? 'Live catalogue pricing & availability'
              : 'Temporary placeholder collection — prices & SKUs connect via VITE_PRODUCTS_API_URL'}
          </span>
          <span className="ff-saved-count">
            {wishlistIds.length > 0 ? `${wishlistIds.length} saved to wishlist` : 'Hover any piece for detail view'}
          </span>
        </footer>
      </div>

      {/* Quick View Side Panel (portaled to document.body to escape #track transform) */}
      {typeof document !== 'undefined' &&
        createPortal(
          <ProductQuickView
            product={quickViewProduct}
            isWished={quickViewProduct ? wishlistIds.includes(quickViewProduct.id) : false}
            onClose={handleCloseQuickView}
            onToggleWishlist={handleToggleWishlist}
            onAddToCart={handleAddToCart}
            onRequestQuote={handleRequestQuote}
            onViewProduct={(prod, mat) => {
              handleCloseQuickView();
              handleRequestQuote(prod, mat);
            }}
            reducedMotion={reducedMotion}
          />,
          document.body
        )}

      {/* Minimal live-region toast notification (portaled to document.body) */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {toast && (
              <motion.div
                className="ff-toast ff-portal-tokens"
                role="status"
                aria-live="polite"
                initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
                animate={reducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
                exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
                transition={{ duration: 0.25 }}
              >
                {toast}
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  );
}
