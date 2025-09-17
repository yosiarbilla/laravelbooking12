<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::create('reservations', function (Blueprint $table) {
            $table->id();
            $table->string('invoice')->unique();
            $table->string('full_name');
            $table->string('phone');
            $table->string('email')->nullable();
            $table->date('booking_date');
            $table->string('shift');
            $table->enum('category', ['umum', 'pelajar']);
            $table->json('seats');
            $table->unsignedInteger('total_price');
            $table->enum('status', ['pending', 'paid', 'confirmed'])->default('pending');
            $table->string('document_path')->nullable(); // KTP/Kartu Pelajar
            $table->string('proof_path')->nullable(); // Bukti transfer
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('reservations');
    }
};


