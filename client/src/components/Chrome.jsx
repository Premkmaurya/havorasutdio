import React, { useEffect, useState } from 'react';
import { IMG_URLS } from '../constants.js';

export function Chrome({ introHide = false, onOpenMenu, onNavigate }) {
  const cls = introHide ? 'intro-hide' : '';
  return (
    <>
      <a
        className={`logo ${cls}`}
        href="#"
        aria-label="Havora Studio Home"
        onClick={(e) => {
          e.preventDefault();
          if (onNavigate) onNavigate(0);
        }}
      >
        <svg viewBox="0 0 24 22" fill="none">
          <path d="M12 0 24 10H0Z M12 9 24 19H0Z" fill="#21170F" />
        </svg>
      </a>

      <button
        type="button"
        className={`menu-btn ${cls}`}
        aria-label="Open menu"
        onClick={onOpenMenu}
      >
        <svg viewBox="0 0 24 18" fill="none">
          <line x1="0" y1="2" x2="24" y2="2" stroke="#21170F" strokeWidth="1.8" />
          <line x1="0" y1="9" x2="24" y2="9" stroke="#21170F" strokeWidth="1.8" />
          <line x1="0" y1="16" x2="24" y2="16" stroke="#21170F" strokeWidth="1.8" />
        </svg>
      </button>
    </>
  );
}

const MENU_ITEMS = [
  { num: 1, label: 'HAVORA', idx: 0 },
  { num: 2, label: 'SOCIAL PROOF', idx: 1 },
  { num: 3, label: 'PROBLEMS', idx: 2 },
  { num: 4, label: 'COLLECTIONS', idx: 3 },
  { num: 5, label: 'FURNITURE', idx: 4 },
  { num: 6, label: 'PROJECTS', idx: 5 },
  { num: 7, label: 'SERVICES', idx: 6 },
  { num: 8, label: 'CRAFT & SPECS', idx: 7 },
  { num: 9, label: 'PREORDER', idx: 8 },
  { num: 10, label: 'CONTACT', idx: 9 },
];

export function NavOverlay({ open, activeIdx, onClose, onSelect }) {
  const [timeStr, setTimeStr] = useState('');

  useEffect(() => {
    const update = () => {
      const now = new Date();
      setTimeStr(
        now.toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        })
      );
    };
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div
      className={`nav-ov ${open ? 'is-open' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-hidden={!open}
      aria-label="Site navigation"
    >
      <div className="nav-ov-inner">
        {/* Desktop left panel: exploded 'c' lamp */}
        <div className="nav-ov-left" aria-hidden="true">
          <div className="nav-ov-cord" />
          <img className="nav-ov-exploded" src={IMG_URLS.c} alt="" />
        </div>

        {/* Portrait top bar */}
        <div className="nav-ov-port-head">
          <a
            className="nav-ov-port-logo"
            href="#"
            aria-label="Havora Studio Home"
            onClick={(e) => {
              e.preventDefault();
              onSelect(0);
            }}
          >
            <svg viewBox="0 0 24 22" fill="none">
              <path d="M12 0 24 10H0Z M12 9 24 19H0Z" fill="#21170F" />
            </svg>
          </a>
          <button
            type="button"
            className="nav-ov-close"
            aria-label="Close menu"
            onClick={onClose}
          >
            <svg viewBox="0 0 32 32" fill="none">
              <line x1="3" y1="3" x2="29" y2="29" stroke="#21170F" strokeWidth="1.8" />
              <line x1="29" y1="3" x2="3" y2="29" stroke="#21170F" strokeWidth="1.8" />
            </svg>
          </button>
        </div>

        <div className="nav-ov-vline" aria-hidden="true" />

        {/* Right panel: numbered items + close + footer */}
        <div className="nav-ov-right">
          <button
            type="button"
            className="nav-ov-close nav-ov-close-desk"
            aria-label="Close menu"
            onClick={onClose}
          >
            <svg viewBox="0 0 36 36" fill="none">
              <line x1="3" y1="3" x2="33" y2="33" stroke="#21170F" strokeWidth="1.8" />
              <line x1="33" y1="3" x2="3" y2="33" stroke="#21170F" strokeWidth="1.8" />
            </svg>
          </button>

          <nav className="nav-ov-list" aria-label="Sections">
            {MENU_ITEMS.map((item) => {
              const isActive = activeIdx === item.idx;
              return (
                <a
                  key={item.num}
                  href="#"
                  className={`nav-ov-item ${isActive ? 'is-active' : ''}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onSelect(item.idx);
                  }}
                >
                  <span className="nav-ov-num">{item.num}</span>
                  <span className="nav-ov-label">{item.label}</span>
                </a>
              );
            })}
          </nav>

          <div className="nav-ov-foot">
            <div className="nav-ov-socials">
              <a href="#" onClick={(e) => e.preventDefault()}>Instagram</a>
              <a href="#" onClick={(e) => e.preventDefault()}>Twitter</a>
              <a href="#" onClick={(e) => e.preventDefault()}>Facebook</a>
            </div>
            <div className="nav-ov-studio">
              <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <circle cx="8" cy="8" r="6.5" stroke="#21170F" strokeWidth="1.2" />
                <ellipse cx="8" cy="8" rx="3" ry="6.5" stroke="#21170F" strokeWidth="1.2" />
                <line x1="1.5" y1="8" x2="14.5" y2="8" stroke="#21170F" strokeWidth="1.2" />
              </svg>
              <span>Havora Studio {timeStr}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
