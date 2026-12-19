<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('site_visits', function (Blueprint $table) {
            $table->id();
            $table->timestamp('visited_at')->index();
            $table->string('path', 255);
            $table->char('visitor', 64)->index();          // salted hash of IP + user agent, never the raw IP
            $table->string('referrer_host', 191)->nullable();
            $table->string('source', 10)->default('live');  // live | import
            $table->char('fingerprint', 64)->nullable()->unique(); // imported log line hash, stops double imports
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('site_visits');
    }
};
