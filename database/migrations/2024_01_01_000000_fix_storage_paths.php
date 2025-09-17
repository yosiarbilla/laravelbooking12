<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        // Update payment_proof_path dari payment_proofs ke proofs/payments
        DB::table('bookings')
            ->where('payment_proof_path', 'LIKE', 'payment_proofs/%')
            ->update([
                'payment_proof_path' => DB::raw("REPLACE(payment_proof_path, 'payment_proofs/', 'proofs/payments/')")
            ]);

        // Update document_path dari payment_proofs ke proofs/documents (jika ada)
        DB::table('bookings')
            ->where('document_path', 'LIKE', 'payment_proofs/%')
            ->update([
                'document_path' => DB::raw("REPLACE(document_path, 'payment_proofs/', 'proofs/documents/')")
            ]);
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        // Revert payment_proof_path dari proofs/payments ke payment_proofs
        DB::table('bookings')
            ->where('payment_proof_path', 'LIKE', 'proofs/payments/%')
            ->update([
                'payment_proof_path' => DB::raw("REPLACE(payment_proof_path, 'proofs/payments/', 'payment_proofs/')")
            ]);

        // Revert document_path dari proofs/documents ke payment_proofs (jika ada)
        DB::table('bookings')
            ->where('document_path', 'LIKE', 'proofs/documents/%')
            ->update([
                'document_path' => DB::raw("REPLACE(document_path, 'proofs/documents/', 'payment_proofs/')")
            ]);
    }
};
