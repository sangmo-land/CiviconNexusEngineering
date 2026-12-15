import { useEffect, useRef } from 'react';

export interface LightboxImage {
    src: string;
    alt: string;
}

/** Full-screen photo viewer on a native <dialog>: Esc closes, arrow keys move. */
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
    const open = index !== null;

    useEffect(() => {
        const d = ref.current;
        if (!d) return;
        if (open && !d.open) d.showModal();
        if (!open && d.open) d.close();
    }, [open]);

    useEffect(() => {
        if (!open) return;
        const onKey = (e: KeyboardEvent) => {
            if (e.key === 'ArrowRight') onChange(((index ?? 0) + 1) % images.length);
            if (e.key === 'ArrowLeft') onChange(((index ?? 0) - 1 + images.length) % images.length);
        };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [open, index, images.length, onChange]);

    const img = index !== null ? images[index] : null;

    return (
        <dialog ref={ref} className="lb" aria-label={`${title} photos`} onClose={onClose}>
            {img && (
                <div className="lb-inner">
                    <div className="lb-bar">
                        <span aria-live="polite">Photo {index! + 1} of {images.length}</span>
                        <button type="button" className="lb-btn" onClick={onClose}>Close</button>
                    </div>
                    <div className="lb-stage" onClick={(e) => e.target === e.currentTarget && onClose()}>
                        <img src={img.src} alt={img.alt} />
                    </div>
                    {images.length > 1 && (
                        <div className="lb-nav">
                            <button type="button" className="lb-btn" onClick={() => onChange((index! - 1 + images.length) % images.length)}>← Previous</button>
                            <button type="button" className="lb-btn" onClick={() => onChange((index! + 1) % images.length)}>Next →</button>
                        </div>
                    )}
                </div>
            )}
        </dialog>
    );
}
