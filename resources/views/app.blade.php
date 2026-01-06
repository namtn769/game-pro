<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Game Project</title>
    @viteReactRefresh 
    @vite('resources/js/app.jsx')
    @inertiaHead
    <link rel="icon" type="image/x-icon" href="{{ asset('favicon.ico') }}">
</head>
<body style="background-color: #000;">
    @inertia
</body>
</html>