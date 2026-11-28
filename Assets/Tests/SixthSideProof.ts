import { DefaultLeafInteractor } from "Leaf.lspkg/Interactors/interactor/DefaultLeafInteractor"
import { Scenario } from "Leaf.lspkg/Scenarios/scenario/Scenario"
import { expect } from "Leaf.lspkg/Utils/common/Expect"
import { sleep } from "Leaf.lspkg/Utils/common/Utils"
import { actionLabel, cutPoints, getVisual, next, sideLengths, startFromTriangle } from "./SixthSidePreviewSupport"

@component
export class SixthSideProof extends Scenario {
    async run(): Promise<void> {
        await sleep(500)
        const hand = new DefaultLeafInteractor()
        await startFromTriangle(hand)
        const first = cutPoints()
        await next(hand)
        const intermediate = cutPoints()
        expect(intermediate.length - first.length).toBe(3)
        const lengths = sideLengths(intermediate)
        expect(lengths[5] / lengths[0]).toBeCloseTo(4, 2)
        expect(getVisual("Section • three emerging edges").enabled).toBe(true)

        await next(hand)
        const center = cutPoints()
        const centerSides = sideLengths(center)
        expect(center.length).toBe(6)
        expect(centerSides[5] - centerSides[0]).toBeCloseTo(0, 3)
        expect(centerSides[0]).toBeCloseTo(26 / Math.sqrt(2), 2)
        expect(getVisual("Section • three emerging edges").enabled).toBe(false)
        expect(actionLabel()).toBe("Replay")
        await next(hand)
        const restored = cutPoints()
        expect(restored.length).toBe(first.length)
        for (let i = 0; i < first.length; i++) expect(restored[i].distance(first[i])).toBeCloseTo(0, 4)
    }
}
