import { DefaultLeafInteractor } from "Leaf.lspkg/Interactors/interactor/DefaultLeafInteractor"
import { Scenario } from "Leaf.lspkg/Scenarios/scenario/Scenario"
import { expect } from "Leaf.lspkg/Utils/common/Expect"
import { sleep } from "Leaf.lspkg/Utils/common/Utils"
import { actionLabel, button, cutPoints, getVisual, sceneObject, startFromTriangle } from "./SixthSidePreviewSupport"

@component
export class SixthSideSlide extends Scenario {
    async run(): Promise<void> {
        await sleep(500)
        const hand = new DefaultLeafInteractor()
        await startFromTriangle(hand)
        const grip = sceneObject("Grip").getTransform()
        const initialX = grip.getLocalPosition().x
        let sawEmergingEdges = false
        const monitor = this.createEvent("LateUpdateEvent")
        const highlight = getVisual("Section • three emerging edges")
        monitor.bind(() => { if (highlight.enabled) sawEmergingEdges = true })
        try {
            // LEAF applies this delta to the simulated hand once per drag update.
            await hand.drag(button("Slice Handle"), new vec3(1.5, 0, 0), 2300)
        } finally {
            monitor.enabled = false
        }
        expect(sawEmergingEdges).toBe(true)
        expect(grip.getLocalPosition().x - initialX).toBeCloseTo(19, 2)
        expect(actionLabel()).toBe("Replay")
        const released = cutPoints()
        expect(released.length).toBe(6)
        await sleep(450)
        const held = cutPoints()
        for (let i = 0; i < released.length; i++) expect(held[i].distance(released[i])).toBeCloseTo(0, 4)
    }
}
