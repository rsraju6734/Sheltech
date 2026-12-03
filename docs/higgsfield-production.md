# Higgsfield production plan — construction film

**Status: nothing purchased, nothing generated.** No credits have been spent and no Higgsfield account has been subscribed. Every step below waits for explicit approval.

The website that ships with this repo does **not** use a generated video. Its homepage sequence is built in the browser from two aerial stills (before / after) with GSAP. This document is the paid production path if you want a rendered film later.

---

## 1. What Higgsfield actually charges (checked 2 Dec 2026)

Higgsfield sells credits through a subscription; every generation spends credits. Published figures:

| Plan | Price | Credits / month | Approx. $ per credit |
| --- | --- | --- | --- |
| Starter | $19 / mo | 270 | $0.070 |
| Plus | $59 / mo | 1,200 | $0.049 |
| Ultra | $129 / mo | 3,000 | $0.043 |
| Ultra | $250 / mo | 6,000 | $0.042 |

Per-generation costs from the published model table:

| Model | Setting | Credits |
| --- | --- | --- |
| FLUX.2 Pro | 1 image | 1 |
| Nano Banana Pro | 1 image (2K) | 2 |
| Nano Banana Pro | 1 image (4K) | 4 |
| FLUX.2 Max | 1 image | 4 |
| Kling 3.0 | 5 s, 720p | ≈7 |
| Seedance 2.5 | 5 s, 720p | 35 |
| Seedance 2.5 | 5 s, 1080p | 80 |
| Seedance 2.0 | 5 s, 1080p | 60 |
| Seedance 2.0 | 5 s, 4K | 130 |
| Veo 3 Fast (with audio) | 8 s, 720p | 22 |
| Genjutsu Lite | 15 s, 720p | 32 |

Notes that change the maths:

- A completed generation is charged **even if you don't keep it**. Budget 2–3 attempts for hero shots.
- 1080p costs roughly 2.3× 720p; native 4K costs about 4× 1080p.
- Upscaling is not listed as a fixed public credit price. Treat any "enhance/upscale" step as a separate in-app quote to check before approving; do not assume it is free.
- New accounts start on a Free plan with **0 credits**, so any real generation requires a paid subscription first.

## 2. Cost of each deliverable

Assumes a 15-second film cut from **six 5-second shots** (one per storyboard scene), generated image-to-video from a consistent keyframe.

| Deliverable | What | Credits | USD (Plus rate) |
| --- | --- | --- | --- |
| Concept stills | 2 keyframes (BEFORE / AFTER) at 2K | 4 | ≈ $0.20 |
| Scene keyframes | 6 start frames at 2K | 12 | ≈ $0.59 |
| Image upscale | 6 frames to 4K | 24 | ≈ $1.18 |
| **Preview / animatic** | 6 × 5 s at 720p on a cheap model (Kling 3.0), 2 attempts each | ≈ 84 | ≈ **$4.12** |
| Preview alternative | 6 × 5 s 720p on Seedance 2.5, 1 attempt each | 210 | ≈ $10.29 |
| **Final 1080p** | 6 × 5 s Seedance 2.5 1080p, 1 attempt each | 480 | ≈ **$23.52** |
| Final with realistic retries | same, 2 attempts each | 960 | ≈ $47.04 |
| Optional native 4K | 6 × 5 s Seedance 2.0 4K, 1 attempt each | 780 | ≈ $38.22 |
| Optional 4K with retries | same, 2 attempts each | 1,560 | ≈ $76.44 |

### Realistic total

| Path | Credits | Cost |
| --- | --- | --- |
| Stills + animatic preview only | ≈ 100 | **one Plus month ($59) covers it**; marginal cost ≈ $5 |
| Stills + preview + final 1080p (2 attempts on hero shots) | ≈ 1,060 | **Plus, one month: $59 all-in** (leaves ~140 credits) |
| Same, with one extra full retry pass | ≈ 1,540 | **Ultra 3,000: $129 for the month** |
| 1080p + native 4K master | ≈ 2,600 | **Ultra 3,000: $129** |

**Recommended:** subscribe to **Plus monthly ($59)** for a single month, generate the animatic first, and only spend the remaining ~1,100 credits on the 1080p film after the cut is approved. Skip 4K: at this length the 1080p master with a careful grade is enough for a website hero, and 4K costs roughly 3× more for no visible benefit at hero size.

Cancel before the second month; credits do not roll over.

## 3. Before / after stills

**BEFORE — empty plot.** Generate from the uploaded reference plus a plot prompt, or use the still already in `public/images/hero-plot.jpg` as the starting keyframe:

> Aerial drone photograph, 16:9, overcast South Asian city. Same corner plot as the reference building, but the site is empty: fenced bare brown earth, survey stakes with red-and-white markings, spray-painted grid lines, a deep excavation with rebar, one yellow excavator, a pile driver, stacked concrete blocks, muddy tracks. Two arterial roads on the same sides, low-rise city behind, atmospheric haze. Photorealistic, 24 mm equivalent, no people in frame, no text, no logos.

**AFTER — completed building.**

> Aerial drone photograph, 16:9, same camera position and same roads. The reference building completed: eight storeys, white and light-grey stone bands, large reflective blue glass curtain wall, deep horizontal projections, cantilevered corner volume, double-height entrance canopy and ground-floor retail frontage. Soft overcast daylight, realistic glass reflections, ultra-detailed architectural photography, no text, no logos.

Keep both at 2K, then upscale only the final keyframe used for the last shot.

## 4. Six-shot shot list and prompts

Generate each as image-to-video, **using the AFTER keyframe as the first frame** for scenes 2–6 so the building's geometry cannot drift. Camera is locked to the reference angle; only scale and atmosphere change.

**SCENE 01 — Empty land (0–2 s).** Start frame: BEFORE.
> Slow aerial push-in over an empty fenced construction plot, survey stakes, spray-painted grid, excavator idle, haze drifting, overcast light. Locked drone move, subtle handheld-free stability, photoreal. No building yet.

**SCENE 02 — Foundation (2–4 s).** Start frame: BEFORE, with foundation excavated.
> Time-lapse of foundation work: concrete raft pouring, rebar cages, columns rising from the pit, excavator and mixer moving, dust in the air. Camera rises 2 m. Photoreal construction documentary, consistent site geometry.

**SCENE 03 — Structure (4–7 s).** Start frame: mid-structure still of the same building.
> Time-lapse: concrete columns and floor slabs assemble floor by floor, eight storeys rising, tower crane lifting formwork, scaffolding wrapping the frame. Camera slowly rises and pulls back. The building footprint never changes.

**SCENE 04 — Envelope (7–10 s).** Start frame: structure with facade partially installed.
> Time-lapse: white stone panels clip onto the frame, blue reflective glass curtain wall panels install floor by floor, mullions and entrance canopy appear, crane removes itself. Warm afternoon light begins to reflect in the glass.

**SCENE 05 — Final reveal (10–13 s).** Start frame: AFTER.
> The completed building at dusk. Exterior lighting activates floor by floor, warm light in the lobby, blue glass reflects the sky and traffic, a soft light sweep travels across the facade. Camera holds, slight parallax.

**SCENE 06 — Aerial reveal (13–15 s).** Start frame: AFTER.
> Cinematic drone pull-back and rise, revealing the completed building in its urban context, traffic on the two roads, hazy skyline, late golden light, atmospheric depth. Slow, stable, 24 fps feel.

Global negative prompt for every shot: `text, watermark, logo, distorted geometry, morphing floors, extra buildings, flickering windows, warped mullions, people close to camera, cartoon, oversaturated`.

Settings: 16:9, 24 fps feel, 5 s per shot (trim to the storyboard timings in the edit), motion strength low-to-medium so the architecture stays rigid, camera motion locked per shot.

## 5. Workflow and approval gates

1. **Approve this cost sheet.** No subscription until you say so.
2. Generate BEFORE + AFTER stills (≈4 credits) and show you both.
3. Generate the six keyframes (≈12 credits) and show the contact sheet.
4. Generate the 720p animatic with the cheap model (≈84 credits) and show it.
5. **You approve the cut.** Then generate the 1080p shots (≈480–960 credits).
6. Grade, cut to 15 s, export H.264 1080p + WebM, plus a 720p mobile variant and a poster frame.
7. Hand the files back as `public/media/construction-1080.mp4`, `construction-720.mp4`, `construction-poster.jpg`. The hero can then play the film instead of the GSAP sequence; the still-based sequence stays as the fallback.

## 6. What I need from you to proceed

- Explicit approval of a spend ceiling (recommended: **$59, one Plus month**).
- Access to your Higgsfield account (you run the generations, or you paste an API key into the project's secret store — never into chat or source).
- Confirmation that the reference photograph and the drone footage can be used as generation inputs.

Until then, the site ships with the interactive still-based sequence, which needs no credits and no external service.
