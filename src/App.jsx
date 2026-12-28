import { useState, useEffect } from 'react';
import './App.css';

const EVENT_DATE = new Date('2027-02-15T10:00:00+05:30').getTime();

const SCHEDULE = [
  {
    time: '10:00 AM IST',
    title: 'Keynote: AI & Edge Computing in 2027',
    speaker: 'N. Shiney & Guest Panel',
    desc: 'Exploring how lightweight AI models and IoT sensors are transforming modern web and industrial apps.',
  },
  {
    time: '11:30 AM IST',
    title: 'Hands-On Workshop: Full-Stack React + Vite',
    speaker: 'Web Dev Track',
    desc: 'Build, optimize, and deploy a responsive production-ready web application from scratch.',
  },
  {
    time: '02:00 PM IST',
    title: 'Live Cloud & Deployment Clinic',
    speaker: 'AWS & DevOps Track',
    desc: 'Best practices for environment variables, serverless functions, and zero-downtime releases.',
  },
];

const FAQS = [
  {
    q: 'Is this event free to attend?',
    a: 'Yes! Registration is completely free for students, developers, and tech enthusiasts.',
  },
  {
    q: 'Will I receive a session recording?',
    a: 'All registered attendees will receive links to the recordings and starter GitHub repositories after the event.',
  },
  {
    q: 'Can I attend remotely?',
    a: 'Yes, the entire summit is streamed live online so you can join from anywhere.',
  },
];

export default function App() {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, mins: 0, secs: 0 });
  const [openFaq, setOpenFaq] = useState(null);
  const [attendees, setAttendees] = useState(() => {
    const saved = localStorage.getItem('event_rsvps');
    return saved ? JSON.parse(saved) : [];
  });
  const [form, setForm] = useState({ name: '', email: '', track: 'AI & Edge Computing' });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const diff = Math.max(0, EVENT_DATE - now);
      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        mins: Math.floor((diff / (1000 * 60)) % 60),
        secs: Math.floor((diff / 1000) % 60),
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim()) return;
    const updated = [...attendees, { ...form, id: Date.now() }];
    setAttendees(updated);
    localStorage.setItem('event_rsvps', JSON.stringify(updated));
    setSubmitted(true);
    setForm({ name: '', email: '', track: 'AI & Edge Computing' });
  };

  return (
    <div className="container">
      <nav className="navbar">
        <div className="logo">DevPulse <span>2027</span></div>
        <div className="nav-links">
          <a href="#schedule">Schedule</a>
          <a href="#faq">FAQ</a>
          <a href="#rsvp" className="btn-primary">Save My Seat</a>
        </div>
      </nav>

      <header className="hero">
        <span className="badge">Live Virtual Summit • Feb 15, 2027</span>
        <h1>Build Smarter Web & AI<br />Experiences for 2027</h1>
        <p>
          A focused, one-day technical microsite event covering full-stack React, AI integrations,
          and modern cloud deployment workflows.
        </p>

        <div className="countdown">
          <div className="time-box"><span className="num">{timeLeft.days}</span><span className="label">Days</span></div>
          <div className="time-box"><span className="num">{timeLeft.hours}</span><span className="label">Hours</span></div>
          <div className="time-box"><span className="num">{timeLeft.mins}</span><span className="label">Mins</span></div>
          <div className="time-box"><span className="num">{timeLeft.secs}</span><span className="label">Secs</span></div>
        </div>

        <a href="#rsvp" className="btn-primary">Reserve Free Ticket</a>
      </header>

      <section id="schedule">
        <h2 className="section-title">Event Schedule</h2>
        <p className="section-subtitle">Three practical sessions designed for builders and developers.</p>
        <div className="grid-3">
          {SCHEDULE.map((item, idx) => (
            <div className="card" key={idx}>
              <span className="meta">{item.time} • {item.speaker}</span>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="rsvp">
        <h2 className="section-title">Reserve Your Spot</h2>
        <p className="section-subtitle">Instant confirmation—no credit card required.</p>
        <div className="rsvp-box">
          {submitted ? (
            <div className="success-banner">
              <h3>You're registered!</h3>
              <p>Your seat for DevPulse 2027 is saved locally in your browser.</p>
              <button
                className="btn-primary"
                style={{ marginTop: '1rem' }}
                onClick={() => setSubmitted(false)}
              >
                Register Another Attendee
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Full Name *</label>
                <input
                  type="text"
                  required
                  placeholder="Enter your name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label>Email Address *</label>
                <input
                  type="email"
                  required
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label>Preferred Track</label>
                <select
                  value={form.track}
                  onChange={(e) => setForm({ ...form, track: e.target.value })}
                >
                  <option>AI & Edge Computing</option>
                  <option>Full-Stack React + Vite</option>
                  <option>Cloud & Deployment</option>
                </select>
              </div>
              <button type="submit" className="btn-primary" style={{ width: '100%' }}>
                Confirm RSVP
              </button>
            </form>
          )}
          <div className="attendee-count">
            Total local registrations: <strong>{attendees.length}</strong>
          </div>
        </div>
      </section>

      <section id="faq">
        <h2 className="section-title">Frequently Asked Questions</h2>
        <div className="faq-list">
          {FAQS.map((item, idx) => (
            <div className="faq-item" key={idx}>
              <button
                className="faq-question"
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
              >
                {item.q}
                <span>{openFaq === idx ? '−' : '+'}</span>
              </button>
              {openFaq === idx && <div className="faq-answer">{item.a}</div>}
            </div>
          ))}
        </div>
      </section>

      <footer>
        © 2026–2027 DevPulse Microsite • Built with React & Vite
      </footer>
    </div>
  );
}