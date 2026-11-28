import { DefaultScenarioManager } from "Leaf.lspkg/Scenarios/scenario/manager/DefaultLeafScenarioManager"
import { ScenarioConfig } from "Leaf.lspkg/Scenarios/scenario/ScenarioConfig"
import { sleep } from "Leaf.lspkg/Utils/common/Utils"

/** Attach to a temporary scene object to run the registered checks in Preview. */
@component
export class SixthSidePreviewRun extends BaseScriptComponent {
    onAwake(): void {
        this.createEvent("OnStartEvent").bind(() => { this.runChecks() })
    }

    private async runChecks(): Promise<void> {
        await sleep(600)
        const config = new ScenarioConfig(new Map([["__leaf__timeout_secs", "18"]]))
        const manager = DefaultScenarioManager.getInstance()
        for (const id of ["sixth-side-proof-and-replay", "sixth-side-slide-and-release"]) {
            try {
                await manager.startScenario(id, config)
            } catch (error) {
                print("[Sixth Side QA] " + error)
            }
        }
        print("[Sixth Side QA] Run finished")
    }
}
