<?php

namespace App\Http\Controllers;

use App\Models\SiteVisit;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;
use Inertia\Inertia;

class SiteVisitController extends Controller
{
    private const RANGES = ['7' => 7, '30' => 30, '90' => 90, 'all' => null];

    public function index(Request $request)
    {
        $this->ensureTable();

        $range = array_key_exists($request->query('range'), self::RANGES) ? $request->query('range') : '30';
        $days = self::RANGES[$range];
        $from = $days ? now()->startOfDay()->subDays($days - 1) : null;

        $scoped = fn () => SiteVisit::query()->when($from, fn ($q) => $q->where('visited_at', '>=', $from));

        $totals = fn ($since) => SiteVisit::query()
            ->when($since, fn ($q) => $q->where('visited_at', '>=', $since))
            ->selectRaw('COUNT(*) as views, COUNT(DISTINCT visitor) as visitors')
            ->first();

        $summary = collect([
            'Today' => now()->startOfDay(),
            'Last 7 days' => now()->startOfDay()->subDays(6),
            'Last 30 days' => now()->startOfDay()->subDays(29),
            'All time' => null,
        ])->map(fn ($since, $label) => [
            'label' => $label,
            'views' => (int) $totals($since)->views,
            'visitors' => (int) $totals($since)->visitors,
        ])->values();

        $byDay = $scoped()
            ->selectRaw('DATE(visited_at) as day, COUNT(*) as views, COUNT(DISTINCT visitor) as visitors')
            ->groupBy('day')
            ->orderBy('day', 'desc')
            ->get()
            ->map(fn ($r) => ['day' => (string) $r->day, 'views' => (int) $r->views, 'visitors' => (int) $r->visitors]);

        // Fill empty days for short ranges so quiet days show as 0.
        if ($days) {
            $have = $byDay->keyBy('day');
            $byDay = collect(range(0, $days - 1))->map(function ($i) use ($have) {
                $day = now()->subDays($i)->toDateString();

                return $have[$day] ?? ['day' => $day, 'views' => 0, 'visitors' => 0];
            });
        }

        $byMonth = SiteVisit::query()
            ->selectRaw('DATE(visited_at) as day, COUNT(*) as views')
            ->groupBy('day')
            ->get()
            ->groupBy(fn ($r) => substr((string) $r->day, 0, 7))
            ->map(fn ($rows, $month) => ['month' => $month, 'views' => (int) $rows->sum('views')])
            ->sortKeysDesc()
            ->values();

        return Inertia::render('SiteWork/Visits', [
            'meta' => [
                'title' => 'Site visits',
                'description' => 'Visitor numbers for the public website',
            ],
            'range' => $range,
            'summary' => $summary,
            'byDay' => $byDay,
            'byMonth' => $byMonth,
            'topPages' => $scoped()->select('path', DB::raw('COUNT(*) as views'))
                ->groupBy('path')->orderByDesc('views')->limit(15)->get(),
            'topReferrers' => $scoped()->whereNotNull('referrer_host')
                ->select('referrer_host', DB::raw('COUNT(*) as views'))
                ->groupBy('referrer_host')->orderByDesc('views')->limit(10)->get(),
            'firstVisit' => optional(SiteVisit::min('visited_at'), fn ($d) => Carbon::parse($d)->toDateString()),
            'liveSince' => optional(SiteVisit::where('source', 'live')->min('visited_at'), fn ($d) => Carbon::parse($d)->toDateString()),
        ]);
    }

    /**
     * The site is deployed by committing, with no shell to run `php artisan migrate`,
     * so the first visit to this page creates the visits table if it is missing.
     * It runs only this one migration, which is recorded as usual.
     */
    private function ensureTable(): void
    {
        if (Schema::hasTable('site_visits')) {
            return;
        }

        Artisan::call('migrate', [
            '--path' => 'database/migrations/2026_12_19_000001_create_site_visits_table.php',
            '--force' => true,
        ]);
    }
}
