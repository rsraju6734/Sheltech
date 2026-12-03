# Hero construction film — production and integration spec

Status: **the integration is built; the MP4 is not in the project.**

This project cannot generate video. The only media tooling available here produces
still images. So the hero now loads a real `<video>` element and plays genuine
footage if it exists — it does **not** synthesise a build-up with CSS, zoom a
photograph, or run a slideshow. Until the film is rendered and dropped into
`public/videos/`, the hero shows the poster still and says so in the card.

Files the hero expects:

| Path                                    | Use                          |
| --------------------------------------- | ---------------------------- |
| `public/videos/construction-hero-1080.mp4` | desktop / wide viewports   |
| `public/videos/construction-hero-720.mp4`  | viewports under 768px      |
| `public/images/hero-film-poster.jpg`    | first frame (optional, see §6) |

The component is `src/components/ConstructionHero.tsx`; paths and duration live in
`HERO_VIDEO` in `src/content.ts`. Nothing else needs editing once the files exist.

---

## 1. Reference

Use the uploaded building photograph (`public/images/hero-building.jpg`) as the
**final frame** reference. It is an eight-storey corner commercial building:

- white / light-grey stone horizontal bands at every floor
- fully glazed blue reflective curtain wall set back behind the stone
- deep entrance canopy carved into the corner
- ground-floor retail colonnade
- flat roof with a small plant screen, no spire

Do not substitute a generic glass tower, a house, or a different storey count.

The film is a concept visual for a demonstration project ("Meridian Square"), not
footage of a real Sheltech building. Keep the site's demo-content notice.

---

## 2. Master prompt (single-clip models)

For a model that takes one 10–15 second generation (Seedance 2.5, Kling 3.0, Veo class).
Attach `hero-building.jpg` as the **last-frame / end-image reference** where the model
supports it.

> Cinematic architectural construction timelapse, one continuous locked-off aerial
> camera slowly descending and pushing in over a fenced corner plot in Gulshan,
> Dhaka. The film opens on bare earth: survey stakes, excavated foundation trenches,
> a tower crane erected at the rear of the site. Construction proceeds forward in
> real time-lapse order: concrete raft and pile caps pour, reinforcement cages rise,
> concrete columns climb floor by floor, floor slabs and structural beams land on
> each level, scaffolding and formwork wrap the frame, white concrete and pale stone
> exterior panels are installed as horizontal bands, then blue reflective glass
> curtain-wall units are lifted into place behind the stone. Finally the completed
> eight-storey corner commercial building stands finished — white stone bands,
> reflective blue glass, deep entrance canopy, retail colonnade at ground level —
> with warm late-afternoon light reflecting off the glass and a slow aerial reveal
> orbiting 20 degrees around the corner. Photorealistic, physically plausible
> construction, consistent geometry, no people in frame, no text, no logos, no
> watermark, no cuts, no dissolves.

Negative prompt:

> cartoon, illustration, CGI render look, low-poly, warped geometry, melting
> structure, extra floors, changing building shape, changing camera position between
> shots, text, captions, logos, watermark, lens flare, flicker, duplicated cranes,
> floating slabs, impossible physics, night, rain, crowd, vehicles blocking the site.

Duration: 15s (or 12s if the model caps at 12). Aspect 16:9, 1920×1080, 30fps.

---

## 3. Six-shot breakdown (recommended for control)

Generate each shot separately, then cut them together. Every shot keeps the **same
camera axis** and the **same building footprint**, so the assembly reads as one
continuous build rather than six unrelated clips.

| # | Time | Shot | Prompt core | Camera |
| - | ---- | ---- | ----------- | ------ |
| 1 | 0.0–2.0s | Empty plot | Fenced corner plot, excavated trenches, survey stakes, stacked rebar, tower crane base. Bare earth. | High aerial, slow push in, 5% descent |
| 2 | 2.0–4.0s | Foundation | Concrete raft pour, pile caps, waterproofing membrane, rebar grid, workers' machinery. | Same axis, 3m lower |
| 3 | 4.0–7.0s | Frame | Columns rise level by level, slabs and beams land, formwork and scaffolding climb the frame. | Same axis, crane in frame right |
| 4 | 7.0–10.0s | Envelope | White stone bands and pale concrete panels install floor by floor; blue glass units lifted behind them. | Same axis, 10% closer |
| 5 | 10.0–13.0s | Completion | Facade closes, canopy and colonnade finish, warm light catches the blue glass. | Same axis, 15% closer |
| 6 | 13.0–15.0s | Aerial reveal | Completed building in its street, slow 20° orbit around the corner, city context. | Gentle orbit + rise |

Rules that make the cut invisible:

- Lock the camera height and heading within each shot; only the final shot moves laterally.
- Keep the crane in the same rig position across shots 3–5.
- Keep the sky direction and sun angle constant (late afternoon, sun from camera left).
- Hold the last 6 frames of each shot and the first 6 of the next on the same framing.
- Generate shots 3–5 at the identical 16:9 crop so scale matches.

---

## 4. Seamless loop

The hero loops the file. To avoid a visible jump:

1. Make the final shot end on the **same aerial framing as shot 1** (or a very close
   variant) and hold for the last 10 frames.
2. In the edit, cross-dissolve the last 0.4s into the first 0.4s and export a
   **palindrome-free** loop: the dissolve hides the cut without reversing motion.
3. If the model cannot return to the opening framing, end the film on the completed
   building and accept a short 0.3s dissolve; do not reverse the footage (a reversed
   demolition is obvious and reads as fake).

---

## 5. Encode

Master: ProRes or high-bitrate H.264, 1920×1080, 30fps, **no audio track** (the hero
is muted; a silent track just wastes bytes).

```bash
mkdir -p public/videos

# Desktop — 1080p, ~6–8 MB for 15s
ffmpeg -i master.mov -an \
  -vf "scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,fps=30" \
  -c:v libx264 -profile:v high -pix_fmt yuv420p -preset slow \
  -crf 20 -maxrate 8M -bufsize 16M -g 60 -movflags +faststart \
  public/videos/construction-hero-1080.mp4

# Mobile — 720p, ~2–3 MB for 15s
ffmpeg -i master.mov -an \
  -vf "scale=1280:720:force_original_aspect_ratio=increase,crop=1280:720,fps=30" \
  -c:v libx264 -profile:v high -pix_fmt yuv420p -preset slow \
  -crf 24 -maxrate 3M -bufsize 6M -g 60 -movflags +faststart \
  public/videos/construction-hero-720.mp4

# Poster: first frame, cropped to the same framing
ffmpeg -i master.mov -vf "scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080" \
  -frames:v 1 -q:v 3 public/images/hero-film-poster.jpg
```

Then point the poster at the extracted frame (otherwise the empty-plot still is used):

```ts
// src/content.ts
poster: '/images/hero-film-poster.jpg',
```

`+faststart` moves the moov atom to the front so playback can begin before the file
finishes downloading. Keep each file under ~8 MB; the hero preloads it.

Optional WebM/VP9 variant is not wired up — the hero serves MP4 only, which every
current browser plays.

---

## 6. What the integration already does

- `<video autoPlay muted loop playsInline preload="auto">` with `object-fit: cover`
  and `object-position: 50% 46%`; portrait screens crop the sides, never letterbox.
- Poster (empty plot) painted first, then the film fades in over 1.4s once it actually
  plays. The poster is the film's first frame, so there is no flash of the wrong image.
- Dark navy gradients and an inset vignette for text contrast, unchanged from the
  previous hero.
- Professional loading state: "Preparing construction film" with an indeterminate
  hairline, replaced by the film as soon as `playing` fires.
- Autoplay refusal (battery saver, some mobile browsers) shows the poster plus a real
  play/pause control; nothing pretends to be playing.
- Missing file or media error after 9s: the completed-building still replaces the
  empty plot and the card states the film is not in this build.
- `prefers-reduced-motion: reduce`: the video element is not rendered at all; the
  completed building still is shown, with a visible explanation.
- The milestone panel is driven by `timeupdate` and the file's real duration — it
  reports the film, it does not animate a fake counter. WCAG pause control included.
- `B` replays. `Replay` button restarts from 0.
- CSP in `src/worker/index.ts` allows `media-src 'self' blob:`.

## 7. Acceptance checklist

- [ ] Both MP4s exist at the exact paths and play in Chrome, Safari (iOS) and Firefox.
- [ ] Duration 10–15s, 16:9, no audio track, `faststart` present.
- [ ] First frame matches `poster`, last frame roughly matches the first for the loop.
- [ ] Building in the final frame matches the uploaded reference: 8 storeys, white
      stone bands, blue reflective glass, corner canopy.
- [ ] No cuts to a different building, no reversed demolition, no text/watermark.
- [ ] On a 390px viewport the building stays in frame (`object-position` 46%).
- [ ] With reduced motion enabled, no video request is made and the still is shown.
- [ ] With the files renamed away, the hero still renders and says the film is missing.
