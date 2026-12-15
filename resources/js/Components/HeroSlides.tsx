import { Link } from '@inertiajs/react';
import { useEffect, useState, type ReactNode } from 'react';

export interface Slide {
    src: string;
    srcSmall: string;
    alt: string;
    place: string;
    label: string;
    href?: string;
}

const INTERVAL = 7000;

/**
 * Full-screen cross-fading slideshow with numbered controls and a location caption.
 * Autoplay is off for people who prefer reduced motion, and can be paused.
 */
export default function HeroSlides({ slides, children }: { slides: Slide[]; children: ReactNode }) {
    const [index, setIndex] = useState(0);
    const [playing, setPlaying] = useState(true);

    useEffect(() => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) setPlaying(false);
    }, []);

    useEffect(() => {
        if (!playing || slides.length < 2) return;
        const t = window.setTimeout(() => setIndex((i) => (i + 1) % slides.length), INTERVAL);
        return () => window.clearTimeout(t);
    }, [playing, index, slides.length]);

    const current = slides[index];

    return (
        <section className="hero" aria-roledescription="carousel" aria-label="Our buildings">
            {slides.map((s, i) => (
                <div key={s.src} className="hero-slide" data-active={i === index} aria-hidden={i !== index}>
                    <picture>
                        <source media="(max-width: 48rem)" srcSet={s.srcSmall} />
                        <img src={s.src} alt={s.alt} fetchPriority={i === 0 ? 'high' : undefined} loading={i === 0 ? 'eager' : 'lazy'} />
                    </picture>
                </div>
            ))}

            <div className="hero-center">{children}</div>

            <div className="hero-bar">
                {slides.length > 1 && (
                    <div className="hero-pager">
                        <button type="button" onClick={() => setPlaying((p) => !p)} aria-label={playing ? 'Pause slideshow' : 'Play slideshow'}>
                            {playing ? (
                                <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true"><rect x="2" y="1" width="3" height="10" /><rect x="7" y="1" width="3" height="10" /></svg>
                            ) : (
                                <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true"><path d="M2 1l9 5-9 5z" /></svg>
                            )}
                        </button>
                        {slides.map((s, i) => (
                            <button key={s.src} type="button" aria-current={i === index} aria-label={`Show slide ${i + 1}: ${s.label}`} onClick={() => { setIndex(i); setPlaying(false); }}>
                                {i + 1}
                            </button>
                        ))}
                    </div>
                )}
                <p className="hero-caption" aria-live="polite">
                    <span className="caps">{current.place}</span>
                    {current.href ? (
                        <Link href={current.href}>{current.label} <span aria-hidden="true">↗</span></Link>
                    ) : (
                        <span className="t">{current.label}</span>
                    )}
                </p>
            </div>
        </section>
    );
}
