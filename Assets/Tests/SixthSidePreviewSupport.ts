import { DefaultLeafInteractor } from "Leaf.lspkg/Interactors/interactor/DefaultLeafInteractor"
import { findInteractablesByName } from "Leaf.lspkg/Interactors/InteractableUtils"
import { expect } from "Leaf.lspkg/Utils/common/Expect"
import { findSceneObjectByName, sleep } from "Leaf.lspkg/Utils/common/Utils"

export function sceneObject(name: string): SceneObject {
    const obj = findSceneObjectByName(name)
    if (!obj) throw new Error("Missing runtime object: " + name)
    return obj
}

export function getVisual(name: string): RenderMeshVisual {
    const visual = sceneObject(name).getComponent("Component.RenderMeshVisual")
    if (!visual) throw new Error("Missing rendered mesh: " + name)
    return visual
}

export function cutPoints(): vec3[] {
    const coordinates = getVisual("Slicing plane").mesh.getVertexDataForAttribute("position")
    const points: vec3[] = []
    for (let i = 0; i < coordinates.length; i += 3) {
        points.push(new vec3(coordinates[i], coordinates[i + 1], coordinates[i + 2]))
    }
    return points
}

export function sideLengths(points: vec3[]): number[] {
    return points.map((p, i) => p.distance(points[(i + 1) % points.length])).sort((a, b) => a - b)
}

export function actionLabel(): string {
    return sceneObject("Step action").getComponent("Component.Text").text
}

export function button(name: string) {
    const button = findInteractablesByName(name, undefined, true)[0]
    if (!button) throw new Error("Missing enabled SIK control: " + name)
    return button
}

export async function next(hand: DefaultLeafInteractor): Promise<void> {
    await hand.trigger(button("Next or Replay"))
    await sleep(1750)
}

export async function startFromTriangle(hand: DefaultLeafInteractor): Promise<void> {
    for (let attempt = 0; attempt < 3 && cutPoints().length !== 3; attempt++) {
        await next(hand)
    }
    expect(cutPoints().length).toBe(3)
    expect(getVisual("Section • three emerging edges").enabled).toBe(false)
}
