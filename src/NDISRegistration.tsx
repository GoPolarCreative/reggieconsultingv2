import { useEffect, useState } from 'react';

const FacebookIcon = () => (
  <svg viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/></svg>
);
const InstagramIcon = () => (
  <svg viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
);
const LinkedInIcon = () => (
  <svg viewBox="0 0 24 24"><path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
);
const YouTubeIcon = () => (
  <svg viewBox="0 0 24 24"><path d="M22.54 6.42a2.78 2.78 0 00-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 00-1.95 1.96A29 29 0 001 12a29 29 0 00.46 5.58A2.78 2.78 0 003.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 001.95-1.95A29 29 0 0023 12a29 29 0 00-.46-5.58z"/><polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02"/></svg>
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

function EnquiryForm({ defaultService }: { defaultService?: string }) {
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
      <input type="hidden" name="subject" value="NDIS Registration Enquiry — Reggie's Consulting Services" />
      <input type="hidden" name="redirect" value="false" />
      {defaultService && <input type="hidden" name="service" value={defaultService} />}
      <div className="form-group"><input type="text" name="name" placeholder="Full Name" required /></div>
      <div className="form-group"><input type="email" name="email" placeholder="Email Address" required /></div>
      <div className="form-group"><input type="tel" name="phone" placeholder="Phone Number" /></div>
      <div className="form-group">
        <select name="organisation_type" defaultValue="">
          <option value="" disabled>Organisation Type</option>
          <option value="New Provider">New Provider — Starting from scratch</option>
          <option value="Existing Provider">Existing Provider — Expanding registration</option>
          <option value="Re-registration">Re-registration</option>
          <option value="Not sure">Not sure — I need guidance</option>
        </select>
      </div>
      <div className="form-group"><textarea name="message" placeholder="Tell us a little about your situation (optional)" rows={3} style={{ resize: 'vertical', minHeight: 80 }} /></div>
      <button type="submit" className="btn-submit" disabled={status === 'sending' || status === 'success'}>
        {status === 'sending' ? 'Sending...' : status === 'success' ? 'Sent!' : 'Request Free Consultation'}
      </button>
      {status === 'success' && <div className="form-success">Thanks! We'll be in touch within 1 business day.</div>}
      {status === 'error' && <div className="form-error">Something went wrong. Please try again or email us directly.</div>}
    </form>
  );
}

const steps = [
  {
    n: 1,
    title: 'Self-Assessment',
    desc: 'We review your existing operations, identify which NDIS Practice Standards apply, and map out any compliance gaps before you apply.',
  },
  {
    n: 2,
    title: 'Application Lodgement',
    desc: 'We prepare and lodge your provider application via the NDIS Commission portal, ensuring every section is accurate and complete.',
  },
  {
    n: 3,
    title: 'Policy & Procedure Build',
    desc: 'We develop all required policies, procedures, and governance frameworks aligned to the NDIS Practice Standards and your registration groups.',
  },
  {
    n: 4,
    title: 'Audit Readiness',
    desc: 'We conduct a mock audit against NDIS Commission requirements, address any gaps, and ensure you walk in completely prepared.',
  },
  {
    n: 5,
    title: 'Certification Audit Support',
    desc: 'We liaise with your approved quality auditor, support you through the audit process, and manage any corrective action requests.',
  },
  {
    n: 6,
    title: 'Ongoing Compliance',
    desc: 'Once registered, we provide continued support for mid-term audits, renewal, and scope changes as your business grows.',
  },
];

const faqs = [
  {
    q: 'How long does NDIS registration take?',
    a: 'The process typically takes 3–6 months from application to approval, depending on your registration groups and the complexity of your organisation. We work to keep things moving as efficiently as possible.',
  },
  {
    q: 'What registration groups do I need?',
    a: 'Registration groups depend on the supports you plan to deliver. We conduct a thorough scoping session to identify the correct groups and ensure your application accurately reflects your service offering.',
  },
  {
    q: 'Do I need a certification audit or a verification audit?',
    a: "It depends on your registration groups. Higher-risk supports require a certification audit, while lower-risk providers may only need a verification audit. We'll assess which applies to you and prepare you accordingly.",
  },
  {
    q: 'Can you help if I\'ve already started my application?',
    a: "Absolutely. We regularly assist providers who have started the process and hit a wall. We'll review what you have, identify any issues, and help you complete the application correctly.",
  },
  {
    q: 'What does your NDIS registration package include?',
    a: 'Our packages include the full suite of policy and procedure documentation, application support, audit preparation, and a 6-month follow-up consultation. See our pricing packages for full inclusions.',
  },
  {
    q: 'Do you guarantee audit success?',
    a: "We can't make guarantees on behalf of auditors, but our track record speaks for itself — 98% of our clients pass their audit on the first attempt. Our thorough preparation process is the key.",
  },
];

const registrationGroups = [
  { group: '0107', name: 'Daily Activities', desc: 'Assistance with and/or training in self-care tasks.' },
  { group: '0115', name: 'Daily Tasks / Shared Living', desc: 'SIL and supported daily living arrangements.' },
  { group: '0117', name: 'Specialist Disability Accommodation', desc: 'SDA dwellings and housing supports.' },
  { group: '0108', name: 'Community Participation', desc: 'Assisting to engage in community and social activities.' },
  { group: '0128', name: 'Therapeutic Supports', desc: 'Occupational therapy, speech pathology, psychology.' },
  { group: '0106', name: 'Assistance in Coordinating Supports', desc: 'Support coordination and specialist support coordination.' },
  { group: '0104', name: 'High Intensity Daily Personal Activities', desc: 'Complex health support and high-risk personal care.' },
  { group: '0110', name: 'Early Childhood Supports', desc: 'Supports for children under 7 with developmental delays.' },
];

interface NDISRegistrationProps {
  onBack: () => void;
}

export default function NDISRegistration({ onBack }: NDISRegistrationProps) {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  useScrollAnimation();
  useNavbarScroll();

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, []);

  function handleNavLink(id: string) {
    setMobileNavOpen(false);
    if (id === 'home') { onBack(); return; }
    const el = document.getElementById(id);
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - 110;
    window.scrollTo({ top, behavior: 'smooth' });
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
          <div className="top-bar-socials">
            <a href="#" aria-label="Facebook"><FacebookIcon /></a>
            <a href="#" aria-label="Instagram"><InstagramIcon /></a>
            <a href="#" aria-label="LinkedIn"><LinkedInIcon /></a>
            <a href="#" aria-label="YouTube"><YouTubeIcon /></a>
          </div>
        </div>
      </div>

      {/* NAVIGATION */}
      <header>
        <nav className="navbar" id="navbar">
          <div className="navbar-inner">
            <a href="#" className="nav-logo" onClick={e => { e.preventDefault(); onBack(); }}>
              Reggie's Consulting Services
            </a>
            <ul className="nav-links">
              <li><a href="#" onClick={e => { e.preventDefault(); onBack(); }}>Home</a></li>
              <li><a href="#overview" onClick={e => { e.preventDefault(); handleNavLink('overview'); }}>Overview</a></li>
              <li><a href="#process" onClick={e => { e.preventDefault(); handleNavLink('process'); }}>Process</a></li>
              <li><a href="#faqs" onClick={e => { e.preventDefault(); handleNavLink('faqs'); }}>FAQs</a></li>
              <li><a href="#ndis-enquire" className="nav-cta" onClick={e => { e.preventDefault(); handleNavLink('ndis-enquire'); }}>Book a Free Call</a></li>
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
              <li><a href="#" onClick={e => { e.preventDefault(); onBack(); }}>Home</a></li>
              <li><a href="#overview" onClick={e => { e.preventDefault(); handleNavLink('overview'); }}>Overview</a></li>
              <li><a href="#process" onClick={e => { e.preventDefault(); handleNavLink('process'); }}>Process</a></li>
              <li><a href="#faqs" onClick={e => { e.preventDefault(); handleNavLink('faqs'); }}>FAQs</a></li>
              <li><a href="#ndis-enquire" onClick={e => { e.preventDefault(); handleNavLink('ndis-enquire'); }}>Contact</a></li>
            </ul>
            <div className="mobile-nav-cta">
              <a href="#ndis-enquire" onClick={e => { e.preventDefault(); handleNavLink('ndis-enquire'); }}>Book a Free Call</a>
            </div>
          </div>
        </nav>
      </header>

      {/* BREADCRUMB */}
      <div className="ndis-breadcrumb">
        <div className="ndis-breadcrumb-inner">
          <button onClick={onBack} className="ndis-breadcrumb-link">Home</button>
          <span className="ndis-breadcrumb-sep">›</span>
          <span>NDIS Provider Registration</span>
        </div>
      </div>

      {/* HERO */}
      <section className="ndis-hero">
        <div className="ndis-hero-inner">
          <div className="ndis-hero-content fade-up">
            <span className="eyebrow">NDIS Provider Registration</span>
            <h1>Become a Registered NDIS Provider — <em>Done Right</em></h1>
            <p className="ndis-hero-sub">
              Navigating NDIS registration is complex, time-consuming, and unforgiving of mistakes. We've helped over 200 providers achieve registration first-time. Let us guide you through every step.
            </p>
            <div className="ndis-hero-stats">
              <div className="ndis-hero-stat">
                <strong>200+</strong>
                <span>Providers Registered</span>
              </div>
              <div className="ndis-hero-stat">
                <strong>98%</strong>
                <span>First-Time Audit Pass Rate</span>
              </div>
              <div className="ndis-hero-stat">
                <strong>6+</strong>
                <span>Years Experience</span>
              </div>
            </div>
            <div className="ndis-hero-ctas">
              <a href="#ndis-enquire" className="btn-primary" onClick={e => { e.preventDefault(); handleNavLink('ndis-enquire'); }}>
                Start Your Registration
              </a>
              <a href="#process" className="btn-secondary" onClick={e => { e.preventDefault(); handleNavLink('process'); }}>
                See How It Works
              </a>
            </div>
          </div>
          <div className="ndis-hero-image fade-up" style={{ transitionDelay: '0.2s' }}>
            <img
              src="https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="Professional consultation"
            />
          </div>
        </div>
      </section>

      {/* OVERVIEW */}
      <section className="ndis-overview" id="overview">
        <div className="section-inner">
          <div className="section-header fade-up">
            <span className="eyebrow">Why Registration Matters</span>
            <h2>What is NDIS Provider Registration?</h2>
            <p>
              NDIS registration allows you to deliver funded supports to NDIS participants. It's a rigorous quality and safeguarding process overseen by the NDIS Quality and Safeguards Commission — and getting it wrong can set you back months.
            </p>
          </div>
          <div className="ndis-overview-grid">
            {[
              {
                icon: <svg viewBox="0 0 24 24"><path d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"/></svg>,
                title: 'Access More Participants',
                desc: "Registered providers can work with all NDIS participants including those who are agency-managed — the largest segment of the scheme.",
              },
              {
                icon: <svg viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>,
                title: 'Meet Safeguarding Requirements',
                desc: "Registration demonstrates your commitment to quality, safety, and the rights of people with disability — a foundation of trust for participants and their families.",
              },
              {
                icon: <svg viewBox="0 0 24 24"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/></svg>,
                title: 'Build a Sustainable Business',
                desc: "Registration opens doors to larger contracts, government tenders, and partnership arrangements that are not available to unregistered providers.",
              },
              {
                icon: <svg viewBox="0 0 24 24"><path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/></svg>,
                title: 'Structured Compliance Framework',
                desc: "The NDIS Practice Standards give your organisation a clear framework for governance, risk management, and continuous improvement.",
              },
            ].map((item, i) => (
              <div className="ndis-overview-card fade-up" style={{ transitionDelay: `${i * 0.1 + 0.1}s` }} key={i}>
                <div className="service-icon">{item.icon}</div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* REGISTRATION GROUPS */}
      <section className="ndis-groups">
        <div className="section-inner">
          <div className="section-header fade-up">
            <span className="eyebrow">What You Can Deliver</span>
            <h2>Common NDIS Registration Groups</h2>
            <p>Registration groups define the specific supports you're approved to deliver. We'll identify the right groups for your business.</p>
          </div>
          <div className="ndis-groups-grid">
            {registrationGroups.map((g, i) => (
              <div className="ndis-group-card fade-up" style={{ transitionDelay: `${(i % 4) * 0.08 + 0.05}s` }} key={i}>
                <span className="ndis-group-number">{g.group}</span>
                <h4>{g.name}</h4>
                <p>{g.desc}</p>
              </div>
            ))}
          </div>
          <p className="packages-note fade-up" style={{ marginTop: 40 }}>
            There are over 30 registration groups under the NDIS scheme. We assess your service offering and recommend the correct groups for your application.
          </p>
        </div>
      </section>

      {/* PROCESS */}
      <section className="ndis-process" id="process">
        <div className="section-inner">
          <div className="section-header fade-up">
            <span className="eyebrow">Our Approach</span>
            <h2>How We Guide You Through Registration</h2>
            <p>A proven, structured process that takes the guesswork out of becoming a registered NDIS provider.</p>
          </div>
          <div className="ndis-steps">
            {steps.map((step, i) => (
              <div className="ndis-step fade-up" style={{ transitionDelay: `${i * 0.1}s` }} key={i}>
                <div className="ndis-step-number">{step.n}</div>
                <div className="ndis-step-content">
                  <h3>{step.title}</h3>
                  <p>{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PACKAGES CALLOUT */}
      <section className="ndis-packages-callout">
        <div className="section-inner">
          <div className="ndis-packages-inner fade-up">
            <div className="ndis-callout-text">
              <span className="eyebrow">Transparent Pricing</span>
              <h2>Registration Packages Starting From $2,000</h2>
              <p>
                Our flat-fee packages include everything you need — policy development, application support, audit preparation, and a 6-month follow-up. No surprise costs.
              </p>
              <ul className="ndis-callout-list">
                <li>Complete policy and procedure suite</li>
                <li>NDIS application lodgement support</li>
                <li>Mock audit and gap analysis</li>
                <li>Certification audit support</li>
                <li>6-month follow-up consultation</li>
              </ul>
            </div>
            <div className="ndis-callout-cta">
              <div className="ndis-price-card">
                <p className="ndis-price-from">Starting from</p>
                <p className="ndis-price-amount">$2,000</p>
                <p className="ndis-price-label">Core Registration Package</p>
                <a href="#ndis-enquire" className="btn-primary" style={{ display: 'block', textAlign: 'center' }} onClick={e => { e.preventDefault(); handleNavLink('ndis-enquire'); }}>
                  Get Started Today
                </a>
                <p className="ndis-price-note">Free initial consultation included</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQS */}
      <section className="ndis-faqs" id="faqs">
        <div className="section-inner">
          <div className="section-header fade-up">
            <span className="eyebrow">Common Questions</span>
            <h2>NDIS Registration FAQs</h2>
          </div>
          <div className="ndis-faq-list">
            {faqs.map((faq, i) => (
              <div
                className={`ndis-faq-item fade-up${openFaq === i ? ' open' : ''}`}
                style={{ transitionDelay: `${i * 0.05}s` }}
                key={i}
              >
                <button className="ndis-faq-q" onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                  <span>{faq.q}</span>
                  <span className="ndis-faq-chevron">{openFaq === i ? '−' : '+'}</span>
                </button>
                {openFaq === i && <div className="ndis-faq-a">{faq.a}</div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ENQUIRY */}
      <section className="ndis-enquiry" id="ndis-enquire">
        <div className="ndis-enquiry-inner">
          <div className="ndis-enquiry-text fade-up">
            <span className="eyebrow">Get Started</span>
            <h2>Ready to Become a Registered NDIS Provider?</h2>
            <p>
              Book a free, no-obligation consultation with our team. We'll assess your situation, answer your questions, and give you a clear path forward.
            </p>
            <div className="ndis-enquiry-contact">
              <a href="tel:0452640442" className="ndis-contact-item">
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 13 19.79 19.79 0 01.12 4.34 2 2 0 012.1 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/></svg>
                0452 640 442
              </a>
              <a href="mailto:contact@reggiesconsultingservices.com" className="ndis-contact-item">
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                contact@reggiesconsultingservices.com
              </a>
            </div>
          </div>
          <div className="hero-card fade-up" style={{ transitionDelay: '0.15s' }}>
            <h3>Request a Free Consultation</h3>
            <EnquiryForm defaultService="NDIS Registration" />
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-grid">
          <div className="footer-brand">
            <h3>Reggie's Consulting Services</h3>
            <p className="footer-tagline">Start Your NDIS Business The Right Way</p>
            <div className="footer-socials">
              <a href="#" aria-label="Facebook"><FacebookIcon /></a>
              <a href="#" aria-label="Instagram"><InstagramIcon /></a>
              <a href="#" aria-label="LinkedIn"><LinkedInIcon /></a>
              <a href="#" aria-label="YouTube"><YouTubeIcon /></a>
            </div>
          </div>
          <div className="footer-col">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#" onClick={e => { e.preventDefault(); onBack(); }}>Home</a></li>
              <li><a href="#overview" onClick={e => { e.preventDefault(); handleNavLink('overview'); }}>Overview</a></li>
              <li><a href="#process" onClick={e => { e.preventDefault(); handleNavLink('process'); }}>Our Process</a></li>
              <li><a href="#faqs" onClick={e => { e.preventDefault(); handleNavLink('faqs'); }}>FAQs</a></li>
              <li><a href="#ndis-enquire" onClick={e => { e.preventDefault(); handleNavLink('ndis-enquire'); }}>Contact</a></li>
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
              <li><a href="#" onClick={e => { e.preventDefault(); }}>NDIS Registration</a></li>
              <li><a href="#" onClick={e => { e.preventDefault(); onBack(); }}>Audit Preparation</a></li>
              <li><a href="#" onClick={e => { e.preventDefault(); onBack(); }}>Policy Development</a></li>
              <li><a href="#" onClick={e => { e.preventDefault(); onBack(); }}>SIL Compliance</a></li>
              <li><a href="#" onClick={e => { e.preventDefault(); onBack(); }}>ISO Standards</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2025 Reggie's Consulting Services. All rights reserved.</p>
          <p><a href="#">Website by Go Polar Creative</a></p>
        </div>
      </footer>
    </>
  );
}
