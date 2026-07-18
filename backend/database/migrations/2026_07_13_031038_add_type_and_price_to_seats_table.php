<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up()
{
    Schema::table('seats', function (Blueprint $table) {
        $table->string('type')->default('Normal'); // VIP හෝ Normal
        $table->decimal('price', 8, 2)->default(0); // ඒ ඒ සීට් එකේ මිල
    });
}
    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('seats', function (Blueprint $table) {
            //
        });
    }
};
