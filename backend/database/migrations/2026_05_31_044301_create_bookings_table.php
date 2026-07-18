<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('bookings', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained('users')->onDelete('cascade'); // FK to users
            $table->foreignId('event_id')->constrained('events')->onDelete('cascade'); // FK to events
            $table->foreignId('seat_id')->constrained('seats')->onDelete('cascade'); // FK to seats
            $table->enum('status', ['Pending', 'Paid', 'Cancelled'])->default('Pending');
            $table->string('confirmation_code', 20);
            $table->timestamp('booked_at')->useCurrent();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('bookings');
    }
};
