# Aayush Mishra — Holo-Drum Portfolio

Framework-free HTML5, CSS3 and ES6+ JavaScript portfolio. The Projects gallery uses Three.js and custom GLSL ShaderMaterial; GSAP ScrollTrigger maps native document scroll to the cylindrical archive rotation.

## Run locally

```bash
python3 -m http.server 3000
```

Open http://localhost:3000/index.html. GSAP, ScrollTrigger, Flip, Three.js and Google Fonts are loaded from CDNs, so an internet connection is required for the full visual experience.

## Holo-Drum architecture

- Perspective camera: 75° vertical field of view, located at the cylinder centre.
- Atmospheric fog: `THREE.FogExp2(0x05070b, 0.036)`, matched to the deep matte background.
- Each project is a shader-driven plane with a CanvasTexture assembled from the corresponding original project title, category, summary, tags and supplied screenshot.
- The semantic project cards remain in the DOM for keyboard and assistive-technology access and as a no-WebGL fallback.
- Cylinder radius: 8.7 world units; card planes: 8.1 × 5.05 world units.
- For N projects, project i uses `theta_i = 2πi/N`.
- Radial placement: `x_i = R sin(theta_i)`, `y_i = 0`, `z_i = -R cos(theta_i)`.
- The card is oriented inward with `rotation.y = -theta_i`.
- ScrollTrigger progress rotates the archive by `rotation.y = 2π × progress`. Native page scrolling is preserved; no global scroll hijacking is used.
- The vertex shader adds a subtle real-time bend; the fragment shader applies focus falloff and exponential depth fog.
- Hover extracts the plane along its local inward normal; click creates a short-lived particle burst before opening the existing case-study modal.
- Previous/next controls scroll to the corresponding archive position.

## Project detail content

Project modals include system overview, use cases, readiness notes, architecture, technology stack, implementation languages and production-hardening recommendations. Where a language is not documented in the current project material, the UI says so rather than guessing.

## Toolkit

The Toolkit includes a separate AI Tools Proficiency group covering LLM platforms and APIs, AI-assisted development, and automation/orchestration.

## Performance and accessibility

- Renderer pixel ratio is capped at 1.5 and card textures are reused.
- The render loop pauses when the document is hidden.
- Reduced-motion preferences bypass the most kinetic interactions.
- The original project content remains keyboard-accessible and can serve as a fallback if WebGL is unavailable.


## Holo-Drum gallery refinement

- Project planes are re-laid out from the currently filtered set. The cylinder radius and angular spacing are recalculated after every category filter, so hidden projects do not leave empty slots.
- The 21-project ring uses a 5.0 × 4.0 world-unit card plane with a minimum 0.65-unit arc gap. The cylinder radius scales with the visible project count.
- The 3D view keeps the 75° camera FOV and uses lower-density exponential shader fog for legible project previews.
- Each texture uses a 768 × 620 canvas with a larger screenshot viewport and `contain` scaling, preserving the full supplied project screenshot.
- Project screenshots are loaded progressively: the focused project and two neighbours on either side are promoted to eager loading. The other screenshots remain lazy until the gallery approaches them.
- When a screenshot finishes loading, its CanvasTexture is explicitly marked `needsUpdate`, so the real screenshot replaces the temporary loading preview on the 3D plane.
- Canvas textures use a maximum anisotropy of 4 and plane geometry uses a reduced subdivision count to limit GPU cost.
- Previous/next controls operate on the currently filtered project sequence.
