<?php

namespace App\Console\Commands;

use App\Models\SiteVisit;
use App\Support\VisitRules;
use Carbon\Carbon;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\DB;

/**
 * Backfills site_visits from web-server access logs (Apache/Nginx "combined"
 * format, plain or .gz) so history before live tracking started is counted.
 */
class ImportVisits extends Command
{
    protected $signature = 'visits:import
        {files* : Access log files (.log or .gz)}
        {--since= : Ignore requests before this date, e.g. 2026-12-15}
        {--until= : Ignore requests from this date on (default: when live tracking started)}
        {--host= : The site domain, used to tell internal from external referrers (default: APP_URL host)}';

    protected $description = 'Import past page visits from web-server access logs';

    // 1.2.3.4 - - [19/Dec/2026:10:00:00 +0100] "GET /path HTTP/1.1" 200 1234 "referrer" "user agent"
    private const LINE = '/^(?:\S+:\d+\s+)?(\S+) \S+ \S+ \[([^\]]+)\] "(\S+) (\S+)[^"]*" (\d{3}) \S+(?: "([^"]*)" "([^"]*)")?/';

    public function handle(): int
    {
        $since = $this->option('since') ? Carbon::parse($this->option('since'))->startOfDay() : null;
        $until = $this->option('until')
            ? Carbon::parse($this->option('until'))->startOfDay()
            : SiteVisit::where('source', 'live')->min('visited_at');
        $until = $until ? Carbon::parse($until) : null;
        $host = $this->option('host') ?: parse_url((string) config('app.url'), PHP_URL_HOST);

        if ($until) {
            $this->line("Importing requests before {$until} (live tracking covers the rest).");
        }

        $imported = 0;
        $skipped = 0;

        foreach ($this->argument('files') as $file) {
            if (! is_readable($file)) {
                $this->error("Cannot read {$file}");

                return self::FAILURE;
            }

            $handle = str_ends_with($file, '.gz') ? gzopen($file, 'r') : fopen($file, 'r');
            $batch = [];

            while (($line = str_ends_with($file, '.gz') ? gzgets($handle) : fgets($handle)) !== false) {
                $row = $this->parse(rtrim($line, "\r\n"), $host, $since, $until);

                if ($row === null) {
                    $skipped++;
                    continue;
                }

                $batch[] = $row;

                if (count($batch) >= 500) {
                    $imported += DB::table('site_visits')->insertOrIgnore($batch);
                    $batch = [];
                }
            }

            if ($batch) {
                $imported += DB::table('site_visits')->insertOrIgnore($batch);
            }

            str_ends_with($file, '.gz') ? gzclose($handle) : fclose($handle);
            $this->info("Read {$file}");
        }

        $this->info("Imported {$imported} page visits ({$skipped} lines were assets, bots, errors, out of range or already imported).");

        return self::SUCCESS;
    }

    private function parse(string $line, ?string $host, ?Carbon $since, ?Carbon $until): ?array
    {
        if (! preg_match(self::LINE, $line, $m)) {
            return null;
        }

        [, $ip, $time, $method, $uri, $status] = $m;
        $referrer = $m[6] ?? null;
        $agent = $m[7] ?? null;

        if ($method !== 'GET' || $status !== '200' || VisitRules::isBot($agent)) {
            return null;
        }

        $path = VisitRules::pagePath($uri);
        $at = Carbon::createFromFormat('d/M/Y:H:i:s O', $time);

        if ($path === null || $at === false) {
            return null;
        }

        $at->setTimezone(config('app.timezone'));

        if (($since && $at->lt($since)) || ($until && $at->gte($until))) {
            return null;
        }

        return [
            'visited_at' => $at->format('Y-m-d H:i:s'),
            'path' => $path,
            'visitor' => VisitRules::visitorHash($ip, $agent),
            'referrer_host' => VisitRules::referrerHost($referrer, $host),
            'source' => 'import',
            'fingerprint' => hash('sha256', $line),
        ];
    }
}
