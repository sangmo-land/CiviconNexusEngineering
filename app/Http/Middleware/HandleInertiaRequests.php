<?php

namespace App\Http\Middleware;

use App\Models\SiteVisit;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\DB;
use Throwable;
use Inertia\Middleware;

class HandleInertiaRequests extends Middleware
{
    /**
     * The root template that's loaded on the first page visit.
     *
     * @see https://inertiajs.com/server-side-setup#root-template
     *
     * @var string
     */
    protected $rootView = 'app';

    /**
     * Determines the current asset version.
     *
     * @see https://inertiajs.com/asset-versioning
     */
    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    /**
     * Define the props that are shared by default.
     *
     * @see https://inertiajs.com/shared-data
     *
     * @return array<string, mixed>
     */
    public function share(Request $request): array
    {
        return [
            ...parent::share($request),
            'flash' => [
                'success' => fn () => $request->session()->get('success'),
                'error' => fn () => $request->session()->get('error'),
            ],
            'siteVisits' => fn () => $this->siteVisits(),
            // Signed in to the Filament admin (/admin): show an Admin button in the header.
            'isAdmin' => fn () => $request->user() !== null,
        ];
    }

    /**
     * Total site visits for the footer counter: one visit = one visitor on one day,
     * so reloading or opening several pages doesn't inflate it. Cached for 10 minutes.
     */
    private function siteVisits(): ?int
    {
        try {
            return Cache::remember('footer.site_visits', 600, fn () => (int) DB::query()
                ->fromSub(SiteVisit::query()->select('visitor')->selectRaw('DATE(visited_at) as day')->groupBy('visitor', 'day'), 'v')
                ->count());
        } catch (Throwable) {
            return null; // table not created yet
        }
    }
}
