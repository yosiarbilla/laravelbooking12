<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use Illuminate\Foundation\Auth\EmailVerificationRequest;
use Illuminate\Http\RedirectResponse;

class VerifyEmailController extends Controller
{
    /**
     * Mark the authenticated user's email address as verified.
     */
    public function __invoke(EmailVerificationRequest $request): RedirectResponse
    {
        if ($request->user()->hasVerifiedEmail()) {
            $redirectRoute = $request->user()->isAdmin() ? 'dashboard' : 'home';
            return redirect()->intended(route($redirectRoute, absolute: false).'?verified=1');
        }

        $request->fulfill();

        $redirectRoute = $request->user()->isAdmin() ? 'dashboard' : 'home';
        return redirect()->intended(route($redirectRoute, absolute: false).'?verified=1');
    }
}
