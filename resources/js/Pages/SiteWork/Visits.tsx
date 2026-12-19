import { Link } from '@inertiajs/react';
import SEOHead from '@/Components/SEOHead';
import { PageHeader, formatDate } from '@/Components/ui';
import Layout from '@/Layouts/Layout';
import type { Meta } from '@/types';

interface Totals { label: string; views: number; visitors: number }
interface Day { day: string; views: number; visitors: number }

interface VisitsProps {
    meta: Meta;
    range: '7' | '30' | '90' | 'all';
    summary: Totals[];
    byDay: Day[];
    byMonth: { month: string; views: number }[];
    topPages: { path: string; views: number }[];
    topReferrers: { referrer_host: string; views: number }[];
    firstVisit: string | null;
    liveSince: string | null;
}

const RANGES = [
    { key: '7', label: '7 days' },
    { key: '30', label: '30 days' },
    { key: '90', label: '90 days' },
    { key: 'all', label: 'All time' },
];

const n = (v: number) => v.toLocaleString('en-US');

function monthLabel(month: string) {
    return new Date(`${month}-01T00:00:00`).toLocaleDateString('en-GB', { month: 'long', year: 'numeric' });
}

function Bar({ value, max }: { value: number; max: number }) {
    return (
        <span className="vbar" aria-hidden="true">
            <span style={{ width: `${max ? Math.max((value / max) * 100, value ? 2 : 0) : 0}%` }} />
        </span>
    );
}

export default function Visits({ meta, range, summary, byDay, byMonth, topPages, topReferrers, firstVisit, liveSince }: VisitsProps) {
    const maxDay = Math.max(0, ...byDay.map((d) => d.views));
    const maxMonth = Math.max(0, ...byMonth.map((m) => m.views));
    const maxPage = Math.max(0, ...topPages.map((p) => p.views));
    const empty = !firstVisit;

    return (
        <Layout>
            <SEOHead meta={meta} />

            <PageHeader
                label="Staff"
                title="Site visits"
                crumbs={[{ label: 'Home', href: '/' }, { label: 'Site work', href: '/site-work' }, { label: 'Visits' }]}
                description={
                    empty
                        ? 'No visits recorded yet. Counting starts with the next page view.'
                        : `Page views and visitors on the public site, recorded since ${formatDate(firstVisit)}. Bots, staff pages and images are not counted.`
                }
            />

            {!empty && (
                <>
                    <section className="sec" aria-labelledby="v-summary">
                        <div className="wrap">
                            <h2 id="v-summary" className="sr-only">Summary</h2>
                            <div className="vstats">
                                {summary.map((s) => (
                                    <div key={s.label} className="card card-pad">
                                        <p className="text-muted">{s.label}</p>
                                        <p className="vstat-num">{n(s.views)}</p>
                                        <p className="text-muted">page views · {n(s.visitors)} visitors</p>
                                    </div>
                                ))}
                            </div>
                            {liveSince && firstVisit !== liveSince && (
                                <p className="mt-4 text-muted">
                                    Visits before {formatDate(liveSince)} were imported from the server's access logs.
                                </p>
                            )}
                        </div>
                    </section>

                    <section className="sec sec-flush-top" aria-labelledby="v-daily">
                        <div className="wrap">
                            <div className="sec-head">
                                <h2 id="v-daily" className="h-sec">By day</h2>
                                <nav className="vrange" aria-label="Date range">
                                    {RANGES.map((r) => (
                                        <Link
                                            key={r.key}
                                            href={`/site-work/visits?range=${r.key}`}
                                            preserveScroll
                                            className={r.key === range ? 'is-on' : undefined}
                                            aria-current={r.key === range ? 'page' : undefined}
                                        >
                                            {r.label}
                                        </Link>
                                    ))}
                                </nav>
                            </div>

                            <div className="vgrid">
                                <table className="vtable">
                                    <thead>
                                        <tr><th>Day</th><th className="num">Views</th><th className="num">Visitors</th><th aria-hidden="true" /></tr>
                                    </thead>
                                    <tbody>
                                        {byDay.map((d) => (
                                            <tr key={d.day}>
                                                <td>{formatDate(d.day, 'short')}</td>
                                                <td className="num">{n(d.views)}</td>
                                                <td className="num">{n(d.visitors)}</td>
                                                <td className="bar"><Bar value={d.views} max={maxDay} /></td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>

                                <div className="vside">
                                    <table className="vtable">
                                        <thead><tr><th>Most viewed pages</th><th className="num">Views</th></tr></thead>
                                        <tbody>
                                            {topPages.map((p) => (
                                                <tr key={p.path}>
                                                    <td>
                                                        <a href={p.path} className="vpath">{p.path}</a>
                                                        <Bar value={p.views} max={maxPage} />
                                                    </td>
                                                    <td className="num">{n(p.views)}</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>

                                    <table className="vtable">
                                        <thead><tr><th>Came from</th><th className="num">Views</th></tr></thead>
                                        <tbody>
                                            {topReferrers.length ? (
                                                topReferrers.map((r) => (
                                                    <tr key={r.referrer_host}><td>{r.referrer_host}</td><td className="num">{n(r.views)}</td></tr>
                                                ))
                                            ) : (
                                                <tr><td colSpan={2} className="text-muted">No outside referrers in this range — visitors typed the address or used a bookmark.</td></tr>
                                            )}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    </section>

                    <section className="sec sec-flush-top" aria-labelledby="v-monthly">
                        <div className="wrap">
                            <h2 id="v-monthly" className="h-sec">By month</h2>
                            <table className="vtable mt-6">
                                <thead><tr><th>Month</th><th className="num">Views</th><th aria-hidden="true" /></tr></thead>
                                <tbody>
                                    {byMonth.map((m) => (
                                        <tr key={m.month}>
                                            <td>{monthLabel(m.month)}</td>
                                            <td className="num">{n(m.views)}</td>
                                            <td className="bar"><Bar value={m.views} max={maxMonth} /></td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </section>
                </>
            )}
        </Layout>
    );
}
