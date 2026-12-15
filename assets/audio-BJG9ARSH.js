(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=1e3,t=1001,n=1002,r=1003,i=1004,a=1005,o=1006,s=1007,c=1008,l=1009,u=1010,d=1011,f=1012,p=1013,m=1014,h=1015,g=1016,_=1017,v=1018,y=1020,b=35902,x=35899,S=1021,C=1022,w=1023,T=1026,E=1027,D=1028,O=1029,k=1030,A=1031,ee=1033,j=33776,M=33777,N=33778,P=33779,F=35840,I=35841,L=35842,te=35843,ne=36196,re=37492,ie=37496,ae=37488,R=37489,z=37490,oe=37491,se=37808,ce=37809,le=37810,ue=37811,de=37812,fe=37813,pe=37814,me=37815,he=37816,ge=37817,_e=37818,ve=37819,ye=37820,be=37821,xe=36492,Se=36494,Ce=36495,we=36283,Te=36284,Ee=36285,De=36286,Oe=2300,ke=2301,B=2302,Ae=2303,je=2400,Me=2401,V=2402,Ne=3200,Pe=`srgb`,H=`srgb-linear`,U=`linear`,Fe=`srgb`,Ie=7680,Le=35044,Re=2e3;function ze(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Be(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Ve(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function He(){let e=Ve(`canvas`);return e.style.display=`block`,e}var Ue={};function We(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function Ge(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function W(...e){e=Ge(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function G(...e){e=Ge(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Ke(...e){let t=e.join(` `);t in Ue||(Ue[t]=!0,W(...e))}function qe(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var Je={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},Ye=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},Xe=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),Ze=1234567,Qe=Math.PI/180,$e=180/Math.PI;function et(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(Xe[e&255]+Xe[e>>8&255]+Xe[e>>16&255]+Xe[e>>24&255]+`-`+Xe[t&255]+Xe[t>>8&255]+`-`+Xe[t>>16&15|64]+Xe[t>>24&255]+`-`+Xe[n&63|128]+Xe[n>>8&255]+`-`+Xe[n>>16&255]+Xe[n>>24&255]+Xe[r&255]+Xe[r>>8&255]+Xe[r>>16&255]+Xe[r>>24&255]).toLowerCase()}function K(e,t,n){return Math.max(t,Math.min(n,e))}function tt(e,t){return(e%t+t)%t}function nt(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)}function rt(e,t,n){return e===t?0:(n-e)/(t-e)}function it(e,t,n){return(1-n)*e+n*t}function at(e,t,n,r){return it(e,t,1-Math.exp(-n*r))}function ot(e,t=1){return t-Math.abs(tt(e,t*2)-t)}function st(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function ct(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function lt(e,t){return e+Math.floor(Math.random()*(t-e+1))}function ut(e,t){return e+Math.random()*(t-e)}function dt(e){return e*(.5-Math.random())}function ft(e){e!==void 0&&(Ze=e);let t=Ze+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function pt(e){return e*Qe}function mt(e){return e*$e}function ht(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function gt(e){return 2**Math.ceil(Math.log(e)/Math.LN2)}function _t(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function vt(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:W(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}}function yt(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function bt(e,t){if(t.constructor===Float32Array)return e;let n=yt(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function xt(e,t){if(t.constructor===Float32Array)return e;let n=yt(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var St={DEG2RAD:Qe,RAD2DEG:$e,generateUUID:et,clamp:K,euclideanModulo:tt,mapLinear:nt,inverseLerp:rt,lerp:it,damp:at,pingpong:ot,smoothstep:st,smootherstep:ct,randInt:lt,randFloat:ut,randFloatSpread:dt,seededRandom:ft,degToRad:pt,radToDeg:mt,isPowerOfTwo:ht,ceilPowerOfTwo:gt,floorPowerOfTwo:_t,setQuaternionFromProperEuler:vt,normalize:xt,denormalize:bt},q=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=K(this.x,e.x,t.x),this.y=K(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=K(this.x,e,t),this.y=K(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(K(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(K(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ct=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:W(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(K(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},J=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Tt.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Tt.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=K(this.x,e.x,t.x),this.y=K(this.y,e.y,t.y),this.z=K(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=K(this.x,e,t),this.y=K(this.y,e,t),this.z=K(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(K(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return wt.copy(this).projectOnVector(e),this.sub(wt)}reflect(e){return this.sub(wt.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(K(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},wt=new J,Tt=new Ct,Y=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return Ke(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(Et.makeScale(e,t)),this}rotate(e){return Ke(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(Et.makeRotation(-e)),this}translate(e,t){return Ke(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(Et.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Et=new Y,Dt=new Y().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ot=new Y().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function kt(){let e={enabled:!0,workingColorSpace:H,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=At(e.r),e.g=At(e.g),e.b=At(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=jt(e.r),e.g=jt(e.g),e.b=jt(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?U:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[H]:{primaries:t,whitePoint:r,transfer:U,toXYZ:Dt,fromXYZ:Ot,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Pe},outputColorSpaceConfig:{drawingBufferColorSpace:Pe}},[Pe]:{primaries:t,whitePoint:r,transfer:Fe,toXYZ:Dt,fromXYZ:Ot,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Pe}}}),e}var X=kt();function At(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function jt(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Mt,Nt=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Mt===void 0&&(Mt=Ve(`canvas`)),Mt.width=e.width,Mt.height=e.height;let t=Mt.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Mt}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=Ve(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=At(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(At(t[e]/255)*255):t[e]=At(t[e]);return{data:t,width:e.width,height:e.height}}return W(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Pt=0,Ft=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Pt++}),this.uuid=et(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(It(r[t].image)):e.push(It(r[t]))}else e=It(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function It(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Nt.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(W(`Texture: Unable to serialize Texture.`),{})}var Lt=0,Rt=new J,zt=class r extends Ye{constructor(e=r.DEFAULT_IMAGE,n=r.DEFAULT_MAPPING,i=t,a=t,s=o,u=c,d=w,f=l,p=r.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Lt++}),this.uuid=et(),this.name=``,this.source=new Ft(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=s,this.minFilter=u,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=f,this.offset=new q(0,0),this.repeat=new q(1,1),this.center=new q(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Y,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Rt).x}get height(){return this.source.getSize(Rt).y}get depth(){return this.source.getSize(Rt).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){W(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?W(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(r){if(this.mapping!==300)return r;if(r.applyMatrix3(this.matrix),r.x<0||r.x>1)switch(this.wrapS){case e:r.x-=Math.floor(r.x);break;case t:r.x=r.x<0?0:1;break;case n:Math.abs(Math.floor(r.x)%2)===1?r.x=Math.ceil(r.x)-r.x:r.x-=Math.floor(r.x)}if(r.y<0||r.y>1)switch(this.wrapT){case e:r.y-=Math.floor(r.y);break;case t:r.y=r.y<0?0:1;break;case n:Math.abs(Math.floor(r.y)%2)===1?r.y=Math.ceil(r.y)-r.y:r.y-=Math.floor(r.y)}return this.flipY&&(r.y=1-r.y),r}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};zt.DEFAULT_IMAGE=null,zt.DEFAULT_MAPPING=300,zt.DEFAULT_ANISOTROPY=1;var Bt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=K(this.x,e.x,t.x),this.y=K(this.y,e.y,t.y),this.z=K(this.z,e.z,t.z),this.w=K(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=K(this.x,e,t),this.y=K(this.y,e,t),this.z=K(this.z,e,t),this.w=K(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(K(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Vt=class extends Ye{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:o,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Bt(0,0,e,t),this.scissorTest=!1,this.viewport=new Bt(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new zt({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:o,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Ft(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},Ht=class extends Vt{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ut=class extends zt{constructor(e=null,n=1,i=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Wt=class extends zt{constructor(e=null,n=1,i=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Gt=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/Kt.setFromMatrixColumn(e,0).length(),i=1/Kt.setFromMatrixColumn(e,1).length(),a=1/Kt.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Jt,e,Yt)}lookAt(e,t,n){let r=this.elements;return Qt.subVectors(e,t),Qt.lengthSq()===0&&(Qt.z=1),Qt.normalize(),Xt.crossVectors(n,Qt),Xt.lengthSq()===0&&(Math.abs(n.z)===1?Qt.x+=1e-4:Qt.z+=1e-4,Qt.normalize(),Xt.crossVectors(n,Qt)),Xt.normalize(),Zt.crossVectors(Qt,Xt),r[0]=Xt.x,r[4]=Zt.x,r[8]=Qt.x,r[1]=Xt.y,r[5]=Zt.y,r[9]=Qt.y,r[2]=Xt.z,r[6]=Zt.z,r[10]=Qt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],ee=r[10],j=r[14],M=r[3],N=r[7],P=r[11],F=r[15];return i[0]=a*x+o*T+s*k+c*M,i[4]=a*S+o*E+s*A+c*N,i[8]=a*C+o*D+s*ee+c*P,i[12]=a*w+o*O+s*j+c*F,i[1]=l*x+u*T+d*k+f*M,i[5]=l*S+u*E+d*A+f*N,i[9]=l*C+u*D+d*ee+f*P,i[13]=l*w+u*O+d*j+f*F,i[2]=p*x+m*T+h*k+g*M,i[6]=p*S+m*E+h*A+g*N,i[10]=p*C+m*D+h*ee+g*P,i[14]=p*w+m*O+h*j+g*F,i[3]=_*x+v*T+y*k+b*M,i[7]=_*S+v*E+y*A+b*N,i[11]=_*C+v*D+y*ee+b*P,i[15]=_*w+v*O+y*j+b*F,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=Kt.set(r[0],r[1],r[2]).length(),o=Kt.set(r[4],r[5],r[6]).length(),s=Kt.set(r[8],r[9],r[10]).length();i<0&&(a=-a),qt.copy(this);let c=1/a,l=1/o,u=1/s;return qt.elements[0]*=c,qt.elements[1]*=c,qt.elements[2]*=c,qt.elements[4]*=l,qt.elements[5]*=l,qt.elements[6]*=l,qt.elements[8]*=u,qt.elements[9]*=u,qt.elements[10]*=u,t.setFromRotationMatrix(qt),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=Re,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=Re,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Kt=new J,qt=new Gt,Jt=new J(0,0,0),Yt=new J(1,1,1),Xt=new J,Zt=new J,Qt=new J,$t=new Gt,en=new Ct,tn=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(K(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-K(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(K(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-K(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(K(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-K(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:W(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return $t.makeRotationFromQuaternion(e),this.setFromRotationMatrix($t,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return en.setFromEuler(this),this.setFromQuaternion(en,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};tn.DEFAULT_ORDER=`XYZ`;var nn=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},rn=0,an=new J,on=new Ct,sn=new Gt,cn=new J,ln=new J,un=new J,dn=new Ct,fn=new J(1,0,0),pn=new J(0,1,0),mn=new J(0,0,1),hn={type:`added`},gn={type:`removed`},_n={type:`childadded`,child:null},vn={type:`childremoved`,child:null},yn=class e extends Ye{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:rn++}),this.uuid=et(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new J,n=new tn,r=new Ct,i=new J(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Gt},normalMatrix:{value:new Y}}),this.matrix=new Gt,this.matrixWorld=new Gt,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new nn,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return on.setFromAxisAngle(e,t),this.quaternion.multiply(on),this}rotateOnWorldAxis(e,t){return on.setFromAxisAngle(e,t),this.quaternion.premultiply(on),this}rotateX(e){return this.rotateOnAxis(fn,e)}rotateY(e){return this.rotateOnAxis(pn,e)}rotateZ(e){return this.rotateOnAxis(mn,e)}translateOnAxis(e,t){return an.copy(e).applyQuaternion(this.quaternion),this.position.add(an.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(fn,e)}translateY(e){return this.translateOnAxis(pn,e)}translateZ(e){return this.translateOnAxis(mn,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(sn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?cn.copy(e):cn.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ln.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?sn.lookAt(ln,cn,this.up):sn.lookAt(cn,ln,this.up),this.quaternion.setFromRotationMatrix(sn),r&&(sn.extractRotation(r.matrixWorld),on.setFromRotationMatrix(sn),this.quaternion.premultiply(on.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(G(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(hn),_n.child=e,this.dispatchEvent(_n),_n.child=null):G(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(gn),vn.child=e,this.dispatchEvent(vn),vn.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),sn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),sn.multiply(e.parent.matrixWorld)),e.applyMatrix4(sn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(hn),_n.child=e,this.dispatchEvent(_n),_n.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ln,e,un),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ln,dn,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};yn.DEFAULT_UP=new J(0,1,0),yn.DEFAULT_MATRIX_AUTO_UPDATE=!0,yn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var bn=class extends yn{constructor(){super(),this.isGroup=!0,this.type=`Group`}},xn={type:`move`},Sn=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new bn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new bn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new J,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new J),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new bn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new J,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new J,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(xn)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new bn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Cn={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},wn={h:0,s:0,l:0},Tn={h:0,s:0,l:0};function En(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var Z=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Pe){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,X.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=X.workingColorSpace){return this.r=e,this.g=t,this.b=n,X.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=X.workingColorSpace){if(e=tt(e,1),t=K(t,0,1),n=K(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=En(i,r,e+1/3),this.g=En(i,r,e),this.b=En(i,r,e-1/3)}return X.colorSpaceToWorking(this,r),this}setStyle(e,t=Pe){function n(t){t!==void 0&&parseFloat(t)<1&&W(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:W(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);W(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Pe){let n=Cn[e.toLowerCase()];return n===void 0?W(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=At(e.r),this.g=At(e.g),this.b=At(e.b),this}copyLinearToSRGB(e){return this.r=jt(e.r),this.g=jt(e.g),this.b=jt(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Pe){return X.workingToColorSpace(Dn.copy(this),e),Math.round(K(Dn.r*255,0,255))*65536+Math.round(K(Dn.g*255,0,255))*256+Math.round(K(Dn.b*255,0,255))}getHexString(e=Pe){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=X.workingColorSpace){X.workingToColorSpace(Dn.copy(this),t);let n=Dn.r,r=Dn.g,i=Dn.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=X.workingColorSpace){return X.workingToColorSpace(Dn.copy(this),t),e.r=Dn.r,e.g=Dn.g,e.b=Dn.b,e}getStyle(e=Pe){X.workingToColorSpace(Dn.copy(this),e);let t=Dn.r,n=Dn.g,r=Dn.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(wn),this.setHSL(wn.h+e,wn.s+t,wn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(wn),e.getHSL(Tn);let n=it(wn.h,Tn.h,t),r=it(wn.s,Tn.s,t),i=it(wn.l,Tn.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Dn=new Z;Z.NAMES=Cn;var On=class extends yn{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new tn,this.environmentIntensity=1,this.environmentRotation=new tn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},kn=new J,An=new J,jn=new J,Mn=new J,Nn=new J,Pn=new J,Fn=new J,In=new J,Ln=new J,Rn=new J,zn=new Bt,Bn=new Bt,Vn=new Bt,Hn=class e{constructor(e=new J,t=new J,n=new J){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),kn.subVectors(e,t),r.cross(kn);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){kn.subVectors(r,t),An.subVectors(n,t),jn.subVectors(e,t);let a=kn.dot(kn),o=kn.dot(An),s=kn.dot(jn),c=An.dot(An),l=An.dot(jn),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Mn)!==null&&Mn.x>=0&&Mn.y>=0&&Mn.x+Mn.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Mn)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Mn.x),s.addScaledVector(a,Mn.y),s.addScaledVector(o,Mn.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return zn.setScalar(0),Bn.setScalar(0),Vn.setScalar(0),zn.fromBufferAttribute(e,t),Bn.fromBufferAttribute(e,n),Vn.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(zn,i.x),a.addScaledVector(Bn,i.y),a.addScaledVector(Vn,i.z),a}static isFrontFacing(e,t,n,r){return kn.subVectors(n,t),An.subVectors(e,t),kn.cross(An).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return kn.subVectors(this.c,this.b),An.subVectors(this.a,this.b),kn.cross(An).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Nn.subVectors(r,n),Pn.subVectors(i,n),In.subVectors(e,n);let s=Nn.dot(In),c=Pn.dot(In);if(s<=0&&c<=0)return t.copy(n);Ln.subVectors(e,r);let l=Nn.dot(Ln),u=Pn.dot(Ln);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(Nn,a);Rn.subVectors(e,i);let f=Nn.dot(Rn),p=Pn.dot(Rn);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Pn,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Fn.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Fn,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Nn,a).addScaledVector(Pn,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Un=class{constructor(e=new J(1/0,1/0,1/0),t=new J(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Gn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Gn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Gn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,Gn):Gn.fromBufferAttribute(r,t),Gn.applyMatrix4(e.matrixWorld),this.expandByPoint(Gn);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),Kn.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),Kn.copy(e.boundingBox)),Kn.applyMatrix4(e.matrixWorld),this.union(Kn)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Gn),Gn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter($n),er.subVectors(this.max,$n),qn.subVectors(e.a,$n),Jn.subVectors(e.b,$n),Yn.subVectors(e.c,$n),Xn.subVectors(Jn,qn),Zn.subVectors(Yn,Jn),Qn.subVectors(qn,Yn);let t=[0,-Xn.z,Xn.y,0,-Zn.z,Zn.y,0,-Qn.z,Qn.y,Xn.z,0,-Xn.x,Zn.z,0,-Zn.x,Qn.z,0,-Qn.x,-Xn.y,Xn.x,0,-Zn.y,Zn.x,0,-Qn.y,Qn.x,0];return!rr(t,qn,Jn,Yn,er)||(t=[1,0,0,0,1,0,0,0,1],!rr(t,qn,Jn,Yn,er))?!1:(tr.crossVectors(Xn,Zn),t=[tr.x,tr.y,tr.z],rr(t,qn,Jn,Yn,er))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Gn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Gn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Wn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Wn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Wn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Wn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Wn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Wn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Wn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Wn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Wn)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Wn=[new J,new J,new J,new J,new J,new J,new J,new J],Gn=new J,Kn=new Un,qn=new J,Jn=new J,Yn=new J,Xn=new J,Zn=new J,Qn=new J,$n=new J,er=new J,tr=new J,nr=new J;function rr(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){nr.fromArray(e,a);let o=i.x*Math.abs(nr.x)+i.y*Math.abs(nr.y)+i.z*Math.abs(nr.z),s=t.dot(nr),c=n.dot(nr),l=r.dot(nr);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var ir=new J,ar=new q,or=0,sr=class extends Ye{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:or++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=Le,this.updateRanges=[],this.gpuType=h,this.version=0,this._normalizationScale=e===void 0?void 0:yt(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ar.fromBufferAttribute(this,t),ar.applyMatrix3(e),this.setXY(t,ar.x,ar.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ir.fromBufferAttribute(this,t),ir.applyMatrix3(e),this.setXYZ(t,ir.x,ir.y,ir.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ir.fromBufferAttribute(this,t),ir.applyMatrix4(e),this.setXYZ(t,ir.x,ir.y,ir.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ir.fromBufferAttribute(this,t),ir.applyNormalMatrix(e),this.setXYZ(t,ir.x,ir.y,ir.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ir.fromBufferAttribute(this,t),ir.transformDirection(e),this.setXYZ(t,ir.x,ir.y,ir.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?bt(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?xt(e,this.array):Math.round(e*t)}},cr=class extends sr{constructor(e,t,n){super(new Uint16Array(e),t,n)}},lr=class extends sr{constructor(e,t,n){super(new Uint32Array(e),t,n)}},ur=class extends sr{constructor(e,t,n){super(new Float32Array(e),t,n)}},dr=new Un,fr=new J,pr=new J,mr=class{constructor(e=new J,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?dr.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;fr.subVectors(e,this.center);let t=fr.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(fr,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(pr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(fr.copy(e.center).add(pr)),this.expandByPoint(fr.copy(e.center).sub(pr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},hr=0,gr=new Gt,_r=new yn,vr=new J,yr=new Un,br=new Un,xr=new J,Sr=class e extends Ye{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:hr++}),this.uuid=et(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(ze(e)?lr:cr)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new Y().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return gr.makeRotationFromQuaternion(e),this.applyMatrix4(gr),this}rotateX(e){return gr.makeRotationX(e),this.applyMatrix4(gr),this}rotateY(e){return gr.makeRotationY(e),this.applyMatrix4(gr),this}rotateZ(e){return gr.makeRotationZ(e),this.applyMatrix4(gr),this}translate(e,t,n){return gr.makeTranslation(e,t,n),this.applyMatrix4(gr),this}scale(e,t,n){return gr.makeScale(e,t,n),this.applyMatrix4(gr),this}lookAt(e){return _r.lookAt(e),_r.updateMatrix(),this.applyMatrix4(_r.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vr).negate(),this.translate(vr.x,vr.y,vr.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new ur(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&W(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Un);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)G(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new J(-1/0,-1/0,-1/0),new J(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];yr.setFromBufferAttribute(n),this.morphTargetsRelative?(xr.addVectors(this.boundingBox.min,yr.min),this.boundingBox.expandByPoint(xr),xr.addVectors(this.boundingBox.max,yr.max),this.boundingBox.expandByPoint(xr)):(this.boundingBox.expandByPoint(yr.min),this.boundingBox.expandByPoint(yr.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&G(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new mr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)G(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new J,1/0);else if(e){let n=this.boundingSphere.center;if(yr.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];br.setFromBufferAttribute(n),this.morphTargetsRelative?(xr.addVectors(yr.min,br.min),yr.expandByPoint(xr),xr.addVectors(yr.max,br.max),yr.expandByPoint(xr)):(yr.expandByPoint(br.min),yr.expandByPoint(br.max))}yr.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)xr.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(xr));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)xr.fromBufferAttribute(a,t),o&&(vr.fromBufferAttribute(e,t),xr.add(vr)),r=Math.max(r,n.distanceToSquared(xr))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&G(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){G(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new sr(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new J,s[e]=new J;let l=new J,u=new J,d=new J,f=new q,p=new q,m=new q,h=new J,g=new J;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new J,b=new J,x=new J,S=new J;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new sr(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new J,i=new J,a=new J,o=new J,s=new J,c=new J,l=new J,u=new J;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)xr.fromBufferAttribute(e,t),xr.normalize(),e.setXYZ(t,xr.x,xr.y,xr.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new sr(a,r,i)}if(this.index===null)return W(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},Cr=new J,wr=new J,Tr=new Y,Er=class{constructor(e=new J(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Cr.subVectors(n,t).cross(wr.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Cr),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Tr.getNormalMatrix(e),r=this.coplanarPoint(Cr).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Dr=0,Or=class extends Ye{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Dr++}),this.uuid=et(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Z(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ie,this.stencilZFail=Ie,this.stencilZPass=Ie,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){W(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?W(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Z().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new Er().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new q().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new q().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},kr=new J,Ar=new J,jr=new J,Mr=new J,Nr=class{constructor(e=new J,t=new J(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,kr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=kr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(kr.copy(this.origin).addScaledVector(this.direction,t),kr.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Ar.copy(e).add(t).multiplyScalar(.5),jr.copy(t).sub(e).normalize(),Mr.copy(this.origin).sub(Ar);let i=e.distanceTo(t)*.5,a=-this.direction.dot(jr),o=Mr.dot(this.direction),s=-Mr.dot(jr),c=Mr.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Ar).addScaledVector(jr,d),f}intersectSphere(e,t){if(e.radius<0)return null;kr.subVectors(e.center,this.origin);let n=kr.dot(this.direction),r=kr.dot(kr)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,kr)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,ee,j,M;if(y>=b&&y>=x?(w=s,D=u,A=p,M=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,ee=_,j=v):(S=l,C=c,T=f,E=d,O=h,k=m,ee=v,j=_)):b>=x?(w=c,D=d,A=m,M=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,ee=v,j=g):(S=s,C=l,T=u,E=f,O=p,k=h,ee=g,j=v)):(w=l,D=f,A=h,M=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,ee=g,j=_):(S=c,C=s,T=d,E=u,O=m,k=p,ee=_,j=g)),w===0)return null;let N=S/w,P=C/w,F=1/w,I=T-N*D,L=E-P*D,te=O-N*A,ne=k-P*A,re=ee-N*M,ie=j-P*M,ae=re*ne-ie*te,R=I*ie-L*re,z=te*L-ne*I;if(r){if(ae<0||R<0||z<0)return null}else if((ae<0||R<0||z<0)&&(ae>0||R>0||z>0))return null;let oe=ae+R+z;if(oe===0)return null;let se=F*(ae*D+R*A+z*M);return(oe>0?se<0:se>0)?null:this.at(se/oe,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Pr=class extends Or{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new Z(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new tn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Fr=new Gt,Ir=new Nr,Lr=new mr,Rr=new J,zr=new J,Br=new J,Vr=new J,Hr=new J,Ur=new J,Wr=new J,Gr=new J,Kr=class extends yn{constructor(e=new Sr,t=new Pr){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){Ur.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(Hr.fromBufferAttribute(s,e),a?Ur.addScaledVector(Hr,r):Ur.addScaledVector(Hr.sub(t),r))}t.add(Ur)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Lr.copy(n.boundingSphere),Lr.applyMatrix4(i),Ir.copy(e.ray).recast(e.near),Lr.containsPoint(Ir.origin)===!1&&(Ir.intersectSphere(Lr,Rr)===null||Ir.origin.distanceToSquared(Rr)>(e.far-e.near)**2)||(Fr.copy(i).invert(),Ir.copy(e.ray).applyMatrix4(Fr),(n.boundingBox===null||Ir.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,Ir)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=Jr(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=Jr(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=Jr(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=Jr(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function qr(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;Gr.copy(s),Gr.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(Gr);return l<n.near||l>n.far?null:{distance:l,point:Gr.clone(),object:e}}function Jr(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,zr),e.getVertexPosition(c,Br),e.getVertexPosition(l,Vr);let u=qr(e,t,n,r,zr,Br,Vr,Wr);if(u){let e=new J;Hn.getBarycoord(Wr,zr,Br,Vr,e),i&&(u.uv=Hn.getInterpolatedAttribute(i,s,c,l,e,new q)),a&&(u.uv1=Hn.getInterpolatedAttribute(a,s,c,l,e,new q)),o&&(u.normal=Hn.getInterpolatedAttribute(o,s,c,l,e,new J),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new J,materialIndex:0};Hn.getNormal(zr,Br,Vr,t.normal),u.face=t,u.barycoord=e}return u}var Yr=class extends zt{constructor(e=null,t=1,n=1,i,a,o,s,c,l=r,u=r,d,f){super(null,o,s,c,l,u,i,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Xr=class extends sr{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Zr=new Gt,Qr=new Gt,$r=[],ei=new Un,ti=new Gt,ni=new Kr,ri=new mr,ii=class extends Kr{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Xr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,ti)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Un),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Zr),ei.copy(e.boundingBox).applyMatrix4(Zr),this.boundingBox.union(ei)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new mr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Zr),ri.copy(e.boundingSphere).applyMatrix4(Zr),this.boundingSphere.union(ri)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(ni.geometry=this.geometry,ni.material=this.material,ni.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ri.copy(this.boundingSphere),ri.applyMatrix4(n),e.ray.intersectsSphere(ri)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,Zr),Qr.multiplyMatrices(n,Zr),ni.matrixWorld=Qr,ni.raycast(e,$r);for(let e=0,n=$r.length;e<n;e++){let n=$r[e];n.instanceId=i,n.object=this,t.push(n)}$r.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Xr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Yr(new Float32Array(r*this.count),r,this.count,D,h));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ai=new mr,oi=new q(.5,.5),si=new J,ci=class{constructor(e=new Er,t=new Er,n=new Er,r=new Er,i=new Er,a=new Er){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Re,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ai.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ai.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ai)}intersectsSprite(e){return ai.center.set(0,0,0),ai.radius=.7071067811865476+oi.distanceTo(e.center),ai.applyMatrix4(e.matrixWorld),this.intersectsSphere(ai)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(si.x=r.normal.x>0?e.max.x:e.min.x,si.y=r.normal.y>0?e.max.y:e.min.y,si.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(si)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},li=new Gt,ui=class e{constructor(){this.coordinateSystem=Re,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];li.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new ci),n[e].setFromProjectionMatrix(li,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new ci),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}};function di(e,t){return e-t}function fi(e,t){return e.z-t.z}function pi(e,t){return t.z-e.z}var mi=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,r){let i=this.pool,a=this.list;this.index>=i.length&&i.push({start:-1,count:-1,z:-1,index:-1});let o=i[this.index];a.push(o),this.index++,o.start=e,o.count=t,o.z=n,o.index=r}reset(){this.list.length=0,this.index=0}},hi=new Gt,gi=new Z(1,1,1),_i=new ci,vi=new ui,yi=new Un,bi=new mr,xi=new J,Si=new J,Ci=new J,wi=new J,Ti=new mi,Ei=new Kr,Di=[];function Oi(e,t,n=0){let r=t.itemSize;if(e.isInterleavedBufferAttribute||e.array.constructor!==t.array.constructor){let i=e.count;for(let a=0;a<i;a++)for(let i=0;i<r;i++)t.setComponent(a+n,i,e.getComponent(a,i))}else t.array.set(e.array,n*r);t.needsUpdate=!0}function ki(e,t){if(e.constructor!==t.constructor){let n=Math.min(e.length,t.length);for(let r=0;r<n;r++)t[r]=e[r]}else{let n=Math.min(e.length,t.length);t.set(new e.constructor(e.buffer,0,n))}}var Ai=class extends Kr{constructor(e,t,n=t*2,r){super(new Sr,r),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=e,this._maxVertexCount=t,this._maxIndexCount=n,this._multiDrawCounts=new Int32Array(e),this._multiDrawStarts=new Int32Array(e),this._multiDrawCount=0,this._multiDrawBytesPerElement=1,this._mergedDrawCounts=new Int32Array(e),this._mergedDrawStarts=new Int32Array(e),this._mergedDrawInstanceCounts=new Int32Array(e),this._mergedDrawCount=0,this._matricesTexture=null,this._indirectTexture=null,this._colorsTexture=null,this._previousMatricesTexture=null,this._initMatricesTexture(),this._initIndirectTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_initMatricesTexture(){let e=Math.sqrt(this._maxInstanceCount*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Yr(new Float32Array(e*e*4),e,e,w,h);this._matricesTexture=t}_initIndirectTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Yr(new Uint32Array(e*e),e,e,O,m);this._indirectTexture=t}_initColorsTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Yr(new Float32Array(e*e*4).fill(1),e,e,w,h);t.colorSpace=X.workingColorSpace,this._colorsTexture=t}_initializeGeometry(e){let t=this.geometry,n=this._maxVertexCount,r=this._maxIndexCount;if(this._geometryInitialized===!1){for(let r in e.attributes){let{array:i,itemSize:a,normalized:o}=e.getAttribute(r),s=new sr(new i.constructor(n*a),a,o);t.setAttribute(r,s)}if(e.getIndex()!==null){let e=n>65535?new Uint32Array(r):new Uint16Array(r);t.setIndex(new sr(e,1))}this._geometryInitialized=!0}}_validateGeometry(e){let t=this.geometry;if(!!e.getIndex()!=!!t.getIndex())throw Error(`THREE.BatchedMesh: All geometries must consistently have "index".`);for(let n in t.attributes){if(!e.hasAttribute(n))throw Error(`THREE.BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);let r=e.getAttribute(n),i=t.getAttribute(n);if(r.itemSize!==i.itemSize||r.normalized!==i.normalized)throw Error(`THREE.BatchedMesh: Added geometry attribute "${n}" has an inconsistent itemSize or normalized value.`)}}validateInstanceId(e){let t=this._instanceInfo;if(e<0||e>=t.length||t[e].active===!1)throw Error(`THREE.BatchedMesh: Invalid instanceId ${e}. Instance is either out of range or has been deleted.`)}validateGeometryId(e){let t=this._geometryInfo;if(e<0||e>=t.length||t[e].active===!1)throw Error(`THREE.BatchedMesh: Invalid geometryId ${e}. Geometry is either out of range or has been deleted.`)}setCustomSort(e){return this.customSort=e,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Un);let e=this.boundingBox,t=this._instanceInfo;e.makeEmpty();for(let n=0,r=t.length;n<r;n++){if(t[n].active===!1)continue;let r=t[n].geometryIndex;this.getMatrixAt(n,hi),this.getBoundingBoxAt(r,yi).applyMatrix4(hi),e.union(yi)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new mr);let e=this.boundingSphere,t=this._instanceInfo;e.makeEmpty();for(let n=0,r=t.length;n<r;n++){if(t[n].active===!1)continue;let r=t[n].geometryIndex;this.getMatrixAt(n,hi),this.getBoundingSphereAt(r,bi).applyMatrix4(hi),e.union(bi)}}addInstance(e){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw Error(`THREE.BatchedMesh: Maximum item count reached.`);let t={visible:!0,active:!0,geometryIndex:e},n=null;this._availableInstanceIds.length>0?(this._availableInstanceIds.sort(di),n=this._availableInstanceIds.shift(),this._instanceInfo[n]=t):(n=this._instanceInfo.length,this._instanceInfo.push(t));let r=this._matricesTexture;hi.identity().toArray(r.image.data,n*16),r.needsUpdate=!0;let i=this._colorsTexture;return i&&(gi.toArray(i.image.data,n*4),i.needsUpdate=!0),this._visibilityChanged=!0,n}addGeometry(e,t=-1,n=-1){this._initializeGeometry(e),this._validateGeometry(e);let r={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},i=this._geometryInfo;r.vertexStart=this._nextVertexStart,r.reservedVertexCount=t===-1?e.getAttribute(`position`).count:t;let a=e.getIndex();if(a!==null&&(r.indexStart=this._nextIndexStart,r.reservedIndexCount=n===-1?a.count:n),r.indexStart!==-1&&r.indexStart+r.reservedIndexCount>this._maxIndexCount||r.vertexStart+r.reservedVertexCount>this._maxVertexCount)throw Error(`THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.`);let o;return this._availableGeometryIds.length>0?(this._availableGeometryIds.sort(di),o=this._availableGeometryIds.shift(),i[o]=r):(o=this._geometryCount,this._geometryCount++,i.push(r)),this.setGeometryAt(o,e),this._nextIndexStart=r.indexStart+r.reservedIndexCount,this._nextVertexStart=r.vertexStart+r.reservedVertexCount,o}setGeometryAt(e,t){if(e>=this._geometryCount)throw Error(`THREE.BatchedMesh: Maximum geometry count reached.`);this._validateGeometry(t);let n=this.geometry,r=n.getIndex()!==null,i=n.getIndex(),a=t.getIndex(),o=this._geometryInfo[e];if(r&&a.count>o.reservedIndexCount||t.attributes.position.count>o.reservedVertexCount)throw Error(`THREE.BatchedMesh: Reserved space not large enough for provided geometry.`);let s=o.vertexStart,c=o.reservedVertexCount;o.vertexCount=t.getAttribute(`position`).count;for(let e in n.attributes){let r=t.getAttribute(e),i=n.getAttribute(e);Oi(r,i,s);let a=r.itemSize;for(let e=r.count,t=c;e<t;e++){let t=s+e;for(let e=0;e<a;e++)i.setComponent(t,e,0)}i.needsUpdate=!0,i.addUpdateRange(s*a,c*a)}if(r){let e=o.indexStart,n=o.reservedIndexCount;o.indexCount=t.getIndex().count;for(let t=0;t<a.count;t++)i.setX(e+t,s+a.getX(t));for(let t=a.count,r=n;t<r;t++)i.setX(e+t,s);i.needsUpdate=!0,i.addUpdateRange(e,o.reservedIndexCount)}return o.start=r?o.indexStart:o.vertexStart,o.count=r?o.indexCount:o.vertexCount,o.boundingBox=null,t.boundingBox!==null&&(o.boundingBox=t.boundingBox.clone()),o.boundingSphere=null,t.boundingSphere!==null&&(o.boundingSphere=t.boundingSphere.clone()),this._visibilityChanged=!0,e}deleteGeometry(e){let t=this._geometryInfo;if(e>=t.length||t[e].active===!1)return this;let n=this._instanceInfo;for(let t=0,r=n.length;t<r;t++)n[t].active&&n[t].geometryIndex===e&&this.deleteInstance(t);return t[e].active=!1,this._availableGeometryIds.push(e),this._visibilityChanged=!0,this}deleteInstance(e){return this.validateInstanceId(e),this._instanceInfo[e].active=!1,this._availableInstanceIds.push(e),this._visibilityChanged=!0,this}optimize(){let e=0,t=0,n=this._geometryInfo,r=n.map((e,t)=>t).sort((e,t)=>n[e].vertexStart-n[t].vertexStart),i=this.geometry;for(let a=0,o=n.length;a<o;a++){let o=n[r[a]];if(o.active!==!1){if(i.index!==null){if(o.indexStart!==t){let{indexStart:n,vertexStart:r,reservedIndexCount:a}=o,s=i.index,c=s.array,l=e-r;for(let e=n;e<n+a;e++)c[e]=c[e]+l;s.array.copyWithin(t,n,n+a),s.addUpdateRange(t,a),s.needsUpdate=!0,o.indexStart=t}t+=o.reservedIndexCount}if(o.vertexStart!==e){let{vertexStart:t,reservedVertexCount:n}=o,r=i.attributes;for(let i in r){let a=r[i],{array:o,itemSize:s}=a;o.copyWithin(e*s,t*s,(t+n)*s),a.addUpdateRange(e*s,n*s),a.needsUpdate=!0}o.vertexStart=e}e+=o.reservedVertexCount,o.start=i.index?o.indexStart:o.vertexStart}}return this._nextIndexStart=t,this._nextVertexStart=e,this._visibilityChanged=!0,this}getBoundingBoxAt(e,t){if(e>=this._geometryCount)return null;let n=this.geometry,r=this._geometryInfo[e];if(r.boundingBox===null){let e=new Un,t=n.index,i=n.attributes.position;for(let n=r.start,a=r.start+r.count;n<a;n++){let r=n;t&&(r=t.getX(r)),e.expandByPoint(xi.fromBufferAttribute(i,r))}r.boundingBox=e}return t.copy(r.boundingBox),t}getBoundingSphereAt(e,t){if(e>=this._geometryCount)return null;let n=this.geometry,r=this._geometryInfo[e];if(r.boundingSphere===null){let t=new mr;this.getBoundingBoxAt(e,yi),yi.getCenter(t.center);let i=n.index,a=n.attributes.position,o=0;for(let e=r.start,n=r.start+r.count;e<n;e++){let n=e;i&&(n=i.getX(n)),xi.fromBufferAttribute(a,n),o=Math.max(o,t.center.distanceToSquared(xi))}t.radius=Math.sqrt(o),r.boundingSphere=t}return t.copy(r.boundingSphere),t}setMatrixAt(e,t){this.validateInstanceId(e);let n=this._matricesTexture,r=this._matricesTexture.image.data;return t.toArray(r,e*16),n.needsUpdate=!0,this}getMatrixAt(e,t){return this.validateInstanceId(e),t.fromArray(this._matricesTexture.image.data,e*16)}setColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null&&this._initColorsTexture(),t.toArray(this._colorsTexture.image.data,e*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null?t.isVector4?t.set(1,1,1,1):t.setRGB(1,1,1):t.fromArray(this._colorsTexture.image.data,e*4)}setVisibleAt(e,t){return this.validateInstanceId(e),this._instanceInfo[e].visible===t||(this._instanceInfo[e].visible=t,this._visibilityChanged=!0),this}getVisibleAt(e){return this.validateInstanceId(e),this._instanceInfo[e].visible}setGeometryIdAt(e,t){return this.validateInstanceId(e),this.validateGeometryId(t),this._instanceInfo[e].geometryIndex=t,this._visibilityChanged=!0,this}getGeometryIdAt(e){return this.validateInstanceId(e),this._instanceInfo[e].geometryIndex}getGeometryRangeAt(e,t={}){this.validateGeometryId(e);let n=this._geometryInfo[e];return t.vertexStart=n.vertexStart,t.vertexCount=n.vertexCount,t.reservedVertexCount=n.reservedVertexCount,t.indexStart=n.indexStart,t.indexCount=n.indexCount,t.reservedIndexCount=n.reservedIndexCount,t.start=n.start,t.count=n.count,t}setInstanceCount(e){let t=this._availableInstanceIds,n=this._instanceInfo;for(t.sort(di);t[t.length-1]===n.length-1;)n.pop(),t.pop();if(e<n.length)throw Error(`THREE.BatchedMesh: Instance ids outside the range ${e} are being used. Cannot shrink instance count.`);let r=new Int32Array(e),i=new Int32Array(e);ki(this._multiDrawCounts,r),ki(this._multiDrawStarts,i),this._multiDrawCounts=r,this._multiDrawStarts=i;let a=new Int32Array(e),o=new Int32Array(e),s=new Int32Array(e);ki(this._mergedDrawCounts,a),ki(this._mergedDrawStarts,o),ki(this._mergedDrawInstanceCounts,s),this._mergedDrawCounts=a,this._mergedDrawStarts=o,this._mergedDrawInstanceCounts=s,this._maxInstanceCount=e;let c=this._indirectTexture,l=this._matricesTexture,u=this._colorsTexture;c.dispose(),this._initIndirectTexture(),ki(c.image.data,this._indirectTexture.image.data),l.dispose(),this._initMatricesTexture(),ki(l.image.data,this._matricesTexture.image.data),u&&(u.dispose(),this._initColorsTexture(),ki(u.image.data,this._colorsTexture.image.data)),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null)}setGeometrySize(e,t){let n=[...this._geometryInfo].filter(e=>e.active);if(Math.max(...n.map(e=>e.vertexStart+e.reservedVertexCount))>e)throw Error(`THREE.BatchedMesh: Geometry vertex values are being used outside the range ${e}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...n.map(e=>e.indexStart+e.reservedIndexCount))>t)throw Error(`THREE.BatchedMesh: Geometry index values are being used outside the range ${t}. Cannot shrink further.`);let r=this.geometry;r.dispose(),this._maxVertexCount=e,this._maxIndexCount=t,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new Sr,this._initializeGeometry(r));let i=this.geometry;r.index&&ki(r.index.array,i.index.array);for(let e in r.attributes)ki(r.attributes[e].array,i.attributes[e].array);this._visibilityChanged=!0}raycast(e,t){let n=this._instanceInfo,r=this._geometryInfo,i=this.matrixWorld,a=this.geometry;Ei.material=this.material,Ei.geometry.index=a.index,Ei.geometry.attributes=a.attributes,Ei.geometry.boundingBox===null&&(Ei.geometry.boundingBox=new Un),Ei.geometry.boundingSphere===null&&(Ei.geometry.boundingSphere=new mr);for(let a=0,o=n.length;a<o;a++){if(!n[a].visible||!n[a].active)continue;let o=n[a].geometryIndex,s=r[o];Ei.geometry.setDrawRange(s.start,s.count),this.getMatrixAt(a,Ei.matrixWorld).premultiply(i),this.getBoundingBoxAt(o,Ei.geometry.boundingBox),this.getBoundingSphereAt(o,Ei.geometry.boundingSphere),Ei.raycast(e,Di);for(let e=0,n=Di.length;e<n;e++){let n=Di[e];n.object=this,n.batchId=a,t.push(n)}Di.length=0}Ei.material=null,Ei.geometry.index=null,Ei.geometry.attributes={},Ei.geometry.setDrawRange(0,1/0)}copy(e){return super.copy(e),this.geometry=e.geometry.clone(),this.perObjectFrustumCulled=e.perObjectFrustumCulled,this.sortObjects=e.sortObjects,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this._geometryInfo=e._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox===null?null:e.boundingBox.clone(),boundingSphere:e.boundingSphere===null?null:e.boundingSphere.clone()})),this._instanceInfo=e._instanceInfo.map(e=>({...e})),this._availableInstanceIds=e._availableInstanceIds.slice(),this._availableGeometryIds=e._availableGeometryIds.slice(),this._nextIndexStart=e._nextIndexStart,this._nextVertexStart=e._nextVertexStart,this._geometryCount=e._geometryCount,this._maxInstanceCount=e._maxInstanceCount,this._maxVertexCount=e._maxVertexCount,this._maxIndexCount=e._maxIndexCount,this._geometryInitialized=e._geometryInitialized,this._multiDrawCounts=e._multiDrawCounts.slice(),this._multiDrawStarts=e._multiDrawStarts.slice(),this._multiDrawBytesPerElement=e._multiDrawBytesPerElement,this._mergedDrawCounts=e._mergedDrawCounts.slice(),this._mergedDrawStarts=e._mergedDrawStarts.slice(),this._mergedDrawInstanceCounts=e._mergedDrawInstanceCounts.slice(),this._indirectTexture=e._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=e._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),e._colorsTexture===null?this._colorsTexture=null:(this._colorsTexture=e._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()),this}dispose(){super.dispose(),this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null)}_updateDrawParameters(e,t,n,r=`multiDraw`){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let i=t.getIndex(),a=i===null?1:i.array.BYTES_PER_ELEMENT,o=1;n.wireframe&&(o=2,a=t.attributes.position.count>65535?4:2);let s=this._instanceInfo,c=this._multiDrawStarts,l=this._multiDrawCounts,u=this._mergedDrawStarts,d=this._mergedDrawCounts,f=this._mergedDrawInstanceCounts,p=this._geometryInfo,m=this.perObjectFrustumCulled,h=this._indirectTexture,g=h.image.data,_=e.isArrayCamera?vi:_i;m&&(e.isArrayCamera?_.setFromArrayCamera(e):(hi.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse).multiply(this.matrixWorld),_.setFromProjectionMatrix(hi,e.coordinateSystem,e.reversedDepth)));let v=0,y=0;if(this.sortObjects){hi.copy(this.matrixWorld).invert(),Si.setFromMatrixPosition(e.matrixWorld).applyMatrix4(hi),Ci.set(0,0,-1).transformDirection(e.matrixWorld).transformDirection(hi);for(let e=0,t=s.length;e<t;e++)if(s[e].visible&&s[e].active){let t=s[e].geometryIndex;this.getMatrixAt(e,hi),this.getBoundingSphereAt(t,bi).applyMatrix4(hi);let n=!1;if(m&&(n=!_.intersectsSphere(bi)),!n){let n=p[t],r=wi.subVectors(bi.center,Si).dot(Ci);Ti.push(n.start,n.count,r,e)}}let t=Ti.list,i=this.customSort;i===null?t.sort(n.transparent?pi:fi):i.call(this,t,e);for(let e=0,n=t.length;e<n;e++){let n=t[e],i=n.start*a*o,s=n.count*o;r===`merged`?y>0&&u[y-1]===i&&d[y-1]===s?f[y-1]++:(u[y]=i,d[y]=s,f[y]=1,y++):(c[v]=i,l[v]=s),g[v]=n.index,v++}Ti.reset()}else for(let e=0,t=s.length;e<t;e++)if(s[e].visible&&s[e].active){let t=s[e].geometryIndex,n=!1;if(m&&(this.getMatrixAt(e,hi),this.getBoundingSphereAt(t,bi).applyMatrix4(hi),n=!_.intersectsSphere(bi)),!n){let n=p[t],i=n.start*a*o,s=n.count*o;r===`merged`?y>0&&u[y-1]===i&&d[y-1]===s?f[y-1]++:(u[y]=i,d[y]=s,f[y]=1,y++):(c[v]=i,l[v]=s),g[v]=e,v++}}h.needsUpdate=!0,this._multiDrawCount=v,this._mergedDrawCount=y,this._multiDrawBytesPerElement=a,this._visibilityChanged=!1}onBeforeRender(e,t,n,r,i){e.isWebGPURenderer===!0?(this._visibilityChanged||this.perObjectFrustumCulled||this.sortObjects)&&(this._indirectTexture.needsUpdate=!0):this._updateDrawParameters(n,r,i)}onBeforeShadow(e,t,n,r,i,a){e.isWebGPURenderer!==!0&&this._updateDrawParameters(r,i,a)}},ji=class extends Or{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new Z(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Mi=new J,Ni=new J,Pi=new Gt,Fi=new Nr,Ii=new mr,Li=new J,Ri=new J,zi=class extends yn{constructor(e=new Sr,t=new ji){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)Mi.fromBufferAttribute(t,e-1),Ni.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=Mi.distanceTo(Ni);e.setAttribute(`lineDistance`,new ur(n,1))}else W(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ii.copy(n.boundingSphere),Ii.applyMatrix4(r),Ii.radius+=i,e.ray.intersectsSphere(Ii)===!1)return;Pi.copy(r).invert(),Fi.copy(e.ray).applyMatrix4(Pi);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=Bi(this,e,Fi,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=Bi(this,e,Fi,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=Bi(this,e,Fi,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=Bi(this,e,Fi,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Bi(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(Mi.fromBufferAttribute(s,i),Ni.fromBufferAttribute(s,a),n.distanceSqToSegment(Mi,Ni,Li,Ri)>r)return;Li.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(Li);if(!(c<t.near||c>t.far))return{distance:c,point:Ri.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var Vi=new J,Hi=new J,Ui=class extends zi{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)Vi.fromBufferAttribute(t,e),Hi.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+Vi.distanceTo(Hi);e.setAttribute(`lineDistance`,new ur(n,1))}else W(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},Wi=class extends zi{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type=`LineLoop`}},Gi=class extends Or{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new Z(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ki=new Gt,qi=new Nr,Ji=new mr,Yi=new J,Xi=class extends yn{constructor(e=new Sr,t=new Gi){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ji.copy(n.boundingSphere),Ji.applyMatrix4(r),Ji.radius+=i,e.ray.intersectsSphere(Ji)===!1)return;Ki.copy(r).invert(),qi.copy(e.ray).applyMatrix4(Ki);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);Yi.fromBufferAttribute(l,n),Zi(Yi,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)Yi.fromBufferAttribute(l,a),Zi(Yi,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Zi(e,t,n,r,i,a,o){let s=qi.distanceSqToPoint(e);if(s<n){let n=new J;qi.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Qi=class extends zt{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},$i=class extends zt{constructor(e,t,n=m,i,a,o,s=r,c=r,l,u=T,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},i,a,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ft(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ea=class extends $i{constructor(e,t=m,n=301,i,a,o=r,s=r,c,l=T){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,i,a,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ta=class extends zt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},na=class e extends Sr{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new ur(c,3)),this.setAttribute(`normal`,new ur(l,3)),this.setAttribute(`uv`,new ur(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new J;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},ra=class e extends Sr{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new ur(u,3)),this.setAttribute(`normal`,new ur(d,3)),this.setAttribute(`uv`,new ur(f,2));function _(){let a=new J,_=new J,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new q,m=new J,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ia=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){W(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new q:new J);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new J,r=[],i=[],a=[],o=new J,s=new Gt;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new J)}i[0]=new J,a[0]=new J;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(K(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(K(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},aa=class extends ia{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new q){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},oa=class extends aa{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function sa(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var ca=new J,la=new J,ua=new sa,da=new sa,fa=new sa,pa=class extends ia{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new J){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1);let c,l;this.closed||o>0?c=r[(o-1)%i]:(la.subVectors(r[0],r[1]).add(r[0]),c=la);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(ca.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=ca),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),ua.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),da.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),fa.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(ua.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),da.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),fa.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(ua.calc(s),da.calc(s),fa.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new J().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function ma(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function ha(e,t){let n=1-e;return n*n*t}function ga(e,t){return 2*(1-e)*e*t}function _a(e,t){return e*e*t}function va(e,t,n,r){return ha(e,t)+ga(e,n)+_a(e,r)}function ya(e,t){let n=1-e;return n*n*n*t}function ba(e,t){let n=1-e;return 3*n*n*e*t}function xa(e,t){return 3*(1-e)*e*e*t}function Sa(e,t){return e*e*e*t}function Ca(e,t,n,r,i){return ya(e,t)+ba(e,n)+xa(e,r)+Sa(e,i)}var wa=class extends ia{constructor(e=new q,t=new q,n=new q,r=new q){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new q){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(Ca(e,r.x,i.x,a.x,o.x),Ca(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ta=class extends ia{constructor(e=new J,t=new J,n=new J,r=new J){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new J){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(Ca(e,r.x,i.x,a.x,o.x),Ca(e,r.y,i.y,a.y,o.y),Ca(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ea=class extends ia{constructor(e=new q,t=new q){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new q){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new q){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Da=class extends ia{constructor(e=new J,t=new J){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new J){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new J){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Oa=class extends ia{constructor(e=new q,t=new q,n=new q){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new q){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(va(e,r.x,i.x,a.x),va(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ka=class extends ia{constructor(e=new J,t=new J,n=new J){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new J){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(va(e,r.x,i.x,a.x),va(e,r.y,i.y,a.y),va(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Aa=class extends ia{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new q){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(ma(o,s.x,c.x,l.x,u.x),ma(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new q().fromArray(n))}return this}},ja=Object.freeze({__proto__:null,ArcCurve:oa,CatmullRomCurve3:pa,CubicBezierCurve:wa,CubicBezierCurve3:Ta,EllipseCurve:aa,LineCurve:Ea,LineCurve3:Da,QuadraticBezierCurve:Oa,QuadraticBezierCurve3:ka,SplineCurve:Aa}),Ma=class extends ia{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new ja[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new ja[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},Na=class extends Ma{constructor(e){super(),this.type=`Path`,this.currentPoint=new q,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ea(this.currentPoint.clone(),new q(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new Oa(this.currentPoint.clone(),new q(e,t),new q(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new wa(this.currentPoint.clone(),new q(e,t),new q(n,r),new q(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new Aa([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new aa(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Pa=class extends Na{constructor(e){super(e),this.uuid=et(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new Na().fromJSON(n))}return this}};function Fa(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=Ia(e,0,i,n,!0),o=[];if(!a||a.next===a.prev)return o;let s,c,l;if(r&&(a=Ua(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return Ra(a,o,n,s,c,l,0),o}function Ia(e,t,n,r,i){let a;if(i===mo(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=uo(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=uo(i/r|0,e[i],e[i+1],a);return a&&no(a,a.next)&&(fo(a),a=a.next),a}function La(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(no(n,n.next)||to(n.prev,n,n.next)===0)){if(fo(n),n=t=n.prev,n===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function Ra(e,t,n,r,i,a,o){if(!e)return;!o&&a&&Ja(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?Ba(e,r,i,a):za(e))t.push(c.i,e.i,l.i),fo(e),e=l.next,s=l.next;else if(e=l,e===s){o?o===1?(e=Va(La(e),t),Ra(e,t,n,r,i,a,2)):o===2&&Ha(e,t,n,r,i,a):Ra(La(e),t,n,r,i,a,1);break}}}function za(e){let t=e.prev,n=e,r=e.next;if(to(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&$a(i,s,a,c,o,l,m.x,m.y)&&to(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Ba(e,t,n,r){let i=e.prev,a=e,o=e.next;if(to(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=Xa(p,m,t,n,r),v=Xa(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&$a(s,u,c,d,l,f,y.x,y.y)&&to(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&$a(s,u,c,d,l,f,b.x,b.y)&&to(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&$a(s,u,c,d,l,f,y.x,y.y)&&to(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&$a(s,u,c,d,l,f,b.x,b.y)&&to(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Va(e,t){let n=e;do{let r=n.prev,i=n.next.next;!no(r,i)&&ro(r,n,n.next,i)&&so(r,i)&&so(i,r)&&(t.push(r.i,n.i,i.i),fo(n),fo(n.next),n=e=i),n=n.next}while(n!==e);return La(n)}function Ha(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&eo(o,e)){let s=lo(o,e);o=La(o,o.next),s=La(s,s.next),Ra(o,t,n,r,i,a,0),Ra(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function Ua(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=Ia(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(Za(o))}i.sort(Wa);for(let e=0;e<i.length;e++)n=Ga(i[e],n);return n}function Wa(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y,n===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x))),n}function Ga(e,t){let n=Ka(e,t);if(!n)return t;let r=lo(n,e);return La(r,r.next),La(n,n.next)}function Ka(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(no(e,n))return n;do{if(no(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&Qa(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);so(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&qa(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function qa(e,t){return to(e.prev,e,t.prev)<0&&to(t.next,e,e.next)<0}function Ja(e,t,n,r){let i=e;do i.z===0&&(i.z=Xa(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,Ya(i)}function Ya(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ,o);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function Xa(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function Za(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function Qa(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function $a(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&Qa(e,t,n,r,i,a,o,s)}function eo(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!oo(e,t)&&(so(e,t)&&so(t,e)&&co(e,t)&&(to(e.prev,e,t.prev)||to(e,t.prev,t))||no(e,t)&&to(e.prev,e,e.next)>0&&to(t.prev,t,t.next)>0)}function to(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function no(e,t){return e.x===t.x&&e.y===t.y}function ro(e,t,n,r){let i=ao(to(e,t,n)),a=ao(to(e,t,r)),o=ao(to(n,r,e)),s=ao(to(n,r,t));return!!(i!==a&&o!==s||i===0&&io(e,n,t)||a===0&&io(e,r,t)||o===0&&io(n,e,r)||s===0&&io(n,t,r))}function io(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function ao(e){return e>0?1:e<0?-1:0}function oo(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&ro(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function so(e,t){return to(e.prev,e,e.next)<0?to(e,t,e.next)>=0&&to(e,e.prev,t)>=0:to(e,t,e.prev)<0||to(e,e.next,t)<0}function co(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function lo(e,t){let n=po(e.i,e.x,e.y),r=po(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function uo(e,t,n,r){let i=po(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function fo(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function po(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function mo(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var ho=class{static triangulate(e,t,n=2){return Fa(e,t,n)}},go=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];_o(e),vo(n,e);let a=e.length;t.forEach(_o);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,vo(n,t[e]);let o=ho.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function _o(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function vo(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var yo=class e extends Sr{constructor(e=new Pa([new q(.5,.5),new q(-.5,.5),new q(-.5,-.5),new q(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new ur(r,3)),this.setAttribute(`uv`,new ur(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?bo:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new J,b=new J,x=new J}l||(p=0,u=0,d=0,f=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;if(!go.isClockWise(C)){C=C.reverse();for(let e=0,t=w.length;e<t;e++){let t=w[e];go.isClockWise(t)&&(w[e]=t.reverse())}}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||G(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new q(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new q(r/a,i/a)}let ee=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),ee[e]=A(D[e],D[n],D[r]);let j=[],M,N=ee.concat();for(let e=0,t=E;e<t;e++){let t=w[e];M=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),M[e]=A(t[e],t[r],t[i]);j.push(M),N=N.concat(M)}let P;if(p===0)P=go.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],ee[t],a);re(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];M=j[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],M[e],a);re(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}P=go.triangulateShape(e,t)}let F=P.length,I=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],N[e],I):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),re(x.x,x.y,x.z)):re(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],N[t],I):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),re(x.x,x.y,x.z)):re(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],ee[e],r);re(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];M=j[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],M[e],r);_?re(i.x,i.y+g[s-1].y,g[s-1].x+n):re(i.x,i.y,c+n)}}}L(),te();function L(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<F;e++){let n=P[e];ie(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<F;e++){let n=P[e];ie(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<F;e++){let t=P[e];ie(t[2],t[1],t[0])}for(let e=0;e<F;e++){let t=P[e];ie(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)}function te(){let e=r.length/3,t=0;ne(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];ne(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}function ne(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);ae(t+r+n,t+i+n,t+i+a,t+r+a)}}}function re(e,t,n){a.push(e),a.push(t),a.push(n)}function ie(e,t,i){R(e),R(t),R(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);z(o[0]),z(o[1]),z(o[2])}function ae(e,t,i,a){R(e),R(t),R(a),R(t),R(i),R(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);z(s[0]),z(s[1]),z(s[3]),z(s[1]),z(s[2]),z(s[3])}function R(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function z(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return xo(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new ja[i.type]().fromJSON(i)),new e(r,t.options)}},bo={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new q(a,o),new q(s,c),new q(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new q(o,1-c),new q(l,1-d),new q(f,1-m),new q(h,1-_)]:[new q(s,1-c),new q(u,1-d),new q(p,1-m),new q(g,1-_)]}};function xo(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var So=class e extends Sr{constructor(e=[new q(0,-.5),new q(.5,0),new q(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=K(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new J,d=new q,f=new J,p=new J,m=new J,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r,o=r+e.length,s=r+e.length+1,c=r+1;i.push(a,o,c),i.push(s,c,o)}this.setIndex(i),this.setAttribute(`position`,new ur(a,3)),this.setAttribute(`uv`,new ur(o,2)),this.setAttribute(`normal`,new ur(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},Co=class e extends Sr{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new ur(p,3)),this.setAttribute(`normal`,new ur(m,3)),this.setAttribute(`uv`,new ur(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},wo=class e extends Sr{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new J,d=new J,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new ur(p,3)),this.setAttribute(`normal`,new ur(m,3)),this.setAttribute(`uv`,new ur(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},To=class e extends Sr{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new J,f=new J,p=new J;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new ur(c,3)),this.setAttribute(`normal`,new ur(l,3)),this.setAttribute(`uv`,new ur(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},Eo=class e extends Sr{constructor(e=new ka(new J(-1,-1,0),new J(-1,1,0),new J(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new J,s=new J,c=new q,l=new J,u=[],d=[],f=[],p=[];m(),this.setIndex(p),this.setAttribute(`position`,new ur(u,3)),this.setAttribute(`normal`,new ur(d,3)),this.setAttribute(`uv`,new ur(f,2));function m(){for(let e=0;e<t;e++)h(e);h(i===!1?t:0),_(),g()}function h(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}function g(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}function _(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new ja[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Do(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(ko(i))i.isRenderTargetTexture?(W(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(ko(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function Oo(e){let t={};for(let n=0;n<e.length;n++){let r=Do(e[n]);for(let e in r)t[e]=r[e]}return t}function ko(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Ao(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function jo(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:X.workingColorSpace}var Mo={clone:Do,merge:Oo},No=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Po=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Fo=class extends Or{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=No,this.fragmentShader=Po,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Do(e.uniforms),this.uniformsGroups=Ao(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new Z().setHex(r.value);break;case`v2`:this.uniforms[n].value=new q().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new J().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new Bt().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new Y().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new Gt().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Io=class extends Fo{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},Lo=class extends Or{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=Ne,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ro=class extends Or{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function zo(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function Bo(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var Vo=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},Ho=class extends Vo{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:je,endingEnd:je}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Me:i=e,o=2*t-n;break;case V:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case Me:a=e,s=2*n-t;break;case V:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Uo=class extends Vo{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Wo=class extends Vo{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Go=class extends Vo{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=Jo(n,t,g,y,r);i[p]=Ko(x,o,_,b,m)}return i}};function Ko(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function qo(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function Jo(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=Ko(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=qo(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var Yo=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=zo(t,this.TimeBufferType),this.values=zo(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:zo(e.times,Array),values:zo(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),Bo(e.settings)&&(n.settings={inTangents:zo(e.settings.inTangents,Array),outTangents:zo(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Wo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Uo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ho(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Go(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Oe:t=this.InterpolantFactoryMethodDiscrete;break;case ke:t=this.InterpolantFactoryMethodLinear;break;case B:t=this.InterpolantFactoryMethodSmooth;break;case Ae:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return W(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Oe;case this.InterpolantFactoryMethodLinear:return ke;case this.InterpolantFactoryMethodSmooth:return B;case this.InterpolantFactoryMethodBezier:return Ae}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Bo(this.settings)&&(Xo(this.settings.inTangents,e),Xo(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Bo(this.settings)&&(Zo(this.settings.inTangents,e),Zo(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(G(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(G(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){G(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){G(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&Be(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){G(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===B,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,Bo(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Xo(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function Zo(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}Yo.prototype.ValueTypeName=``,Yo.prototype.TimeBufferType=Float32Array,Yo.prototype.ValueBufferType=Float32Array,Yo.prototype.DefaultInterpolation=ke;var Qo=class extends Yo{constructor(e,t,n){super(e,t,n)}};Qo.prototype.ValueTypeName=`bool`,Qo.prototype.ValueBufferType=Array,Qo.prototype.DefaultInterpolation=Oe,Qo.prototype.InterpolantFactoryMethodLinear=void 0,Qo.prototype.InterpolantFactoryMethodSmooth=void 0;var $o=class extends Yo{constructor(e,t,n,r){super(e,t,n,r)}};$o.prototype.ValueTypeName=`color`;var es=class extends Yo{constructor(e,t,n,r){super(e,t,n,r)}};es.prototype.ValueTypeName=`number`;var ts=class extends Vo{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)Ct.slerpFlat(i,0,a,c-o,a,c,s);return i}},ns=class extends Yo{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new ts(this.times,this.values,this.getValueSize(),e)}};ns.prototype.ValueTypeName=`quaternion`,ns.prototype.InterpolantFactoryMethodSmooth=void 0;var rs=class extends Yo{constructor(e,t,n){super(e,t,n)}};rs.prototype.ValueTypeName=`string`,rs.prototype.ValueBufferType=Array,rs.prototype.DefaultInterpolation=Oe,rs.prototype.InterpolantFactoryMethodLinear=void 0,rs.prototype.InterpolantFactoryMethodSmooth=void 0;var is=class extends Yo{constructor(e,t,n,r){super(e,t,n,r)}};is.prototype.ValueTypeName=`vector`;var as=new J,os=new Ct,ss=new J,cs=class extends yn{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new Gt,this.projectionMatrix=new Gt,this.projectionMatrixInverse=new Gt,this.coordinateSystem=Re,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(as,os,ss),ss.x===1&&ss.y===1&&ss.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(as,os,ss.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(as,os,ss),ss.x===1&&ss.y===1&&ss.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(as,os,ss.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ls=new J,us=new q,ds=new q,fs=class extends cs{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=$e*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Qe*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return $e*2*Math.atan(Math.tan(Qe*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ls.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ls.x,ls.y).multiplyScalar(-e/ls.z),ls.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ls.x,ls.y).multiplyScalar(-e/ls.z)}getViewSize(e,t){return this.getViewBounds(e,us,ds),t.subVectors(ds,us)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Qe*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ps=class extends cs{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ms=-90,hs=1,gs=class extends yn{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new fs(ms,hs,e,t);r.layers=this.layers,this.add(r);let i=new fs(ms,hs,e,t);i.layers=this.layers,this.add(i);let a=new fs(ms,hs,e,t);a.layers=this.layers,this.add(a);let o=new fs(ms,hs,e,t);o.layers=this.layers,this.add(o);let s=new fs(ms,hs,e,t);s.layers=this.layers,this.add(s);let c=new fs(ms,hs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},_s=class extends fs{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},vs=`\\[\\]\\.:\\/`,ys=RegExp(`[\\[\\]\\.:\\/]`,`g`),bs=`[^\\[\\]\\.:\\/]`,xs=`[^`+vs.replace(`\\.`,``)+`]`,Ss=`((?:WC+[\\/:])*)`.replace(`WC`,bs),Cs=`(WCOD+)?`.replace(`WCOD`,xs),ws=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,bs),Ts=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,bs),Es=RegExp(`^`+Ss+Cs+ws+Ts+`$`),Ds=[`material`,`materials`,`bones`,`map`],Os=class{constructor(e,t,n){let r=n||ks.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ks=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(ys,``)}static parseTrackName(e){let t=Es.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);Ds.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){W(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){G(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){G(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){G(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){G(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){G(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){G(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){G(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){G(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){G(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){G(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ks.Composite=Os,ks.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},ks.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},ks.prototype.GetterByBindingType=[ks.prototype._getValue_direct,ks.prototype._getValue_array,ks.prototype._getValue_arrayElement,ks.prototype._getValue_toArray],ks.prototype.SetterByBindingTypeAndVersioning=[[ks.prototype._setValue_direct,ks.prototype._setValue_direct_setNeedsUpdate,ks.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ks.prototype._setValue_array,ks.prototype._setValue_array_setNeedsUpdate,ks.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ks.prototype._setValue_arrayElement,ks.prototype._setValue_arrayElement_setNeedsUpdate,ks.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ks.prototype._setValue_fromArray,ks.prototype._setValue_fromArray_setNeedsUpdate,ks.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var As=new Gt,js=class{constructor(e,t,n=0,r=1/0){this.ray=new Nr(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new nn,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):G(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return As.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(As),this}intersectObject(e,t=!0,n=[]){return Ns(e,this,n,t),n.sort(Ms),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)Ns(e[r],this,n,t);return n.sort(Ms),n}};function Ms(e,t){return e.distance-t.distance}function Ns(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)Ns(r[e],t,n,!0)}}(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});var Ps=new J,Fs=new J,Is=new J,Ls=new J,Rs=new J,zs=new J,Bs=new J,Vs=class{constructor(e=new J,t=new J){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){Ps.subVectors(e,this.start),Fs.subVectors(this.end,this.start);let n=Fs.dot(Fs);if(n===0)return 0;let r=Fs.dot(Ps)/n;return t&&(r=K(r,0,1)),r}closestPointToPoint(e,t,n){let r=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(r).add(this.start)}distanceSqToLine3(e,t=zs,n=Bs){let r=1e-8*1e-8,i,a,o=this.start,s=e.start,c=this.end,l=e.end;Is.subVectors(c,o),Ls.subVectors(l,s),Rs.subVectors(o,s);let u=Is.dot(Is),d=Ls.dot(Ls),f=Ls.dot(Rs);if(u<=r&&d<=r)return t.copy(o),n.copy(s),t.distanceToSquared(n);if(u<=r)i=0,a=f/d,a=K(a,0,1);else{let e=Is.dot(Rs);if(d<=r)a=0,i=K(-e/u,0,1);else{let t=Is.dot(Ls),n=u*d-t*t;i=n===0?0:K((t*f-e*d)/n,0,1),a=(t*i+f)/d,a<0?(a=0,i=K(-e/u,0,1)):a>1&&(a=1,i=K((t-e)/u,0,1))}}return t.copy(o).addScaledVector(Is,i),n.copy(s).addScaledVector(Ls,a),t.distanceToSquared(n)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};function Hs(e,t,n,r){let i=Us(r);switch(n){case S:return e*t;case D:case O:return e*t/i.components*i.byteLength;case k:case A:return e*t*2/i.components*i.byteLength;case C:return e*t*3/i.components*i.byteLength;case w:case ee:return e*t*4/i.components*i.byteLength;case j:case M:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case N:case P:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case I:case te:return Math.max(e,16)*Math.max(t,8)/4;case F:case L:return Math.max(e,8)*Math.max(t,8)/2;case ne:case re:case ae:case R:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ie:case z:case oe:case se:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ce:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case le:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case ue:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case de:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case fe:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case pe:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case me:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case he:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case ge:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case _e:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case ve:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case ye:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case be:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case xe:case Se:case Ce:return Math.ceil(e/4)*Math.ceil(t/4)*16;case we:case Te:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Ee:case De:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Us(e){switch(e){case l:case u:return{byteLength:1,components:1};case f:case d:case g:return{byteLength:2,components:1};case _:case v:return{byteLength:2,components:4};case m:case p:case h:return{byteLength:4,components:1};case b:case x:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?W(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function Ws(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Gs(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var Q={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},$={common:{diffuse:{value:new Z(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new Y},alphaMap:{value:null},alphaMapTransform:{value:new Y},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Y}},envmap:{envMap:{value:null},envMapRotation:{value:new Y},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Y}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Y}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Y},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Y},normalScale:{value:new q(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Y},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Y}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Y}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Y}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Z(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Z(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Y},alphaTest:{value:0},uvTransform:{value:new Y}},sprite:{diffuse:{value:new Z(0xffffff)},opacity:{value:1},center:{value:new q(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Y},alphaMap:{value:null},alphaMapTransform:{value:new Y},alphaTest:{value:0}}},Ks={basic:{uniforms:Oo([$.common,$.specularmap,$.envmap,$.aomap,$.lightmap,$.fog]),vertexShader:Q.meshbasic_vert,fragmentShader:Q.meshbasic_frag},lambert:{uniforms:Oo([$.common,$.specularmap,$.envmap,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.fog,$.lights,{emissive:{value:new Z(0)},envMapIntensity:{value:1}}]),vertexShader:Q.meshlambert_vert,fragmentShader:Q.meshlambert_frag},phong:{uniforms:Oo([$.common,$.specularmap,$.envmap,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.fog,$.lights,{emissive:{value:new Z(0)},specular:{value:new Z(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Q.meshphong_vert,fragmentShader:Q.meshphong_frag},standard:{uniforms:Oo([$.common,$.envmap,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.roughnessmap,$.metalnessmap,$.fog,$.lights,{emissive:{value:new Z(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Q.meshphysical_vert,fragmentShader:Q.meshphysical_frag},toon:{uniforms:Oo([$.common,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.gradientmap,$.fog,$.lights,{emissive:{value:new Z(0)}}]),vertexShader:Q.meshtoon_vert,fragmentShader:Q.meshtoon_frag},matcap:{uniforms:Oo([$.common,$.bumpmap,$.normalmap,$.displacementmap,$.fog,{matcap:{value:null}}]),vertexShader:Q.meshmatcap_vert,fragmentShader:Q.meshmatcap_frag},points:{uniforms:Oo([$.points,$.fog]),vertexShader:Q.points_vert,fragmentShader:Q.points_frag},dashed:{uniforms:Oo([$.common,$.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Q.linedashed_vert,fragmentShader:Q.linedashed_frag},depth:{uniforms:Oo([$.common,$.displacementmap]),vertexShader:Q.depth_vert,fragmentShader:Q.depth_frag},normal:{uniforms:Oo([$.common,$.bumpmap,$.normalmap,$.displacementmap,{opacity:{value:1}}]),vertexShader:Q.meshnormal_vert,fragmentShader:Q.meshnormal_frag},sprite:{uniforms:Oo([$.sprite,$.fog]),vertexShader:Q.sprite_vert,fragmentShader:Q.sprite_frag},background:{uniforms:{uvTransform:{value:new Y},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Q.background_vert,fragmentShader:Q.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Y}},vertexShader:Q.backgroundCube_vert,fragmentShader:Q.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Q.cube_vert,fragmentShader:Q.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Q.equirect_vert,fragmentShader:Q.equirect_frag},distance:{uniforms:Oo([$.common,$.displacementmap,{referencePosition:{value:new J},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Q.distance_vert,fragmentShader:Q.distance_frag},shadow:{uniforms:Oo([$.lights,$.fog,{color:{value:new Z(0)},opacity:{value:1}}]),vertexShader:Q.shadow_vert,fragmentShader:Q.shadow_frag}};Ks.physical={uniforms:Oo([Ks.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Y},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Y},clearcoatNormalScale:{value:new q(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Y},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Y},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Y},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Y},sheen:{value:0},sheenColor:{value:new Z(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Y},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Y},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Y},transmissionSamplerSize:{value:new q},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Y},attenuationDistance:{value:0},attenuationColor:{value:new Z(0)},specularColor:{value:new Z(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Y},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Y},anisotropyVector:{value:new q},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Y}}]),vertexShader:Q.meshphysical_vert,fragmentShader:Q.meshphysical_frag};var qs={r:0,b:0,g:0},Js=new Gt,Ys=new Y;Ys.set(-1,0,0,0,1,0,0,0,1);function Xs(e,t,n,r,i,a){let o=new Z(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new Kr(new na(1,1,1),new Fo({name:`BackgroundCubeMaterial`,uniforms:Do(Ks.backgroundCube.uniforms),vertexShader:Ks.backgroundCube.vertexShader,fragmentShader:Ks.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Js.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Ys),l.material.toneMapped=X.getTransfer(i.colorSpace)!==Fe,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new Kr(new Co(2,2),new Fo({name:`BackgroundMaterial`,uniforms:Do(Ks.background.uniforms),vertexShader:Ks.background.vertexShader,fragmentShader:Ks.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=X.getTransfer(i.colorSpace)!==Fe,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(qs,jo(e)),n.buffers.color.setClear(qs.r,qs.g,qs.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function Zs(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function Qs(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function $s(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(W(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&W(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&W(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function ec(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Er,s=new Y,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var tc=class extends Ht{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Qi(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new na(5,5,5),i=new Fo({name:`CubemapFromEquirect`,uniforms:Do(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new Kr(r,i),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=o),new gs(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},nc=256,rc=3,ic=20,ac=256,oc=16,sc=3,cc=new J,lc=new Z,uc=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new gs(1,10,null),this._boxMesh=new Kr(new na(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=cc}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(lc));let h=new gs(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_c(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(nc,_t(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?nc:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=dc(e,!1,!1),n=Math.log2(e)-rc;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=dc(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=_c()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=gc()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=pc(),this._integrationMaterial=mc());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/oc);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-sc)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(ac*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=hc());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function dc(e,t,n){return new tc(e,{minFilter:c,generateMipmaps:t,type:g,colorSpace:H,depthBuffer:n})}function fc(e,t,n){return new Fo({name:e,uniforms:t,vertexShader:Q.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function pc(){return fc(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ac}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function mc(){return fc(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:oc}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function hc(){return fc(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ic}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function gc(){return fc(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function _c(){return fc(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function vc(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return s(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new tc(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new uc(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new uc(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function yc(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Ke(`WebGLRenderer: `+e+` extension not supported.`),t}}}function bc(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?lr:cr)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function xc(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function Sc(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:G(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function Cc(e,t,n){let r=new WeakMap,i=new Bt;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let g=new Float32Array(p*m*4*u),_=new Ut(g,p,m,u);_.type=h,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:_,size:new q(p,m)},r.set(o,d);function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function wc(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var Tc={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function Ec(e,t,n,r,i,a){let o=new Ht(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new Sr;u.setAttribute(`position`,new ur([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new ur([0,2,0,0,2,0],2));let d=new Io({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new Kr(u,d),p=new ps(-1,1,1,-1,0,1),m=null,h=null,_=!1,v,b=null,x=[],S=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new Ht(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}),c=new Ht(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new $i(t,n),a===!0&&(l.format=E,l.type=y)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(_||e.toneMapping===0&&x.length===0)return!1;if(b=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e,t){e.toneMapping=v,_=!0;let n=o,r=s;for(let i=0;i<x.length;i++){let a=x[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},X.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=Tc[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(b),e.render(f,p),b=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var Dc=new zt,Oc=new $i(1,1),kc=new ea(1),Ac=new Ut,jc=new Wt,Mc=new Qi,Nc=[],Pc=[],Fc=new Float32Array(16),Ic=new Float32Array(9),Lc=new Float32Array(4);function Rc(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=Nc[i];if(a===void 0&&(a=new Float32Array(i),Nc[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function zc(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Bc(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Vc(e,t){let n=Pc[t];n===void 0&&(n=new Int32Array(t),Pc[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Hc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Uc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(zc(n,t))return;e.uniform2fv(this.addr,t),Bc(n,t)}}function Wc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(zc(n,t))return;e.uniform3fv(this.addr,t),Bc(n,t)}}function Gc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(zc(n,t))return;e.uniform4fv(this.addr,t),Bc(n,t)}}function Kc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(zc(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Bc(n,t)}else{if(zc(n,r))return;Lc.set(r),e.uniformMatrix2fv(this.addr,!1,Lc),Bc(n,r)}}function qc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(zc(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Bc(n,t)}else{if(zc(n,r))return;Ic.set(r),e.uniformMatrix3fv(this.addr,!1,Ic),Bc(n,r)}}function Jc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(zc(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Bc(n,t)}else{if(zc(n,r))return;Fc.set(r),e.uniformMatrix4fv(this.addr,!1,Fc),Bc(n,r)}}function Yc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Xc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(zc(n,t))return;e.uniform2iv(this.addr,t),Bc(n,t)}}function Zc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(zc(n,t))return;e.uniform3iv(this.addr,t),Bc(n,t)}}function Qc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(zc(n,t))return;e.uniform4iv(this.addr,t),Bc(n,t)}}function $c(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function el(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(zc(n,t))return;e.uniform2uiv(this.addr,t),Bc(n,t)}}function tl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(zc(n,t))return;e.uniform3uiv(this.addr,t),Bc(n,t)}}function nl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(zc(n,t))return;e.uniform4uiv(this.addr,t),Bc(n,t)}}function rl(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function il(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?rl(Oc):Dc,n.setTexture2D(t||a,i)}function al(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||jc,i)}function ol(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?rl(kc):Mc,n.setTextureCube(t||a,i)}function sl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Ac,i)}function cl(e){switch(e){case 5126:return Hc;case 35664:return Uc;case 35665:return Wc;case 35666:return Gc;case 35674:return Kc;case 35675:return qc;case 35676:return Jc;case 5124:case 35670:return Yc;case 35667:case 35671:return Xc;case 35668:case 35672:return Zc;case 35669:case 35673:return Qc;case 5125:return $c;case 36294:return el;case 36295:return tl;case 36296:return nl;case 35678:case 36198:case 36298:case 36306:case 35682:return il;case 35679:case 36299:case 36307:return al;case 35680:case 36300:case 36308:case 36293:return ol;case 36289:case 36303:case 36311:case 36292:return sl}}function ll(e,t){e.uniform1fv(this.addr,t)}function ul(e,t){let n=Rc(t,this.size,2);e.uniform2fv(this.addr,n)}function dl(e,t){let n=Rc(t,this.size,3);e.uniform3fv(this.addr,n)}function fl(e,t){let n=Rc(t,this.size,4);e.uniform4fv(this.addr,n)}function pl(e,t){let n=Rc(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function ml(e,t){let n=Rc(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function hl(e,t){let n=Rc(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function gl(e,t){e.uniform1iv(this.addr,t)}function _l(e,t){e.uniform2iv(this.addr,t)}function vl(e,t){e.uniform3iv(this.addr,t)}function yl(e,t){e.uniform4iv(this.addr,t)}function bl(e,t){e.uniform1uiv(this.addr,t)}function xl(e,t){e.uniform2uiv(this.addr,t)}function Sl(e,t){e.uniform3uiv(this.addr,t)}function Cl(e,t){e.uniform4uiv(this.addr,t)}function wl(e,t,n){let r=this.cache,i=t.length,a=Vc(n,i);zc(r,a)||(e.uniform1iv(this.addr,a),Bc(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?rl(Oc):Dc;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function Tl(e,t,n){let r=this.cache,i=t.length,a=Vc(n,i);zc(r,a)||(e.uniform1iv(this.addr,a),Bc(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||jc,a[e])}function El(e,t,n){let r=this.cache,i=t.length,a=Vc(n,i);zc(r,a)||(e.uniform1iv(this.addr,a),Bc(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?rl(kc):Mc;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function Dl(e,t,n){let r=this.cache,i=t.length,a=Vc(n,i);zc(r,a)||(e.uniform1iv(this.addr,a),Bc(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Ac,a[e])}function Ol(e){switch(e){case 5126:return ll;case 35664:return ul;case 35665:return dl;case 35666:return fl;case 35674:return pl;case 35675:return ml;case 35676:return hl;case 5124:case 35670:return gl;case 35667:case 35671:return _l;case 35668:case 35672:return vl;case 35669:case 35673:return yl;case 5125:return bl;case 36294:return xl;case 36295:return Sl;case 36296:return Cl;case 35678:case 36198:case 36298:case 36306:case 35682:return wl;case 35679:case 36299:case 36307:return Tl;case 35680:case 36300:case 36308:case 36293:return El;case 36289:case 36303:case 36311:case 36292:return Dl}}var kl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=cl(t.type)}},Al=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ol(t.type)}},jl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},Ml=/(\w+)(\])?(\[|\.)?/g;function Nl(e,t){e.seq.push(t),e.map[t.id]=t}function Pl(e,t,n){let r=e.name,i=r.length;for(Ml.lastIndex=0;;){let a=Ml.exec(r),o=Ml.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Nl(n,l===void 0?new kl(s,e,t):new Al(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new jl(s),Nl(n,e)),n=e}}}var Fl=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);Pl(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function Il(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var Ll=37297,Rl=0;function zl(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var Bl=new Y;function Vl(e){X._getMatrix(Bl,X.workingColorSpace,e);let t=`mat3( ${Bl.elements.map(e=>e.toFixed(4))} )`;switch(X.getTransfer(e)){case U:return[t,`LinearTransferOETF`];case Fe:return[t,`sRGBTransferOETF`];default:return W(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function Hl(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+zl(e.getShaderSource(t),r)}return i}function Ul(e,t){let n=Vl(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var Wl={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function Gl(e,t){let n=Wl[t];return n===void 0?(W(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var Kl=new J;function ql(){return X.getLuminanceCoefficients(Kl),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Kl.x.toFixed(4)}, ${Kl.y.toFixed(4)}, ${Kl.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Jl(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(Zl).join(`
`)}function Yl(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function Xl(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Zl(e){return e!==``}function Ql(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function $l(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var eu=/^[ \t]*#include +<([\w\d./]+)>/gm;function tu(e){return e.replace(eu,nu)}function nu(e,t){let n=Q[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return tu(n)}var ru=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function iu(e){return e.replace(ru,au)}function au(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function ou(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var su={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function cu(e){return su[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var lu={302:`ENVMAP_MODE_REFRACTION`};function uu(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:lu[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var du={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function fu(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:du[e.combine]||`ENVMAP_BLENDING_NONE`}function pu(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=cu(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=uu(n),d=fu(n),f=Jl(n),p=Yl(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Zl).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Zl).join(`
`),g.length>0&&(g+=`
`)):(h=[ou(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(Zl).join(`
`),g=[ou(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Q.tonemapping_pars_fragment,n.toneMapping===0?``:Gl(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Q.colorspace_pars_fragment,Ul(`linearToOutputTexel`,n.outputColorSpace),ql(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(Zl).join(`
`)),o=tu(o),o=Ql(o,n),o=$l(o,n),s=tu(s),s=Ql(s,n),s=$l(s,n),o=iu(o),s=iu(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=Il(i,i.VERTEX_SHADER,v),x=Il(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=Hl(i,b,`vertex`),n=Hl(i,x,`fragment`);G(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):W(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new Fl(i,m),w=Xl(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,Ll)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Rl++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var mu=0,hu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new gu(e),t.set(e,n)),n}},gu=class{constructor(e){this.id=mu++,this.code=e,this.usedTimes=0}};function _u(e){return e===1030||e===37490||e===36285}function vu(e,t,n,r,i,a){let o=new nn,s=new hu,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&W(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=Ks[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),ee=e.state.buffers.depth.getReversed(),j=m.isInstancedMesh===!0,M=m.isBatchedMesh===!0,N=!!i.map,P=!!i.matcap,F=!!b,I=F&&b.isPMREMTexture===!0,L=!!i.aoMap,te=!!i.lightMap,ne=!!i.bumpMap&&i.wireframe===!1,re=!!i.normalMap,ie=!!i.displacementMap,ae=!!i.emissiveMap,R=!!i.metalnessMap,z=!!i.roughnessMap,oe=i.anisotropy>0,se=i.clearcoat>0,ce=i.diffuseRoughness>0,le=i.dispersion>0,ue=i.retroreflectivity>0,de=i.iridescence>0,fe=i.sheen>0,pe=i.transmission>0,me=oe&&!!i.anisotropyMap,he=se&&!!i.clearcoatMap,ge=se&&!!i.clearcoatNormalMap,_e=se&&!!i.clearcoatRoughnessMap,ve=ce&&!!i.diffuseRoughnessMap,ye=de&&!!i.iridescenceMap,be=de&&!!i.iridescenceThicknessMap,xe=fe&&!!i.sheenColorMap,Se=fe&&!!i.sheenRoughnessMap,Ce=!!i.specularMap,we=!!i.specularColorMap,Te=!!i.specularIntensityMap,Ee=pe&&!!i.transmissionMap,De=pe&&!!i.thicknessMap,Oe=!!i.gradientMap,ke=!!i.alphaMap,B=i.alphaTest>0,Ae=!!i.alphaHash,je=!!i.extensions,Me=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Me=e.toneMapping);let V=I?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,Ne={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:M,batchingColor:M&&m._colorsTexture!==null,instancing:j,instancingColor:j&&m.instanceColor!==null,instancingMorph:j&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:X.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:N,matcap:P,envMap:F,envMapMode:F&&b.mapping,envMapPMREM:I,envMapMaxLod:I?V.length-1:null,envMapSize:I?V[0].width:null,aoMap:L,lightMap:te,bumpMap:ne,normalMap:re,displacementMap:ie,emissiveMap:ae,normalMapObjectSpace:re&&i.normalMapType===1,normalMapTangentSpace:re&&i.normalMapType===0,packedNormalMap:re&&i.normalMapType===0&&_u(i.normalMap.format),metalnessMap:R,roughnessMap:z,anisotropy:oe,anisotropyMap:me,clearcoat:se,clearcoatMap:he,clearcoatNormalMap:ge,clearcoatRoughnessMap:_e,diffuseRoughness:ce,diffuseRoughnessMap:ve,dispersion:le,retroreflection:ue,iridescence:de,iridescenceMap:ye,iridescenceThicknessMap:be,sheen:fe,sheenColorMap:xe,sheenRoughnessMap:Se,specularMap:Ce,specularColorMap:we,specularIntensityMap:Te,transmission:pe,transmissionMap:Ee,thicknessMap:De,gradientMap:Oe,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:ke,alphaTest:B,alphaHash:Ae,combine:i.combine,mapUv:N&&p(i.map.channel),aoMapUv:L&&p(i.aoMap.channel),lightMapUv:te&&p(i.lightMap.channel),bumpMapUv:ne&&p(i.bumpMap.channel),normalMapUv:re&&p(i.normalMap.channel),displacementMapUv:ie&&p(i.displacementMap.channel),emissiveMapUv:ae&&p(i.emissiveMap.channel),metalnessMapUv:R&&p(i.metalnessMap.channel),roughnessMapUv:z&&p(i.roughnessMap.channel),anisotropyMapUv:me&&p(i.anisotropyMap.channel),clearcoatMapUv:he&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:ge&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_e&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ve&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:ye&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:be&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Se&&p(i.sheenRoughnessMap.channel),specularMapUv:Ce&&p(i.specularMap.channel),specularColorMapUv:we&&p(i.specularColorMap.channel),specularIntensityMapUv:Te&&p(i.specularIntensityMap.channel),transmissionMapUv:Ee&&p(i.transmissionMap.channel),thicknessMapUv:De&&p(i.thicknessMap.channel),alphaMapUv:ke&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(re||oe),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(N||ke),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&re===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ee,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Me,decodeVideoTexture:N&&i.map.isVideoTexture===!0&&X.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ae&&i.emissiveMap.isVideoTexture===!0&&X.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:je&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(je&&i.extensions.multiDraw===!0||M)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Ne.vertexUv1s=c.has(1),Ne.vertexUv2s=c.has(2),Ne.vertexUv3s=c.has(3),c.clear(),Ne}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=Ks[t];n=Mo.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new pu(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function yu(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function bu(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function xu(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Su(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||bu),r.length>1&&r.sort(t||xu),i.length>1&&i.sort(t||xu)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function Cu(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new Su,e.set(t,[i])):n>=r.length?(i=new Su,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function wu(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new J,color:new Z};break;case`SpotLight`:n={position:new J,direction:new J,color:new Z,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new J,color:new Z,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new J,skyColor:new Z,groundColor:new Z};break;case`RectAreaLight`:n={color:new Z,position:new J,halfWidth:new J,halfHeight:new J}}return e[t.id]=n,n}}}function Tu(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new q};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new q,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var Eu=0;function Du(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Ou(e){let t=new wu,n=Tu(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new J);let i=new J,a=new Gt,o=new Gt;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(Du);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=$.LTC_FLOAT_1,r.rectAreaLTC2=$.LTC_FLOAT_2):(r.rectAreaLTC1=$.LTC_HALF_1,r.rectAreaLTC2=$.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=Eu++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function ku(e){let t=new Ou(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function Au(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new ku(e),t.set(n,[a])):r>=i.length?(a=new ku(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var ju=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Mu=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Nu=[new J(1,0,0),new J(-1,0,0),new J(0,1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1)],Pu=[new J(0,-1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1),new J(0,-1,0),new J(0,-1,0)],Fu=new Gt,Iu=new J,Lu=new J;function Ru(e,t,n){let i=new ci,a=new q,s=new q,c=new Bt,l=new Lo,u=new Ro,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},_=new Fo({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new q},radius:{value:4}},vertexShader:ju,fragmentShader:Mu}),v=_.clone();v.defines.HORIZONTAL_PASS=1;let y=new Sr;y.setAttribute(`position`,new sr(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Kr(y,_),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(W(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),_=e.state;_.setBlending(0),_.buffers.depth.getReversed()===!0?_.buffers.color.setClear(0,0,0,0):_.buffers.color.setClear(1,1,1,1),_.buffers.depth.setTest(!0),_.setScissorTest(!1);let v=S!==this.type;v&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){W(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;a.copy(p.mapSize);let y=p.getFrameExtents();a.multiply(y),s.copy(p.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(s.x=Math.floor(f/y.x),a.x=s.x*y.x,p.mapSize.x=s.x),a.y>f&&(s.y=Math.floor(f/y.y),a.y=s.y*y.y,p.mapSize.y=s.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||v===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){W(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new Ht(a.x,a.y,{format:k,type:g,minFilter:o,magFilter:o,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new $i(a.x,a.y,h),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=T,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=r,p.map.depthTexture.magFilter=r}else d.isPointLight?(p.map=new tc(a.x),p.map.depthTexture=new ea(a.x,m)):(p.map=new Ht(a.x,a.y),p.map.depthTexture=new $i(a.x,a.y,m)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=T,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=o,p.map.depthTexture.magFilter=o):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=r,p.map.depthTexture.magFilter=r);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==a.x||p.map.height!==a.y)&&p.map.setSize(a.x,a.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:l.layers;for(let t=0;t<x;t++){let r=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),Iu.setFromMatrixPosition(d.matrixWorld),e.position.copy(Iu),Lu.copy(e.position),Lu.add(Nu[t]),e.up.copy(Pu[t]),e.lookAt(Lu),e.updateMatrixWorld(),n.makeTranslation(-Iu.x,-Iu.y,-Iu.z),Fu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(Fu,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);c.set(s.x*n.x,s.y*n.y,s.x*n.z,s.y*n.w),_.viewport(c)}i=p.getFrustum(t),E(n,l,r,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let i=t.update(b);_.defines.VSM_SAMPLES!==n.blurSamples&&(_.defines.VSM_SAMPLES=n.blurSamples,v.defines.VSM_SAMPLES=n.blurSamples,_.needsUpdate=!0,v.needsUpdate=!0),n.mapPass===null?n.mapPass=new Ht(a.x,a.y,{format:k,type:g}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),_.uniforms.shadow_pass.value=n.map.depthTexture,_.uniforms.resolution.value.set(n.map.width,n.map.height),_.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,_,b,null),v.uniforms.shadow_pass.value=n.mapPass.texture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,v,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function E(n,r,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(i))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let i=t.update(n),s=n.material;if(Array.isArray(s)){let t=i.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,r,a,i,t,u),e.renderBufferDirect(a,null,i,t,n,u),n.onAfterShadow(e,n,r,a,i,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,r,a,i,t,null),e.renderBufferDirect(a,null,i,t,n,null),n.onAfterShadow(e,n,r,a,i,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)E(l[e],r,a,o,s,c)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function zu(e,t){function n(){let t=!1,n=new Bt,r=null,i=new Bt(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?R(e.DEPTH_TEST):z(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=Je[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?R(e.STENCIL_TEST):z(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new Z(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,ee=null,j=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),M=!1,N=0,P=e.getParameter(e.VERSION);P.indexOf(`WebGL`)===-1?P.indexOf(`OpenGL ES`)!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(P)[1]),M=N>=2):(N=parseFloat(/^WebGL (\d)/.exec(P)[1]),M=N>=1);let F=null,I={},L=e.getParameter(e.SCISSOR_BOX),te=e.getParameter(e.VIEWPORT),ne=new Bt().fromArray(L),re=new Bt().fromArray(te);function ie(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ae={};ae[e.TEXTURE_2D]=ie(e.TEXTURE_2D,e.TEXTURE_2D,1),ae[e.TEXTURE_CUBE_MAP]=ie(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ae[e.TEXTURE_2D_ARRAY]=ie(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ae[e.TEXTURE_3D]=ie(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),R(e.DEPTH_TEST),o.setFunc(3),pe(!1),me(1),R(e.CULL_FACE),de(0);function R(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function z(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function oe(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function se(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function ce(t){return h!==t&&(e.useProgram(t),h=t,!0)}let le={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};le[103]=e.MIN,le[104]=e.MAX;let ue={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function de(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(z(e.BLEND),g=!1);else if(g===!1&&(R(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:G(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:G(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:G(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:G(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(le[n],le[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(ue[r],ue[i],ue[o],ue[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function fe(t,n){t.side===2?z(e.CULL_FACE):R(e.CULL_FACE);let r=t.side===1;n&&(r=!r),pe(r),t.blending===1&&t.transparent===!1?de(0):de(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ge(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?R(e.SAMPLE_ALPHA_TO_COVERAGE):z(e.SAMPLE_ALPHA_TO_COVERAGE)}function pe(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function me(t){t===0?z(e.CULL_FACE):(R(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function he(t){t!==k&&(M&&e.lineWidth(t),k=t)}function ge(t,n,r){t?(R(e.POLYGON_OFFSET_FILL),(A!==n||ee!==r)&&(A=n,ee=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):z(e.POLYGON_OFFSET_FILL)}function _e(t){t?R(e.SCISSOR_TEST):z(e.SCISSOR_TEST)}function ve(t){t===void 0&&(t=e.TEXTURE0+j-1),F!==t&&(e.activeTexture(t),F=t)}function ye(t,n,r){r===void 0&&(r=F===null?e.TEXTURE0+j-1:F);let i=I[r];i===void 0&&(i={type:void 0,texture:void 0},I[r]=i),(i.type!==t||i.texture!==n)&&(F!==r&&(e.activeTexture(r),F=r),e.bindTexture(t,n||ae[t]),i.type=t,i.texture=n)}function be(){let t=I[F];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function xe(){try{e.compressedTexImage2D(...arguments)}catch(e){G(`WebGLState:`,e)}}function Se(){try{e.compressedTexImage3D(...arguments)}catch(e){G(`WebGLState:`,e)}}function Ce(){try{e.texSubImage2D(...arguments)}catch(e){G(`WebGLState:`,e)}}function we(){try{e.texSubImage3D(...arguments)}catch(e){G(`WebGLState:`,e)}}function Te(){try{e.compressedTexSubImage2D(...arguments)}catch(e){G(`WebGLState:`,e)}}function Ee(){try{e.compressedTexSubImage3D(...arguments)}catch(e){G(`WebGLState:`,e)}}function De(){try{e.texStorage2D(...arguments)}catch(e){G(`WebGLState:`,e)}}function Oe(){try{e.texStorage3D(...arguments)}catch(e){G(`WebGLState:`,e)}}function ke(){try{e.texImage2D(...arguments)}catch(e){G(`WebGLState:`,e)}}function B(){try{e.texImage3D(...arguments)}catch(e){G(`WebGLState:`,e)}}function Ae(t){return d[t]===void 0?e.getParameter(t):d[t]}function je(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Me(t){ne.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ne.copy(t))}function V(t){re.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),re.copy(t))}function Ne(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function Pe(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function H(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},F=null,I={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new Z(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,ee=null,ne.set(0,0,e.canvas.width,e.canvas.height),re.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:R,disable:z,bindFramebuffer:oe,drawBuffers:se,useProgram:ce,setBlending:de,setMaterial:fe,setFlipSided:pe,setCullFace:me,setLineWidth:he,setPolygonOffset:ge,setScissorTest:_e,activeTexture:ve,bindTexture:ye,unbindTexture:be,compressedTexImage2D:xe,compressedTexImage3D:Se,texImage2D:ke,texImage3D:B,pixelStorei:je,getParameter:Ae,updateUBOMapping:Ne,uniformBlockBinding:Pe,texStorage2D:De,texStorage3D:Oe,texSubImage2D:Ce,texSubImage3D:we,compressedTexSubImage2D:Te,compressedTexSubImage3D:Ee,scissor:Me,viewport:V,reset:H}}function Bu(l,u,d,f,p,m,h){let g=u.has(`WEBGL_multisampled_render_to_texture`)?u.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new q,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function D(e,t){return T?new OffscreenCanvas(e,t):Ve(`canvas`)}function O(e,t,n){let r=1,i=Ee(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=D(n,a));let o=t?D(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),W(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&W(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function k(e){return e.generateMipmaps}function A(e){l.generateMipmap(e)}function ee(e){return e.isWebGLCubeRenderTarget?l.TEXTURE_CUBE_MAP:e.isWebGL3DRenderTarget?l.TEXTURE_3D:e.isWebGLArrayRenderTarget||e.isCompressedArrayTexture?l.TEXTURE_2D_ARRAY:l.TEXTURE_2D}function j(e,t,n,r,i,a=!1){if(e!==null){if(l[e]!==void 0)return l[e];W(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+e+`'`)}let o;r&&(o=u.get(`EXT_texture_norm16`),o||W(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let s=t;if(t===l.RED&&(n===l.FLOAT&&(s=l.R32F),n===l.HALF_FLOAT&&(s=l.R16F),n===l.UNSIGNED_BYTE&&(s=l.R8),n===l.UNSIGNED_SHORT&&o&&(s=o.R16_EXT),n===l.SHORT&&o&&(s=o.R16_SNORM_EXT)),t===l.RED_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.R8UI),n===l.UNSIGNED_SHORT&&(s=l.R16UI),n===l.UNSIGNED_INT&&(s=l.R32UI),n===l.BYTE&&(s=l.R8I),n===l.SHORT&&(s=l.R16I),n===l.INT&&(s=l.R32I)),t===l.RG&&(n===l.FLOAT&&(s=l.RG32F),n===l.HALF_FLOAT&&(s=l.RG16F),n===l.UNSIGNED_BYTE&&(s=l.RG8),n===l.UNSIGNED_SHORT&&o&&(s=o.RG16_EXT),n===l.SHORT&&o&&(s=o.RG16_SNORM_EXT)),t===l.RG_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RG8UI),n===l.UNSIGNED_SHORT&&(s=l.RG16UI),n===l.UNSIGNED_INT&&(s=l.RG32UI),n===l.BYTE&&(s=l.RG8I),n===l.SHORT&&(s=l.RG16I),n===l.INT&&(s=l.RG32I)),t===l.RGB_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RGB8UI),n===l.UNSIGNED_SHORT&&(s=l.RGB16UI),n===l.UNSIGNED_INT&&(s=l.RGB32UI),n===l.BYTE&&(s=l.RGB8I),n===l.SHORT&&(s=l.RGB16I),n===l.INT&&(s=l.RGB32I)),t===l.RGBA_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RGBA8UI),n===l.UNSIGNED_SHORT&&(s=l.RGBA16UI),n===l.UNSIGNED_INT&&(s=l.RGBA32UI),n===l.BYTE&&(s=l.RGBA8I),n===l.SHORT&&(s=l.RGBA16I),n===l.INT&&(s=l.RGBA32I)),t===l.RGB&&(n===l.UNSIGNED_SHORT&&o&&(s=o.RGB16_EXT),n===l.SHORT&&o&&(s=o.RGB16_SNORM_EXT),n===l.UNSIGNED_INT_5_9_9_9_REV&&(s=l.RGB9_E5),n===l.UNSIGNED_INT_10F_11F_11F_REV&&(s=l.R11F_G11F_B10F)),t===l.RGBA){let e=a?U:X.getTransfer(i);n===l.FLOAT&&(s=l.RGBA32F),n===l.HALF_FLOAT&&(s=l.RGBA16F),n===l.UNSIGNED_BYTE&&(s=e===`srgb`?l.SRGB8_ALPHA8:l.RGBA8),n===l.UNSIGNED_SHORT&&o&&(s=o.RGBA16_EXT),n===l.SHORT&&o&&(s=o.RGBA16_SNORM_EXT),n===l.UNSIGNED_SHORT_4_4_4_4&&(s=l.RGBA4),n===l.UNSIGNED_SHORT_5_5_5_1&&(s=l.RGB5_A1)}return(s===l.R16F||s===l.R32F||s===l.RG16F||s===l.RG32F||s===l.RGBA16F||s===l.RGBA32F)&&u.get(`EXT_color_buffer_float`),s}function M(e,t){let n;return e?t===null||t===1014||t===1020?n=l.DEPTH24_STENCIL8:t===1015?n=l.DEPTH32F_STENCIL8:t===1012&&(n=l.DEPTH24_STENCIL8,W(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):t===null||t===1014||t===1020?n=l.DEPTH_COMPONENT24:t===1015?n=l.DEPTH_COMPONENT32F:t===1012&&(n=l.DEPTH_COMPONENT16),n}function N(e,t){return k(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function P(e){let t=new WeakRef(e);f.get(e).__ref=t,C.add(t),w.register(e,t,t)}function F(e){let t=f.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function I(e){te(e.target)}function L(e){ne(e.target)}function te(e){e.removeEventListener(`dispose`,I),F(e),re(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function ne(e){e.removeEventListener(`dispose`,L),F(e),ae(e)}function re(e){let t=f.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=S.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&ie(e),Object.keys(r).length===0&&S.delete(n)}f.remove(e)}function ie(e){let t=f.get(e);l.deleteTexture(t.__webglTexture);let n=e.source,r=S.get(n);delete r[t.__cacheKey],h.memory.textures--}function ae(e){let t=f.get(e);t.__depthDisposeCallback&&t.__depthDisposeCallback();let n=e.depthTexture;if(n&&n.renderTarget===e&&te(n),e.isWebGLCubeRenderTarget)for(let e=0;e<6;e++){if(Array.isArray(t.__webglFramebuffer[e]))for(let n=0;n<t.__webglFramebuffer[e].length;n++)l.deleteFramebuffer(t.__webglFramebuffer[e][n]);else l.deleteFramebuffer(t.__webglFramebuffer[e]);t.__webglDepthbuffer&&l.deleteRenderbuffer(t.__webglDepthbuffer[e])}else{if(Array.isArray(t.__webglFramebuffer))for(let e=0;e<t.__webglFramebuffer.length;e++)l.deleteFramebuffer(t.__webglFramebuffer[e]);else l.deleteFramebuffer(t.__webglFramebuffer);if(t.__webglDepthbuffer&&l.deleteRenderbuffer(t.__webglDepthbuffer),t.__webglMultisampledFramebuffer&&l.deleteFramebuffer(t.__webglMultisampledFramebuffer),t.__webglColorRenderbuffer)for(let e=0;e<t.__webglColorRenderbuffer.length;e++)t.__webglColorRenderbuffer[e]&&l.deleteRenderbuffer(t.__webglColorRenderbuffer[e]);t.__webglDepthRenderbuffer&&l.deleteRenderbuffer(t.__webglDepthRenderbuffer)}let r=e.textures;for(let e=0,t=r.length;e<t;e++){let t=f.get(r[e]);t.__webglTexture&&(l.deleteTexture(t.__webglTexture),h.memory.textures--),f.remove(r[e])}f.remove(e)}let R=0;function z(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function oe(e,t){let n=f.get(e);if(e.isVideoTexture&&we(e),e.isRenderTargetTexture===!1&&e.isExternalTexture!==!0&&e.version>0&&n.__version!==e.version){let r=e.image;if(r===null)W(`WebGLRenderer: Texture marked for update but no image data found.`);else if(r.complete===!1)W(`WebGLRenderer: Texture marked for update but image is incomplete`);else{he(n,e,t);return}}else e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null);d.bindTexture(l.TEXTURE_2D,n.__webglTexture,l.TEXTURE0+t)}function se(e,t){let n=f.get(e);e.version>0&&n.__version!==e.version?ge(n,e,t):d.bindTexture(l.TEXTURE_CUBE_MAP,n.__webglTexture,l.TEXTURE0+t)}let ce={[e]:l.REPEAT,[t]:l.CLAMP_TO_EDGE,[n]:l.MIRRORED_REPEAT},le={[r]:l.NEAREST,[i]:l.NEAREST_MIPMAP_NEAREST,[a]:l.NEAREST_MIPMAP_LINEAR,[o]:l.LINEAR,[s]:l.LINEAR_MIPMAP_NEAREST,[c]:l.LINEAR_MIPMAP_LINEAR},ue={512:l.NEVER,519:l.ALWAYS,513:l.LESS,515:l.LEQUAL,514:l.EQUAL,518:l.GEQUAL,516:l.GREATER,517:l.NOTEQUAL};function de(e,t){if(t.type===1015&&u.has(`OES_texture_float_linear`)===!1&&(t.magFilter===1006||t.magFilter===1007||t.magFilter===1005||t.magFilter===1008||t.minFilter===1006||t.minFilter===1007||t.minFilter===1005||t.minFilter===1008)&&W(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),l.texParameteri(e,l.TEXTURE_WRAP_S,ce[t.wrapS]),l.texParameteri(e,l.TEXTURE_WRAP_T,ce[t.wrapT]),(e===l.TEXTURE_3D||e===l.TEXTURE_2D_ARRAY)&&l.texParameteri(e,l.TEXTURE_WRAP_R,ce[t.wrapR]),l.texParameteri(e,l.TEXTURE_MAG_FILTER,le[t.magFilter]),l.texParameteri(e,l.TEXTURE_MIN_FILTER,le[t.minFilter]),t.compareFunction&&(l.texParameteri(e,l.TEXTURE_COMPARE_MODE,l.COMPARE_REF_TO_TEXTURE),l.texParameteri(e,l.TEXTURE_COMPARE_FUNC,ue[t.compareFunction])),u.has(`EXT_texture_filter_anisotropic`)===!0){if(t.magFilter===1003||t.minFilter!==1005&&t.minFilter!==1008||t.type===1015&&u.has(`OES_texture_float_linear`)===!1)return;if(t.anisotropy>1||f.get(t).__currentAnisotropy){let n=u.get(`EXT_texture_filter_anisotropic`);l.texParameterf(e,n.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(t.anisotropy,p.getMaxAnisotropy())),f.get(t).__currentAnisotropy=t.anisotropy}}}function fe(e,t){let n=!1;e.__webglInit===void 0&&(e.__webglInit=!0,t.addEventListener(`dispose`,I),P(t));let r=t.source,i=S.get(r);i===void 0&&(i={},S.set(r,i));let a=z(t);if(a!==e.__cacheKey){i[a]===void 0&&(i[a]={texture:l.createTexture(),usedTimes:0},h.memory.textures++,n=!0),i[a].usedTimes++;let r=i[e.__cacheKey];r!==void 0&&(i[e.__cacheKey].usedTimes--,r.usedTimes===0&&ie(t)),e.__cacheKey=a,e.__webglTexture=i[a].texture}return n}function pe(e,t,n){return Math.floor(Math.floor(e/n)/t)}function me(e,t,n,r){let i=e.updateRanges;if(i.length===0)d.texSubImage2D(l.TEXTURE_2D,0,0,0,t.width,t.height,n,r,t.data);else{i.sort((e,t)=>e.start-t.start);let a=0;for(let e=1;e<i.length;e++){let n=i[a],r=i[e],o=n.start+n.count,s=pe(r.start,t.width,4),c=pe(n.start,t.width,4);r.start<=o+1&&s===c&&pe(r.start+r.count-1,t.width,4)===s?n.count=Math.max(n.count,r.start+r.count-n.start):(++a,i[a]=r)}i.length=a+1;let o=d.getParameter(l.UNPACK_ROW_LENGTH),s=d.getParameter(l.UNPACK_SKIP_PIXELS),c=d.getParameter(l.UNPACK_SKIP_ROWS);d.pixelStorei(l.UNPACK_ROW_LENGTH,t.width);for(let e=0,a=i.length;e<a;e++){let a=i[e],o=Math.floor(a.start/4),s=Math.ceil(a.count/4),c=o%t.width,u=Math.floor(o/t.width),f=s;d.pixelStorei(l.UNPACK_SKIP_PIXELS,c),d.pixelStorei(l.UNPACK_SKIP_ROWS,u),d.texSubImage2D(l.TEXTURE_2D,0,c,u,f,1,n,r,t.data)}e.clearUpdateRanges(),d.pixelStorei(l.UNPACK_ROW_LENGTH,o),d.pixelStorei(l.UNPACK_SKIP_PIXELS,s),d.pixelStorei(l.UNPACK_SKIP_ROWS,c)}}function he(e,t,n){let r=l.TEXTURE_2D;(t.isDataArrayTexture||t.isCompressedArrayTexture)&&(r=l.TEXTURE_2D_ARRAY),t.isData3DTexture&&(r=l.TEXTURE_3D);let i=fe(e,t),a=t.source;d.bindTexture(r,e.__webglTexture,l.TEXTURE0+n);let o=f.get(a);if(a.version!==o.__version||i===!0){if(d.activeTexture(l.TEXTURE0+n),!(typeof ImageBitmap<`u`&&t.image instanceof ImageBitmap)){let e=X.getPrimaries(X.workingColorSpace),n=t.colorSpace===``?null:X.getPrimaries(t.colorSpace),r=t.colorSpace===``||e===n?l.NONE:l.BROWSER_DEFAULT_WEBGL;d.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),d.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),d.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,r)}d.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment);let e=O(t.image,!1,p.maxTextureSize);e=Te(t,e);let s=m.convert(t.format,t.colorSpace),c=m.convert(t.type),u=j(t.internalFormat,s,c,t.normalized,t.colorSpace,t.isVideoTexture);de(r,t);let f,h=t.mipmaps,g=t.isVideoTexture!==!0,_=o.__version===void 0||i===!0,v=a.dataReady,y=N(t,e);if(t.isDepthTexture)u=M(t.format===E,t.type),_&&(g?d.texStorage2D(l.TEXTURE_2D,1,u,e.width,e.height):d.texImage2D(l.TEXTURE_2D,0,u,e.width,e.height,0,s,c,null));else if(t.isDataTexture){if(h.length>0){g&&_&&d.texStorage2D(l.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let e=0,t=h.length;e<t;e++)f=h[e],g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,c,f.data):d.texImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,s,c,f.data);t.generateMipmaps=!1}else g?(_&&d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height),v&&me(t,e,s,c)):d.texImage2D(l.TEXTURE_2D,0,u,e.width,e.height,0,s,c,e.data)}else if(t.isCompressedTexture){if(t.isCompressedArrayTexture){g&&_&&d.texStorage3D(l.TEXTURE_2D_ARRAY,y,u,h[0].width,h[0].height,e.depth);for(let n=0,r=h.length;n<r;n++)if(f=h[n],t.format!==1023){if(s!==null){if(g){if(v){if(t.layerUpdates.size>0){let e=Hs(f.width,f.height,t.format,t.type);for(let r of t.layerUpdates){let t=f.data.subarray(r*e/f.data.BYTES_PER_ELEMENT,(r+1)*e/f.data.BYTES_PER_ELEMENT);d.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,r,f.width,f.height,1,s,t)}}else d.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,0,f.width,f.height,e.depth,s,f.data)}}else d.compressedTexImage3D(l.TEXTURE_2D_ARRAY,n,u,f.width,f.height,e.depth,0,f.data,0,0)}else W(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else g?v&&d.texSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,0,f.width,f.height,e.depth,s,c,f.data):d.texImage3D(l.TEXTURE_2D_ARRAY,n,u,f.width,f.height,e.depth,0,s,c,f.data);t.layerUpdates.size>0&&t.clearLayerUpdates()}else{g&&_&&d.texStorage2D(l.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let e=0,n=h.length;e<n;e++)f=h[e],t.format===1023?g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,c,f.data):d.texImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,s,c,f.data):s===null?W(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):g?v&&d.compressedTexSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,f.data):d.compressedTexImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,f.data)}}else if(t.isDataArrayTexture){if(g){if(_&&d.texStorage3D(l.TEXTURE_2D_ARRAY,y,u,e.width,e.height,e.depth),v){if(t.layerUpdates.size>0){let n=Hs(e.width,e.height,t.format,t.type);for(let r of t.layerUpdates){let t=e.data.subarray(r*n/e.data.BYTES_PER_ELEMENT,(r+1)*n/e.data.BYTES_PER_ELEMENT);d.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,r,e.width,e.height,1,s,c,t)}t.clearLayerUpdates()}else d.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,0,e.width,e.height,e.depth,s,c,e.data)}}else d.texImage3D(l.TEXTURE_2D_ARRAY,0,u,e.width,e.height,e.depth,0,s,c,e.data)}else if(t.isData3DTexture)g?(_&&d.texStorage3D(l.TEXTURE_3D,y,u,e.width,e.height,e.depth),v&&d.texSubImage3D(l.TEXTURE_3D,0,0,0,0,e.width,e.height,e.depth,s,c,e.data)):d.texImage3D(l.TEXTURE_3D,0,u,e.width,e.height,e.depth,0,s,c,e.data);else if(t.isFramebufferTexture){if(_){if(g)d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height);else{let t=e.width,n=e.height;for(let e=0;e<y;e++)d.texImage2D(l.TEXTURE_2D,e,u,t,n,0,s,c,null),t>>=1,n>>=1}}}else if(t.isHTMLTexture){if(`texElementImage2D`in l){let n=l.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),e.parentNode!==n){n.appendChild(e),b.add(t),n.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(l.texElementImage2D.length===3)l.texElementImage2D(l.TEXTURE_2D,l.RGBA8,e);else{let t=l.RGBA,n=l.RGBA,r=l.UNSIGNED_BYTE;l.texElementImage2D(l.TEXTURE_2D,0,t,n,r,e)}l.texParameteri(l.TEXTURE_2D,l.TEXTURE_MIN_FILTER,l.LINEAR),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_S,l.CLAMP_TO_EDGE),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_T,l.CLAMP_TO_EDGE)}}else if(h.length>0){if(g&&_){let e=Ee(h[0]);d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height)}for(let e=0,t=h.length;e<t;e++)f=h[e],g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,s,c,f):d.texImage2D(l.TEXTURE_2D,e,u,s,c,f);t.generateMipmaps=!1}else if(g){if(_){let t=Ee(e);d.texStorage2D(l.TEXTURE_2D,y,u,t.width,t.height)}v&&d.texSubImage2D(l.TEXTURE_2D,0,0,0,s,c,e)}else d.texImage2D(l.TEXTURE_2D,0,u,s,c,e);k(t)&&t.mipmapsAutoUpdate===!0&&A(r),o.__version=a.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function ge(e,t,n){if(t.image.length!==6)return;let r=fe(e,t),i=t.source;d.bindTexture(l.TEXTURE_CUBE_MAP,e.__webglTexture,l.TEXTURE0+n);let a=f.get(i);if(i.version!==a.__version||r===!0){d.activeTexture(l.TEXTURE0+n);let e=X.getPrimaries(X.workingColorSpace),o=t.colorSpace===``?null:X.getPrimaries(t.colorSpace),s=t.colorSpace===``||e===o?l.NONE:l.BROWSER_DEFAULT_WEBGL;d.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),d.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),d.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment),d.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,s);let c=t.isCompressedTexture||t.image[0].isCompressedTexture,u=t.image[0]&&t.image[0].isDataTexture,f=[];for(let e=0;e<6;e++)!c&&!u?f[e]=O(t.image[e],!0,p.maxCubemapSize):f[e]=u?t.image[e].image:t.image[e],f[e]=Te(t,f[e]);let h=f[0],g=m.convert(t.format,t.colorSpace),_=m.convert(t.type),v=j(t.internalFormat,g,_,t.normalized,t.colorSpace),y=t.isVideoTexture!==!0,b=a.__version===void 0||r===!0,x=i.dataReady,S=N(t,h);de(l.TEXTURE_CUBE_MAP,t);let C;if(t.isDepthTexture){if(v=M(t.format===E,t.type),b){if(y)d.texStorage2D(l.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let e=0;e<6;e++)d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,h.width,h.height,0,g,_,null)}}else if(c){y&&b&&d.texStorage2D(l.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let e=0;e<6;e++){C=f[e].mipmaps;for(let n=0;n<C.length;n++){let r=C[n];t.format===1023?y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,_,r.data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,g,_,r.data):g===null?W(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&d.compressedTexSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,r.data):d.compressedTexImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,r.data)}}}else{if(C=t.mipmaps,y&&b){C.length>0&&S++;let e=Ee(f[0]);d.texStorage2D(l.TEXTURE_CUBE_MAP,S,v,e.width,e.height)}for(let e=0;e<6;e++)if(u){y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,f[e].width,f[e].height,g,_,f[e].data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,f[e].width,f[e].height,0,g,_,f[e].data);for(let t=0;t<C.length;t++){let n=C[t].image[e].image;y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,n.width,n.height,g,_,n.data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,n.width,n.height,0,g,_,n.data)}}else{y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,g,_,f[e]):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,g,_,f[e]);for(let t=0;t<C.length;t++){let n=C[t];y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,g,_,n.image[e]):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,g,_,n.image[e])}}}k(t)&&t.mipmapsAutoUpdate===!0&&A(l.TEXTURE_CUBE_MAP),a.__version=i.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function _e(e,t,n,r,i,a){let o=m.convert(n.format,n.colorSpace),s=m.convert(n.type),c=j(n.internalFormat,o,s,n.normalized,n.colorSpace),u=f.get(t),p=f.get(n);if(p.__renderTarget=t,!u.__hasExternalTextures){let e=Math.max(1,t.width>>a),n=Math.max(1,t.height>>a);i===l.TEXTURE_3D||i===l.TEXTURE_2D_ARRAY?d.texImage3D(i,a,c,e,n,t.depth,0,o,s,null):d.texImage2D(i,a,c,e,n,0,o,s,null)}d.bindFramebuffer(l.FRAMEBUFFER,e),Ce(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,r,i,p.__webglTexture,0,Se(t)):(i===l.TEXTURE_2D||i>=l.TEXTURE_CUBE_MAP_POSITIVE_X&&i<=l.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&l.framebufferTexture2D(l.FRAMEBUFFER,r,i,p.__webglTexture,a),d.bindFramebuffer(l.FRAMEBUFFER,null)}function ve(e,t,n){if(l.bindRenderbuffer(l.RENDERBUFFER,e),t.depthBuffer){let r=t.depthTexture,i=r&&r.isDepthTexture?r.type:null,a=M(t.stencilBuffer,i),o=t.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;Ce(t)?g.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,Se(t),a,t.width,t.height):n?l.renderbufferStorageMultisample(l.RENDERBUFFER,Se(t),a,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,a,t.width,t.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,o,l.RENDERBUFFER,e)}else{let e=t.textures;for(let r=0;r<e.length;r++){let i=e[r],a=m.convert(i.format,i.colorSpace),o=m.convert(i.type),s=j(i.internalFormat,a,o,i.normalized,i.colorSpace);Ce(t)?g.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,Se(t),s,t.width,t.height):n?l.renderbufferStorageMultisample(l.RENDERBUFFER,Se(t),s,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,s,t.width,t.height)}}l.bindRenderbuffer(l.RENDERBUFFER,null)}function ye(e,t,n){let r=t.isWebGLCubeRenderTarget===!0;if(d.bindFramebuffer(l.FRAMEBUFFER,e),!(t.depthTexture&&t.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let i=f.get(t.depthTexture);i.__renderTarget=t;let a=r?t.depthTexture.image[0]:t.depthTexture.image;i.__webglTexture&&a.width===t.width&&a.height===t.height||(a.width=t.width,a.height=t.height,t.depthTexture.needsUpdate=!0),r?se(t.depthTexture,0):oe(t.depthTexture,0);let o=i.__webglTexture,s=Se(t),c=r?l.TEXTURE_CUBE_MAP_POSITIVE_X+n:l.TEXTURE_2D,u=t.depthTexture.format===1027?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;if(t.depthTexture.format===1026)Ce(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,u,c,o,0,s):l.framebufferTexture2D(l.FRAMEBUFFER,u,c,o,0);else if(t.depthTexture.format===1027)Ce(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,u,c,o,0,s):l.framebufferTexture2D(l.FRAMEBUFFER,u,c,o,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function be(e){let t=f.get(e),n=e.isWebGLCubeRenderTarget===!0;if(t.__boundDepthTexture!==e.depthTexture){let n=e.depthTexture;if(t.__depthDisposeCallback&&t.__depthDisposeCallback(),n){let e=()=>{delete t.__boundDepthTexture,delete t.__depthDisposeCallback,n.removeEventListener(`dispose`,e)};n.addEventListener(`dispose`,e),t.__depthDisposeCallback=e}t.__boundDepthTexture=n}if(e.depthTexture&&!t.__autoAllocateDepthBuffer){if(n)for(let n=0;n<6;n++)ye(t.__webglFramebuffer[n],e,n);else e.texture.mipmaps.length>0?ye(t.__webglFramebuffer[0],e,0):ye(t.__webglFramebuffer,e,0)}else if(n){t.__webglDepthbuffer=[];for(let n=0;n<6;n++)if(d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer[n]),t.__webglDepthbuffer[n]===void 0)t.__webglDepthbuffer[n]=l.createRenderbuffer(),ve(t.__webglDepthbuffer[n],e,!1);else{let r=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,i=t.__webglDepthbuffer[n];l.bindRenderbuffer(l.RENDERBUFFER,i),l.framebufferRenderbuffer(l.FRAMEBUFFER,r,l.RENDERBUFFER,i)}}else if(e.texture.mipmaps.length>0?d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer[0]):d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer),t.__webglDepthbuffer===void 0)t.__webglDepthbuffer=l.createRenderbuffer(),ve(t.__webglDepthbuffer,e,!1);else{let n=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,r=t.__webglDepthbuffer;l.bindRenderbuffer(l.RENDERBUFFER,r),l.framebufferRenderbuffer(l.FRAMEBUFFER,n,l.RENDERBUFFER,r)}d.bindFramebuffer(l.FRAMEBUFFER,null)}let xe=[];function Se(e){return Math.min(p.maxSamples,e.samples)}function Ce(e){let t=f.get(e);return e.samples>0&&u.has(`WEBGL_multisampled_render_to_texture`)===!0&&t.__useRenderToTexture!==!1}function we(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}function Te(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(X.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&W(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):G(`WebGLTextures: Unsupported texture color space:`,n)),t}function Ee(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=function(){let e=R;return e>=p.maxTextures&&W(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+p.maxTextures),R+=1,e},this.resetTextureUnits=function(){R=0},this.getTextureUnits=function(){return R},this.setTextureUnits=function(e){R=e},this.setTexture2D=oe,this.setTexture2DArray=function(e,t){let n=f.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?he(n,e,t):(e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null),d.bindTexture(l.TEXTURE_2D_ARRAY,n.__webglTexture,l.TEXTURE0+t))},this.setTexture3D=function(e,t){let n=f.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?he(n,e,t):d.bindTexture(l.TEXTURE_3D,n.__webglTexture,l.TEXTURE0+t)},this.setTextureCube=se,this.rebindTextures=function(e,t,n){let r=f.get(e);t!==void 0&&_e(r.__webglFramebuffer,e,e.texture,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,0),n!==void 0&&be(e)},this.setupRenderTarget=function(e){let t=e.texture,n=f.get(e),r=f.get(t);e.addEventListener(`dispose`,L),P(e);let i=e.textures,a=e.isWebGLCubeRenderTarget===!0,o=i.length>1;if(o||(r.__webglTexture===void 0&&(r.__webglTexture=l.createTexture()),r.__version=t.version,h.memory.textures++),a){n.__webglFramebuffer=[];for(let e=0;e<6;e++)if(t.mipmaps.length>0){n.__webglFramebuffer[e]=[];for(let r=0;r<t.mipmaps.length;r++)n.__webglFramebuffer[e][r]=l.createFramebuffer()}else n.__webglFramebuffer[e]=l.createFramebuffer()}else{if(t.mipmaps.length>0){n.__webglFramebuffer=[];for(let e=0;e<t.mipmaps.length;e++)n.__webglFramebuffer[e]=l.createFramebuffer()}else n.__webglFramebuffer=l.createFramebuffer();if(o)for(let e=0,t=i.length;e<t;e++){let t=f.get(i[e]);t.__webglTexture===void 0&&(t.__webglTexture=l.createTexture(),h.memory.textures++)}if(e.samples>0&&Ce(e)===!1){n.__webglMultisampledFramebuffer=l.createFramebuffer(),n.__webglColorRenderbuffer=[],d.bindFramebuffer(l.FRAMEBUFFER,n.__webglMultisampledFramebuffer);for(let t=0;t<i.length;t++){let r=i[t];n.__webglColorRenderbuffer[t]=l.createRenderbuffer(),l.bindRenderbuffer(l.RENDERBUFFER,n.__webglColorRenderbuffer[t]);let a=m.convert(r.format,r.colorSpace),o=m.convert(r.type),s=j(r.internalFormat,a,o,r.normalized,r.colorSpace,e.isXRRenderTarget===!0),c=Se(e);l.renderbufferStorageMultisample(l.RENDERBUFFER,c,s,e.width,e.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+t,l.RENDERBUFFER,n.__webglColorRenderbuffer[t])}l.bindRenderbuffer(l.RENDERBUFFER,null),e.depthBuffer&&(n.__webglDepthRenderbuffer=l.createRenderbuffer(),ve(n.__webglDepthRenderbuffer,e,!0)),d.bindFramebuffer(l.FRAMEBUFFER,null)}}if(a){d.bindTexture(l.TEXTURE_CUBE_MAP,r.__webglTexture),de(l.TEXTURE_CUBE_MAP,t);for(let r=0;r<6;r++)if(t.mipmaps.length>0)for(let i=0;i<t.mipmaps.length;i++)_e(n.__webglFramebuffer[r][i],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,i);else _e(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,0);k(t)?A(l.TEXTURE_CUBE_MAP):t.mipmaps.length>0&&l.texParameteri(l.TEXTURE_CUBE_MAP,l.TEXTURE_MAX_LEVEL,t.mipmaps.length-1),d.unbindTexture()}else if(o){for(let t=0,r=i.length;t<r;t++){let r=i[t],a=f.get(r),o=l.TEXTURE_2D;(e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(o=e.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),d.bindTexture(o,a.__webglTexture),de(o,r),_e(n.__webglFramebuffer,e,r,l.COLOR_ATTACHMENT0+t,o,0),k(r)&&A(o)}d.unbindTexture()}else{let i=l.TEXTURE_2D;if((e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(i=e.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),d.bindTexture(i,r.__webglTexture),de(i,t),t.mipmaps.length>0)for(let r=0;r<t.mipmaps.length;r++)_e(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,i,r);else _e(n.__webglFramebuffer,e,t,l.COLOR_ATTACHMENT0,i,0);k(t)?A(i):t.mipmaps.length>0&&l.texParameteri(i,l.TEXTURE_MAX_LEVEL,t.mipmaps.length-1),d.unbindTexture()}e.depthBuffer&&be(e)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(k(r)&&r.mipmapsAutoUpdate===!0){let t=ee(e),n=f.get(r).__webglTexture;d.bindTexture(t,n),A(t),d.unbindTexture()}}},this.updateMultisampleRenderTarget=function(e){if(e.samples>0){if(Ce(e)===!1){let t=e.textures,n=e.width,r=e.height,i=l.COLOR_BUFFER_BIT,a=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,o=f.get(e),s=t.length>1;if(s)for(let e=0;e<t.length;e++)d.bindFramebuffer(l.FRAMEBUFFER,o.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,null),d.bindFramebuffer(l.FRAMEBUFFER,o.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,null,0);d.bindFramebuffer(l.READ_FRAMEBUFFER,o.__webglMultisampledFramebuffer),e.texture.mipmaps.length>0?d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglFramebuffer[0]):d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglFramebuffer);for(let c=0;c<t.length;c++){if(e.resolveDepthBuffer&&(e.depthBuffer&&(i|=l.DEPTH_BUFFER_BIT),e.stencilBuffer&&e.resolveStencilBuffer&&(i|=l.STENCIL_BUFFER_BIT)),s){l.framebufferRenderbuffer(l.READ_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.RENDERBUFFER,o.__webglColorRenderbuffer[c]);let e=f.get(t[c]).__webglTexture;l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,e,0)}l.blitFramebuffer(0,0,n,r,0,0,n,r,i,l.NEAREST),_===!0&&(xe.length=0,xe.push(l.COLOR_ATTACHMENT0+c),e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&xe.push(a),l.invalidateFramebuffer(l.READ_FRAMEBUFFER,xe))}if(d.bindFramebuffer(l.READ_FRAMEBUFFER,null),d.bindFramebuffer(l.DRAW_FRAMEBUFFER,null),s)for(let e=0;e<t.length;e++){d.bindFramebuffer(l.FRAMEBUFFER,o.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,o.__webglColorRenderbuffer[e]);let n=f.get(t[e]).__webglTexture;d.bindFramebuffer(l.FRAMEBUFFER,o.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,n,0)}d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglMultisampledFramebuffer)}else if(e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&_){let t=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;l.invalidateFramebuffer(l.DRAW_FRAMEBUFFER,[t])}}},this.setupDepthRenderbuffer=be,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=Ce,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ne(t):te(t))}C.clear(),b.clear()}}function Vu(e,t){function n(n,r=``){let i,a=X.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var Hu=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Uu=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Wu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ta(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Fo({vertexShader:Hu,fragmentShader:Uu,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Kr(new Co(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Gu=class extends Ye{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,u=null,d=null,f=null,p=null,h=null,g=typeof XRWebGLBinding<`u`,_=new Wu,v={},b=t.getContextAttributes(),x=null,S=null,C=[],D=[],O=new q,k=null,A=null,ee=new fs;ee.viewport=new Bt;let j=new fs;j.viewport=new Bt;let M=[ee,j],N=new _s,P=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new Sn,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new Sn,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new Sn,C[e]=t),t.getHandSpace()};function I(e){let t=D.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function L(){r.removeEventListener(`select`,I),r.removeEventListener(`selectstart`,I),r.removeEventListener(`selectend`,I),r.removeEventListener(`squeeze`,I),r.removeEventListener(`squeezestart`,I),r.removeEventListener(`squeezeend`,I),r.removeEventListener(`end`,L),r.removeEventListener(`inputsourceschange`,te);for(let e=0;e<C.length;e++){let t=D[e];t!==null&&(D[e]=null,C[e].disconnect(t))}P=null,F=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,R.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(O.width,O.height,!1),A!==null){let e=A.camera;e.fov=A.fov,e.zoom=A.zoom,e.updateProjectionMatrix(),A=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&W(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&W(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return h},this.getSession=function(){return r},this.setSession=async function(u){if(r=u,r!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,I),r.addEventListener(`selectstart`,I),r.addEventListener(`selectend`,I),r.addEventListener(`squeeze`,I),r.addEventListener(`squeezestart`,I),r.addEventListener(`squeezeend`,I),r.addEventListener(`end`,L),r.addEventListener(`inputsourceschange`,te),b.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(O),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;b.depth&&(o=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=b.stencil?E:T,a=b.stencil?y:m);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new Ht(f.textureWidth,f.textureHeight,{format:w,type:l,depthTexture:new $i(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new Ht(p.framebufferWidth,p.framebufferHeight,{format:w,type:l,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),R.setContext(r),R.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function te(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=D.indexOf(n);r>=0&&(D[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=D.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=D.length){D.push(n),r=e;break}else if(D[e]===null){D[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function ne(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),N.near=j.near=ee.near=t,N.far=j.far=ee.far=n,(P!==N.near||F!==N.far)&&(r.updateRenderState({depthNear:N.near,depthFar:N.far}),P=N.near,F=N.far),N.layers.mask=e.layers.mask|6,ee.layers.mask=N.layers.mask&-5,j.layers.mask=N.layers.mask&-3;let i=e.parent,a=N.cameras;ne(N,i);for(let e=0;e<a.length;e++)ne(a[e],i);N.projectionMatrix.copy(ee.projectionMatrix),N.projectionMatrixInverse.copy(ee.projectionMatrixInverse),A===null&&e.isPerspectiveCamera&&(A={camera:e,fov:e.fov,zoom:e.zoom}),re(e,N,i)};function re(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=$e*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(N)},this.getCameraTexture=function(e){return v[e]};let ie=null;function ae(t,i){if(u=i.getViewerPose(c||a),h=i,u!==null){let t=u.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==N.cameras.length&&(N.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=M[n];o===void 0&&(o=new fs,o.layers.enable(n),o.viewport=new Bt,M[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(N.matrix.copy(o.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),i===!0&&N.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new ta,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=D[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ie&&ie(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),h=null}let R=new Ws;R.setAnimationLoop(ae),this.setAnimationLoop=function(e){ie=e},this.dispose=function(){}}},Ku=new Gt,qu=new Y;qu.set(-1,0,0,0,1,0,0,0,1);function Ju(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,jo(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(Ku.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(qu),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function Yu(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=h(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?W(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):W(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var Xu=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Zu=null;function Qu(){return Zu===null&&(Zu=new Yr(Xu,16,16,k,g),Zu.name=`DFG_LUT`,Zu.minFilter=o,Zu.magFilter=o,Zu.wrapS=t,Zu.wrapT=t,Zu.generateMipmaps=!1,Zu.needsUpdate=!0),Zu}var $u=class{constructor(e={}){let{canvas:t=He(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:u=!1,powerPreference:d=`default`,failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:h=!1,outputBufferType:b=l}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);x=n.getContextAttributes().alpha}else x=a;let S=b,C=new Set([ee,A,O]),w=new Set([l,m,f,y,_,v]),T=new Uint32Array(4),E=new Int32Array(4),D={textures:[],min:[],max:[],resolution:[]},k=null,j=null,M=[],N=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let F=this,I=!1,L=null,te=null,ne=null,re=null;this._outputColorSpace=Pe;let ie=0,ae=0,R=null,z=-1,oe=null,se=new Bt,ce=new Bt,le=null,ue=new Z(0),de=0,fe=t.width,pe=t.height,me=1,he=null,ge=null,_e=new Bt(0,0,fe,pe),ve=new Bt(0,0,fe,pe),ye=!1,be=new ci,xe=new ui,Se=!1,Ce=!1,we=new Gt,Te=new J,Ee=new Bt,De={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Oe=!1;function ke(){return R===null?me:1}let B=n;function Ae(e,n){return t.getContext(e,n)}let je,Me,V,Ne,H,U,Fe,Ie,Le,ze,Be,Ve,Ue,Ge,Ke,Je,Ye,Xe,Ze,Qe,$e,et,K;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:u,powerPreference:d,failIfMajorPerformanceCaveat:p};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,rt,!1),t.addEventListener(`webglcontextrestored`,it,!1),t.addEventListener(`webglcontextcreationerror`,at,!1),B===null){let t=`webgl2`;if(B=Ae(t,e),B===null)throw Ae(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}tt()}catch(e){throw t.removeEventListener(`webglcontextlost`,rt,!1),t.removeEventListener(`webglcontextrestored`,it,!1),t.removeEventListener(`webglcontextcreationerror`,at,!1),G(`WebGLRenderer: `+e.message),e}function tt(){je=new yc(B),je.init(),$e=new Vu(B,je),Me=new $s(B,je,e,$e),V=new zu(B,je),Me.reversedDepthBuffer&&h&&V.buffers.depth.setReversed(!0),te=B.createFramebuffer(),ne=B.createFramebuffer(),re=B.createFramebuffer(),Ne=new Sc(B),H=new yu,U=new Bu(B,je,V,H,Me,$e,Ne),Fe=new vc(F),Ie=new Gs(B),et=new Zs(B,Ie),Le=new bc(B,Ie,Ne,et),ze=new wc(B,Le,Ie,et,Ne),Xe=new Cc(B,Me,U),Ke=new ec(H),Be=new vu(F,Fe,je,Me,et,Ke),Ve=new Ju(F,H),Ue=new Cu,Ge=new Au(je),Ye=new Xs(F,Fe,V,ze,x,s),Je=new Ru(F,ze,Me),K=new Yu(B,Ne,Me,V),Ze=new Qs(B,je,Ne),Qe=new xc(B,je,Ne),Ne.programs=Be.programs,F.capabilities=Me,F.extensions=je,F.properties=H,F.renderLists=Ue,F.shadowMap=Je,F.state=V,F.info=Ne}S!==1009&&(P=new Ec(S,t.width,t.height,o,r,i));let nt=new Gu(F,B);this.xr=nt,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let e=je.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=je.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return me},this.setPixelRatio=function(e){e!==void 0&&(me=e,this.setSize(fe,pe,!1))},this.getSize=function(e){return e.set(fe,pe)},this.setSize=function(e,n,r=!0){nt.isPresenting?W(`WebGLRenderer: Can't change size while VR device is presenting.`):(fe=e,pe=n,t.width=Math.floor(e*me),t.height=Math.floor(n*me),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(fe*me,pe*me).floor()},this.setDrawingBufferSize=function(e,n,r){fe=e,pe=n,me=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(S===1009)G(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){W(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}P.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(se)},this.getViewport=function(e){return e.copy(_e)},this.setViewport=function(e,t,n,r){e.isVector4?_e.set(e.x,e.y,e.z,e.w):_e.set(e,t,n,r),V.viewport(se.copy(_e).multiplyScalar(ke()).round())},this.getScissor=function(e){return e.copy(ve)},this.setScissor=function(e,t,n,r){e.isVector4?ve.set(e.x,e.y,e.z,e.w):ve.set(e,t,n,r),V.scissor(ce.copy(ve).multiplyScalar(ke()).round())},this.getScissorTest=function(){return ye},this.setScissorTest=function(e){V.setScissorTest(ye=e)},this.setOpaqueSort=function(e){he=e},this.setTransparentSort=function(e){ge=e},this.getClearColor=function(e){return e.copy(Ye.getClearColor())},this.setClearColor=function(){Ye.setClearColor(...arguments)},this.getClearAlpha=function(){return Ye.getClearAlpha()},this.setClearAlpha=function(){Ye.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(R!==null){let t=R.texture.format;e=C.has(t)}if(e){let e=R.texture.type,t=w.has(e),n=Ye.getClearColor(),r=Ye.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(T[0]=i,T[1]=a,T[2]=o,T[3]=r,B.clearBufferuiv(B.COLOR,0,T)):(E[0]=i,E[1]=a,E[2]=o,E[3]=r,B.clearBufferiv(B.COLOR,0,E))}else r|=B.COLOR_BUFFER_BIT}t&&(r|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&B.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),L=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,rt,!1),t.removeEventListener(`webglcontextrestored`,it,!1),t.removeEventListener(`webglcontextcreationerror`,at,!1),Ye.dispose(),Ue.dispose(),Ge.dispose(),U.dispose(),H.dispose(),Fe.dispose(),ze.dispose(),Le.dispose(),et.dispose(),K.dispose(),Be.dispose(),nt.dispose(),nt.removeEventListener(`sessionstart`,ft),nt.removeEventListener(`sessionend`,pt),mt.stop()};function rt(e){e.preventDefault(),We(`WebGLRenderer: Context Lost.`),I=!0}function it(){We(`WebGLRenderer: Context Restored.`),I=!1;let e=Ne.autoReset,t=Je.enabled,n=Je.autoUpdate,r=Je.needsUpdate,i=Je.type;tt(),Ne.autoReset=e,Je.enabled=t,Je.autoUpdate=n,Je.needsUpdate=r,Je.type=i}function at(e){G(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function ot(e){let t=e.target;t.removeEventListener(`dispose`,ot),st(t)}function st(e){ct(e),H.remove(e)}function ct(e){let t=H.get(e).programs;t!==void 0&&(t.forEach(function(e){Be.releaseProgram(e)}),e.isShaderMaterial&&Be.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=De);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=wt(e,t,n,r,i);V.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Le.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;et.setup(i,r,s,n,c);let h,g=Ze;if(c!==null&&(h=Ie.get(c),g=Qe,g.setIndex(h)),i.isMesh)r.wireframe===!0?(V.setLineWidth(r.wireframeLinewidth*ke()),g.setMode(B.LINES)):g.setMode(B.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),V.setLineWidth(e*ke()),i.isLineSegments?g.setMode(B.LINES):i.isLineLoop?g.setMode(B.LINE_LOOP):g.setMode(B.LINE_STRIP)}else i.isPoints?g.setMode(B.POINTS):i.isSprite&&g.setMode(B.TRIANGLES);if(i.isBatchedMesh){if(je.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Ie.get(c).bytesPerElement:1,o=H.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(B,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function lt(e,t,n,r){L!==null&&e.isNodeMaterial&&L.setObject(r,e),Se===!0&&Ke.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,xt(e,t,r),e.side=0,e.needsUpdate=!0,xt(e,t,r),e.side=2):xt(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),L!==null&&L.renderStart(e,t,n),j=Ge.get(n),j.init(t),N.push(j),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),j.setupLights(),L!==null&&L.updateLights(j.state.lightsArray),Ce=this.localClippingEnabled,Se=Ke.init(this.clippingPlanes,Ce),Se===!0&&Ke.setGlobalState(this.clippingPlanes,t),L!==null&&Je.render(j.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];lt(o,n,t,e),r.add(o)}else lt(i,n,t,e),r.add(i)}}),j=N.pop(),L!==null&&L.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=H.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}je.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let ut=null;function dt(e){ut&&ut(e)}function ft(){mt.stop()}function pt(){mt.start()}let mt=new Ws;mt.setAnimationLoop(dt),typeof self<`u`&&mt.setContext(self),this.setAnimationLoop=function(e){ut=e,nt.setAnimationLoop(e),e===null?mt.stop():mt.start()},nt.addEventListener(`sessionstart`,ft),nt.addEventListener(`sessionend`,pt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){G(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(I===!0)return;L!==null&&L.renderStart(e,t);let n=nt.enabled===!0&&nt.isPresenting===!0,r=P!==null&&(R===null||n)&&P.begin(F,R);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),nt.enabled===!0&&nt.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(nt.cameraAutoUpdate===!0&&nt.updateCamera(t),t=nt.getCamera()),e.isScene===!0&&e.onBeforeRender(F,e,t,R),j=Ge.get(e,N.length),j.init(t),j.state.textureUnits=U.getTextureUnits(),N.push(j),we.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?xe.setFromArrayCamera(t):be.setFromProjectionMatrix(we,Re,t.reversedDepth),Ce=this.localClippingEnabled,Se=Ke.init(this.clippingPlanes,Ce),k=Ue.get(e,M.length),k.init(),M.push(k),this.info.render.frame++,nt.enabled===!0&&nt.isPresenting===!0){let e=F.xr.getDepthSensingMesh();e!==null&&ht(e,t,-1/0,F.sortObjects)}ht(e,t,0,F.sortObjects),k.finish(),L!==null&&L.updateLights(j.state.lightsArray),F.sortObjects===!0&&k.sort(he,ge),Oe=nt.enabled===!1||nt.isPresenting===!1||nt.hasDepthSensing()===!1,Oe&&Ye.addToRenderList(k,e),this.info.autoReset===!0&&this.info.reset(),Se===!0&&Ke.beginShadows();let i=j.state.shadowsArray;if(Je.render(i,e,t),Se===!0&&Ke.endShadows(),(r&&P.hasRenderPass())===!1){let n=k.opaque,r=k.transmissive;if(j.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)_t(n,r,e,i[t]);Oe&&Ye.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];gt(k,e,n,n.viewport)}}else r.length>0&&_t(n,r,e,t),Oe&&Ye.render(e),gt(k,e,t)}R!==null&&ae===0&&(U.updateMultisampleRenderTarget(R),U.updateRenderTargetMipmap(R)),r&&P.end(F),e.isScene===!0&&e.onAfterRender(F,e,t),et.resetDefaultState(),z=-1,oe=null,N.pop(),N.length>0?(j=N[N.length-1],U.setTextureUnits(j.state.textureUnits),Se===!0&&Ke.setGlobalState(F.clippingPlanes,j.state.camera)):j=null,M.pop(),k=M.length>0?M[M.length-1]:null,L!==null&&L.renderEnd()};function ht(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)j.pushLight(e),e.castShadow&&j.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?xe:be;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&Ee.setFromMatrixPosition(e.matrixWorld).applyMatrix4(we);let i=ze.update(e),a=e.material;a.visible&&k.push(e,i,a,n,Ee.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?xe:be;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=ze.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),Ee.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Ee.copy(e.boundingSphere.center)),Ee.applyMatrix4(e.matrixWorld).applyMatrix4(we)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&k.push(e,i,c,n,Ee.z,s,t)}}else a.visible&&k.push(e,i,a,n,Ee.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)ht(i[e],t,n,r)}function gt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;j.setupLightsView(n),Se===!0&&Ke.setGlobalState(F.clippingPlanes,n),r&&V.viewport(se.copy(r)),i.length>0&&vt(i,t,n),a.length>0&&vt(a,t,n),o.length>0&&vt(o,t,n),V.buffers.depth.setTest(!0),V.buffers.depth.setMask(!0),V.buffers.color.setMask(!0),V.setPolygonOffset(!1)}function _t(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(j.state.transmissionRenderTarget[r.id]===void 0){let e=je.has(`EXT_color_buffer_half_float`)||je.has(`EXT_color_buffer_float`);j.state.transmissionRenderTarget[r.id]=new Ht(1,1,{generateMipmaps:!0,type:e?g:l,minFilter:c,samples:Math.max(4,Me.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:X.workingColorSpace})}let a=j.state.transmissionRenderTarget[r.id],o=r.viewport||se;a.setSize(o.z*F.transmissionResolutionScale,o.w*F.transmissionResolutionScale);let s=F.getRenderTarget(),u=F.getActiveCubeFace(),d=F.getActiveMipmapLevel();F.setRenderTarget(a),F.getClearColor(ue),de=F.getClearAlpha(),de<1&&F.setClearColor(0xffffff,.5),F.clear(),Oe&&Ye.render(n);let f=F.toneMapping;F.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),j.setupLightsView(r),Se===!0&&Ke.setGlobalState(F.clippingPlanes,r),vt(e,n,r),U.updateMultisampleRenderTarget(a),U.updateRenderTargetMipmap(a),je.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,yt(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(U.updateMultisampleRenderTarget(a),U.updateRenderTargetMipmap(a))}F.setRenderTarget(s,u,d),F.setClearColor(ue,de),p!==void 0&&(r.viewport=p),F.toneMapping=f}function vt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&yt(o,t,n,s,l,c)}}function yt(e,t,n,r,i,a){L!==null&&i.isNodeMaterial&&L.setObject(e,i),e.onBeforeRender(F,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(F,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,F.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,F.renderBufferDirect(n,t,r,i,e,a),i.side=2):F.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(F,t,n,r,i,a)}function bt(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function xt(e,t,n){t.isScene!==!0&&(t=De);let r=H.get(e),i=j.state.lights,a=j.state.shadowsArray,o=i.state.version,s=Be.getParameters(e,i.state,a,t,n,j.state.lightProbeGridArray),c=Be.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Fe.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,ot),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Ct(e,s),d}else s.uniforms=Be.getUniforms(e),L!==null&&e.isNodeMaterial&&L.build(e,n,s),e.onBeforeCompile(s,F),d=Be.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Ke.uniform),Ct(e,s),r.needsLights=Y(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=bt(j.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function St(e,t,n,r,i){let a=H.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=xt(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function q(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=Fl.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Ct(e,t){let n=H.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function wt(e,t,n,r,i){t.isScene!==!0&&(t=De),U.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=R===null?F.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:X.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Fe.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(h=F.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=H.get(r),y=j.state.lights;if(Se===!0&&(Ce===!0||e!==oe)){let t=e===oe&&r.id===z;Ke.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Ke.numPlanes||v.numIntersection!==Ke.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===bt(j.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?St(r,t,i,s,h):xt(r,t,i),L&&r.isNodeMaterial&&L.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,E=S.getUniforms(),O=v.uniforms;if(V.useProgram(S.program)&&(C=!0,w=!0,T=!0),r.id!==z&&(z=r.id,w=!0),C||oe!==e){V.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(B,`projectionMatrix`,e.projectionMatrix),E.setValue(B,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(B,Te.setFromMatrixPosition(e.matrixWorld)),Me.logarithmicDepthBuffer&&E.setValue(B,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(B,`isOrthographic`,e.isOrthographicCamera===!0),oe!==e&&(oe=e,w=!0,T=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(B,`sunShadowMap`,y.state.sunShadowMap,U),y.state.directionalShadowMap.length>0&&E.setValue(B,`directionalShadowMap`,y.state.directionalShadowMap,U),y.state.spotShadowMap.length>0&&E.setValue(B,`spotShadowMap`,y.state.spotShadowMap,U),y.state.pointShadowMap.length>0&&E.setValue(B,`pointShadowMap`,y.state.pointShadowMap,U)),i.isSkinnedMesh){E.setOptional(B,i,`bindMatrix`),E.setOptional(B,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(B,`boneTexture`,e.boneTexture,U))}i.isBatchedMesh&&(E.setOptional(B,i,`batchingTexture`),E.setValue(B,`batchingTexture`,i._matricesTexture,U),E.setOptional(B,i,`batchingIdTexture`),E.setValue(B,`batchingIdTexture`,i._indirectTexture,U),E.setOptional(B,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(B,`batchingColorTexture`,i._colorsTexture,U));let k=n.morphAttributes;if((k.position!==void 0||k.normal!==void 0||k.color!==void 0)&&Xe.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(B,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(O.envMapIntensity.value=t.environmentIntensity),O.dfgLUT!==void 0&&(O.dfgLUT.value=Qu()),w){if(E.setValue(B,`toneMappingExposure`,F.toneMappingExposure),v.needsLights&&Tt(O,T),a&&r.fog===!0&&Ve.refreshFogUniforms(O,a),Ve.refreshMaterialUniforms(O,r,me,pe,j.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=D,t=0;for(let n of j.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;O.probesSH.value=e.textures,O.probesMin.value=e.min,O.probesMax.value=e.max,O.probesResolution.value=e.resolution}Fl.upload(B,q(v),O,U)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(Fl.upload(B,q(v),O,U),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(B,`center`,i.center),E.setValue(B,`modelViewMatrix`,i.modelViewMatrix),E.setValue(B,`normalMatrix`,i.normalMatrix),E.setValue(B,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];K.update(n,S),K.bind(n,S)}}return S}function Tt(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function Y(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return ie},this.getActiveMipmapLevel=function(){return ae},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(e,t,n){let r=H.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),H.get(e.texture).__webglTexture=t,H.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=H.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){R=e,ie=t,ae=n;let r=null,i=!1,a=!1;if(e){let o=H.get(e);if(o.__useDefaultFramebuffer!==void 0){V.bindFramebuffer(B.FRAMEBUFFER,o.__webglFramebuffer),se.copy(e.viewport),ce.copy(e.scissor),le=e.scissorTest,V.viewport(se),V.scissor(ce),V.setScissorTest(le),z=-1;return}if(o.__webglFramebuffer===void 0)U.setupRenderTarget(e);else if(o.__hasExternalTextures)U.rebindTextures(e,H.get(e.texture).__webglTexture,H.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&H.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);U.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=H.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&U.useMultisampledRTT(e)===!1?H.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,se.copy(e.viewport),ce.copy(e.scissor),le=e.scissorTest}else se.copy(_e).multiplyScalar(me).floor(),ce.copy(ve).multiplyScalar(me).floor(),le=ye;if(n!==0&&(r=te),V.bindFramebuffer(B.FRAMEBUFFER,r)&&V.drawBuffers(e,r),V.viewport(se),V.scissor(ce),V.setScissorTest(le),i){let r=H.get(e.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=H.get(e.textures[t]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=H.get(e.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,t.__webglTexture,n)}z=-1};function Et(e){let t=H.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Me.textureFormatReadable(e.format),t.__typeReadable=Me.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){G(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=H.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){V.bindFramebuffer(B.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+s);let u=Et(o);if(u.__formatReadable===!1){G(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){G(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&B.readPixels(t,n,r,i,$e.convert(c),$e.convert(l),a)}finally{let e=R===null?null:H.get(R).__webglFramebuffer;V.bindFramebuffer(B.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=H.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){V.bindFramebuffer(B.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+s);let d=Et(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,f),B.bufferData(B.PIXEL_PACK_BUFFER,a.byteLength,B.STREAM_READ),B.readPixels(t,n,r,i,$e.convert(l),$e.convert(u),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);let p=R===null?null:H.get(R).__webglFramebuffer;V.bindFramebuffer(B.FRAMEBUFFER,p);let m=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await qe(B,m,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,f),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,a),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(f),B.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;U.setTexture2D(e,0),B.copyTexSubImage2D(B.TEXTURE_2D,n,0,0,o,s,i,a),V.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=$e.convert(t.format),_=$e.convert(t.type),v;t.isData3DTexture?(U.setTexture3D(t,0),v=B.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(U.setTexture2DArray(t,0),v=B.TEXTURE_2D_ARRAY):(U.setTexture2D(t,0),v=B.TEXTURE_2D),V.activeTexture(B.TEXTURE0),V.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,t.flipY),V.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),V.pixelStorei(B.UNPACK_ALIGNMENT,t.unpackAlignment);let y=V.getParameter(B.UNPACK_ROW_LENGTH),b=V.getParameter(B.UNPACK_IMAGE_HEIGHT),x=V.getParameter(B.UNPACK_SKIP_PIXELS),S=V.getParameter(B.UNPACK_SKIP_ROWS),C=V.getParameter(B.UNPACK_SKIP_IMAGES);V.pixelStorei(B.UNPACK_ROW_LENGTH,h.width),V.pixelStorei(B.UNPACK_IMAGE_HEIGHT,h.height),V.pixelStorei(B.UNPACK_SKIP_PIXELS,l),V.pixelStorei(B.UNPACK_SKIP_ROWS,u),V.pixelStorei(B.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=H.get(e),r=H.get(t),h=H.get(n.__renderTarget),g=H.get(r.__renderTarget);V.bindFramebuffer(B.READ_FRAMEBUFFER,h.__webglFramebuffer),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,H.get(e).__webglTexture,i,d+n),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,H.get(t).__webglTexture,a,m+n)),B.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,B.DEPTH_BUFFER_BIT,B.NEAREST);V.bindFramebuffer(B.READ_FRAMEBUFFER,null),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||H.has(e)){let n=H.get(e),r=H.get(t);V.bindFramebuffer(B.READ_FRAMEBUFFER,ne),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,re);for(let e=0;e<c;e++)w?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,n.__webglTexture,i),T?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,r.__webglTexture,a),i===0?T?B.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):B.copyTexSubImage2D(v,a,f,p,l,u,o,s):B.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,B.COLOR_BUFFER_BIT,B.NEAREST);V.bindFramebuffer(B.READ_FRAMEBUFFER,null),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?B.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?B.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):B.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):B.texSubImage2D(B.TEXTURE_2D,a,f,p,o,s,g,_,h);V.pixelStorei(B.UNPACK_ROW_LENGTH,y),V.pixelStorei(B.UNPACK_IMAGE_HEIGHT,b),V.pixelStorei(B.UNPACK_SKIP_PIXELS,x),V.pixelStorei(B.UNPACK_SKIP_ROWS,S),V.pixelStorei(B.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&B.generateMipmap(v),V.unbindTexture()},this.initRenderTarget=function(e){H.get(e).__webglFramebuffer===void 0&&U.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?U.setTextureCube(e,0):e.isData3DTexture?U.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?U.setTexture2DArray(e,0):U.setTexture2D(e,0),V.unbindTexture()},this.resetState=function(){ie=0,ae=0,R=null,V.reset(),et.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Re}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=X._getDrawingBufferColorSpace(e),t.unpackColorSpace=X._getUnpackColorSpace()}},ed=new J;function td(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;ed.copy(t),ed[r]=0,ed.normalize();let l=.5*o/(o+s),u=1-ed.angleTo(e)/c;return Math.sign(ed[n])===1?u*l:s/(o+s)+l+l*(1-u)}var nd=class e extends na{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new J,c=new J,l=new J(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new J,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=td(m,c,`z`,`y`,i,n),f[a+1]=1-td(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-td(m,c,`z`,`y`,i,n),f[a+1]=1-td(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-td(m,c,`x`,`z`,i,e),f[a+1]=td(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-td(m,c,`x`,`z`,i,e),f[a+1]=1-td(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-td(m,c,`x`,`y`,i,e),f[a+1]=1-td(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=td(m,c,`x`,`y`,i,e),f[a+1]=1-td(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}},{sin:rd,cos:id,PI:ad,abs:od,pow:sd,sqrt:cd,min:ld,max:ud}=Math,dd=(e=0,t=0,n=0)=>new J(e,t,n);function fd(e){return()=>(e=Math.imul(e,1664525)+0x3c6ef35f>>>0)/4294967296}function pd(e,t,n=0,r=0,i=0){return e.add(t),t.position.set(n,r,i),t}function md(e,...t){return pd(e,new bn,...t)}function hd(e){return new Z(e).convertLinearToSRGB()}var gd=new Map,_d=`
varying vec3 N,P,C;
void main(){
 N=normalMatrix*normal;
 P=position;
 #ifdef USE_COLOR
 C=color;
 #else
 C=vec3(1.);
 #endif
 gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}`;function vd(e,t=.18,n={}){let r=e+`_`+t;if(!n.fragment&&gd.has(r))return gd.get(r);let i=new Fo({uniforms:{base:{value:hd(e)},shine:{value:t},...n.uniforms},vertexColors:!!n.vertices,vertexShader:_d,fragmentShader:`
  varying vec3 N,P,C;
  uniform vec3 base;
  uniform float shine;
  ${n.header||``}
  float sq(float x){return x*x;}
  void main(){
    vec3 n=normalize(N);
    vec3 col=C*base;
    float spec=shine;
    ${n.fragment||``}
    float d=dot(n,normalize(vec3(-.55,.8,.54)));
    float light=smoothstep(-.86,.97,d);
    float rim=pow(1.-clamp(n.z,0.,1.),3.);
    vec3 diffuse=col*mix(vec3(.69,.66,.72),vec3(1.05,1.018,.983),light);
    diffuse+=vec3(.07,.08,.105)*max(-n.y,0.);
    diffuse+=vec3(.16,.13,.09)*smoothstep(.42,1.,d);
    diffuse+=vec3(.22,.225,.21)*rim*(.6+n.y*.5);
    float highlight=pow(max(0.,dot(n,normalize(vec3(-.4,.62,.75)))),36.);
    highlight+=.73*pow(max(0.,dot(n,normalize(vec3(.65,.53,.45)))),23.);
    diffuse+=vec3(highlight+rim*.38)*spec;
    ${n.end||``}
    gl_FragColor=vec4(diffuse,1.);
  }`});return n.fragment||gd.set(r,i),i}function yd(e,t,n,...r){return pd(e,new Kr(t,n.isMaterial?n:vd(n)),...r)}var bd=new wo(1,26,18),xd=new wo(1,12,8);function Sd(e,t,n,r,i,a,o=a,s=a){let c=yd(e,a<.265?xd:bd,t,n,r,i);return c.scale.set(a,o,s),c}function Cd(e,t,n,r,i,a,o,s,c=.12){return yd(e,new nd(a,o,s,4,c),t,n,r,i)}function wd(e,t,n,r,i,a,o,s=a){return yd(e,new ra(s,a,o,48),t,n,r,i)}function Td(e,t,n,r,i=!0){let a=yd(e,new Eo(new pa(n.map(e=>dd(...e))),n.length*6,r,10),t);if(i)for(let i of[n[0],n.at(-1)])Sd(e,t,...i,r);return a}function Ed(e,t,n,r,i,a,o){let s=yd(e,new To(a,o,16,96),t,n,r,i);return s.rotation.x=ad/2,s}function Dd(e,t,n,r,i,a){return yd(e,new So(a.map(([e,t])=>new q(e,t)),96),t,n,r,i)}function Od(e,t,n,r,i,a=1){let o=md(e,n,r,i);o.scale.setScalar(a),Sd(o,t,0,-.2,0,.53,.355,.17);for(let e of[-1,1])Sd(o,t,e*.19,-.08,0,.24,.31,.16).rotation.z=e*.55,Sd(o,t,e*.229,.49,0,.177,.239,.14).rotation.z=-e*.16,Sd(o,t,e*.6,.23,0,.154,.213,.13).rotation.z=-e*.54;return o}var kd={};function Ad(e,t,n,r,i,a,o=.24,s=`#513451`){let c=o+s,l=kd[c]??=new Fo({transparent:!0,depthWrite:!1,uniforms:{tint:{value:hd(s)},alpha:{value:o}},vertexShader:`varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 v;uniform vec3 tint;uniform float alpha;void main(){gl_FragColor=vec4(tint,alpha*pow(max(0.,1.-dot(v,v)),2.));}`});return yd(e,new Co(i*2,a*2),l,t,n,r)}var jd=vd(`#cccccc`,.4,{fragment:`float band=n.y+n.x*.13;`,end:`
 diffuse=mix(vec3(.45,.62,.74),vec3(.94,.99,1.),smoothstep(-.37,.64,band));
 diffuse+=vec3(.36)*exp(-sq((band+.67)*5.));
 diffuse-=vec3(.29,.26,.23)*exp(-sq((band+.22)*13.));
 diffuse+=.32*exp(-sq((n.x+.49)*6.))+.18*exp(-sq((n.x-.74)*9.));
 diffuse-=.21*exp(-sq((n.x-.39)*7.));
 diffuse+=.6*highlight;
 `});function Md(e){let t=new Set([...gd.values(),...Object.values(kd)]),n=new Set;e.traverse(({geometry:e,material:r})=>{e&&e!==bd&&e!==xd&&e.dispose(),r&&!t.has(r)&&n.add(r)});for(let e of n)e.dispose()}var Nd=2;function Pd(e){return{tool:0,tasks:[0,1,2,3].map(()=>({values:e.map(()=>0),fraction:0})),done:!1}}function Fd(e,t){return(e/2.63)**2+((t-1.027)/2.07)**2<1||Math.abs(e)<1.86&&t<.24&&t>-1.987}function Id(e,t){return e.tasks.findIndex(e=>e.values[t]<1)}function Ld(e,t,n){let r=-1,i=1/0;return e.forEach(([e,a,o],s)=>{let c=Math.hypot(t-e,n-a-1.031);c<=o+.583&&c<i&&(i=c,r=s)}),r}function Rd(e,t,n,r,i){let{tool:a,tasks:o}=e,s=o[a];if(s.fraction===1)return!1;let c=i*(a===3?.146*t.length:1)/Nd,l=!1;return t.forEach(([t,i,o],u)=>{if(Id(e,u)!==a)return;let d=Math.hypot(n-t,r-i-1.031);if(d>o+.583)return;let f=Math.min(1,(o+.723-d)*2),p=s.values[u]+c*f;s.values[u]=p>=1-1e-10?1:p,l=!0}),l?(s.fraction=s.values.reduce((e,t)=>e+t,0)/t.length,e.done=o[3].fraction===1,!0):!1}function zd(e,t){return e.tasks[0].values[t]*(1-e.tasks[1].values[t])}function Bd(e,t){return e.tasks[1].values[t]*(1-e.tasks[2].values[t])}function Vd(e,t){let n=e.filter(e=>e.done).length,r=n===e.length,i=e[t].done&&!r;function a(n){let r=t;do r=(r+n+e.length)%e.length;while(i&&e[r].done);return r}return{clean:n,finished:r,highlight:i,previous:a(-1),next:a(1)}}var Hd=[`data:audio/mpeg;base64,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v//////////+nLOqulboSJ+Xnhu5GIpK5fXpJRYp5fnKpdVq2cZVLqarS0uWVNjjS5ZU1UxBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/+2jE8QAmrfM+ma0AAAAANIOAAARVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVU=`,`data:audio/mpeg;base64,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`,`data:audio/mpeg;base64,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karZSr/x///////////5DKY/GJB8vzu0lJep7d+kpLFPT51o1GscaXKtKsaWlyrU2NLS5ZU1TEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/+2jE7gAmNfM22c2AAAAANIOAAARVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVU=`,`data:audio/mpeg;base64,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`],Ud,Wd,Gd,Kd,qd=!0;function Jd(){if(qd&&window.AudioContext){if(!Ud)try{Ud=new AudioContext,Wd=Ud.createGain(),Wd.connect(Ud.destination),Gd=Hd.map(async e=>{try{let t=await fetch(e);return await Ud.decodeAudioData(await t.arrayBuffer())}catch{return null}})}catch{return}(Ud.state===`suspended`||Ud.state===`interrupted`)&&Ud.resume().catch(()=>{})}}function Yd(){qd=!qd,qd||(Qd(),rf()),Wd&&Wd.gain.setTargetAtTime(+!!qd,Ud.currentTime,.006),qd&&$d(689,.109)}function Xd(e){if(!qd||!Gd||Kd?.tool===e)return;Qd();let t={tool:e};Kd=t,Gd[e].then(e=>Zd(t,e))}function Zd(e,t){if(!t||Kd!==e)return;let{tool:n}=e,r=Ud.createBufferSource(),i=Ud.createGain(),a=Ud.currentTime;r.buffer=t,r.loop=!0,n===2?(r.playbackRate.setValueAtTime(.66,a),r.playbackRate.setTargetAtTime(1,a,.065)):(n===0||n===3)&&(r.playbackRate.value=.94+Math.random()*.12),i.gain.value=0,i.gain.setTargetAtTime(n===2?.29:.4,a,.012),r.connect(i).connect(Wd);let o=n===3?Math.floor(Math.random()*6)*(t.duration/6):Math.random()*t.duration;r.start(a,o),Object.assign(e,{source:r,gain:i,now:a})}function Qd(){let e=Kd;if(Kd=null,!e?.source)return;let{source:t,gain:n,tool:r,now:i}=e,a=Math.max(Ud.currentTime,i+.045);r===2&&t.playbackRate.setTargetAtTime(.48,a,.083),n.gain.setTargetAtTime(0,a,r===2?.045:.022),t.stop(a+.23)}function $d(e,t,n=0,r=e*1.15){if(!qd||(Jd(),!Wd))return;let i=Ud.currentTime+n,a=Ud.createOscillator(),o=Ud.createGain();a.frequency.setValueAtTime(e,i),a.frequency.exponentialRampToValueAtTime(r,i+t*.71),o.gain.setValueAtTime(1e-4,i),o.gain.exponentialRampToValueAtTime(.063,i+.014),o.gain.exponentialRampToValueAtTime(1e-4,i+t),a.connect(o),o.connect(Wd),a.start(i),a.stop(i+t+.01)}function ef(e){(e?[523,659,784,1046,1318]:[716,941]).forEach((e,t)=>$d(e,.315,t*.102,e))}var tf=new Map,nf;function rf(){if(nf?.source){let e=Ud.currentTime;nf.gain.gain.setTargetAtTime(0,e,.019),nf.source.stop(e+.1)}nf=null}async function af(e,t,n,r,i=1){if(!qd||(Jd(),!Wd))return;rf();let a={};nf=a,tf.has(e)||tf.set(e,fetch(e).then(e=>e.arrayBuffer()).then(e=>Ud.decodeAudioData(e)).catch(()=>null));let o=await tf.get(e);if(!qd||!o||a!==nf)return;let s=Ud.createBufferSource(),c=Ud.createGain();s.buffer=o,s.playbackRate.value=i,c.gain.value=.39,s.connect(c).connect(Wd);let l=Ud.currentTime;if(s.start(l,t,n),Object.assign(a,{source:s,gain:c}),r){let e=o.getChannelData(0),s=Math.round(o.sampleRate*.045);r(()=>{let r=(Ud.currentTime-l)*i;if(a!==nf||r>=n)return-1;let c=Math.floor((t+r)*o.sampleRate),u=Math.min(e.length,c+s),d=0;for(let t=c;t<u;t+=4)d+=e[t]**2;return Math.min(1,Math.sqrt(4*d/s)*5)})}s.onended=()=>{nf===a&&(nf=null)}}export{ur as $,Sd as A,Ht as At,dd as B,Md as C,Pa as Ct,ud as D,Eo as Dt,Td as E,Hn as Et,Ed as F,Sr as G,Ai as H,fd as I,ra as J,pa as K,Ad as L,Od as M,ad as N,yd as O,q as Ot,hd as P,yo as Q,rd as R,wd as S,Fo as St,Dd as T,wo as Tt,Un as U,$u as V,sr as W,Yr as X,Wt as Y,$i as Z,Bd as _,Xi as _t,Jd as a,Wi as at,jd as b,js as bt,Yd as c,St as ct,Vd as d,Pr as dt,bn as et,zd as f,yn as ft,Pd as g,Co as gt,Fd as h,Er as ht,af as i,ji as it,vd as j,ld as k,J as kt,$d as l,Gt as lt,Id as m,fs as mt,qd as n,zi as nt,Qd as o,Ui as ot,Ld as p,ps as pt,Z as q,Xd as r,Vs as rt,rf as s,o as st,ef as t,ii as tt,Rd as u,Kr as ut,od as v,w as vt,md as w,mr as wt,id as x,On as xt,Cd as y,Nr as yt,cd as z};