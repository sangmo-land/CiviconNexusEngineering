<?php

namespace App\Http\Middleware;

use App\Models\SiteVisit;
use App\Support\VisitRules;
use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;
use Throwable;

class RecordVisit
{
    public function handle(Request $request, Closure $next): Response
    {
        $response = $next($request);

        try {
            if ($this->shouldRecord($request, $response)) {
                SiteVisit::create([
                    'visited_at' => now(),
                    'path' => VisitRules::pagePath($request->getRequestUri()),
                    'visitor' => VisitRules::visitorHash($request->ip(), $request->userAgent()),
                    'referrer_host' => VisitRules::referrerHost($request->headers->get('referer'), $request->getHost()),
                    'source' => 'live',
                ]);
            }
        } catch (Throwable $e) {
            report($e); // never let visit counting break a page
        }

        return $response;
    }

    private function shouldRecord(Request $request, Response $response): bool
    {
        if (! $request->isMethod('GET') || $response->getStatusCode() !== 200) {
            return false;
        }

        // Inertia partial reloads and link prefetches are not page views.
        if ($request->headers->has('X-Inertia-Partial-Component')
            || $request->headers->get('Purpose') === 'prefetch'
            || $request->headers->get('Sec-Purpose') === 'prefetch'
            || $request->headers->has('X-Inertia-Prefetch')) {
            return false;
        }

        $isPage = $response->headers->has('X-Inertia')
            || str_contains((string) $response->headers->get('Content-Type'), 'text/html');

        return $isPage
            && VisitRules::pagePath($request->getRequestUri()) !== null
            && ! VisitRules::isBot($request->userAgent());
    }
}
