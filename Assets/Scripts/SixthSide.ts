import {Interactable} from 'SpectaclesInteractionKit.lspkg/Components/Interaction/Interactable/Interactable'
import {Interactor, InteractorInputType, TargetingMode} from 'SpectaclesInteractionKit.lspkg/Core/Interactor/Interactor'
import {HandInputData} from 'SpectaclesInteractionKit.lspkg/Providers/HandInputData/HandInputData'
import TrackedHand from 'SpectaclesInteractionKit.lspkg/Providers/HandInputData/TrackedHand'
import {getCubeSection, CubePoint} from './CubeSection'
import {ExhibitMesh} from './ExhibitMesh'

const NAVY = new vec4(.035,.075,.12,1)
const MINT = new vec4(.33,.99,.85,1)
const ICE = new vec4(.74,.90,.96,1)
const GOLD = new vec4(1,.77,.22,1)
const CORAL = new vec4(1,.32,.28,1)
const WHITE = new vec4(.99,.99,.93,1)
const LEFT = -15, RIGHT = 4, CONTROL_Y = -24
const POS = (x:number,y:number,z:number)=>new vec3(x,y,z)

interface Layer { visual: RenderMeshVisual; builder: MeshBuilder }

@component
export class SixthSide extends BaseScriptComponent {
    @input ink: Material
    private root: SceneObject
    private t = .75
    private stage = -1
    private headline: Text
    private meta: Text
    private action: Text
    private railKnob: SceneObject
    private gripHit: SceneObject
    private directHand: TrackedHand | null = null
    private hold: Interactor | null = null
    private handAtStart = 0
    private valueAtStart = .75
    private sweepFrom = .75
    private sweepTo = .75
    private sweepTime = 0
    private animating = false
    private sectionFill: Layer
    private outline: Layer
    private smallEdges: Layer
    private underlay: Layer
    private markers: Layer
    private front = POS(-.37,-.49,-.81).normalize()
    private right = POS(this.front.z,0,-this.front.x).normalize()
    private up = this.front.cross(this.right).normalize()

    onAwake(): void { this.createEvent('OnStartEvent').bind(()=>this.build()) }

    private child(name:string,parent:SceneObject=this.root): SceneObject {
        const obj=global.scene.createSceneObject(name)
        obj.setParent(parent)
        obj.layer=parent.layer
        return obj
    }
    private layer(name:string, color:vec4, order:number, parent:SceneObject=this.root):Layer {
        const visual=this.child(name,parent).createComponent('Component.RenderMeshVisual')
        const mat=this.ink.clone()
        mat.mainPass.baseColor=color
        mat.mainPass.twoSided=true
        mat.mainPass.depthWrite=color.w>=1
        mat.mainPass.blendMode=color.w<1?BlendMode.Normal:BlendMode.Disabled
        visual.mainMaterial=mat
        visual.setRenderOrder(order)
        const builder=new MeshBuilder([{name:'position',components:3}])
        builder.topology=MeshTopology.Triangles
        builder.indexType=MeshIndexType.UInt16
        visual.mesh=builder.getMesh()
        return {visual,builder}
    }
    private paint(layer:Layer, mesh:ExhibitMesh):void {
        layer.visual.enabled=mesh.visible
        if(mesh.visible) mesh.apply(layer.builder)
    }
    private label(name:string,value:string,x:number,y:number,width:number,size:number,color:vec4,parent:SceneObject=this.root):Text {
        const o=this.child(name,parent)
        o.getTransform().setLocalPosition(POS(x,y,2.25))
        const t=o.createComponent('Component.Text')
        t.text=value; t.size=size; t.weight=700; t.horizontalAlignment=HorizontalAlignment.Center
        t.horizontalOverflow=HorizontalOverflow.Overflow; t.verticalOverflow=VerticalOverflow.Overflow
        t.verticalAlignment=VerticalAlignment.Center; t.layoutRect=Rect.create(-width/2,width/2,-2.0,2.0)
        t.textFill.color=color; t.depthTest=true; t.setRenderOrder(25)
        return t
    }
    private point(p:CubePoint):vec3 {
        const d=POS((p.x-.5)*26,(p.y-.5)*26,(p.z-.5)*26)
        return POS(d.dot(this.right),d.dot(this.up),d.dot(this.front))
    }
    private build():void {
        this.root=this.getSceneObject()
        const frame=new ExhibitMesh(), seams=new ExhibitMesh()
        for(let i=0;i<8;i++){
            const p={x:i&1,y:(i>>1)&1,z:(i>>2)&1}, a=this.point(p)
            frame.sphere(a,.40)
            for(let bit=0;bit<3;bit++) if(!(i&(1<<bit))){
                const j=i|(1<<bit), b=this.point({x:j&1,y:(j>>1)&1,z:(j>>2)&1})
                frame.rod(a,b,.29)
                seams.rod(a.add(POS(0,0,.18)),b.add(POS(0,0,.18)),.19)
            }
        }
        this.paint(this.layer('Cube • twelve edges',NAVY,2),frame)
        this.paint(this.layer('Cube • edge inlay',ICE,3),seams)
        this.sectionFill=this.layer('Slicing plane',new vec4(.04,.86,.73,.41),4)
        this.underlay=this.layer('Section • dark rim',NAVY,5)
        this.outline=this.layer('Section • illuminated edges',MINT,6)
        this.smallEdges=this.layer('Section • three emerging edges',CORAL,7)
        this.markers=this.layer('Section • intersections',GOLD,8)
        const panel=new ExhibitMesh(), accent=new ExhibitMesh()
        panel.plate(0,25.4,1,45,7.2,1.5)
        panel.plate(-5.5,CONTROL_Y,1,25.0,5.0,2.0)
        panel.plate(13.5,CONTROL_Y,1,12.5,5.0,2.0)
        accent.rod(POS(LEFT,CONTROL_Y-.25,1.4),POS(RIGHT,CONTROL_Y-.25,1.4),.15)
        for(const stop of [0,.6,1]){
            const x=LEFT+(RIGHT-LEFT)*stop
            accent.rod(POS(x,CONTROL_Y-.65,1.45), POS(x,CONTROL_Y+.13,1.45),.095)
        }
        this.paint(this.layer('Exhibit labels',new vec4(.08,.19,.28,1),10),panel)
        this.paint(this.layer('Depth rail',MINT,11),accent)
        this.meta=this.label('Exhibit name','SIXTH SIDE   /   01',0,27.1,44,67,MINT)
        this.headline=this.label('Observation','',0,24.4,44,113,WHITE)
        this.label('Rail instruction','PINCH  +  SLIDE',-5.5,CONTROL_Y+1.5,24,52,ICE)
        this.action=this.label('Step action','Next cut',13.5,CONTROL_Y,12,80,WHITE)
        this.railKnob=this.child('Grip')
        const knob=new ExhibitMesh(); knob.plate(0,0,1.72,2.55,1.65,.80)
        this.paint(this.layer('Gold thumb',GOLD,15,this.railKnob),knob)
        this.railKnob.getTransform().setLocalPosition(POS(LEFT,CONTROL_Y-.25,0))
        const rail=this.interactive('Slice Handle',LEFT,CONTROL_Y,5.5,5.4)
        this.gripHit=rail.getSceneObject()
        rail.onTriggerStart.add(e=>{
            this.animating=false; this.hold=e.interactor
            const direct=(this.hold.activeTargetingMode & (TargetingMode.Direct|TargetingMode.Poke))!==0
            this.directHand=direct && (this.hold.inputType & InteractorInputType.BothHands)!==0
                ? HandInputData.getInstance().getHand(this.hold.inputType===InteractorInputType.LeftHand?'left':'right') : null
            this.handAtStart=this.xOf(this.hold); this.valueAtStart=this.t
        })
        const release=()=>{ if(this.hold){this.hold=null; this.directHand=null; print('[Sixth Side] released t='+this.t.toFixed(3))} }
        rail.onTriggerEnd.add(release);rail.onTriggerEndOutside.add(release);rail.onTriggerCanceled.add(release)
        this.interactive('Next or Replay',13.5,CONTROL_Y,12.5,5.4).onTriggerStart.add(()=>{
            this.hold=null
            if(this.t>=1.496){this.animating=false;this.show(.75);return}
            this.sweepFrom=this.t; this.sweepTo=this.t<1.18?1.2:1.5;this.sweepTime=0;this.animating=true
        })
        this.show(.75)
        this.createEvent('UpdateEvent').bind(()=>this.tick())
        print('[Sixth Side] exhibit ready')
    }
    private interactive(name:string,x:number,y:number,w:number,h:number):Interactable {
        const o=this.child(name); o.getTransform().setLocalPosition(POS(x,y,2))
        const body=o.createComponent('Physics.ColliderComponent');const shape=Shape.createBoxShape()
        shape.size=POS(w,h,1.4);body.shape=shape;body.intangible=false
        const it=o.createComponent(Interactable.getTypeName()) as Interactable
        it.colliders=[body]; it.targetingMode=7
        return it
    }
    private xOf(hand:Interactor):number {
        if(this.directHand) return this.directHand.indexTip.position.x
        const o=hand.startPoint,d=hand.direction
        if(o&&d&&Math.abs(d.z)>.0001){
            const z=this.root.getTransform().getWorldPosition().z+2
            return o.x+d.x*(z-o.z)/d.z
        }
        return o?o.x:0
    }
    private tick():void {
        if(this.hold){
            if(this.directHand && !this.directHand.isPinching())return
            const value=Math.min(1.5,Math.max(.75,this.valueAtStart+.75*(this.xOf(this.hold)-this.handAtStart)/(RIGHT-LEFT)))
            const snapped=value>1.485?1.5:value
            if(Math.abs(snapped-this.t)>.0007)this.show(snapped)
        }else if(this.animating){
            this.sweepTime+=getDeltaTime()
            const u=Math.min(1,this.sweepTime/1.45), smooth=u*u*(3-2*u)
            this.show(u===1?this.sweepTo:this.sweepFrom+(this.sweepTo-this.sweepFrom)*smooth)
            if(u===1)this.animating=false
        }
    }
    private show(t:number):void {
        this.t=t
        const section=getCubeSection(t), pts=section.points.map(p=>this.point(p))
        const fill=new ExhibitMesh(),edge=new ExhibitMesh(),short=new ExhibitMesh(),rim=new ExhibitMesh(),marks=new ExhibitMesh()
        fill.polygon(pts)
        for(let i=0;i<pts.length;i++){
            const a=pts[i],b=pts[(i+1)%pts.length], isNew=section.newShortEdgeIndices.indexOf(i)>=0
            rim.rod(a,b,.40)
            const accent=isNew?short:edge, ahead=POS(0,0,.20)
            accent.rod(a.add(ahead),b.add(ahead),.32)
            marks.sphere(a.add(ahead),section.isRegularHexagon?.70:.53)
        }
        this.paint(this.sectionFill,fill);this.paint(this.underlay,rim);this.paint(this.outline,edge)
        this.paint(this.smallEdges,short);this.paint(this.markers,marks)
        this.railKnob.getTransform().setLocalPosition(POS(LEFT+(RIGHT-LEFT)*(t-.75)/.75,CONTROL_Y-.25,0))
        this.gripHit.getTransform().setLocalPosition(POS(LEFT+(RIGHT-LEFT)*(t-.75)/.75,CONTROL_Y,2))
        const mode=section.isRegularHexagon?2:t>1.000001?1:0
        if(mode!==this.stage){
            this.stage=mode; this.meta.text=['SIXTH SIDE   /   01','SIXTH SIDE   /   02','6 MIDPOINTS    ·    STEP TO THE SIDE'][mode]
            this.headline.text=['What follows 3 sides?','3 new sides grow','Regular hexagon'][mode]
            this.action.text=mode===2?'Replay':'Next cut'
            print('[Sixth Side] '+this.headline.text+'   t='+t.toFixed(3))
        }
    }
}
