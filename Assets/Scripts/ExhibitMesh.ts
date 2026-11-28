/** Small world-space primitives. All dimensions are centimeters. */
export class ExhibitMesh {
    private positions: number[] = []
    private triangles: number[] = []

    private add(v: vec3): number {
        this.positions.push(v.x, v.y, v.z)
        return this.positions.length / 3 - 1
    }

    polygon(vertices: vec3[]): void {
        if (vertices.length < 3) return
        const start = this.add(vertices[0])
        for (let i = 1; i < vertices.length; i++) this.add(vertices[i])
        for (let i = 1; i + 1 < vertices.length; i++) this.triangles.push(start, start + i, start + i + 1)
    }

    rod(a: vec3, b: vec3, radius: number): void {
        const delta = b.sub(a)
        if (delta.length < 0.0001) return
        const n = delta.normalize()
        const axis = Math.abs(n.y) < 0.84 ? new vec3(0,1,0) : new vec3(1,0,0)
        const u = n.cross(axis).normalize().uniformScale(radius)
        const v = n.cross(u).normalize().uniformScale(radius)
        const count = 10
        const start = this.positions.length / 3
        for (let i = 0; i < count; i++) {
            const theta = 2 * Math.PI * i / count
            const r = u.uniformScale(Math.cos(theta)).add(v.uniformScale(Math.sin(theta)))
            this.add(a.add(r)); this.add(b.add(r))
        }
        for (let i = 0; i < count; i++) {
            const j = start + 2*i, k = start + 2*((i+1)%count)
            this.triangles.push(j,k,j+1,k,k+1,j+1)
        }
    }

    sphere(c: vec3,r: number): void {
        const rings = 8, sectors = 12, start = this.positions.length / 3
        for (let i = 0; i <= rings; i++) {
            const phi = -Math.PI/2 + i*Math.PI/rings
            for (let j = 0; j < sectors; j++) {
                const theta = j*2*Math.PI/sectors
                this.add(c.add(new vec3(r*Math.cos(phi)*Math.cos(theta),r*Math.sin(phi),r*Math.cos(phi)*Math.sin(theta))))
            }
        }
        for (let i=0;i<rings;i++) for(let j=0;j<sectors;j++){
            const a=start+i*sectors+j, b=start+i*sectors+(j+1)%sectors
            this.triangles.push(a,a+sectors,b,b,a+sectors,b+sectors)
        }
    }

    plate(x: number,y: number,z: number,w: number,h: number,r: number): void {
        const points: vec3[] = []
        const corners = [[1,1],[-1,1],[-1,-1],[1,-1]]
        for(let c=0;c<4;c++){
            for(let j=0;j<=5;j++){
                const angle=(c+j/5)*Math.PI/2
                points.push(new vec3(x+corners[c][0]*(w/2-r)+r*Math.cos(angle),y+corners[c][1]*(h/2-r)+r*Math.sin(angle),z))
            }
        }
        this.polygon(points)
    }

    apply(builder: MeshBuilder): void {
        const ni=builder.getIndicesCount(), nv=builder.getVerticesCount()
        if(ni) builder.eraseIndices(0,ni)
        if(nv) builder.eraseVertices(0,nv)
        if(this.triangles.length){
            builder.appendVerticesInterleaved(this.positions)
            builder.appendIndices(this.triangles)
            builder.updateMesh()
        }
    }
    get visible(): boolean { return this.triangles.length > 0 }
}
