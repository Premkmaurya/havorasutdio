import React from 'react';

export function LineArtLamp({ id }) {
  return (
    <div id={id} className="line-art">
      <svg viewBox="0 0 306 300" fill="none" stroke="#21170F" strokeLinecap="round" strokeLinejoin="round">
        <line x1="151" y1="-1" x2="151" y2="88" />
        <line x1="155" y1="-1" x2="155" y2="88" />
        <path d="M145 88 h16 l2 12 h-20 Z" />
        <path d="M6 262 C 6 170, 70 100, 153 100 C 236 100, 300 170, 300 262" />
        <ellipse cx="153" cy="264" rx="149" ry="30" />
        <ellipse cx="153" cy="268" rx="138" ry="24" />
      </svg>
    </div>
  );
}

export function PreorderButton({ id, onClick }) {
  return (
    <a
      id={id}
      className="btn"
      href="#"
      onClick={(e) => {
        e.preventDefault();
        if (onClick) onClick();
      }}
    >
      <span>Preorder</span>
      <svg viewBox="0 0 16 16" fill="none">
        <path d="M2 8h11M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </a>
  );
}
