<!DOCTYPE html>
@php
    // Jangan pernah mengikuti system theme; fallback ke light jika bukan 'dark'
    $resolvedAppearance = ($appearance ?? 'light') === 'dark' ? 'dark' : 'light';
@endphp
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}" @class(['dark' => $resolvedAppearance === 'dark'])>
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <meta name="csrf-token" content="{{ csrf_token() }}">

        {{-- Disable following system theme; theme applied via React hook/middleware only --}}

        {{-- Inline style to set the HTML background color based on our theme in app.css --}}
        <style>
            html {
                background-color: oklch(1 0 0);
            }

            html.dark {
                background-color: oklch(0.145 0 0);
            }
        </style>

        <title inertia>{{ config('app.name', 'The Room 19') }}</title>

        <link rel="icon" href="/logotr19.png" sizes="any">
        <link rel="icon" href="/logotr19.png" type="image/png">
        <link rel="apple-touch-icon" href="/logotr19.png">

        <link rel="preconnect" href="https://fonts.bunny.net">
        <link href="https://fonts.bunny.net/css?family=instrument-sans:400,500,600" rel="stylesheet" />

        @viteReactRefresh
        @vite(['resources/js/app.tsx', "resources/js/pages/{$page['component']}.tsx"])
        @inertiaHead
    </head>
    <body class="font-sans antialiased">
        @inertia
    </body>
</html>
