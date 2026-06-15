CA Final AIR-1 Battlefield — Timer Fix Build

Fixes included:
- Pomodoro/Deep Study timer now opens fullscreen overlay but keeps counting even if Android/Chrome exits native fullscreen.
- Timer uses wall-clock end time, so background/minimized time catches up accurately when the app is reopened.
- Central live watch is forced by heartbeat + requestAnimationFrame while foreground.
- Screen Wake Lock is requested during active timers where supported to prevent the screen from sleeping during fullscreen study.

Install:
1. Upload every file from this folder to the root of your hosting site.
2. Open the HTTPS public site, preferably /index.html?timerfix=v4#time.
3. Uninstall old app and clear site data before reinstalling if the old app remains cached.
