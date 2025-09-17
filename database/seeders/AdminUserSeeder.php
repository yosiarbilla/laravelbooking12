<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class AdminUserSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        User::create([
            'name' => 'Admin Libmontr19',
            'email' => 'adminlibmontr19@gmail.com',
            'password' => Hash::make('libmonsang4r54321!'),
            'role' => 'admin',
            'email_verified_at' => now(),
        ]);
    }
}
