import { Children, useCallback, useEffect, useRef, useState, type ReactNode } from 'react';

/** Distance (px) from the end of the track at which the last slide counts as active. */
const END_TOLERANCE_PX = 2;
/** Share of the track that must be on screen before the "you can swipe" hint plays. */
const HINT_VISIBILITY_THRESHOLD = 0.5;
/** Pause after the track scrolls into view before the hint plays. */
const HINT_DELAY_MS = 400;

interface CarouselProps {
  /** Layout class of the track (e.g. `cards-grid`): a grid on desktop, a swipe row on phones. */
  className: string;
  /** Accessible name of the scrollable region, e.g. "Diving experiences". */
  label: string;
  /** Visual tone of the dot indicators, matching the section background. */
  tone?: 'light' | 'dark';
  /** Change this to jump back to the first slide (e.g. when a filter changes the items). */
  resetKey?: string;
  children: ReactNode;
}

/**
 * Which slide is "current" for a horizontally scrolled track.
 * The last slide can never snap to the start edge (nothing follows it), so reaching
 * the end of the track always selects it.
 */
export function getActiveIndex(
  scrollLeft: number,
  step: number,
  maxScroll: number,
  count: number,
): number {
  if (count <= 0) return 0;
  if (maxScroll > 0 && scrollLeft >= maxScroll - END_TOLERANCE_PX) return count - 1;
  if (!(step > 0)) return 0;
  const index = Math.round(scrollLeft / step);
  return Math.min(Math.max(index, 0), count - 1);
}

function prefersReducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Grid on wide screens, swipeable scroll-snap carousel on phones (layout lives in CSS).
 * When the track overflows it adds dot indicators and plays a one-time "nudge" so
 * visitors notice the cards can be swiped.
 */
export function Carousel({ className, label, tone = 'light', resetKey, children }: CarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [isScrollable, setIsScrollable] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHinting, setIsHinting] = useState(false);
  const count = Children.count(children);

  const slideStep = useCallback((track: HTMLDivElement): number => {
    const [first, second] = Array.from(track.children) as HTMLElement[];
    if (!first) return 0;
    return second ? second.offsetLeft - first.offsetLeft : first.offsetWidth;
  }, []);

  // Track whether the row actually overflows (phones) or is a plain grid (desktop).
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return undefined;
    const update = () => setIsScrollable(track.scrollWidth > track.clientWidth + 1);
    update();
    const observer = new ResizeObserver(update);
    observer.observe(track);
    return () => observer.disconnect();
  }, [count]);

  // Keep the active dot in sync with the scroll position (rAF-throttled).
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return undefined;
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const maxScroll = track.scrollWidth - track.clientWidth;
        setActiveIndex(getActiveIndex(track.scrollLeft, slideStep(track), maxScroll, count));
      });
    };
    track.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      track.removeEventListener('scroll', onScroll);
    };
  }, [count, slideStep]);

  // A filter change swaps the slides: start again from the first one.
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollLeft = 0;
    setActiveIndex(0);
  }, [resetKey]);

  // One-time swipe hint the first time the carousel scrolls into view.
  useEffect(() => {
    const track = trackRef.current;
    if (!track || !isScrollable || prefersReducedMotion()) return undefined;

    let timer = 0;
    const cancelHint = () => {
      window.clearTimeout(timer);
      observer.disconnect();
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        observer.disconnect();
        timer = window.setTimeout(() => {
          if (track.scrollLeft === 0) setIsHinting(true);
        }, HINT_DELAY_MS);
      },
      { threshold: HINT_VISIBILITY_THRESHOLD },
    );
    observer.observe(track);
    // A visitor who already swiped doesn't need the hint.
    track.addEventListener('pointerdown', cancelHint, { once: true });

    return () => {
      cancelHint();
      track.removeEventListener('pointerdown', cancelHint);
    };
  }, [isScrollable]);

  const goTo = (index: number) => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollTo({
      left: slideStep(track) * index,
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    });
  };

  return (
    <div className={`carousel carousel--${tone}`}>
      <div
        ref={trackRef}
        className={`carousel-track ${className}${isHinting ? ' is-hinting' : ''}`}
        role="region"
        aria-roledescription="carousel"
        aria-label={label}
        // Scrollable regions must be reachable by keyboard; on desktop it is a plain grid.
        tabIndex={isScrollable ? 0 : undefined}
        onAnimationEnd={() => setIsHinting(false)}
      >
        {children}
      </div>

      {isScrollable && count > 1 && (
        <div className="carousel-dots">
          {Array.from({ length: count }, (_, index) => (
            <button
              key={index}
              type="button"
              className={`carousel-dot${index === activeIndex ? ' active' : ''}`}
              aria-label={`Show item ${index + 1} of ${count}`}
              aria-current={index === activeIndex ? 'true' : undefined}
              onClick={() => goTo(index)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
