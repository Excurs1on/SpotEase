# SpotEase
[简体中文](README.md) · Windows desktop · 1.0 Beta

A free community toolkit for Chinese-speaking Spotify listeners. Open `Preview.html` after extraction to try the signature editor, clock and sample recommendations without signing in.

## Setup

Install Spotify Desktop, Spicetify in its default configuration directory and Node.js 18 or newer. For bilingual lyrics, install Spicy Lyrics separately. Extract the full archive and run `Install.cmd` as your regular user. The installer uses Chinese prompts and reloads Spotify.

| Input | Effect |
| --- | --- |
| 1 | Install modules 2–5, including the login service |
| 2 | Edit both sides of the signature with Alt + Shift + S |
| 3 | Casablanca and Qingdao clocks, volume, queue and ambient lighting |
| 4 | Orbit daily discovery and playlist management |
| 5 | Traditional Chinese lyrics from NetEase with a Windows login service |

Combine digits such as 23. Orbit uses your reference playlists and available listening history. It can create a private 20-track playlist at 09:00 local time or later that day when Spotify opens. It may remove its unchanged playlist from yesterday after verifying the new one. Save a separate copy to keep it. Imported history stays local. Filtering cannot guarantee all songs are new.

Module 5 sends track information to NetEase for matching. Translations depend on availability. The optional Local and Local3B folders offer an alternative with Ollama and Spicy Lyric Translator. Use one translation provider at a time. Models are separate downloads.

## Removal

For module 5 run Background/Disable.cmd first to stop the service and disable login startup. Run Remove.cmd in each unwanted module folder (Signature, Duo, Orbit or Lyrics). Removing extensions does not undo cloud playlist changes.

Unaffiliated with Spotify or NetEase. See [third-party notices](NOTICES.md). Report bugs with version numbers and reproduction steps, omitting private data.
