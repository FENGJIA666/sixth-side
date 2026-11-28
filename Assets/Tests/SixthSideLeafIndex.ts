import { scenariosIndex } from "Leaf.lspkg/Scenarios/decorator/ScenarioIndexDecorator"
import { ScenarioMetadata } from "Leaf.lspkg/Scenarios/scenario/ScenarioMetadata"
import { SixthSideProof } from "./SixthSideProof"
import { SixthSideSlide } from "./SixthSideSlide"

@component
export class SixthSideLeafIndex extends BaseScriptComponent {
    @scenariosIndex
    static scenariosIndex: ScenarioMetadata[] = [
        { id: "sixth-side-proof-and-replay", typename: SixthSideProof.getTypeName() },
        { id: "sixth-side-slide-and-release", typename: SixthSideSlide.getTypeName() },
    ]
}
