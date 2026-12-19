<?php

namespace App\Support;

/**
 * Shared rules for what counts as a page visit, used both by the live
 * middleware and by the access-log importer so the numbers match.
 */
class VisitRules
{
    private const BOT_PATTERN = '/bot|crawl|spider|slurp|scrap|fetch|curl|wget|python|java\/|go-http|okhttp|axios|node-fetch|headless|phantom|lighthouse|pagespeed|preview|monitor|uptime|pingdom|facebookexternalhit|whatsapp|telegram|semrush|ahrefs|mj12|dotbot|petalbot|bytespider|gptbot|claude|ccbot|dataprovider|validator|feed/i';

    private const SKIP_PREFIXES = ['/img/', '/build/', '/storage/', '/images/', '/fonts/', '/js/', '/css/', '/site-work', '/up', '/api/', '/.well-known/'];

    public static function isBot(?string $userAgent): bool
    {
        return $userAgent === null || trim($userAgent) === '' || $userAgent === '-'
            || preg_match(self::BOT_PATTERN, $userAgent) === 1;
    }

    /** Normalise a request path; null when it is not a page we count. */
    public static function pagePath(string $uri): ?string
    {
        $path = '/'.ltrim((string) parse_url($uri, PHP_URL_PATH), '/');
        $path = $path === '/' ? '/' : rtrim($path, '/');

        foreach (self::SKIP_PREFIXES as $prefix) {
            if ($path === rtrim($prefix, '/') || str_starts_with($path, $prefix)) {
                return null;
            }
        }

        // Files (sitemap.xml, robots.txt, favicon.ico, wp-login.php probes, ...)
        if (preg_match('/\.[a-z0-9]{1,5}$/i', $path)) {
            return null;
        }

        return mb_substr($path, 0, 255);
    }

    public static function visitorHash(?string $ip, ?string $userAgent): string
    {
        return hash_hmac('sha256', ($ip ?? '').'|'.($userAgent ?? ''), (string) config('app.key'));
    }

    /** External referrer host, or null for direct / internal navigation. */
    public static function referrerHost(?string $referrer, ?string $ownHost): ?string
    {
        if (! $referrer || $referrer === '-') {
            return null;
        }

        $host = strtolower((string) parse_url($referrer, PHP_URL_HOST));
        $host = preg_replace('/^www\./', '', $host);
        $own = preg_replace('/^www\./', '', strtolower((string) $ownHost));

        return $host === '' || $host === $own ? null : mb_substr($host, 0, 191);
    }
}
