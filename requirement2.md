You previously built my portfolio and it was great. Now I want you to take it to the next level with these specific enhancements:

═══════════════════════════════════════════════════════════════
MORE MOTION GRAPHICS & ANIMATIONS
═══════════════════════════════════════════════════════════════

[Hero Section — Cinematic Upgrade]
- Replace static hero with a FULLSCREEN AMBIENT VIDEO BACKGROUND
- Video: slow-motion abstract fluid simulation, soft ink in water, or gentle particle field
- Must be LIGHT-toned: whites, creams, pale blues, soft lavenders — NO dark footage
- Video plays seamlessly looped, muted, with subtle parallax on scroll
- Text overlays with liquid glass panels that refract the video behind them

[Kinetic Typography]
- Hero name "Mohammed Abdul Rahman" should animate in character-by-character with spring physics
- Each letter drops in with weight, slight overshoot, then settles
- Title text should have a subtle continuous wave motion — breathing, alive

[Section Transitions]
- NO hard cuts between sections
- Use liquid morphing shapes that flow between sections
- As user scrolls, background color should shift imperceptibly like sunrise to midday
- Elements should enter with 3D rotation + spring, not just fade/slide

[Floating Ambient Elements]
- Add 3-5 soft glass orbs that float independently in the background
- They should respond to cursor proximity (magnetic repel/attraction)
- Orbs have internal caustic light patterns — like real glass spheres in sunlight
- Subtle shadow casting on the page below them

[Project Cards — Alive]
- Each project card should have a subtle internal video loop on hover
- Video: abstract tech visualization or soft motion graphics related to the project
- Cards tilt in 3D following mouse position (real-time perspective transform)
- On click: card expands with FLIP animation (shared element transition) to detail view
- Tech stack pills should cascade in with staggered spring delay

[Skill Bars — Liquid Fill]
- Replace static progress with liquid-fill animation
- Bars fill like water rising in a glass container
- Bubbles rise inside as it fills
- Each skill has a subtle glow pulse when fully loaded

═══════════════════════════════════════════════════════════════
MORE BACKGROUND MOVING VIDEO
═══════════════════════════════════════════════════════════════

[Global Video Strategy]
- At least 3 distinct video zones:
  1. Hero: fullscreen ambient fluid/particle video
  2. Projects section: subtle moving gradient mesh or slow morphing shapes
  3. Contact/footer: gentle wave or light caustics video

[Video Treatment]
- All videos: light, airy, peaceful — morning mist, soft clouds, liquid light
- Apply liquid glass overlay panels on top so text remains readable
- Videos should have very slow playback (0.5x feel) — meditative, not energetic
- Crossfade between video sections as user scrolls

[Fallback for Performance]
- Detect low-power mode / mobile: replace videos with CSS gradient animations
- Lazy-load videos only when section enters viewport

═══════════════════════════════════════════════════════════════
MORE PHYSICS — EVERYTHING MUST FEEL REAL
═══════════════════════════════════════════════════════════════

[Cursor Physics]
- Custom cursor that has MASS: lags slightly behind real cursor with spring tension
- Cursor leaves a faint trail of light particles that fade with physics
- On hover over interactive elements: cursor magnetically snaps with elastic pull
- Click: cursor compresses like pressing into soft gel, then rebounds

[Scroll Physics — Heavy & Luxurious]
- Implement Lenis or similar for inertial scrolling
- Scroll should feel like pushing through thick, silky liquid
- Parallax layers: background moves at 0.2x, content at 1x, floating elements at 1.5x
- Momentum-based: fast scroll = elements stretch slightly in direction of motion

[Element Physics]
- Every card, button, and container should feel like it has MASS
- Drag to throw: users should be able to "toss" floating elements and they glide with friction
- Collision: if elements overlap, they should gently push apart (soft body physics)
- Gravity: floating elements have subtle downward drift, countered by buoyancy

[Haptic Feedback Simulation — Visual]
- Since web has no real haptics, simulate it visually:
  - Button press: element compresses 5%, shadow deepens, then springs back with overshoot
  - Toggle switches: elastic snap with ripple wave across the surface
  - Input fields: on focus, border glows and field gently lifts (levitation)

[Particle Systems]
- Add subtle particle fields in background of each section
- Particles: soft light orbs, dust motes in sunlight, or gentle bubbles
- Particles react to cursor: pushed away gently, then drift back with spring
- Connect nearby particles with faint lines (constellation effect) but very subtle

═══════════════════════════════════════════════════════════════
NEW PROJECT TO ADD
═══════════════════════════════════════════════════════════════

4. Budget Tracker – Smart Expense Prediction App
   - Mobile app for real-time expense tracking with ML-based overspending prediction
   - Features: animated onboarding, interactive pie charts, time-series forecasting, smart alerts, light/dark mode
   - Tech: Flutter / React Native / TypeScript, Firebase / Node.js, Firestore / SQLite, Python ML pipeline (Linear Regression / LSTM)
   - ML: predicts end-of-month spending, estimates overspending risk, generates budget recommendations
   - GitHub: https://github.com/Angel-ai1612/budget-tracker.git
   - Status: Academic mini project, educational use

═══════════════════════════════════════════════════════════════
LIQUID GLASS — PUSH IT FURTHER
═══════════════════════════════════════════════════════════════

- Every glass panel should have CHROMATIC ABERRATION at edges (subtle RGB split)
- Glass should distort content behind it like real thick acrylic — not just blur
- Add subtle refraction caustics: light patterns that dance on the surface
- On hover: glass warps slightly like touching real liquid glass
- Use CSS backdrop-filter + SVG filters + optional Three.js refraction shader for hero

═══════════════════════════════════════════════════════════════
QUALITY CHECKLIST
═══════════════════════════════════════════════════════════════
- [ ] First 3 seconds: user sees video, animated name, floating glass orbs
- [ ] Every scroll feels like gliding through silk
- [ ] Every hover feels like touching a physical object
- [ ] No section feels static — ambient motion everywhere
- [ ] 60fps on desktop, graceful degradation on mobile
- [ ] prefers-reduced-motion fully respected
- [ ] All new code integrates cleanly with existing components

Output the enhanced components only — focus on the new motion, video, and physics systems. Keep existing content and structure intact.