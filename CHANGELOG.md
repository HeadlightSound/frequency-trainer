# Frequency Trainer — Version history

Versions use decimal notation. Earlier commit messages retain their original version numbers so that existing history and deployments remain intact.

| Version | Original label | Changes |
|---|---|---|
| **4.2** | Cleaner Graphic Learn feedback | Removes messages encouraging unassisted matching, without changing the learning progression or preview controls. |
| **4.1** | Hide test round header | Removes the redundant round counter from EQ Test and Tone Test; the timed challenge panel retains its own progress indicator. |
| **4.0** | Per-tab rounds | Learn, Graphic Learn, Harmonic Learn, Practice EQ and Practice Tone keep independent session round numbers; only Next Round after a submitted answer advances them. Timed tests keep their own question numbers. |
| **3.9** | Same-host audio library | All 98 approved CC0 previews served directly by Netlify; long previews are trimmed to short excerpts without re-encoding, with browser caching and seamless loop handling preserved. |
| **3.8** | Reset all training data | Adds a confirmed global reset and explains browser-local storage; retains the demo audio cache for faster loading. |
| **3.7** | Live EQ test controls | Gain and Q remain adjustable during EQ tests; neither defines the benchmark or is restored by repeating a benchmark. |
| **3.6** | Graphic Learn top ratings | Right on for scores of 92 or more; EXACTLY for truly identical frequency or full EQ settings, rather than a rounded score. |
| **3.5** | Quick test feedback and descriptive graphic ratings | Brief check/cross in timed and paced tests; Graphic Learn shows qualitative match ratings and a typical match instead of numeric percentages. |
| **3.4** | Timed EQ and Tone tests | Adds timed and paced challenges, pre-test setup, A440 access, scorecards, frequency heatmaps, benchmark history, and targeted practice. |
| **3.3** | Harmonic partial labels | Shows the harmonic or subharmonic number underneath each frequency choice. |
| **3.2** | Harmonic Learn audition buttons | Adds a separate unlimited Listen row for each displayed partial in tone and EQ modes, without selecting an answer. |
| **3.1** | Expanded audition library and faster cycling | Adds 58 approved CC0 clips (101 total), source note, 24-item look-ahead, up to 16 decoded passages, and continuous Random passage playback. Longer Freesound tracks use 24-second excerpts. |
| **3.0** | Faster music caching | Preloads 12 randomized passages with parallel downloads, decodes up to eight ahead, persists approved previews on-device, and prioritizes already-ready passages on subsequent draws. |
| **2.9** | Startup preloading | Starts fetching and, where supported, decoding the shared opening music queue on page load. Hides the redundant built-in recording label. |
| **2.8** | Anonymous library playback | Hides individual built-in recording titles during use and loading; personal uploads retain their filename. |
| **2.7** | Spectral balance vocabulary | Play shows overlapping frequency-specific excess and deficiency terms from the supplied chart, along with the tonal effect of a boost or cut. |
| **2.6** | Queue preloading | Automatically preloads the current and next two queued library passages, with a bounded decoded and compressed cache and priority for foreground playback. |
| **2.5** | Random music | Removes individual track pickers; automatically draws library passages, with a 75% combined first-draw chance for the three supplied recordings and a Random passage button. |
| **2.4** | Personal audio + proportional Q | One local recording is reusable across all music-capable modes; Play uses gain-dependent proportional Q instead of a bandwidth slider. |
| **2.3** | Music library | Adds 43 music passages (three supplied recordings followed by 40 approved CC0 clips), with crossfaded repeating loops in Play, EQ training, and optional Learn music rounds. |
| **2.2** | Play | Interactive boost/cut EQ with descriptive frequency vocabulary, noise and local recordings. |
| **2.1** | v21 | Harmonic quiz refreshes choices between rounds, prioritizing five entirely new frequencies when enough partials are available. |
| [2.0](https://github.com/HeadlightSound/frequency-trainer/commit/5071c5fc37a1021a6671e89896ff9c6f63a884c5) | v20 | Locked-root Harmonic Learn, harmonic explorer, tone/EQ switching. |
| [1.9](https://github.com/HeadlightSound/frequency-trainer/commit/76dedac86d02fc2960239c725fde4a58e96c1497) | v19 | Enable waveform and noise switching in Learn. |
| [1.8](https://github.com/HeadlightSound/frequency-trainer/commit/dfa5158d403142713ce1b7e8f9e8cdbd92bd5af7) | v18 | First complete GitHub release; progressive Graphic Learn, frequency-only/full-curve scoring, and master reset. |

Versions 1.7 and earlier correspond to the earlier ChatGPT-hosted iterations (v17 and earlier). They were not imported as individual commits when the GitHub repository was created.
