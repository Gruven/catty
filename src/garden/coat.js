import * as T from 'three'
import { rng, vec } from '../model.js'
import { origin, scale, size } from './mud.js'

// All three layers share the same rest coordinates for sampling the volume,
// including when a cat ducks its head or flicks its tail.
const deformation = `
 precision highp sampler3D;
 uniform sampler3D dirt;
 uniform vec3 offset,ratio,wind,bodyMotion;
 uniform float time,mood;
 uniform mat4 headMotion;
 attribute float headPart;
 vec3 pose(vec3 p){
   if(headPart>.5)return (headMotion*vec4(p,1.)).xyz;
   float torso=smoothstep(.35,1.58,p.y);
   p.xy+=bodyMotion.xy*torso;
   float tip=smoothstep(1.35,1.99,-p.z)*smoothstep(1.5,2.48,p.y);
   p.x+=bodyMotion.z*tip;
   p.x+=tip*(.107*sin(time*1.67)+mood*.157*sin(time*6.));
   p.y+=tip*(.045*cos(time*1.67)+mood*.069*cos(time*6.));
   p.y+=.013*sin(time*2.7)*smoothstep(1.,1.83,p.y)*(1.-smoothstep(.42,1.2,p.z));
   return p;
 }`
const vertexShader =
  deformation +
  `
 varying vec3 vColor,local,n;
 attribute vec3 strand;
 void main(){
   n=normalMatrix*normal;
   local=position-strand;
   vColor=color;
   vec3 layer=texture(dirt,(local+offset)*ratio).rgb;
   float gust=1.-smoothstep(.0,.85,distance(local,wind));
   vec3 p=position-strand*layer.b*.7;
   p.x+=gust*length(strand)*.7*sin(time*39.+local.z*15.);
   p+=normal*layer.g*.03;
   gl_Position=projectionMatrix*modelViewMatrix*vec4(pose(p),1.);
 }`
const fragmentShader = `
 precision highp sampler3D;
 uniform sampler3D dirt;
 uniform vec3 offset,ratio;
 varying vec3 vColor,local,n;
 float hash(vec3 p){
   p=fract(p*vec3(.1031,.103,.0973));
   p+=dot(p,p.yzx+33.33);
   return fract((p.x+p.y)*p.z);
 }
 void main(){
   vec3 N=normalize(n);
   vec3 layer=texture(dirt,(local+offset)*ratio).rgb;
   float grain=hash(floor(local*195.));
   float grit=hash(floor(local*62.));
   float mud=smoothstep(.18,.48,layer.r+.25*(grain-.5)+.13*(grit-.5));
   vec3 brown=mix(vec3(.48,.295,.168),vec3(.244,.13,.072),layer.r)+.065*(grit-.5);
   brown*=1.+.133*sin(7.*local.x+3.*local.y)*sin(11.*local.z+local.x)+.094*cos(12.*local.y+local.z);
   vec3 C=mix(vColor,brown,mud);
   float light=dot(N,normalize(vec3(-.52,.8,.42)));
   float rim=pow(1.-abs(N.z),3.);
   float occlusion=.68+.32*smoothstep(.0,.32,local.y);
   float wet=layer.b;
   C*=mix(vec3(1.),vec3(.57,.65,.76),wet);
   C=mix(C,vec3(.94,.975,1.)+.04*grain,smoothstep(.02,.61,layer.g));
   vec3 result=C*mix(vec3(.62,.60,.66),vec3(1.13,1.08,1.0),smoothstep(-.8,1.,light));
   result+=vec3(.32,.265,.19)*rim*(.7+N.y*.36);
   float spec=pow(max(0.,dot(N,normalize(vec3(-.37,.64,.65)))),18.);
   result+=vec3(1.,.93,.77)*spec*(.055+.16*mud*grain);
   result+=wet*(1.-layer.g)*vec3(.43,.64,.9)*(.28*rim+.6*spec*(grain+.25));
   gl_FragColor=vec4((result+.045*(grain-.5))*occlusion,1.);
 }`

export function coatMaterial(field) {
  const dirt = new T.Data3DTexture(field.values, ...size)
  dirt.format = T.RGBAFormat
  dirt.minFilter = dirt.magFilter = T.LinearFilter
  dirt.needsUpdate = true
  return new T.ShaderMaterial({
    vertexShader,
    fragmentShader,
    vertexColors: true,
    side: T.DoubleSide,
    uniforms: {
      time: { value: 0 },
      mood: { value: 0 },
      bodyMotion: { value: vec(0, 0, 0) },
      wind: { value: vec(10, 10, 10) },
      headMotion: { value: new T.Matrix4() },
      dirt: { value: dirt },
      offset: { value: vec(...origin) },
      ratio: { value: vec(...size.map((n) => scale / n)) },
    },
  })
}

// Use shaded point sprites on the actual coat for soap clusters and water beads.
export function beads(root, skin, uniforms) {
  const random = rng(521)
  const { position, normal, headPart } = skin.attributes
  const points = [],
    normals = [],
    heads = [],
    seeds = []
  for (let i = 0; i < position.count; i++) {
    if (random() > 0.23) continue
    const x = position.getX(i),
      y = position.getY(i),
      z = position.getZ(i)
    if (headPart.getX(i) && x * 0.667 + (z - 1.26) * 0.745 > 0.24 && y < 2.49) continue
    points.push(x, y, z)
    normals.push(normal.getX(i), normal.getY(i), normal.getZ(i))
    heads.push(headPart.getX(i))
    seeds.push(random())
  }
  const geo = new T.BufferGeometry()
  for (const [name, data] of Object.entries({
    position: points,
    normal: normals,
    headPart: heads,
    seed: seeds,
  }))
    geo.setAttribute(name, new T.Float32BufferAttribute(data, data === points || data === normals ? 3 : 1))
  uniforms.height = { value: 1 }
  const mat = new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms,
    vertexShader:
      deformation +
      `
    uniform float height;
    attribute float seed;
    varying float foam,alpha;
    void main(){
      vec3 layer=texture(dirt,(position+offset)*ratio).rgb;
      foam=smoothstep(.04,.67,layer.g);
      float wet=seed>.88 ? layer.b : 0.;
      alpha=max(foam,wet);
      vec3 p=pose(position+normal*(.029+foam*.038));
      vec4 mv=modelViewMatrix*vec4(p,1.);
      gl_Position=projectionMatrix*mv;
      gl_PointSize=max(1.,height*projectionMatrix[1][1]*(foam*(.021+.068*seed)+wet*.018)/-mv.z);
    }`,
    fragmentShader: `
    varying float foam,alpha;
    void main(){
      vec2 uv=gl_PointCoord*2.-1.;
      float r=dot(uv,uv);
      if(r>1.||alpha<.02)discard;
      vec3 n=vec3(uv,sqrt(1.-r));
      float sheen=pow(max(0.,dot(n,normalize(vec3(-.4,-.54,.8)))),32.);
      vec3 soap=mix(vec3(.63,.71,.93),vec3(.98,1.,1.),clamp(.28+n.z*.65-uv.y*.54,0.,1.));
      vec3 water=vec3(.37,.79,.99)+vec3(.38,.17,.04)*uv.y;
      gl_FragColor=vec4(mix(water,soap,foam)+.89*sheen+.16*r*r,alpha*(.78+.17*foam)*(1.-smoothstep(.86,1.,r)));
    }`,
  })
  root.add(new T.Points(geo, mat))
}
