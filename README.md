# Sixth Side

How can a single flat cut through a cube have six sides? Sixth Side is a spatial geometry lesson for secondary-school students, built for Snap SPECS in Lens Studio. It follows one plane from a corner of a transparent cube to the cube’s center.

## Open the project

1. Download the complete source tree and extract it to a writable folder.
2. Open `SpecsRoundTwo.esproj` in Lens Studio 5.23.2. Keep `Assets/` and `Packages/` beside the project file. Allow the editor to finish importing the assets.
3. Open Interactive Preview with a SPECS device profile. The simulated hand is controlled by the mouse. In the room preview, use WASD to move and right-drag to look around.

## Look for the new edges

Start with the triangular cut near one corner. Predict what comes next, then pinch and drag the handle to the right. You can also pinch **Next cut** to stop at each example. Three short sides grow simultaneously when the plane passes three cube vertices. At the center the six sides are equal, and the hexagon’s six corners sit halfway along six cube edges. Release the handle, move your viewpoint to the side, and trace an edge across one face of the cube. Pinch **Replay** to return to the triangle.

## Reproduce the native checks

Both LEAF scenarios passed in Lens Studio 5.23.2 Interactive Preview. To run them on a local copy, create a temporary scene object, add the [SixthSidePreviewRun component](Assets/Tests/SixthSidePreviewRun.ts), and restart Preview. The Logger reports `PASSED` with each scenario ID. Remove the temporary object to return to the classroom experience.

- `sixth-side-proof-and-replay` pinches through the three cuts, measures the long-to-short edge ratio of 4 to 1 at the intermediate stop, checks all six equal sides at center, and returns to the starting triangle.
- `sixth-side-slide-and-release` drags the handle 19 cm with the simulated hand, checks the three highlighted edges during the motion, and verifies that the section stays in place after release.

## Project files

- [Design brief](devpost/design-brief.md) records the intended classroom activity, spatial layout, inputs, planning process, and checkable outcomes.
- [Section geometry](Assets/Scripts/CubeSection.ts) calculates the ordered vertices of the polygon formed by intersecting the unit cube with the plane `x + y + z = t`.
- `Assets/Scene.scene` and its sibling assets form the native Lens scene. `Packages/` contains the Spectacles Interaction Kit and Spectacles UI Kit supplied with the official SPECS Base Template.

## Build and asset credits

Sixth Side was created for Round 2 of Learn AR with SPECS. The Devpost Learn skill pack supplied the planning template and AR design references. The scene was built with CLAD and the Lens Studio MCP and tested with Snap’s LEAF framework. The official SPECS Base Template supplied the starting scene, Snap render assets, the Spectacles Interaction Kit, and the Spectacles UI Kit. The project’s section geometry, exhibit renderer, interaction logic, and two LEAF scenarios were written for this entry.
