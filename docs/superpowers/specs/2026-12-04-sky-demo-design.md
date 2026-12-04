# Sky demo

The user approved manual controls and automatic playback together. Open the demo with `?skyDemo=1`; keep normal visits on the existing live, location-aware sky.

Provide a floating, accessible panel with a local calendar date, time field, time slider, Dawn/Day/Dusk/Night presets, Play/Pause and Return to real time. One simulated day loops in 60 real seconds. Manual changes pause playback. Start at 21:00 so the moon is visible immediately beside the central navigation. Date controls the real lunar phase.

Use the clock fallback model in demo (sunrise 06:00, sunset 18:00, moon opposite), explicitly described in the panel. This makes each preset predictable and permits viewing every lunar phase at night regardless of location. Normal mode continues using geolocation and season. Do not request location just for a demo visit; request/recover it when returning to live mode.

Render controls into document.body through a React portal, outside the decorative background's negative stacking context and aria-hidden subtree. Initialize query/time after hydration. Clean up playback timers, resume live clock correctly, and preserve other URL parameters when closing the demo. No new dependencies.
