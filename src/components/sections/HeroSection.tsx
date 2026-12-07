import { useEffect, useState } from 'react';
import { siteConfig } from '@/data/siteConfig';

/**
 * Hero background is a lightweight image by default.
 * To add a video later: compress it (see README → "Hero video"), drop it in /public/video/
 * and set VITE_HERO_VIDEO_URL=/video/hero.mp4. It is skipped on phones, slow connections,
 * data-saver mode and for users who prefer reduced motion — they keep the image.
 */
function useHeroVideoAllowed(): boolean {
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    const nav = navigator as Navigator & {
      connection?: { saveData?: boolean; effectiveType?: string };
    };
    const slow = nav.connection?.saveData || /(^|-)2g$/.test(nav.connection?.effectiveType ?? '');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const wide = window.matchMedia('(min-width: 768px)').matches;
    setAllowed(!slow && !reduced && wide);
  }, []);

  return allowed;
}

export function HeroSection() {
  const videoUrl = import.meta.env.VITE_HERO_VIDEO_URL?.trim();
  const videoAllowed = useHeroVideoAllowed();

  return (
    <section className="hero-section" id="top">
      <picture>
        <source media="(max-width: 767px)" srcSet={siteConfig.heroImageMobile} />
        <img
          className="hero-video"
          src={siteConfig.heroImage}
          alt=""
          fetchPriority="high"
          decoding="async"
        />
      </picture>
      {videoUrl && videoAllowed && (
        <video
          className="hero-video"
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          poster={siteConfig.heroImage}
        >
          <source src={videoUrl} type="video/mp4" />
        </video>
      )}
      <div className="hero-overlay" />
      <div className="hero-content">
        <div className="hero-padi-pill">
          <img src="/images/brand/padi-logo.gif" alt="PADI 5-Star Dive Center" />
          <span>Official PADI 5-Star Dive Resort • Est. {siteConfig.establishedYear}</span>
        </div>
        <h1 className="hero-title">Explore the Best Diving in the Adriatic</h1>
        <p className="hero-subtitle">PADI 5-Star Dive Center • 30+ Years of Experience</p>
        <a href="#experiences" className="btn-hero-cta">
          Explore Trips &amp; Courses
        </a>
      </div>
    </section>
  );
}
