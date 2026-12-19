<?php

namespace Tests\Feature;

use App\Models\SiteVisit;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class SiteVisitTest extends TestCase
{
    use RefreshDatabase;

    private const BROWSER = 'Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 Chrome/131.0 Mobile Safari/537.36';

    public function test_page_views_are_recorded(): void
    {
        $this->withHeaders(['User-Agent' => self::BROWSER, 'Referer' => 'https://www.google.com/search?q=civicon'])
            ->get('/services')->assertOk();

        $visit = SiteVisit::sole();
        $this->assertSame('/services', $visit->path);
        $this->assertSame('google.com', $visit->referrer_host);
        $this->assertSame('live', $visit->source);
        $this->assertSame(64, strlen($visit->visitor));
    }

    public function test_bots_staff_pages_and_missing_pages_are_not_recorded(): void
    {
        $this->withHeaders(['User-Agent' => 'Mozilla/5.0 (compatible; Googlebot/2.1)'])->get('/services');
        $this->withHeaders(['User-Agent' => self::BROWSER])->get('/site-work');
        $this->withHeaders(['User-Agent' => self::BROWSER])->get('/sitemap.xml');
        $this->withHeaders(['User-Agent' => self::BROWSER])->get('/projects/does-not-exist');
        $this->withHeaders(['User-Agent' => self::BROWSER])->post('/contact', []);

        $this->assertSame(0, SiteVisit::count());
    }

    public function test_access_logs_import_once_and_stop_where_live_tracking_starts(): void
    {
        SiteVisit::create(['visited_at' => '2026-12-18 00:00:00', 'path' => '/', 'visitor' => str_repeat('a', 64), 'source' => 'live']);

        $log = tempnam(sys_get_temp_dir(), 'log');
        file_put_contents($log, implode("\n", [
            '41.202.1.1 - - [16/Dec/2026:09:12:01 +0100] "GET / HTTP/1.1" 200 5120 "https://www.facebook.com/" "'.self::BROWSER.'"',
            '41.202.1.1 - - [16/Dec/2026:09:12:30 +0100] "GET /projects?page=2 HTTP/1.1" 200 5120 "https://civicon.test/" "'.self::BROWSER.'"',
            '41.202.1.1 - - [16/Dec/2026:09:12:31 +0100] "GET /build/assets/app.js HTTP/1.1" 200 9000 "-" "'.self::BROWSER.'"',
            '66.249.1.1 - - [16/Dec/2026:10:00:00 +0100] "GET /services HTTP/1.1" 200 5120 "-" "Googlebot/2.1"',
            '41.202.1.2 - - [17/Dec/2026:11:00:00 +0100] "GET /missing HTTP/1.1" 404 100 "-" "'.self::BROWSER.'"',
            '41.202.1.3 - - [18/Dec/2026:11:00:00 +0100] "GET /contact HTTP/1.1" 200 5120 "-" "'.self::BROWSER.'"',
            'garbage line',
        ]));

        $this->artisan('visits:import', ['files' => [$log], '--host' => 'civicon.test'])->assertSuccessful();
        $this->artisan('visits:import', ['files' => [$log], '--host' => 'civicon.test'])->assertSuccessful();

        $imported = SiteVisit::where('source', 'import')->orderBy('visited_at')->get();
        $this->assertSame(['/', '/projects'], $imported->pluck('path')->all());
        $this->assertSame(['facebook.com', null], $imported->pluck('referrer_host')->all());
        $this->assertSame('2026-12-16 08:12:01', $imported[0]->visited_at->format('Y-m-d H:i:s'));
        $this->assertSame($imported[0]->visitor, $imported[1]->visitor);

        unlink($log);
    }

    public function test_stats_page_creates_the_table_when_it_is_missing(): void
    {
        \Illuminate\Support\Facades\Schema::drop('site_visits');
        \Illuminate\Support\Facades\DB::table('migrations')->where('migration', '2026_12_19_000001_create_site_visits_table')->delete();

        $this->get('/site-work/visits')->assertOk();

        $this->assertTrue(\Illuminate\Support\Facades\Schema::hasTable('site_visits'));
        $this->assertTrue(\Illuminate\Support\Facades\DB::table('migrations')->where('migration', '2026_12_19_000001_create_site_visits_table')->exists());
    }

    public function test_footer_counts_one_visit_per_visitor_per_day(): void
    {
        foreach (['2026-12-01 09:00', '2026-12-01 15:00', '2026-12-02 09:00'] as $at) {
            SiteVisit::create(['visited_at' => $at, 'path' => '/', 'visitor' => str_repeat('a', 64), 'source' => 'live']);
        }
        SiteVisit::create(['visited_at' => '2026-12-01 10:00', 'path' => '/', 'visitor' => str_repeat('b', 64), 'source' => 'live']);

        // The request itself is recorded after the props are built, so it isn't in the total yet.
        $this->withHeaders(['User-Agent' => 'Googlebot'])->get('/services')
            ->assertInertia(fn (Assert $page) => $page->where('siteVisits', 3));
    }

    public function test_admin_button_only_shows_for_signed_in_users(): void
    {
        $this->get('/services')->assertInertia(fn (Assert $page) => $page->where('isAdmin', false));

        $this->actingAs(\App\Models\User::factory()->create())
            ->get('/services')->assertInertia(fn (Assert $page) => $page->where('isAdmin', true));
    }

    public function test_stats_page_shows_totals(): void
    {
        SiteVisit::create(['visited_at' => now(), 'path' => '/', 'visitor' => str_repeat('a', 64), 'source' => 'live']);
        SiteVisit::create(['visited_at' => now(), 'path' => '/services', 'visitor' => str_repeat('a', 64), 'source' => 'live']);
        SiteVisit::create(['visited_at' => now()->subDays(40), 'path' => '/', 'visitor' => str_repeat('b', 64), 'source' => 'import']);

        $this->get('/site-work/visits?range=all')->assertOk()->assertInertia(fn (Assert $page) => $page
            ->component('SiteWork/Visits')
            ->where('summary.0.views', 2)
            ->where('summary.0.visitors', 1)
            ->where('summary.3.views', 3)
            ->where('summary.3.visitors', 2)
            ->where('topPages.0.path', '/')
            ->where('topPages.0.views', 2)
            ->has('byMonth', 2)
            ->where('liveSince', now()->toDateString())
        );

        $this->get('/site-work/visits')->assertOk()->assertInertia(fn (Assert $page) => $page->where('range', '30')->has('byDay', 30));
    }
}
