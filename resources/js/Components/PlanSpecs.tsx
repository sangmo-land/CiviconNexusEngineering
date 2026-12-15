import type { HousePlan } from '@/types';

/** Prices and areas are entered in the admin in US dollars and square feet. */
export const formatPrice = (price: number | string) =>
    new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(Number(price));

export function PlanSpecs({ plan, large = false }: { plan: HousePlan; large?: boolean }) {
    const specs = [
        [plan.bedrooms === 1 ? 'Bedroom' : 'Bedrooms', plan.bedrooms],
        [plan.bathrooms === 1 ? 'Bathroom' : 'Bathrooms', plan.bathrooms],
        [plan.floors === 1 ? 'Floor' : 'Floors', plan.floors],
        ['Sq ft', Number(plan.area).toLocaleString('en-US')],
    ] as const;
    return (
        <dl className={`specs ${large ? 'specs-lg' : ''}`}>
            {specs.map(([label, value]) => (
                <div key={label}>
                    <dt>{label}</dt>
                    <dd>{value}</dd>
                </div>
            ))}
        </dl>
    );
}
