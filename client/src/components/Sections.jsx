import React, { useState } from 'react';

const COLLECTIONS = [
  {
    id: 'tables',
    name: 'Sculptural Dining & Desks',
    desc: 'Turned walnut pedestals, travertine inlays, and monolithic dark oak tops built for gathering and work.',
    tag: '01 / Collection',
    img: '/images/walnut-dining.jpg',
  },
  {
    id: 'atelier',
    name: 'Executive & Studio Desks',
    desc: 'Curved stone surfaces paired with warm timber legs and integrated leather-trimmed storage.',
    tag: '02 / Collection',
    img: '/images/atelier-desk.jpg',
  },
  {
    id: 'consoles',
    name: 'Timber Consoles',
    desc: 'Soft-edged ash and oak silhouettes anchored by bold geometric plinths.',
    tag: '03 / Collection',
    img: '/images/oak-console.jpg',
  },
  {
    id: 'custom',
    name: 'Custom & Architectural Pieces',
    desc: 'One-of-a-kind carved stone columns, inlaid coffee tables, and bespoke joinery tailored to your space.',
    tag: '04 / Bespoke',
    img: '/images/desk-column.jpg',
  },
];

const FURNITURE_ITEMS = [
  {
    id: 'f1',
    name: 'Corinthian Monolith Desk',
    category: 'Tables',
    material: 'Charred Oak & Carved Stone',
    price: 'Enquire for Quote',
    custom: true,
    img: '/images/desk-column.jpg',
  },
  {
    id: 'f2',
    name: 'Atelier Curved Desk',
    category: 'Tables',
    material: 'Travertine & Smoked Walnut',
    price: 'Enquire for Quote',
    custom: true,
    img: '/images/atelier-desk.jpg',
  },
  {
    id: 'f3',
    name: 'Turned Ash Console',
    category: 'Cabinets',
    material: 'Brushed Natural Ash',
    price: 'Enquire for Quote',
    custom: true,
    img: '/images/oak-console.jpg',
  },
  {
    id: 'f4',
    name: 'Indigo Relief Coffee Table',
    category: 'Tables',
    material: 'Stained Timber & Carved Inlay',
    price: 'Enquire for Quote',
    custom: true,
    img: '/images/carved-coffee.jpg',
  },
  {
    id: 'f5',
    name: 'Sora Travertine Island',
    category: 'Tables',
    material: 'Honed Travertine & Walnut',
    price: 'Enquire for Quote',
    custom: true,
    img: '/images/travertine-detail.jpg',
  },
  {
    id: 'f6',
    name: 'Spindle Walnut Dining Table',
    category: 'Tables',
    material: 'Solid Turned Walnut',
    price: 'Enquire for Quote',
    custom: true,
    img: '/images/walnut-dining.jpg',
  },
];

const CATEGORIES = ['All', 'Tables', 'Cabinets'];

const PROJECTS = [
  {
    id: 'p1',
    title: 'The Walnut Pavilion',
    category: 'Residential Interior',
    scope: 'Full Space Planning & Custom Dining Table',
    desc: 'A quiet timber-beamed dining hall anchored by a solid turned walnut table and pleated pendant lighting.',
    materials: 'Solid Walnut, Limewash Plaster, Woven Linen',
    img: '/images/walnut-dining.jpg',
  },
  {
    id: 'p2',
    title: 'Atelier Studio Suite',
    category: 'Commercial Studio',
    scope: 'Bespoke Curved Desk & Shelving System',
    desc: 'An architectural workspace centered around a travertine-and-walnut island desk with blackened steel millwork.',
    materials: 'Honed Travertine, Smoked Walnut, Blackened Steel',
    img: '/images/atelier-desk.jpg',
  },
  {
    id: 'p3',
    title: 'Monolith Study',
    category: 'Residential Interior',
    scope: 'Custom Architectural Desk & Lighting',
    desc: 'A sculptural study pairing a dark timber slab with a hand-carved classical stone column base.',
    materials: 'Charred Oak, Carved Limestone, Brushed Nickel',
    img: '/images/desk-column.jpg',
  },
];

const SERVICES = [
  {
    num: '01',
    title: 'Residential Interior Design',
    desc: 'End-to-end spatial planning, material palettes, and furniture curation for homes and apartments.',
  },
  {
    num: '02',
    title: 'Commercial Interior Design',
    desc: 'Thoughtful environments for studios, hospitality, and retail spaces that prioritize calm and function.',
  },
  {
    num: '03',
    title: 'Custom Furniture',
    desc: 'Bespoke tables, desks, consoles, and cabinetry crafted to exact dimensions and finish preferences.',
  },
  {
    num: '04',
    title: 'Space Planning & Consultation',
    desc: 'Layout optimization, lighting placement, and piece-by-piece guidance for furnishing new spaces.',
  },
];

const PROBLEM_STATEMENTS = [
  {
    num: '01 / Proportion',
    title: 'Standard sizes rarely fit real rooms.',
    desc: 'Mass-produced furniture leaves awkward dead corners, crowds walkways, or overwhelms natural light and architectural lines.',
  },
  {
    num: '02 / Longevity',
    title: 'Synthetic veneers age poorly.',
    desc: 'Fast-furniture laminates chip and warp within a few seasons, lacking the tactile warmth of solid walnut, oak, and honed stone.',
  },
  {
    num: '03 / Cohesion',
    title: 'Fragmented sourcing creates visual noise.',
    desc: 'Mixing pieces from unrelated vendors makes matching timber tones, stone veining, and lighting warmth pure guesswork.',
  },
  {
    num: '04 / Clarity',
    title: 'No reliable preview before you commit.',
    desc: 'Buying from isolated catalog shots makes it difficult to judge scale, circulation, and mood until the piece arrives.',
  },
];

export function ProblemStatementsSection({ onExploreCollections, onEnquire }) {
  return (
    <section id="s2" className="sec sec-flow">
      <div className="ed-wrap">
        <div className="ed-header ed-header-row">
          <div>
            <span className="ed-eyebrow">Problem Statements</span>
            <h2 className="ed-title">Why off-the-shelf furniture falls short.</h2>
          </div>
          <button
            type="button"
            className="srv-cta"
            onClick={onExploreCollections}
          >
            <span>See Our Approach</span>
            <span aria-hidden="true">→</span>
          </button>
        </div>

        <div className="prob-grid">
          {PROBLEM_STATEMENTS.map((item) => (
            <article key={item.num} className="prob-card">
              <span className="prob-num">{item.num}</span>
              <h3 className="prob-title">{item.title}</h3>
              <p className="prob-desc">{item.desc}</p>
            </article>
          ))}
        </div>

        <div className="prob-foot">
          <span>Designed around your floor plan—every piece proportioned, finished, and previewed in context.</span>
          <button
            type="button"
            className="ed-link"
            onClick={() => onEnquire('Custom Furniture')}
          >
            <span>Discuss Your Space</span>
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>
    </section>
  );
}

export function CollectionsSection({ onExploreFurniture, onEnquire }) {
  return (
    <section id="s3" className="sec sec-flow">
      <div className="ed-wrap">
        <div className="ed-header">
          <span className="ed-eyebrow">Featured Collections</span>
          <h2 className="ed-title">Furniture shaped by quiet proportion.</h2>
        </div>
        <div className="col-grid">
          {COLLECTIONS.map((col, i) => (
            <article key={col.id} className={`col-card ${i === 0 ? 'is-wide' : ''}`}>
              <div className="col-media">
                <img src={col.img} alt={col.name} loading="lazy" />
              </div>
              <div className="col-body">
                <span className="col-tag">{col.tag}</span>
                <h3 className="col-name">{col.name}</h3>
                <p className="col-desc">{col.desc}</p>
                <button
                  type="button"
                  className="ed-link"
                  onClick={col.id === 'custom' ? () => onEnquire('Custom Furniture') : onExploreFurniture}
                >
                  <span>{col.id === 'custom' ? 'Request Custom Quote' : 'Explore Collection'}</span>
                  <span aria-hidden="true">→</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FurnitureSection({ onEnquire }) {
  const [activeCat, setActiveCat] = useState('All');
  const [wishlist, setWishlist] = useState([]);

  const filtered =
    activeCat === 'All'
      ? FURNITURE_ITEMS
      : FURNITURE_ITEMS.filter((item) => item.category === activeCat);

  const toggleWish = (id) => {
    setWishlist((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  return (
    <section id="s4" className="sec sec-flow">
      <div className="ed-wrap">
        <div className="ed-header ed-header-row">
          <div>
            <span className="ed-eyebrow">Featured Furniture</span>
            <h2 className="ed-title">Curated pieces &amp; bespoke forms.</h2>
          </div>
          <div className="cat-bar" role="tablist" aria-label="Furniture categories">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={activeCat === cat}
                className={`cat-pill ${activeCat === cat ? 'is-active' : ''}`}
                onClick={() => setActiveCat(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="prod-grid">
          {filtered.map((item) => {
            const wished = wishlist.includes(item.id);
            return (
              <article key={item.id} className="prod-card">
                <div className="prod-media">
                  <img src={item.img} alt={item.name} loading="lazy" />
                  <button
                    type="button"
                    className={`wish-btn ${wished ? 'is-wished' : ''}`}
                    aria-label={wished ? `Remove ${item.name} from wishlist` : `Save ${item.name} to wishlist`}
                    onClick={() => toggleWish(item.id)}
                  >
                    {wished ? '♥' : '♡'}
                  </button>
                </div>
                <div className="prod-info">
                  <span className="prod-cat">{item.category}</span>
                  <h3 className="prod-name">{item.name}</h3>
                  <p className="prod-mat">{item.material}</p>
                  <div className="prod-foot">
                    <span className="prod-price">{item.price}</span>
                    <button
                      type="button"
                      className="ed-link"
                      onClick={() => onEnquire('Custom Furniture')}
                    >
                      <span>Enquire</span>
                      <span aria-hidden="true">→</span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function ProjectsSection({ onEnquire }) {
  const [selected, setSelected] = useState(null);

  return (
    <section id="s5" className="sec sec-flow">
      <div className="ed-wrap">
        <div className="ed-header">
          <span className="ed-eyebrow">Interior Design Showcase</span>
          <h2 className="ed-title">Selected spaces &amp; interiors.</h2>
        </div>

        <div className="proj-grid">
          {PROJECTS.map((proj, i) => (
            <article key={proj.id} className="proj-card">
              <div className="proj-media">
                <img src={proj.img} alt={proj.title} loading="lazy" />
              </div>
              <div className="proj-meta">
                <span>0{i + 1}</span>
                <span>{proj.category}</span>
              </div>
              <h3 className="proj-title">{proj.title}</h3>
              <p className="proj-desc">{proj.desc}</p>
              <div className="proj-actions">
                <button type="button" className="ed-link" onClick={() => setSelected(proj)}>
                  <span>View Project Brief</span>
                  <span aria-hidden="true">→</span>
                </button>
              </div>
            </article>
          ))}
        </div>

        {selected && (
          <div className="proj-detail">
            <div className="proj-detail-head">
              <div>
                <span className="ed-eyebrow">{selected.category}</span>
                <h3 className="proj-detail-title">{selected.title}</h3>
              </div>
              <button
                type="button"
                className="ed-link"
                onClick={() => setSelected(null)}
              >
                Close ×
              </button>
            </div>
            <p className="proj-detail-copy">
              <strong>Scope:</strong> {selected.scope} &nbsp;·&nbsp; <strong>Materials:</strong> {selected.materials}
            </p>
            <button
              type="button"
              className="ed-link"
              onClick={() => {
                setSelected(null);
                onEnquire('Residential Interior Design');
              }}
            >
              <span>Enquire About a Similar Space</span>
              <span aria-hidden="true">→</span>
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

export function ServicesSection({ onEnquire }) {
  return (
    <section id="s6" className="sec sec-flow">
      <div className="ed-wrap">
        <div className="ed-header ed-header-row">
          <div>
            <span className="ed-eyebrow">Studio Services</span>
            <h2 className="ed-title">From spatial planning to bespoke pieces.</h2>
          </div>
          <button
            type="button"
            className="srv-cta"
            onClick={() => onEnquire('Residential Interior Design')}
          >
            <span>Book Consultation</span>
            <span aria-hidden="true">→</span>
          </button>
        </div>

        <div className="srv-split">
          <div className="srv-list">
            {SERVICES.map((srv) => (
              <div key={srv.num} className="srv-row">
                <span className="srv-num">{srv.num}</span>
                <h3 className="srv-name">{srv.title}</h3>
                <p className="srv-desc">{srv.desc}</p>
                <button
                  type="button"
                  className="ed-link"
                  onClick={() => onEnquire(srv.title.includes('Custom') ? 'Custom Furniture' : 'Residential Interior Design')}
                >
                  <span>Enquire</span>
                  <span aria-hidden="true">→</span>
                </button>
              </div>
            ))}
          </div>
          <div className="srv-media">
            <img src="/images/travertine-detail.jpg" alt="Havora Studio bespoke travertine and walnut craftsmanship" loading="lazy" />
          </div>
        </div>
      </div>
    </section>
  );
}

export function FooterSection({ onNavigate, onEnquire }) {
  const [email, setEmail] = useState('');
  const [subMsg, setSubMsg] = useState('');

  const handleNewsletter = (e) => {
    e.preventDefault();
    if (!email.trim() || !/\S+@\S+\.\S+/.test(email)) {
      setSubMsg('Please enter a valid email address.');
      return;
    }
    setSubMsg('Subscribed to Havora Studio updates.');
    setEmail('');
  };

  return (
    <section id="s9" className="sec sec-flow">
      <div className="ed-wrap foot-wrap">
        <div className="foot-top">
          <div className="foot-brand">
            <img className="foot-thumb" src="/images/walnut-dining.jpg" alt="Havora Studio walnut dining table" loading="lazy" />
            <div>
              <span className="ed-eyebrow">Havora Studio</span>
              <h2 className="ed-title">Interior design &amp; bespoke furniture.</h2>
              <p className="foot-note">
                Local interior design services &amp; furniture delivery across India (configured per piece).
              </p>
            </div>
          </div>

          <form className="foot-news" onSubmit={handleNewsletter} noValidate>
            <label htmlFor="foot-email" className="ed-eyebrow">Newsletter</label>
            <div className="foot-news-row">
              <input
                id="foot-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
              />
              <button type="submit">Subscribe</button>
            </div>
            {subMsg && <p className="foot-news-msg">{subMsg}</p>}
          </form>
        </div>

        <div className="foot-cols">
          <div className="foot-col">
            <h4>Navigation</h4>
            <a href="#" onClick={(e) => { e.preventDefault(); onNavigate(0); }}>Home</a>
            <a href="#" onClick={(e) => { e.preventDefault(); onNavigate(2); }}>Problems</a>
            <a href="#" onClick={(e) => { e.preventDefault(); onNavigate(3); }}>Collections</a>
            <a href="#" onClick={(e) => { e.preventDefault(); onNavigate(4); }}>Furniture</a>
            <a href="#" onClick={(e) => { e.preventDefault(); onNavigate(5); }}>Interior Projects</a>
            <a href="#" onClick={(e) => { e.preventDefault(); onNavigate(6); }}>Services</a>
          </div>
          <div className="foot-col">
            <h4>Categories</h4>
            <a href="#" onClick={(e) => { e.preventDefault(); onNavigate(4); }}>Tables &amp; Desks</a>
            <a href="#" onClick={(e) => { e.preventDefault(); onNavigate(4); }}>Consoles &amp; Cabinets</a>
            <a href="#" onClick={(e) => { e.preventDefault(); onNavigate(7); }}>Lighting</a>
            <a href="#" onClick={(e) => { e.preventDefault(); onEnquire('Custom Furniture'); }}>Custom Furniture</a>
          </div>
          <div className="foot-col">
            <h4>Contact</h4>
            <a href="#" onClick={(e) => { e.preventDefault(); onEnquire('Residential Interior Design'); }}>Project Enquiry</a>
            <a href="#" onClick={(e) => { e.preventDefault(); onEnquire('Custom Furniture'); }}>WhatsApp Studio</a>
            <span>hello@havorastudio.com</span>
            <span>Studio Address (Placeholder)</span>
          </div>
          <div className="foot-col">
            <h4>Policies</h4>
            <a href="#" onClick={(e) => e.preventDefault()}>Privacy Policy</a>
            <a href="#" onClick={(e) => e.preventDefault()}>Terms &amp; Conditions</a>
            <a href="#" onClick={(e) => e.preventDefault()}>Shipping Policy</a>
            <a href="#" onClick={(e) => e.preventDefault()}>Return Policy</a>
          </div>
        </div>

        <div className="foot-bottom">
          <span>© {new Date().getFullYear()} Havora Studio. All rights reserved.</span>
          <div className="foot-socs">
            <a href="#" onClick={(e) => e.preventDefault()}>Instagram</a>
            <a href="#" onClick={(e) => e.preventDefault()}>Twitter</a>
            <a href="#" onClick={(e) => e.preventDefault()}>Facebook</a>
          </div>
        </div>
      </div>
    </section>
  );
}
