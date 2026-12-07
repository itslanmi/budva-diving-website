import {
  Children,
  cloneElement,
  isValidElement,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type MouseEvent,
  type ReactElement,
  type ReactNode,
} from 'react';

/** Share of the track that must be on screen before the "you can swipe" hint plays. */
const HINT_VISIBILITY_THRESHOLD = 0.5;
/** Pause after the track scrolls into view before the hint plays. */
const HINT_DELAY_MS = 600;
/** Quiet time after the last scroll event before a looping track jumps back onto the real slides. */
const LOOP_SETTLE_MS = 150;

interface CarouselProps {
  /** Layout class of the track (e.g. `cards-grid`): a grid on desktop, a swipe row on phones. */
  className: string;
  /** Accessible name of the scrollable region, e.g. "Diving experiences". */
  label: string;
  /** Visual tone of the dot indicators, matching the section background. */
  tone?: 'light' | 'dark';
  /** Change this to jump back to the first slide (e.g. when a filter changes the items). */
  resetKey?: string;
  /** Wrap around endlessly in both directions instead of stopping at the first/last slide. */
  loop?: boolean;
  children: ReactNode;
}

type SlideProps = { className?: string; inert?: boolean; 'aria-hidden'?: boolean };

/** Index of the slide whose center is closest to the center of the visible track. */
export function getCenteredIndex(slideCenters: readonly number[], viewportCenter: number): number {
  let best = 0;
  let bestDistance = Number.POSITIVE_INFINITY;
  slideCenters.forEach((center, index) => {
    const distance = Math.abs(center - viewportCenter);
    if (distance < bestDistance) {
      best = index;
      bestDistance = distance;
    }
  });
  return best;
}

/** Maps a rendered slide (including loop copies) back to the real slide it shows. */
export function toSlideIndex(renderedIndex: number, count: number): number {
  if (count <= 0) return 0;
  return ((renderedIndex % count) + count) % count;
}

function prefersReducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function smoothOrInstant(): ScrollBehavior {
  return prefersReducedMotion() ? 'auto' : 'smooth';
}

function renderedSlides(track: HTMLElement): HTMLElement[] {
  return Array.from(track.children) as HTMLElement[];
}

function findCenteredSlide(track: HTMLElement): number {
  const trackBox = track.getBoundingClientRect();
  const centers = renderedSlides(track).map((slide) => {
    const box = slide.getBoundingClientRect();
    return box.left + box.width / 2;
  });
  return getCenteredIndex(centers, trackBox.left + trackBox.width / 2);
}

function centerSlide(track: HTMLElement, slide: HTMLElement, behavior: ScrollBehavior): void {
  const trackBox = track.getBoundingClientRect();
  const slideBox = slide.getBoundingClientRect();
  const offset = slideBox.left + slideBox.width / 2 - (trackBox.left + trackBox.width / 2);
  track.scrollTo({ left: track.scrollLeft + offset, behavior });
}

/** Copies of the slides placed before/after the real ones so a looping track never hits an end. */
function makeLoopCopies(slides: ReactNode[], prefix: string): ReactNode[] {
  return slides.map((slide, index) => {
    if (!isValidElement<SlideProps>(slide)) return slide;
    const element = slide as ReactElement<SlideProps>;
    return cloneElement(element, {
      key: `${prefix}-${index}`,
      className: `${element.props.className ?? ''} carousel-copy`.trim(),
      // Copies are decoration: screen readers and keyboard focus only see the real slides.
      inert: true,
      'aria-hidden': true,
    });
  });
}

/**
 * Grid on wide screens, swipeable scroll-snap carousel on phones (layout lives in CSS).
 * On phones the slide in the middle is the active one; tapping a side slide brings it to
 * the middle. When the track overflows it adds dot indicators and plays a one-time gentle
 * nudge so visitors notice the cards can be swiped.
 */
export function Carousel({
  className,
  label,
  tone = 'light',
  resetKey,
  loop = false,
  children,
}: CarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [isScrollable, setIsScrollable] = useState(false);
  /** Index into the rendered slides (loop copies included). */
  const [renderedActive, setRenderedActive] = useState(0);
  const [isHinting, setIsHinting] = useState(false);

  const slides = Children.toArray(children);
  const count = slides.length;
  const isLooping = loop && isScrollable && count > 1;
  /** Rendered index of the first real slide. */
  const firstRealSlide = isLooping ? count : 0;
  const activeIndex = toSlideIndex(renderedActive, count);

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

  // Start centered on the first real slide, and again whenever a filter swaps the slides.
  useLayoutEffect(() => {
    const track = trackRef.current;
    const first = track ? renderedSlides(track)[firstRealSlide] : undefined;
    if (!track || !first) return;
    centerSlide(track, first, 'auto');
    setRenderedActive(firstRealSlide);
  }, [resetKey, firstRealSlide]);

  // Follow the centered slide while scrolling; a looping track hops from a copy back onto
  // the matching real slide once scrolling stops (same picture, so the hop is invisible).
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return undefined;
    let frame = 0;
    let settleTimer = 0;
    let isTouching = false;

    const hopOntoRealSlide = () => {
      if (!isLooping || isTouching) return;
      const rendered = findCenteredSlide(track);
      if (rendered >= count && rendered < count * 2) return;
      const twin = renderedSlides(track)[toSlideIndex(rendered, count) + count];
      if (!twin) return;
      centerSlide(track, twin, 'auto');
      setRenderedActive(toSlideIndex(rendered, count) + count);
    };
    const scheduleHop = () => {
      window.clearTimeout(settleTimer);
      settleTimer = window.setTimeout(hopOntoRealSlide, LOOP_SETTLE_MS);
    };
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => setRenderedActive(findCenteredSlide(track)));
      scheduleHop();
    };
    const onTouchStart = () => {
      isTouching = true;
    };
    const onTouchEnd = () => {
      isTouching = false;
      scheduleHop();
    };

    track.addEventListener('scroll', onScroll, { passive: true });
    track.addEventListener('touchstart', onTouchStart, { passive: true });
    track.addEventListener('touchend', onTouchEnd, { passive: true });
    track.addEventListener('touchcancel', onTouchEnd, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(settleTimer);
      track.removeEventListener('scroll', onScroll);
      track.removeEventListener('touchstart', onTouchStart);
      track.removeEventListener('touchend', onTouchEnd);
      track.removeEventListener('touchcancel', onTouchEnd);
    };
  }, [count, isLooping]);

  // Mark the centered slide so CSS can highlight it. Runs after every render because the
  // slide elements change when a filter swaps them.
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    renderedSlides(track).forEach((slide, index) => {
      slide.toggleAttribute('data-active', isScrollable && index === renderedActive);
    });
  });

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
        const startPosition = track.scrollLeft;
        timer = window.setTimeout(() => {
          // Skip it if the visitor already moved the carousel.
          if (track.scrollLeft === startPosition) setIsHinting(true);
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

  // Tapping a slide at the side brings it to the middle instead of activating its content.
  const onTrackClickCapture = (event: MouseEvent<HTMLDivElement>) => {
    const track = trackRef.current;
    // `detail === 0` means a keyboard-triggered click: let buttons inside slides work as usual.
    if (!track || !isScrollable || event.detail === 0) return;
    const all = renderedSlides(track);
    const tapped = all.findIndex((slide) => {
      const box = slide.getBoundingClientRect();
      return event.clientX >= box.left && event.clientX <= box.right;
    });
    const slide = all[tapped];
    if (!slide || tapped === renderedActive) return;
    event.preventDefault();
    event.stopPropagation();
    centerSlide(track, slide, smoothOrInstant());
  };

  const goTo = (index: number) => {
    const track = trackRef.current;
    const slide = track ? renderedSlides(track)[firstRealSlide + index] : undefined;
    if (!track || !slide) return;
    centerSlide(track, slide, smoothOrInstant());
  };

  return (
    <div className={`carousel carousel--${tone}`}>
      <div
        ref={trackRef}
        className={`carousel-track ${className}${isScrollable ? ' is-scrollable' : ''}${
          isHinting ? ' is-hinting' : ''
        }`}
        role="region"
        aria-roledescription="carousel"
        aria-label={label}
        // Scrollable regions must be reachable by keyboard; on desktop it is a plain grid.
        tabIndex={isScrollable ? 0 : undefined}
        onClickCapture={onTrackClickCapture}
        onAnimationEnd={() => setIsHinting(false)}
      >
        {isLooping && makeLoopCopies(slides, 'before')}
        {slides}
        {isLooping && makeLoopCopies(slides, 'after')}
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
