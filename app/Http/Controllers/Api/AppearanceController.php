<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;

class AppearanceController extends Controller
{
    /**
     * Get appearance setting for current user
     */
    public function get(Request $request): JsonResponse
    {
        $appearance = $request->cookie('appearance') ?? 'system';
        
        return response()->json([
            'appearance' => $appearance
        ]);
    }

    /**
     * Update appearance setting for current user
     */
    public function update(Request $request): JsonResponse
    {
        $request->validate([
            'appearance' => 'required|in:light,dark,system'
        ]);

        $appearance = $request->input('appearance');
        
        // Set cookie with different names based on user role
        $cookieName = $request->user() && $request->user()->isAdmin() 
            ? 'admin_appearance' 
            : 'user_appearance';

        return response()->json([
            'appearance' => $appearance,
            'message' => 'Appearance setting updated successfully'
        ])->cookie($cookieName, $appearance, 60 * 24 * 30); // 30 days
    }
}