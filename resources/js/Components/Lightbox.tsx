import { useEffect, useRef } from 'react';

export interface LightboxImage {
    src: string;
    alt: string;
}

const pad = (n: number) => String(n).padStart(2, '0');

function Chevron({ dir }: { dir: 'left' | 'right' }) {
    return (
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
            <path d={dir === 'left' ? 'M15 4l-8 8 8 8' : 'M9 4l8 8-8 8'} />
        </svg>
    );
}

/**
 * Full-screen photo viewer on a native <dialog>: side arrows, 03 / 44 counter
 * and a thumbnail strip. Esc closes, arrow keys and swipes move.
 */
export default function Lightbox({
    images,
    index,
    onChange,
    onClose,
    title,
}: {
    images: LightboxImage[];
    index: number | null;
    onChange: (i: number) => void;
    onClose: () => void;
    title: string;
}) {
    const ref = useRef<HTMLDialogElement>(null);
    const strip = useRef<HTMLDivElement>(null);
    const touchX = useRef<number | null>(null);
    const open = index !== null;
    const count = images.length;
    const go = (step: number) => onChange(((index ?? 0) + step + count) % count);

    useEffect(() => {
        const d = ref.current;
        if (!d) return;
        if (open && !d.open) d.showModal();
        if (!open && d.open) d.close();
    }, [open]);

    useEffect(() => {
        if (!open) return;
        const onKey = (e: KeyboardEvent) => {
            if (e.key === 'ArrowRight') go(1);
            if (e.key === 'ArrowLeft') go(-1);
        };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    });

    // Keep the current thumbnail in view.
    useEffect(() => {
        strip.current?.querySelector('[aria-current="true"]')?.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
    }, [index]);

    const img = index !== null ? images[index] : null;

    return (
        <dialog ref={ref} className="lb" aria-label={`${title} photos`} onClose={onClose}>
            {img && (
                <div className="lb-inner">
                    <div className="lb-bar">
                        <p className="lb-count" aria-live="polite">
                            <strong>{pad(index! + 1)}</strong> / {pad(count)}
                            <span className="lb-title">{title}</span>
                        </p>
                        <button type="button" className="lb-close" onClick={onClose} aria-label="Close photos">
                            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                                <path d="M5 5l14 14M19 5L5 19" />
                            </svg>
                        </button>
                    </div>

                    <div
                        className="lb-stage"
                        onClick={(e) => e.target === e.currentTarget && onClose()}
                        onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
                        onTouchEnd={(e) => {
                            if (touchX.current === null) return;
                            const dx = e.changedTouches[0].clientX - touchX.current;
                            if (Math.abs(dx) > 50 && count > 1) go(dx < 0 ? 1 : -1);
                            touchX.current = null;
                        }}
                    >
                        <img key={img.src} src={img.src} alt={img.alt} />
                        {count > 1 && (
                            <>
                                <button type="button" className="lb-arrow lb-prev" onClick={() => go(-1)} aria-label="Previous photo"><Chevron dir="left" /></button>
                                <button type="button" className="lb-arrow lb-next" onClick={() => go(1)} aria-label="Next photo"><Chevron dir="right" /></button>
                            </>
                        )}
                    </div>

                    {count > 1 && (
                        <div className="lb-strip" ref={strip}>
                            {images.map((im, i) => (
                                <button
                                    key={im.src + i}
                                    type="button"
                                    onClick={() => onChange(i)}
                                    aria-label={`Photo ${i + 1}`}
                                    aria-current={i === index}
                                >
                                    <img src={im.src} alt="" loading="lazy" decoding="async" />
                                </button>
                            ))}
                        </div>
                    )}
                </div>
            )}
        </dialog>
    );
}
