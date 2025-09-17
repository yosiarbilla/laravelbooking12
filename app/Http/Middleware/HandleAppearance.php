<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\View;
use Symfony\Component\HttpFoundation\Response;

class HandleAppearance
{
    /**
     * Handle an incoming request.
     *
     * @param  \Closure(\Illuminate\Http\Request): (\Symfony\Component\HttpFoundation\Response)  $next
     */
    public function handle(Request $request, Closure $next): Response
    {
        // Determine appearance based on URL path (more reliable for public pages)
        $appearance = 'system'; // default
        
        $isAdminPage = $request->is('admin*') || 
                      $request->is('dashboard*') || 
                      $request->is('manage-booking*') || 
                      $request->is('setting-booking*') || 
                      $request->is('settings*');
        
        if ($isAdminPage) {
            // Admin appearance
            $appearance = $request->cookie('admin_appearance') ?? 'system';
        } else {
            // User appearance
            $appearance = $request->cookie('user_appearance') ?? 'system';
        }

        View::share('appearance', $appearance);

        return $next($request);
    }
}
