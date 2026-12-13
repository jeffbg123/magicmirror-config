# MagicMirror² Living Room Setup

Custom "Midnight Bento" configuration and styling for the Raspberry Pi (`pi-mirror`) living room display.

> [!CAUTION]
> **`config.js` contains private Google Calendar iCal URLs and Trello API credentials.**  
> Keep this repository **Private** on GitHub.

## Files
* `config.js` → `~/MagicMirror/config/config.js`
* `custom.css` → `~/MagicMirror/config/custom.css`

## Deploy Changes to the Pi
From PowerShell on Windows (uses SSH key `~/.ssh/id_ed25519`):

```powershell
scp "C:\Projects\MagicMirror\custom.css" pi@pi-mirror:~/MagicMirror/config/custom.css
scp "C:\Projects\MagicMirror\config.js" pi@pi-mirror:~/MagicMirror/config/config.js
ssh pi@pi-mirror "pm2 restart mm"
```

## Installed Custom Modules (`~/MagicMirror/modules/`)
* `MMM-CalendarExt3Agenda` — Multi-calendar agenda view
* `MMM-MyScoreboard` (`dathbe/MMM-MyScoreboard`) — NFL, MLB, NBA, NHL scores
* `MMM-ImageSlideshow` — Local photo frame (`modules/MMM-ImageSlideshow/photos`)
* `MMM-CountEvents` (+ `MMM-CustomElementTime`) — Event countdowns
* `MMM-Trello` — To-Do card list

## Display Schedule (`crontab` on `pi-mirror`)
* `20:00` — `vcgencmd display_power 0` (screen off)
* `06:00` — `vcgencmd display_power 1` (screen on)
