import type { ElementType, ReactNode } from 'react';

/**
 * Used by the Site Work pages. The site no longer animates content into view,
 * so this only renders its wrapper element; the props are kept so callers compile.
 */
export default function AnimatedSection({
    children,
    className,
    as: Tag = 'div',
}: {
    children: ReactNode;
    className?: string;
    as?: ElementType;
    variant?: string;
    delay?: number;
    duration?: number;
}) {
    return <Tag className={className}>{children}</Tag>;
}
