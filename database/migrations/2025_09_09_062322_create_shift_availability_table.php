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
        Schema::create('shift_availability', function (Blueprint $table) {
            $table->id();
            $table->date('date');
            $table->boolean('shift_a')->default(true);
            $table->boolean('shift_b')->default(true);
            $table->boolean('shift_c')->default(true);
            $table->timestamps();
            
            $table->unique('date'); // Ensure one record per date
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('shift_availability');
    }
};