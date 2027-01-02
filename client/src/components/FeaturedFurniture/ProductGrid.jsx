import React from 'react';
import { FurnitureCard } from './FurnitureCard.jsx';

function GridSkeleton() {
  const slots = ['hero', 'portrait', 'wide', 'editorial'];
  return (
    <div className="ff-grid" aria-busy="true" aria-label="Loading featured furniture">
      {slots.map((slot) => (
        <div key={slot} className={`ff-slot-${slot} ff-skel-card`}>
          <div className="ff-skel-media" />
          <div className="ff-skel-meta">
            <div className="ff-skel-line is-short" />
            <div className="ff-skel-line is-med" />
            <div className="ff-skel-line is-foot" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function ProductGrid({
  products,
  loading,
  error,
  onRetry,
  wishlistIds,
  onToggleWishlist,
  onQuickView,
  onViewDetails,
  reducedMotion,
}) {
  if (loading) {
    return <GridSkeleton />;
  }

  if (error) {
    return (
      <div className="ff-state" role="alert">
        <span className="ff-state-eyebrow">Catalogue Unavailable</span>
        <p className="ff-state-msg">{error}</p>
        <button type="button" className="ff-btn-primary" onClick={onRetry}>
          Try Again
        </button>
      </div>
    );
  }

  if (!products || products.length === 0) {
    return (
      <div className="ff-state">
        <span className="ff-state-eyebrow">The Collection</span>
        <p className="ff-state-msg">No featured pieces are currently published.</p>
      </div>
    );
  }

  return (
    <div className="ff-grid">
      {products.map((product) => (
        <FurnitureCard
          key={product.id}
          product={product}
          isWished={wishlistIds.includes(product.id)}
          onToggleWishlist={onToggleWishlist}
          onQuickView={onQuickView}
          onViewDetails={onViewDetails}
          reducedMotion={reducedMotion}
        />
      ))}
    </div>
  );
}
