---
status: implemented
---

# Design brief: Sixth Side

In Sixth Side, students slide a plane through a cube, watch three new edges grow, and walk around the result to see which face contributes each side. This brief uses the Devpost Learn planning template and AR design references. Dimensions and presentation details marked `(default)` are starting points for Preview.

## The one spatial moment

A secondary-school geometry student sees a plane cutting a triangle from one corner of a transparent cube. Invite the student to predict what shape comes next. In one slow slide past three cube corners, three short sides emerge together. At the cube's center, six marked edge midpoints form the corners of a regular hexagon. The student releases the control and changes viewpoint to trace one side across each face.

## Why it belongs on glasses

- The cube occupies a fixed place in the room. Once the student releases the plane, the section stays still while the student walks around it.
- An oblique view shows where the section meets the cube. Looking along the diagonal shows the shape of the section face-on. Both views belong to the same physical-scale model and the student can point at its edges with a free hand.

## Product or overlay

- Type: product. The cube, slicing plane and section together form a spatial teaching model.
- Sensing: the model uses the viewer's pose and a single pinch interaction.
- Preview stand-in: standard Interactive Preview movement and its simulated hand operate the model. Room furniture provides a visual reference for movement.

## Where things live

- Place a 26 cm cube approximately 100 cm ahead and 12 cm below the student's initial eye line `(default)`. Establish that pose at launch and keep the cube fixed in world space. Start at a slight oblique angle so both the triangle and its depth are apparent.
- Draw the section on the plane itself. Use a bright, thick outline, a light translucent fill and fine cube edges. Place the progress rail below the cube, within the same glance. Keep the hand target visually distinct from the section. A short rail approximately 23 cm wide with a hit target at least 5 cm across is the starting size `(default)`.
- Place a short, bright prompt beside the model. At completion, a large Replay target can occupy the same space as the initial instruction. Keep text and controls clear of all six section edges.

## Hands and input

- Ask the student to predict aloud or to themselves. Pinch and slide one large highlighted handle to move the plane along the cube's body diagonal. The plane remains perpendicular to that diagonal throughout.
- Keep the value when the student releases. Give the exact center a forgiving detent so a student can land on it deliberately. Leave the hands free for the change of viewpoint.
- A single pinch on Replay restores the opening triangle and its invitation to predict. Every interactive target visibly responds when aimed at. Voice input is unnecessary.

## When things show

- At the opening cut, show the triangle and a short prediction prompt. Replace the prompt with feedback on the section as the student advances.
- At the three-corner threshold the section still has three distinct vertices. Just past it, outline the three new, short sides so the student can see where they emerged. Show the side count alongside the shape. Use shape or line emphasis as well as color.
- At the exact center, emphasize all six edge midpoints and name the regular hexagon. Invite the student to move their head for a second view. Keep the result visible while they explore. Replay returns to the beginning.

## Done criteria

1. Open the Lens in Interactive Preview. A transparent cube, a triangle near its corner, a prediction prompt and one discoverable slide control fit together in view.
2. Pinch the control and slide. At the first three neighboring corners the cut remains triangular. Immediately beyond them, three additional short sides grow together. A pause between that threshold and the center visibly shows alternating long and short sides.
3. Reach the center and release. The cut holds steady with six equal sides. Six highlighted vertices lie halfway along six different cube edges. Reserve the regular-hexagon label for this position.
4. Without touching the model, change the Preview viewpoint. Cube edges shift against one another while the model holds its place relative to room landmarks. A side view shows a section edge lying in a cube face, and a view along the body diagonal reveals the whole hexagon.
5. Activate Replay. The initial triangle and prediction prompt return. A second slide produces the same three-to-six transition.

## Out of scope

Use a single cube, a fixed plane orientation and one diagonal sweep. The activity runs for one learner in one session. The prediction belongs to the classroom conversation and requires no recording.

## Risks and open questions

A shallow viewing angle can make a regular hexagon look uneven. Check an oblique view for depth and a face-on view for the final shape. Tune the handle and center detent in Preview. Long-session comfort and physical hand tracking require real glasses.

## Build notes for CLAD
- Build for SPECS so it runs and can be demonstrated in Lens Studio's preview. No SPECS device is available.
- Use Spectacles Interaction Kit (SIK) and UI Kit for all interactions, so they work with the mouse in Interactive Preview and with LEAF.
- Build any stand-in exactly as described above, and keep it obvious in the scene.
- Use real-world scale in centimeters. Keep content inside the user's view during the main task.
- The display is additive: black renders as transparent. Don't rely on black or very dark content to be seen; keep text light and readable from where the user stands.
- Get the basic flow working first, then add detail.
- Write LEAF scenarios for each done criterion, run them in preview, and report which pass. Say which criteria have no test.
- Don't record, identify, or follow people.

## After the build: judge it
This part is for you, after CLAD finishes.

1. **Does it work?** Ask your agent which LEAF tests passed and which done criteria have no test.
2. **Walk around it.** Open the preview in Interactive Preview. Use WASD to move, Q and E to go down and up, and right-drag (or hold Shift) to look around. Clicking acts as a pinch. Stand where a user would and look at the task.
3. **Ask the three questions.**
   - Does it use what I'm looking at?
   - Does it put something in my space, where it belongs?
   - Does it free my hands or let me keep my eyes up?
   - Would it be just as good on a phone? If so, what would make it need the glasses?
4. **Check comfort.**
   - Everything I need is in view while I do the task. Nothing sits at the edges, behind me, or stuck to my face.
   - Every control is within reach of someone standing there.
   - Text reads easily from where I stand. No dark UI disappearing.
   - Things show when needed and get out of the way.
5. **Label what you know.** Write "logic proven" next to anything the tests and preview show working, and "feel unproven" next to anything only real glasses could tell you (comfort over time, real hand tracking, real recognition).
6. **Fix with design notes, not code.** Tell your agent what to change in design terms, for example: "Move the step card 15 cm lower and next to the pan. Make the Next button twice as big. Re-run the tests." If a fix takes under a minute, like nudging a panel, do it yourself in the scene.
7. **Submit.** Record a video under 3 minutes of your Lens in the preview, public on YouTube. Make your repo public with your Lens Studio project and this `devpost/` folder. Details are on the hackathon site: https://learn-specs.devpost.com/resources
