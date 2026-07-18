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
    Schema::table('events', function (Blueprint $table) {
        $table->integer('total_seats')->default(100)->after('category'); // මුළු ආසන ගණන
        $table->string('image_path')->nullable()->after('total_seats'); // ඉමේජ් එක සේව් වන පාත් එක
    });
}

public function down()
{
    Schema::table('events', function (Blueprint $table) {
        $table->dropColumn(['total_seats', 'image_path']);
    });
}
};
