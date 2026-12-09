import { ArrowRight, CheckCircle2, Play, Activity } from "lucide-react";
import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section className="hero-section">
      <div className="hero-orb orb-one" />
      <div className="hero-orb orb-two" />
      <div className="container hero-grid">
        <div className="hero-copy">
          <div className="eyebrow">
            <span className="eyebrow-dot" /> YOUR PARTNER IN MOVEMENT & RECOVERY
          </div>
          <h1>
            Move better.
            <br />
            <em>Feel stronger.</em>
            <br />
            Live pain-free.
          </h1>
          <p className="hero-description">
            Personalized physiotherapy and thoughtful rehabilitation to help you
            get back to the moments that matter.
          </p>
          <div className="hero-actions">
            <Link to="/contact" className="btn btn-primary">
              Book an appointment <ArrowRight size={17} />
            </Link>
            <a href="#services" className="btn btn-ghost">
              <span className="play-icon">
                <Play size={13} fill="currentColor" />
              </span>{" "}
              Explore services
            </a>
          </div>
          <div className="hero-trust">
            <div className="trust-avatars">
              <span>AM</span>
              <span>RK</span>
              <span>SI</span>
            </div>
            <div>
              <strong>Care that starts with listening</strong>
              <small>Personalized plans · One-to-one attention</small>
            </div>
          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-image-frame">
            <img
              src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=90"
              alt="Physiotherapist guiding a patient through a rehabilitation exercise"
              fetchpriority="high"
              loading="eager"
            />
          </div>
          <div className="floating-note note-top">
            <span className="note-icon">
              <CheckCircle2 size={19} />
            </span>
            <div>
              <strong>Care built around you</strong>
              <small>Your goals. Your pace.</small>
            </div>
          </div>
          <div className="floating-note note-bottom">
            <div className="mini-pulse">
              <Activity size={21} />
            </div>
            <div>
              <strong>Every step counts</strong>
              <small>Progress, not perfection.</small>
            </div>
          </div>
          <div className="hero-stamp">
            <span>MOVE</span>
            <strong>WELL</strong>
            <small>LIVE FULLY</small>
          </div>
        </div>
      </div>
      <div className="container hero-bottom-line">
        <span>01 / 03</span>
        <div />
        <span>PERSONALIZED CARE • EXPERT GUIDANCE • MODERN FACILITIES</span>
      </div>
    </section>
  );
}
