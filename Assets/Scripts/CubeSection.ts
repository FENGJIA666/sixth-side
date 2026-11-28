export interface CubePoint {
    x: number
    y: number
    z: number
}

export interface CubeSection {
    points: CubePoint[]
    /** Side i joins point i to the next point, wrapping at the end. */
    sideLengths: number[]
    /** The three growing sides between the first corner crossing and the center. */
    newShortEdgeIndices: number[]
    isRegularHexagon: boolean
    /** Indices of points that lie halfway along an edge of the cube. */
    midpointIndices: number[]
}

/** Intersect [0,1]^3 with x+y+z=t. Points wind toward the (1,1,1) normal. */
export function getCubeSection(t: number): CubeSection {
    let points: CubePoint[] = []
    if (t === 0 || t === 3) {
        const corner = t / 3
        points = [{ x: corner, y: corner, z: corner }]
    } else if (t > 0 && t <= 1) {
        points = [{ x: t, y: 0, z: 0 }, { x: 0, y: t, z: 0 }, { x: 0, y: 0, z: t }]
    } else if (t > 1 && t < 2) {
        // Each pair of consecutive points lies on one of the cube's six faces.
        const r = t - 1
        points = [
            { x: 1, y: r, z: 0 },
            { x: r, y: 1, z: 0 },
            { x: 0, y: 1, z: r },
            { x: 0, y: r, z: 1 },
            { x: r, y: 0, z: 1 },
            { x: 1, y: 0, z: r },
        ]
    } else if (t >= 2 && t < 3) {
        const r = t - 2
        points = [{ x: 1, y: 1, z: r }, { x: r, y: 1, z: 1 }, { x: 1, y: r, z: 1 }]
    }

    const sideLengths: number[] = []
    const midpointIndices: number[] = []
    for (let i = 0; i < points.length; i++) {
        const p = points[i]
        if (p.x === 0.5 || p.y === 0.5 || p.z === 0.5) {
            midpointIndices.push(i)
        }
        if (points.length > 1) {
            const next = points[(i + 1) % points.length]
            sideLengths.push(Math.hypot(next.x - p.x, next.y - p.y, next.z - p.z))
        }
    }

    return {
        points,
        sideLengths,
        newShortEdgeIndices: t > 1 && t < 1.5 ? [1, 3, 5] : [],
        isRegularHexagon: t === 1.5,
        midpointIndices,
    }
}
