import { useEffect, useRef, useState } from 'react';
import NDISRegistration from './NDISRegistration';

const FacebookIcon = () => (
  <svg viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/></svg>
);
const InstagramIcon = () => (
  <svg viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
);


const SocialIcons = ({ className = '' }: { className?: string }) => (
  <div className={`top-bar-socials ${className}`}>
    <a href="https://www.facebook.com/reggiesconsultingservices" aria-label="Facebook" target="_blank" rel="noopener noreferrer"><FacebookIcon /></a>
    <a href="https://www.instagram.com/reggiesconsultingservices" aria-label="Instagram" target="_blank" rel="noopener noreferrer"><InstagramIcon /></a>
  </div>
);

function useScrollAnimation() {
  useEffect(() => {
    const els = document.querySelectorAll('.fade-up');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    els.forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

function useCountUp() {
  const triggered = useRef(false);
  useEffect(() => {
    const statsGrid = document.querySelector('.stats-grid');
    if (!statsGrid) return;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !triggered.current) {
          triggered.current = true;
          document.querySelectorAll<HTMLElement>('.stat-number').forEach(el => {
            const target = parseInt(el.getAttribute('data-target') || '0');
            const suffix = el.getAttribute('data-suffix') || '';
            const prefix = el.getAttribute('data-prefix') || '';
            if (target === 0) { el.textContent = prefix + '0' + suffix; return; }
            const duration = 1800;
            const start = Date.now();
            function update() {
              const elapsed = Date.now() - start;
              const progress = Math.min(elapsed / duration, 1);
              const eased = 1 - Math.pow(1 - progress, 3);
              el.textContent = prefix + Math.round(eased * target) + suffix;
              if (progress < 1) requestAnimationFrame(update);
            }
            requestAnimationFrame(update);
          });
        }
      });
    }, { threshold: 0.5 });
    observer.observe(statsGrid);
    return () => observer.disconnect();
  }, []);
}

function useNavbarScroll() {
  useEffect(() => {
    const navbar = document.getElementById('navbar');
    const onScroll = () => {
      if (!navbar) return;
      navbar.classList.toggle('scrolled', window.scrollY > 10);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
}

function smoothScrollTo(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const offset = 110;
  const top = el.getBoundingClientRect().top + window.scrollY - offset;
  window.scrollTo({ top, behavior: 'smooth' });
}

function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('sending');
    const form = e.currentTarget;
    const data = new FormData(form);
    try {
      const res = await fetch('https://api.web3forms.com/submit', { method: 'POST', body: data });
      const result = await res.json();
      if (result.success) { setStatus('success'); form.reset(); }
      else setStatus('error');
    } catch { setStatus('error'); }
  }

  return (
    <form onSubmit={handleSubmit}>
      <input type="hidden" name="access_key" value="918f9ca7-e9d6-452b-8bcb-7bdb6e0ec862" />
      <input type="hidden" name="subject" value="New Enquiry — Reggie's Consulting Services" />
      <input type="hidden" name="redirect" value="false" />
      <div className="form-group">
        <input type="text" name="name" placeholder="Full Name" required />
      </div>
      <div className="form-group">
        <input type="email" name="email" placeholder="Email Address" required />
      </div>
      <div className="form-group">
        <input type="tel" name="phone" placeholder="Phone Number" />
      </div>
      <div className="form-group">
        <select name="service" required defaultValue="">
          <option value="" disabled>How can we help?</option>
          <option value="NDIS Registration">NDIS Registration</option>
          <option value="Audit Preparation">Audit Preparation</option>
          <option value="Policy Development">Policy Development</option>
          <option value="SIL Compliance">SIL Compliance</option>
          <option value="ISO Standards">ISO Standards</option>
          <option value="Other">Other</option>
        </select>
      </div>
      <button type="submit" className="btn-submit" disabled={status === 'sending' || status === 'success'}>
        {status === 'sending' ? 'Sending...' : status === 'success' ? 'Sent!' : 'Send Enquiry'}
      </button>
      {status === 'success' && <div className="form-success">Thanks! We'll be in touch within 1 business day.</div>}
      {status === 'error' && <div className="form-error">Something went wrong. Please try again or email us directly.</div>}
    </form>
  );
}

const services = [
  {
    icon: <svg viewBox="0 0 24 24"><path d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"/></svg>,
    name: 'NDIS Provider Registration',
    desc: 'Get registered the right way, first time.',
    page: 'ndis-registration' as const,
  },
  {
    icon: <svg viewBox="0 0 24 24"><path d="M4 4h16v2a2 2 0 01-2 2H6a2 2 0 01-2-2V4z"/><path d="M4 6v12a2 2 0 002 2h12a2 2 0 002-2V6"/><path d="M9 12l2 2 4-4"/></svg>,
    name: 'NDIS Registration Renewals',
    desc: 'Keep your registration current and compliant.',
    page: null,
  },
  {
    icon: <svg viewBox="0 0 24 24"><path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/><path d="M9 14l2 2 4-4"/></svg>,
    name: 'NDIS Mid-Term Audit',
    desc: 'Stay compliant between your certification audits.',
    page: null,
  },
  {
    icon: <svg viewBox="0 0 24 24"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 013 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>,
    name: 'NDIS Service Scope Upgrade',
    desc: 'Expand the supports your business is registered to deliver.',
    page: null,
  },
  {
    icon: <svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>,
    name: 'NDIS Internal Audits',
    desc: 'Identify gaps before your external auditor does.',
    page: null,
  },
  {
    icon: <svg viewBox="0 0 24 24"><path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z"/></svg>,
    name: 'NDIS Business Consulting',
    desc: 'Strategic guidance to grow your NDIS business.',
    page: null,
  },
  {
    icon: <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z"/></svg>,
    name: 'NDIS Digital Presence',
    desc: 'Get found online by participants and referrers.',
    page: null,
  },
  {
    icon: <svg viewBox="0 0 24 24"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/></svg>,
    name: 'NDIS Connect with Participants',
    desc: 'Build referral pathways and fill your service capacity.',
    page: null,
  },
  {
    icon: <svg viewBox="0 0 24 24"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>,
    name: 'SIL Property Compliance',
    desc: 'Tenancy setup, structuring, and SIL compliance.',
    page: null,
  },
];

const processSteps = [
  {
    n: 1,
    title: 'Prepare & Setup',
    desc: 'We help you set up your business structure and prepare all essential policies and procedures aligned to NDIS Practice Standards.',
    bullets: ['Business Structure & ABN Guidance', 'NDIS Policies & Procedures', 'Operational Systems in Place', 'Core Modules Included'],
  },
  {
    n: 2,
    title: 'Create Your Provider Account',
    desc: 'We assist you to create your NDIS Provider Portal account and complete your organisation profile correctly.',
    bullets: ['Provider Portal Setup', 'Organisation Details', 'Service & Contact Information', 'Accurate & Compliant Profile'],
  },
  {
    n: 3,
    title: 'Complete Your Registration Application',
    desc: 'We complete and submit your registration application on the NDIS Quality and Safeguards Commission portal.',
    bullets: ['Application Form (A1)', 'Supporting Documents', 'Declarations & Disclosures', 'Submit with Confidence'],
  },
  {
    n: 4,
    title: 'NDIS Quality & Safeguards Assessment',
    desc: 'We prepare you for the assessment and audit process to ensure you meet NDIS requirements.',
    bullets: ['Audit-Ready Documentation', 'NDIS Practice Standards Aligned', 'Mock Audit Support', 'Be Fully Prepared'],
  },
  {
    n: 5,
    title: 'Get Approved & Go Live',
    desc: "Once approved, you'll become an NDIS Registered Provider and be ready to deliver supports and grow your business.",
    bullets: ['Receive Registration', 'Add Services & Supports', 'Start Servicing Participants', 'Ongoing Support Available'],
  },
];

const whyReasons = [
  { title: 'Registered NDIS Provider', desc: "We practice what we preach — we're a registered provider ourselves." },
  { title: 'Experienced Senior Consultants', desc: 'Work directly with experienced consultants who know the NDIS inside-out.' },
  { title: 'Audit-Ready Systems', desc: 'Every document we produce is aligned to NDIS Practice Standards.' },
  { title: 'Fast & Stress-Free', desc: 'We handle the complexity so you can focus on building your business.' },
  { title: 'High Intensity & Therapeutic Support', desc: 'Specialists in high-intensity and therapeutic support registration.' },
  { title: 'Ongoing Support After Approval', desc: "We don't disappear after registration — we stay with you as you grow." },
  { title: 'Start Servicing Participants Faster', desc: 'Our streamlined process gets you approved and operating quickly.' },
  { title: 'Scale From the Ground Up', desc: 'We help you grow from first registration to a fully scaled NDIS business.' },
  { title: '$0 Hidden Fees', desc: 'Transparent, flat-rate pricing. No surprises.' },
];

const testimonials = [
  {
    quote: "We went from having no policies to becoming fully registered within 4 months. Reggie's Consulting guided us through every step.",
    name: 'Sarah M.',
    role: 'Melbourne VIC',
  },
  {
    quote: "The audit preparation support was incredible. Every document was exactly what the assessor needed — we passed without a single non-conformance.",
    name: 'James T.',
    role: 'Care Provider, Victoria',
  },
  {
    quote: "I had no idea where to start with NDIS registration. Reggie's made the entire process straightforward and stress-free. Highly recommend.",
    name: 'Priya K.',
    role: 'SIL Provider, VIC',
  },
];

export default function App() {
  const [page, setPage] = useState<'home' | 'ndis-registration'>('home');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  if (page === 'ndis-registration') {
    return <NDISRegistration onBack={() => setPage('home')} />;
  }

  // eslint-disable-next-line react-hooks/rules-of-hooks
  useScrollAnimation();
  // eslint-disable-next-line react-hooks/rules-of-hooks
  useCountUp();
  // eslint-disable-next-line react-hooks/rules-of-hooks
  useNavbarScroll();

  function handleNavLink(id: string) {
    setMobileNavOpen(false);
    if (id === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      smoothScrollTo(id);
    }
  }

  return (
    <>
      {/* TOP BAR */}
      <div className="top-bar">
        <div className="top-bar-inner">
          <div className="top-bar-contact">
            <a href="tel:0452640442">📞 0452 640 442</a>
            <span className="separator">|</span>
            <a href="mailto:contact@reggiesconsultingservices.com">✉ contact@reggiesconsultingservices.com</a>
          </div>
          <SocialIcons />
        </div>
      </div>

      {/* NAVIGATION */}
      <header>
        <nav className="navbar" id="navbar">
          <div className="navbar-inner">
            <a href="#" className="nav-logo" onClick={e => { e.preventDefault(); handleNavLink('top'); }}>
              <img src="/RegieLogo.png" alt="Reggie's Consulting Services" className="nav-logo-img" />
            </a>
            <ul className="nav-links">
              <li><a href="#" onClick={e => { e.preventDefault(); handleNavLink('top'); }}>Home</a></li>
              <li><a href="#services" onClick={e => { e.preventDefault(); handleNavLink('services'); }}>Services</a></li>
              <li><a href="#about" onClick={e => { e.preventDefault(); handleNavLink('about'); }}>About</a></li>
              <li><a href="#contact" onClick={e => { e.preventDefault(); handleNavLink('contact'); }}>Contact</a></li>
              <li><a href="#contact" className="nav-cta" onClick={e => { e.preventDefault(); handleNavLink('contact'); }}>Book a Free Call</a></li>
            </ul>
            <button
              className={`hamburger${mobileNavOpen ? ' open' : ''}`}
              onClick={() => setMobileNavOpen(v => !v)}
              aria-label="Toggle menu"
              aria-expanded={mobileNavOpen}
            >
              <span /><span /><span />
            </button>
          </div>
          <div className={`mobile-nav${mobileNavOpen ? ' open' : ''}`}>
            <ul>
              <li><a href="#" onClick={e => { e.preventDefault(); handleNavLink('top'); }}>Home</a></li>
              <li><a href="#services" onClick={e => { e.preventDefault(); handleNavLink('services'); }}>Services</a></li>
              <li><a href="#packages" onClick={e => { e.preventDefault(); handleNavLink('packages'); }}>Packages</a></li>
              <li><a href="#about" onClick={e => { e.preventDefault(); handleNavLink('about'); }}>About</a></li>
              <li><a href="#contact" onClick={e => { e.preventDefault(); handleNavLink('contact'); }}>Contact</a></li>
            </ul>
            <div className="mobile-nav-cta">
              <a href="#contact" onClick={e => { e.preventDefault(); handleNavLink('contact'); }}>Book a Free Call</a>
            </div>
          </div>
        </nav>
      </header>

      {/* HERO */}
      <section className="hero" id="contact">
        <div className="hero-inner">
          <div className="hero-content fade-up">
            <span className="hero-eyebrow">Australia's Trusted NDIS Consulting Partner</span>
            <h1>Start Your Own NDIS Business <em>in 24 Hours</em></h1>
            <p className="hero-sub">
              Expert guidance for NDIS registration, compliance, audits, and policy — so you can focus on delivering outstanding care.
            </p>
            <div className="hero-badges">
              <span className="hero-badge"><span className="badge-check">✓</span> NDIS Provider Registration</span>
              <span className="hero-badge"><span className="badge-check">✓</span> SIL Compliance Support</span>
              <span className="hero-badge"><span className="badge-check">✓</span> ISO Certification Ready</span>
              <span className="hero-badge hero-badge-gold">🏅 100% Compliant — Audit Ready from Day One</span>
            </div>
            <p className="hero-micro">Work with Plan-Managed &amp; Self-Managed Participants. Get approved for 2 funding categories immediately.</p>
            <div className="hero-ctas">
              <a href="#contact" className="btn-primary" onClick={e => { e.preventDefault(); handleNavLink('contact'); }}>
                Book a Free Consultation
              </a>
              <a href="#packages" className="btn-secondary" onClick={e => { e.preventDefault(); handleNavLink('packages'); }}>
                View Our Packages
              </a>
            </div>
          </div>

          <div className="hero-card fade-up" style={{ transitionDelay: '0.2s' }}>
            <h3>Get In Touch</h3>
            <ContactForm />
          </div>
        </div>
      </section>

      {/* TRUST STRIP */}
      <section className="trust-strip">
        <div className="trust-strip-inner">
          <p className="trust-label fade-up">Trusted by NDIS providers across Victoria and Australia</p>
          <div className="stats-grid">
            {[
              { target: 400, suffix: '+', label: 'Providers Helped to Become Registered', delay: '0.1s' },
              { target: 98, suffix: '%', label: 'Audit Success Rate', delay: '0.2s' },
              { target: 6, suffix: '+', label: 'Years Experience', delay: '0.3s' },
              { target: 0, prefix: '$', label: 'Hidden Fees', delay: '0.4s' },
            ].map((s, i) => (
              <div className="stat-item fade-up" style={{ transitionDelay: s.delay }} key={i}>
                <span
                  className="stat-number"
                  data-target={s.target}
                  data-suffix={s.suffix || ''}
                  data-prefix={s.prefix || ''}
                >
                  {s.prefix || ''}{s.target}{s.suffix || ''}
                </span>
                <span className="stat-label">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="services" id="services">
        <div className="section-inner">
          <div className="section-header fade-up">
            <span className="eyebrow">What We Do</span>
            <h2>End-to-End NDIS &amp; Care Business Support</h2>
            <p>From first registration to ongoing compliance — we're with you every step of the way.</p>
          </div>
          <div className="services-grid">
            {services.map((svc, i) => (
              <div
                className="service-card fade-up"
                style={{ transitionDelay: `${(i % 3) * 0.1 + 0.1}s` }}
                key={i}
              >
                <div className="service-icon">{svc.icon}</div>
                <h3>{svc.name}</h3>
                <p>{svc.desc}</p>
                {svc.page === 'ndis-registration' ? (
                  <a href="#" className="service-link" onClick={e => { e.preventDefault(); setPage('ndis-registration'); }}>
                    Learn More →
                  </a>
                ) : (
                  <a href="#contact" className="service-link" onClick={e => { e.preventDefault(); handleNavLink('contact'); }}>
                    Learn More →
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PACKAGES */}
      <section className="packages" id="packages">
        <div className="section-inner">
          <div className="section-header fade-up">
            <span className="eyebrow">Transparent Pricing</span>
            <h2>Choose Your Package</h2>
          </div>
          <div className="packages-grid">
            {/* Card 1 */}
            <div className="package-card fade-up" style={{ transitionDelay: '0.1s' }}>
              <div className="package-badge">Most Popular</div>
              <div className="package-name">Core Modules Package</div>
              <div className="package-was">$3,000</div>
              <div className="package-price">$2,000</div>
              <div className="package-save-tag">LIMITED TIME — SAVE $1,000</div>
              <p className="package-subtitle">Everything you need to get compliant</p>
              <ul className="package-features">
                <li>NDIS Policies &amp; Procedures</li>
                <li>Core Support Module</li>
                <li>Governance &amp; Operational Management</li>
                <li>Human Resources &amp; Safeguards</li>
                <li>Risk &amp; Incident Management</li>
                <li>Audit-Ready Documentation</li>
                <li>NDIS Practice Standards Aligned</li>
                <li>6-Month Follow-Up Consultation</li>
              </ul>
              <a href="#contact" className="btn-package-primary" onClick={e => { e.preventDefault(); handleNavLink('contact'); }}>
                Get Started
              </a>
            </div>
            {/* Card 2 */}
            <div className="package-card fade-up" style={{ transitionDelay: '0.2s' }}>
              <div className="package-name">High Intensity &amp; Therapeutic Package</div>
              <div className="package-was">$3,500</div>
              <div className="package-price">$2,300</div>
              <div className="package-save-tag">LIMITED TIME — SAVE $1,200</div>
              <p className="package-subtitle">For complex and high-intensity providers</p>
              <ul className="package-features">
                <li>All Core Module inclusions</li>
                <li>NDIS High Intensity Module</li>
                <li>0128 Therapeutic Supports</li>
                <li>Additional Compliance Documentation</li>
                <li>Audit-Ready Documentation</li>
                <li>NDIS Practice Standards Aligned</li>
                <li>6-Month Follow-Up Consultation</li>
              </ul>
              <a href="#contact" className="btn-package-secondary" onClick={e => { e.preventDefault(); handleNavLink('contact'); }}>
                Get Started
              </a>
            </div>
             {/* Card 3 */}
            <div className="package-card fade-up" style={{ transitionDelay: '0.2s' }}>
              <div className="package-name">High Intensity &amp; Therapeutic Package</div>
              <div className="package-was">$3,500</div>
              <div className="package-price">$2,300</div>
              <div className="package-save-tag">LIMITED TIME — SAVE $1,200</div>
              <p className="package-subtitle">For complex and high-intensity providers</p>
              <ul className="package-features">
                <li>New SIL Requirements</li>
                <li>SIL Compliance Systems</li>
                <li>Audit Preparation</li>
                <li>Participant Safe Guarding</li>
                <li>Ready To Implement Resources</li>
                </ul>
              <a href="#contact" className="btn-package-secondary" onClick={e => { e.preventDefault(); handleNavLink('contact'); }}>
                Get Started
              </a>
            </div>
          </div>

          {/* Add-on box */}
          <div className="packages-addon fade-up" style={{ transitionDelay: '0.3s' }}>
            ➕ Add Support Coordination, SDA &amp; SIL for just $1,200
          </div>

          <p className="packages-note fade-up" style={{ transitionDelay: '0.35s' }}>
            Also offering standalone services from $100 — Audit Prep, Business Setup, Policy &amp; Procedure docs. Contact us for a custom quote.
          </p>

          {/* Service codes strip */}
          <div className="packages-codes fade-up" style={{ transitionDelay: '0.4s' }}>
            Registered Service Codes: 0104 · 0106 · 0107 · 0108 · 0114 · 0115 · 0116 · 0117 · 0120 · 0125 · 0136
          </div>
        </div>
      </section>

      {/* AUDIT READINESS */}
      <section className="audit-ready">
        <div className="audit-ready-inner">
          <div className="audit-ready-text fade-up">
            <span className="eyebrow">Stay Protected</span>
            <h2>Stay Audit Ready from Day One</h2>
            <p className="audit-ready-body">
              Most NDIS providers aren't prepared when an audit arrives. We build audit readiness into your business from the very beginning — so you're never caught off guard.
            </p>
            <div className="audit-features">
              <div className="audit-feature">
                <span className="audit-feature-icon">📋</span>
                <div>
                  <strong>Audit Readiness</strong>
                  <p>Mock audits and gap analysis before your assessor arrives.</p>
                </div>
              </div>
              <div className="audit-feature">
                <span className="audit-feature-icon">✅</span>
                <div>
                  <strong>NDIS Practice Standards Compliance</strong>
                  <p>Every policy aligned to the latest Practice Standards.</p>
                </div>
              </div>
              <div className="audit-feature">
                <span className="audit-feature-icon">⚙️</span>
                <div>
                  <strong>Systems &amp; Documentation</strong>
                  <p>Operational systems built to withstand scrutiny.</p>
                </div>
              </div>
              <div className="audit-feature">
                <span className="audit-feature-icon">🗂️</span>
                <div>
                  <strong>Evidence Collection</strong>
                  <p>Structured evidence portfolios ready for certification.</p>
                </div>
              </div>
            </div>
          </div>
          <div className="audit-ready-card fade-up" style={{ transitionDelay: '0.15s' }}>
            <div className="audit-stat">100%</div>
            <p className="audit-stat-text">of our clients meet NDIS Practice Standards compliance on first assessment.</p>
            <span className="audit-compliant-badge">🏅 100% Compliant</span>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="how-it-works" id="process">
        <div className="section-inner">
          <div className="section-header fade-up">
            <span className="eyebrow">Our Process</span>
            <h2>Your 5-Step Path to Becoming an NDIS Registered Provider</h2>
            <p>From setup to registration — we make the process simple, fast and stress-free.</p>
          </div>
          <div className="process-steps">
            {processSteps.map((step, i) => (
              <div className="process-step fade-up" style={{ transitionDelay: `${i * 0.1}s` }} key={step.n}>
                <div className="process-step-left">
                  <div className="step-number">{step.n}</div>
                  {i < processSteps.length - 1 && <div className="step-connector" />}
                </div>
                <div className="process-step-right">
                  <h3>{step.title}</h3>
                  <p>{step.desc}</p>
                  <ul className="step-bullets">
                    {step.bullets.map((b, j) => <li key={j}>{b}</li>)}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="about" id="about">
        <div className="about-inner">
          <div className="about-image fade-up">
            <img src="/image-1511860736983844.jpg" alt="Reggie's Team" />
          </div>
          <div className="about-text fade-up" style={{ transitionDelay: '0.15s' }}>
            <span className="eyebrow">About Our Firm</span>
            <h2>Built on Nursing. Driven by Excellence.</h2>
            <p>
              Reggie's Consulting Services is your reliable partner for all NDIS consulting needs. With a foundation in nursing and extensive industry experience, we are committed to improving care quality through effective policies and procedures.
            </p>
            <p>
              Our mission is to help organisations achieve NDIS standards while delivering outstanding care services. We specialise in NDIS, Home Care, SIL, ISO, and Property Compliance — giving you one trusted partner for every compliance need.
            </p>
            <p>
              Whether you're just starting or looking to grow your existing NDIS business, our team provides the systems, structure, and support needed to help you build a strong and compliant operation.
            </p>
            <a href="#contact" className="about-link" onClick={e => { e.preventDefault(); handleNavLink('contact'); }}>
              Discover More →
            </a>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="why-us">
        <div className="section-inner">
          <div className="section-header fade-up">
            <span className="eyebrow">Why Reggie's</span>
            <h2 className="why-us-h2">Why Choose Reggie's Consulting Services?</h2>
            <p className="why-us-sub">We simplify the process of becoming an NDIS Registered Provider with expert guidance, compliance support, and a proven 5-step pathway designed to help you launch confidently and quickly.</p>
          </div>
          <div className="why-grid">
            {whyReasons.map((r, i) => (
              <div className="why-card fade-up" style={{ transitionDelay: `${(i % 3) * 0.1 + 0.05}s` }} key={i}>
                <div className="why-check">
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6L9 17l-5-5"/></svg>
                </div>
                <div>
                  <h4>{r.title}</h4>
                  <p>{r.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TEAM */}
      <section className="team">
        <div className="section-inner">
          <div className="section-header fade-up">
            <span className="eyebrow">Our Team</span>
            <h2>The People Behind Your Success</h2>
          </div>
          <div className="team-grid">
            <div className="team-card fade-up" style={{ transitionDelay: '0.1s' }}>
              <div className="team-photo">
                <img src="/image-1438861341318692.jpg" alt="Senior Consultant" />
              </div>
              <div className="team-info">
                <h3>Reginald</h3>
                <span className="team-title">Senior Consultant</span>
                <p>With years of hands-on NDIS compliance experience, our Senior Consultant guides providers through every stage of registration, audit preparation, and policy development.</p>
              </div>
            </div>
            <div className="team-card fade-up" style={{ transitionDelay: '0.2s' }}>
              <div className="team-photo">
                <img src="/image-960275759957067.jpg" alt="Client Intake Officer" style={{ objectPosition: 'center 60%' }} />
              </div>
              <div className="team-info">
                <h3>Danni</h3>
                <span className="team-title">Client Intake Officer</span>
                <p>Your first point of contact at Reggie's. Our Client Intake Officer ensures every new provider is onboarded smoothly and knows exactly what to expect from day one.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="testimonials">
        <div className="section-inner">
          <div className="section-header fade-up">
            <span className="eyebrow">Client Stories</span>
            <h2>Real Results. Real Providers.</h2>
          </div>
          <div className="testimonials-grid">
            {testimonials.map((t, i) => (
              <div className="testimonial-card fade-up" style={{ transitionDelay: `${i * 0.1 + 0.1}s` }} key={i}>
                <span className="quote-icon">"</span>
                <p className="testimonial-text">{t.quote}</p>
                <p className="testimonial-name">{t.name}</p>
                <p className="testimonial-role">{t.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="cta-banner">
        <div className="section-inner">
          <div className="fade-up">
            <h2>Ready to Launch or Grow Your NDIS Business?</h2>
            <p>Book a free consultation today. No obligation. Just expert guidance.</p>
            <a href="tel:0452640442" className="btn-cta-large">
              📞 Book Your Free Call — 0452 640 442
            </a>
            <span className="cta-email">
              Or email <a href="mailto:contact@reggiesconsultingservices.com">contact@reggiesconsultingservices.com</a>
            </span>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-grid">
          <div className="footer-brand">
            <img src="/RegieLogo.png" alt="Reggie's Consulting Services" className="footer-logo-img" />
            <p className="footer-tagline">Start Your NDIS Business The Right Way</p>
            <div className="footer-socials">
              <a href="https://www.facebook.com/reggiesconsultingservices" aria-label="Facebook" target="_blank" rel="noopener noreferrer"><FacebookIcon /></a>
              <a href="https://www.instagram.com/reggiesconsultingservices" aria-label="Instagram" target="_blank" rel="noopener noreferrer"><InstagramIcon /></a>
            </div>
          </div>
          <div className="footer-col">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#" onClick={e => { e.preventDefault(); handleNavLink('top'); }}>Home</a></li>
              <li><a href="#services" onClick={e => { e.preventDefault(); handleNavLink('services'); }}>Services</a></li>
              <li><a href="#packages" onClick={e => { e.preventDefault(); handleNavLink('packages'); }}>Packages</a></li>
              <li><a href="#about" onClick={e => { e.preventDefault(); handleNavLink('about'); }}>About</a></li>
              <li><a href="#contact" onClick={e => { e.preventDefault(); handleNavLink('contact'); }}>Contact</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Contact</h4>
            <ul>
              <li><a href="tel:0452640442">📞 0452 640 442</a></li>
              <li><a href="mailto:contact@reggiesconsultingservices.com">✉ contact@reggiesconsultingservices.com</a></li>
              <li>📍 1310 Pascoe Vale Road, Coolaroo VIC 3048</li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Services</h4>
            <ul>
              <li><a href="#services" onClick={e => { e.preventDefault(); handleNavLink('services'); }}>NDIS Registration</a></li>
              <li><a href="#services" onClick={e => { e.preventDefault(); handleNavLink('services'); }}>Registration Renewals</a></li>
              <li><a href="#services" onClick={e => { e.preventDefault(); handleNavLink('services'); }}>Mid-Term Audits</a></li>
              <li><a href="#services" onClick={e => { e.preventDefault(); handleNavLink('services'); }}>Internal Audits</a></li>
              <li><a href="#services" onClick={e => { e.preventDefault(); handleNavLink('services'); }}>SIL Compliance</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2025 Reggie's Consulting Services. All rights reserved.</p>
          <p><a href="https://www.itscold.com.au" target="_blank" rel="noopener noreferrer">Website by Go Polar Creative</a></p>
        </div>
      </footer>
    </>
  );
}
