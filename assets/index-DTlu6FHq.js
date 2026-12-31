(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var hi=`attached`,tu=1e3,nu=1001,cf=1002,i=1003,a=1004,o=1005,s=1006,c=1007,l=1008,u=1009,d=1010,f=1011,p=1012,m=1013,h=1014,g=1015,_=1016,v=1017,y=1018,b=1020,x=35902,S=35899,C=1021,w=1022,T=1023,E=1026,D=1027,ee=1028,O=1029,k=1030,A=1031,te=1033,j=33776,M=33777,N=33778,ne=33779,P=35840,F=35841,re=35842,I=35843,ie=36196,ae=37492,oe=37496,se=37488,ce=37489,le=37490,ue=37491,de=37808,fe=37809,pe=37810,me=37811,he=37812,ge=37813,_e=37814,ve=37815,ye=37816,be=37817,xe=37818,Se=37819,Ce=37820,we=37821,Te=36492,Ee=36494,et=36495,tt=36283,nt=36284,rt=36285,it=36286,at=2300,ot=2301,st=2302,L=2303,ct=2400,lt=2401,ut=2402,R=2500,dt=3200,ft=`srgb`,z=`srgb-linear`,pt=`linear`,mt=`srgb`,ht=7680,gt=35044,_t=35048,vt=2e3;function yt(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var bt={};function xt(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function St(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function B(...e){e=St(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function V(...e){e=St(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Ct(...e){let t=e.join(` `);t in bt||(bt[t]=!0,B(...e))}var wt={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},Tt=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},Et=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),en=1234567,tn=Math.PI/180,nn=180/Math.PI;function rn(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(Et[e&255]+Et[e>>8&255]+Et[e>>16&255]+Et[e>>24&255]+`-`+Et[t&255]+Et[t>>8&255]+`-`+Et[t>>16&15|64]+Et[t>>24&255]+`-`+Et[n&63|128]+Et[n>>8&255]+`-`+Et[n>>16&255]+Et[n>>24&255]+Et[r&255]+Et[r>>8&255]+Et[r>>16&255]+Et[r>>24&255]).toLowerCase()}function H(e,t,n){return Math.max(t,Math.min(n,e))}function an(e,t){return(e%t+t)%t}function on(e,t,n){return(1-n)*e+n*t}function sn(e){return 2**Math.floor(Math.log2(e))}function cn(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function ln(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=cn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function un(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=cn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var U={DEG2RAD:tn,RAD2DEG:nn,generateUUID:rn,clamp:H,euclideanModulo:an,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:on,damp:function(e,t,n,r){return on(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(an(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(en=e);let t=en+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*tn},radToDeg:function(e){return e*nn},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:sn,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:B(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:un,denormalize:ln},W=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=H(this.x,e.x,t.x),this.y=H(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=H(this.x,e,t),this.y=H(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(H(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(H(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},G=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:B(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(H(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},K=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(fn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(fn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=H(this.x,e.x,t.x),this.y=H(this.y,e.y,t.y),this.z=H(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=H(this.x,e,t),this.y=H(this.y,e,t),this.z=H(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(H(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return dn.copy(this).projectOnVector(e),this.sub(dn)}reflect(e){return this.sub(dn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(H(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},dn=new K,fn=new G,q=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return Ct(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(pn.makeScale(e,t)),this}rotate(e){return Ct(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(pn.makeRotation(-e)),this}translate(e,t){return Ct(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(pn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},pn=new q,mn=new q().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hn=new q().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),gn=function(){let e={enabled:!0,workingColorSpace:z,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=_n(e.r),e.g=_n(e.g),e.b=_n(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=vn(e.r),e.g=vn(e.g),e.b=vn(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?pt:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[z]:{primaries:t,whitePoint:r,transfer:pt,toXYZ:mn,fromXYZ:hn,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:ft},outputColorSpaceConfig:{drawingBufferColorSpace:ft}},[ft]:{primaries:t,whitePoint:r,transfer:mt,toXYZ:mn,fromXYZ:hn,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:ft}}}),e}();function _n(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function vn(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var yn,bn=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{yn===void 0&&(yn=yt(`canvas`)),yn.width=e.width,yn.height=e.height;let t=yn.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=yn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=yt(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=_n(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(_n(t[e]/255)*255):t[e]=_n(t[e]);return{data:t,width:e.width,height:e.height}}return B(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},xn=0,Sn=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:xn++}),this.uuid=rn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Cn(r[t].image)):e.push(Cn(r[t]))}else e=Cn(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Cn(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?bn.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(B(`Texture: Unable to serialize Texture.`),{})}var wn=0,Tn=new K,En=class e extends Tt{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=nu,i=nu,a=s,o=l,c=T,d=u,f=e.DEFAULT_ANISOTROPY,p=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:wn++}),this.uuid=rn(),this.name=``,this.source=new Sn(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=f,this.format=c,this.internalFormat=null,this.type=d,this.offset=new W(0,0),this.repeat=new W(1,1),this.center=new W(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new q,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Tn).x}get height(){return this.source.getSize(Tn).y}get depth(){return this.source.getSize(Tn).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){B(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?B(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case tu:e.x-=Math.floor(e.x);break;case nu:e.x=e.x<0?0:1;break;case cf:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case tu:e.y-=Math.floor(e.y);break;case nu:e.y=e.y<0?0:1;break;case cf:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};En.DEFAULT_IMAGE=null,En.DEFAULT_MAPPING=300,En.DEFAULT_ANISOTROPY=1;var er=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=H(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=H(this.x,e.x,t.x),this.y=H(this.y,e.y,t.y),this.z=H(this.z,e.z,t.z),this.w=H(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=H(this.x,e,t),this.y=H(this.y,e,t),this.z=H(this.z,e,t),this.w=H(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(H(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},tr=class extends Tt{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:s,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new er(0,0,e,t),this.scissorTest=!1,this.viewport=new er(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new En({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:s,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Sn(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},nr=class extends tr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},rr=class extends En{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=i,this.minFilter=i,this.wrapR=nu,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},ir=class extends En{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=i,this.minFilter=i,this.wrapR=nu,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},J=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/ar.setFromMatrixColumn(e,0).length(),i=1/ar.setFromMatrixColumn(e,1).length(),a=1/ar.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(sr,e,cr)}lookAt(e,t,n){let r=this.elements;return dr.subVectors(e,t),dr.lengthSq()===0&&(dr.z=1),dr.normalize(),lr.crossVectors(n,dr),lr.lengthSq()===0&&(Math.abs(n.z)===1?dr.x+=1e-4:dr.z+=1e-4,dr.normalize(),lr.crossVectors(n,dr)),lr.normalize(),ur.crossVectors(dr,lr),r[0]=lr.x,r[4]=ur.x,r[8]=dr.x,r[1]=lr.y,r[5]=ur.y,r[9]=dr.y,r[2]=lr.z,r[6]=ur.z,r[10]=dr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],ee=r[13],O=r[2],k=r[6],A=r[10],te=r[14],j=r[3],M=r[7],N=r[11],ne=r[15];return i[0]=a*x+o*T+s*O+c*j,i[4]=a*S+o*E+s*k+c*M,i[8]=a*C+o*D+s*A+c*N,i[12]=a*w+o*ee+s*te+c*ne,i[1]=l*x+u*T+d*O+f*j,i[5]=l*S+u*E+d*k+f*M,i[9]=l*C+u*D+d*A+f*N,i[13]=l*w+u*ee+d*te+f*ne,i[2]=p*x+m*T+h*O+g*j,i[6]=p*S+m*E+h*k+g*M,i[10]=p*C+m*D+h*A+g*N,i[14]=p*w+m*ee+h*te+g*ne,i[3]=_*x+v*T+y*O+b*j,i[7]=_*S+v*E+y*k+b*M,i[11]=_*C+v*D+y*A+b*N,i[15]=_*w+v*ee+y*te+b*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,ee=d*g-f*h,O=_*ee-v*D+y*E+b*T-x*w+S*C;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/O;return e[0]=(o*ee-s*D+c*E)*k,e[1]=(r*D-n*ee-i*E)*k,e[2]=(m*S-h*x+g*b)*k,e[3]=(d*x-u*S-f*b)*k,e[4]=(s*T-a*ee-c*w)*k,e[5]=(t*ee-r*T+i*w)*k,e[6]=(h*y-p*S-g*v)*k,e[7]=(l*S-d*y+f*v)*k,e[8]=(a*D-o*T+c*C)*k,e[9]=(n*T-t*D-i*C)*k,e[10]=(p*x-m*y+g*_)*k,e[11]=(u*y-l*x-f*_)*k,e[12]=(o*w-a*E-s*C)*k,e[13]=(t*E-n*w+r*C)*k,e[14]=(m*v-p*b-h*_)*k,e[15]=(l*b-u*v+d*_)*k,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=ar.set(r[0],r[1],r[2]).length(),o=ar.set(r[4],r[5],r[6]).length(),s=ar.set(r[8],r[9],r[10]).length();i<0&&(a=-a),or.copy(this);let c=1/a,l=1/o,u=1/s;return or.elements[0]*=c,or.elements[1]*=c,or.elements[2]*=c,or.elements[4]*=l,or.elements[5]*=l,or.elements[6]*=l,or.elements[8]*=u,or.elements[9]*=u,or.elements[10]*=u,t.setFromRotationMatrix(or),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=vt,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=vt,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ar=new K,or=new J,sr=new K(0,0,0),cr=new K(1,1,1),lr=new K,ur=new K,dr=new K,fr=new J,pr=new G,mr=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(H(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-H(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(H(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-H(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(H(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-H(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:B(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return fr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(fr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return pr.setFromEuler(this),this.setFromQuaternion(pr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};mr.DEFAULT_ORDER=`XYZ`;var hr=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},gr=0,_r=new K,vr=new G,yr=new J,br=new K,xr=new K,Sr=new K,Cr=new G,wr=new K(1,0,0),Tr=new K(0,1,0),Er=new K(0,0,1),ei={type:`added`},ti={type:`removed`},ni={type:`childadded`,child:null},ri={type:`childremoved`,child:null},ii=!0,ai=!0,oi=class e extends Tt{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:gr++}),this.uuid=rn(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new K,n=new mr,r=new G,i=new K(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new J},normalMatrix:{value:new q}}),this.matrix=new J,this.matrixWorld=new J,this.matrixAutoUpdate=ii,this.matrixWorldAutoUpdate=ai,this.matrixWorldNeedsUpdate=!1,this.layers=new hr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return vr.setFromAxisAngle(e,t),this.quaternion.multiply(vr),this}rotateOnWorldAxis(e,t){return vr.setFromAxisAngle(e,t),this.quaternion.premultiply(vr),this}rotateX(e){return this.rotateOnAxis(wr,e)}rotateY(e){return this.rotateOnAxis(Tr,e)}rotateZ(e){return this.rotateOnAxis(Er,e)}translateOnAxis(e,t){return _r.copy(e).applyQuaternion(this.quaternion),this.position.add(_r.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(wr,e)}translateY(e){return this.translateOnAxis(Tr,e)}translateZ(e){return this.translateOnAxis(Er,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(yr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?br.copy(e):br.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),xr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?yr.lookAt(xr,br,this.up):yr.lookAt(br,xr,this.up),this.quaternion.setFromRotationMatrix(yr),r&&(yr.extractRotation(r.matrixWorld),vr.setFromRotationMatrix(yr),this.quaternion.premultiply(vr.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?V(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ei),ni.child=e,this.dispatchEvent(ni),ni.child=null):V(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ti),ri.child=e,this.dispatchEvent(ri),ri.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),yr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),yr.multiply(e.parent.matrixWorld)),e.applyMatrix4(yr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ei),ni.child=e,this.dispatchEvent(ni),ni.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xr,e,Sr),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xr,Cr,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ct(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ii}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Ct(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ii=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ct(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),ai}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Ct(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),ai=e}};oi.DEFAULT_UP=new K(0,1,0);var si=class extends oi{constructor(){super(),this.isGroup=!0,this.type=`Group`}},ci={type:`move`},li=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new si,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new si,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new K,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new K),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new si,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new K,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new K,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ci)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new si;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ui={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},di={h:0,s:0,l:0},fi={h:0,s:0,l:0};function pi(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var Y=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ft){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,gn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=gn.workingColorSpace){return this.r=e,this.g=t,this.b=n,gn.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=gn.workingColorSpace){if(e=an(e,1),t=H(t,0,1),n=H(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=pi(i,r,e+1/3),this.g=pi(i,r,e),this.b=pi(i,r,e-1/3)}return gn.colorSpaceToWorking(this,r),this}setStyle(e,t=ft){function n(t){t!==void 0&&parseFloat(t)<1&&B(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:B(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);B(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ft){let n=ui[e.toLowerCase()];return n===void 0?B(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=_n(e.r),this.g=_n(e.g),this.b=_n(e.b),this}copyLinearToSRGB(e){return this.r=vn(e.r),this.g=vn(e.g),this.b=vn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ft){return gn.workingToColorSpace(mi.copy(this),e),Math.round(H(mi.r*255,0,255))*65536+Math.round(H(mi.g*255,0,255))*256+Math.round(H(mi.b*255,0,255))}getHexString(e=ft){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=gn.workingColorSpace){gn.workingToColorSpace(mi.copy(this),t);let n=mi.r,r=mi.g,i=mi.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=gn.workingColorSpace){return gn.workingToColorSpace(mi.copy(this),t),e.r=mi.r,e.g=mi.g,e.b=mi.b,e}getStyle(e=ft){gn.workingToColorSpace(mi.copy(this),e);let t=mi.r,n=mi.g,r=mi.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(di),this.setHSL(di.h+e,di.s+t,di.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(di),e.getHSL(fi),di.s===0&&(di.h=fi.h),fi.s===0&&(fi.h=di.h);let n=on(di.h,fi.h,t),r=on(di.s,fi.s,t),i=on(di.l,fi.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},mi=new Y;Y.NAMES=ui;var e=class extends oi{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mr,this.environmentIntensity=1,this.environmentRotation=new mr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},gi=new K,_i=new K,vi=new K,yi=new K,bi=new K,xi=new K,Si=new K,Ci=new K,wi=new K,Ti=new K,Ei=new er,ea=new er,ta=new er,na=class e{constructor(e=new K,t=new K,n=new K){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),gi.subVectors(e,t),r.cross(gi);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){gi.subVectors(r,t),_i.subVectors(n,t),vi.subVectors(e,t);let a=gi.dot(gi),o=gi.dot(_i),s=gi.dot(vi),c=_i.dot(_i),l=_i.dot(vi),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,yi)!==null&&yi.x>=0&&yi.y>=0&&yi.x+yi.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,yi)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,yi.x),s.addScaledVector(a,yi.y),s.addScaledVector(o,yi.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return Ei.setScalar(0),ea.setScalar(0),ta.setScalar(0),Ei.fromBufferAttribute(e,t),ea.fromBufferAttribute(e,n),ta.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Ei,i.x),a.addScaledVector(ea,i.y),a.addScaledVector(ta,i.z),a}static isFrontFacing(e,t,n,r){return gi.subVectors(n,t),_i.subVectors(e,t),gi.cross(_i).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return gi.subVectors(this.c,this.b),_i.subVectors(this.a,this.b),gi.cross(_i).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;bi.subVectors(r,n),xi.subVectors(i,n),Ci.subVectors(e,n);let s=bi.dot(Ci),c=xi.dot(Ci);if(s<=0&&c<=0)return t.copy(n);wi.subVectors(e,r);let l=bi.dot(wi),u=xi.dot(wi);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(bi,a);Ti.subVectors(e,i);let f=bi.dot(Ti),p=xi.dot(Ti);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(xi,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Si.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Si,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(bi,a).addScaledVector(xi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ra=class{constructor(e=new K(1/0,1/0,1/0),t=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(aa.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(aa.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=aa.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,aa):aa.fromBufferAttribute(r,t),aa.applyMatrix4(e.matrixWorld),this.expandByPoint(aa);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),oa.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),oa.copy(e.boundingBox)),oa.applyMatrix4(e.matrixWorld),this.union(oa)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,aa),aa.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(pa),ma.subVectors(this.max,pa),sa.subVectors(e.a,pa),ca.subVectors(e.b,pa),la.subVectors(e.c,pa),!va(_a,sa,ca,la,ma)))return!1;ua.subVectors(ca,sa),da.subVectors(la,ca),fa.subVectors(sa,la);let t=[0,-ua.z,ua.y,0,-da.z,da.y,0,-fa.z,fa.y,ua.z,0,-ua.x,da.z,0,-da.x,fa.z,0,-fa.x,-ua.y,ua.x,0,-da.y,da.x,0,-fa.y,fa.x,0];return va(t,sa,ca,la,ma)?(ha.crossVectors(ua,da),t=[ha.x,ha.y,ha.z],va(t,sa,ca,la,ma)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,aa).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(aa).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(ia[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ia[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ia[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ia[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ia[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ia[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ia[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ia[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ia)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ia=[new K,new K,new K,new K,new K,new K,new K,new K],aa=new K,oa=new ra,sa=new K,ca=new K,la=new K,ua=new K,da=new K,fa=new K,pa=new K,ma=new K,ha=new K,ga=new K,_a=[1,0,0,0,1,0,0,0,1];function va(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){ga.fromArray(e,a);let o=i.x*Math.abs(ga.x)+i.y*Math.abs(ga.y)+i.z*Math.abs(ga.z),s=t.dot(ga),c=n.dot(ga),l=r.dot(ga);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var ya=new K,ba=new W,xa=0,Sa=class extends Tt{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:xa++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=gt,this.updateRanges=[],this.gpuType=g,this.version=0,this._normalizationScale=e===void 0?void 0:cn(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ba.fromBufferAttribute(this,t),ba.applyMatrix3(e),this.setXY(t,ba.x,ba.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ya.fromBufferAttribute(this,t),ya.applyMatrix3(e),this.setXYZ(t,ya.x,ya.y,ya.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ya.fromBufferAttribute(this,t),ya.applyMatrix4(e),this.setXYZ(t,ya.x,ya.y,ya.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ya.fromBufferAttribute(this,t),ya.applyNormalMatrix(e),this.setXYZ(t,ya.x,ya.y,ya.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ya.fromBufferAttribute(this,t),ya.transformDirection(e),this.setXYZ(t,ya.x,ya.y,ya.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?ln(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?un(e,this.array):Math.round(e*t)}},Ca=class extends Sa{constructor(e,t,n){super(new Uint16Array(e),t,n)}},wa=class extends Sa{constructor(e,t,n){super(new Uint32Array(e),t,n)}},X=class extends Sa{constructor(e,t,n){super(new Float32Array(e),t,n)}},Ta=new ra,Ea=new K,eo=new K,to=class{constructor(e=new K,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?Ta.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ea.subVectors(e,this.center);let t=Ea.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(Ea,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(eo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ea.copy(e.center).add(eo)),this.expandByPoint(Ea.copy(e.center).sub(eo)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},no=0,ro=new J,io=new oi,ao=new K,oo=new ra,so=new ra,co=new K,lo=new K,uo=new K,fo=class e extends Tt{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:no++}),this.uuid=rn(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?wa:Ca)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new q().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ro.makeRotationFromQuaternion(e),this.applyMatrix4(ro),this}rotateX(e){return ro.makeRotationX(e),this.applyMatrix4(ro),this}rotateY(e){return ro.makeRotationY(e),this.applyMatrix4(ro),this}rotateZ(e){return ro.makeRotationZ(e),this.applyMatrix4(ro),this}translate(e,t,n){return ro.makeTranslation(e,t,n),this.applyMatrix4(ro),this}scale(e,t,n){return ro.makeScale(e,t,n),this.applyMatrix4(ro),this}lookAt(e){return io.lookAt(e),io.updateMatrix(),this.applyMatrix4(io.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ao).negate(),this.translate(ao.x,ao.y,ao.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new X(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&B(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ra);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)V(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];oo.setFromBufferAttribute(n),this.morphTargetsRelative?(lo.addVectors(this.boundingBox.min,oo.min),uo.addVectors(this.boundingBox.max,oo.max),this.boundingBox.expandByPoint(lo),this.boundingBox.expandByPoint(uo)):(this.boundingBox.expandByPoint(oo.min),this.boundingBox.expandByPoint(oo.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&V(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new to);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)V(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new K,1/0);else if(e){let n=this.boundingSphere.center;if(oo.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];so.setFromBufferAttribute(n),this.morphTargetsRelative?(lo.addVectors(oo.min,so.min),uo.addVectors(oo.max,so.max),oo.expandByPoint(lo),oo.expandByPoint(uo)):(oo.expandByPoint(so.min),oo.expandByPoint(so.max))}oo.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)co.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(co));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)co.fromBufferAttribute(a,t),o&&(ao.fromBufferAttribute(e,t),co.add(ao)),r=Math.max(r,n.distanceToSquared(co))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&V(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){V(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new Sa(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new K,s[e]=new K;let l=new K,u=new K,d=new K,f=new W,p=new W,m=new W,h=new K,g=new K;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new K,b=new K,x=new K,S=new K;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new Sa(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new K,i=new K,a=new K,o=new K,s=new K,c=new K,l=new K,u=new K;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)co.fromBufferAttribute(e,t),co.normalize(),e.setXYZ(t,co.x,co.y,co.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new Sa(a,r,i)}if(this.index===null)return B(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},po=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=gt,this.updateRanges=[],this.version=0,this.uuid=rn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=mo(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=mo(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function mo(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=rn()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var ho=new K,go=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:cn(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)ho.fromBufferAttribute(this,t),ho.applyMatrix4(e),this.setXYZ(t,ho.x,ho.y,ho.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ho.fromBufferAttribute(this,t),ho.applyNormalMatrix(e),this.setXYZ(t,ho.x,ho.y,ho.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ho.fromBufferAttribute(this,t),ho.transformDirection(e),this.setXYZ(t,ho.x,ho.y,ho.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){xt(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new Sa(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){xt(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?ln(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?un(e,this.data.array):Math.round(e*t)}},_o=new K,vo=new K,yo=new q,bo=class{constructor(e=new K(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=_o.subVectors(n,t).cross(vo.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(_o),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||yo.getNormalMatrix(e),r=this.coplanarPoint(_o).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},xo=0,So=class extends Tt{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xo++}),this.uuid=rn(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Y(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ht,this.stencilZFail=ht,this.stencilZPass=ht,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){B(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?B(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Y().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new bo().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new W().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new W().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Co=new K,wo=new K,To=new K,Eo=new K,es=class{constructor(e=new K,t=new K(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Co)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Co.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Co.copy(this.origin).addScaledVector(this.direction,t),Co.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){wo.copy(e).add(t).multiplyScalar(.5),To.copy(t).sub(e).normalize(),Eo.copy(this.origin).sub(wo);let i=e.distanceTo(t)*.5,a=-this.direction.dot(To),o=Eo.dot(this.direction),s=-Eo.dot(To),c=Eo.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(wo).addScaledVector(To,d),f}intersectSphere(e,t){if(e.radius<0)return null;Co.subVectors(e.center,this.origin);let n=Co.dot(this.direction),r=Co.dot(Co)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Co)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,ee,O,k,A,te,j;if(y>=b&&y>=x?(w=s,D=u,k=p,j=g,s>=0?(S=c,C=l,T=d,E=f,ee=m,O=h,A=_,te=v):(S=l,C=c,T=f,E=d,ee=h,O=m,A=v,te=_)):b>=x?(w=c,D=d,k=m,j=_,c>=0?(S=l,C=s,T=f,E=u,ee=h,O=p,A=v,te=g):(S=s,C=l,T=u,E=f,ee=p,O=h,A=g,te=v)):(w=l,D=f,k=h,j=v,l>=0?(S=s,C=c,T=u,E=d,ee=p,O=m,A=g,te=_):(S=c,C=s,T=d,E=u,ee=m,O=p,A=_,te=g)),w===0)return null;let M=S/w,N=C/w,ne=1/w,P=T-M*D,F=E-N*D,re=ee-M*k,I=O-N*k,ie=A-M*j,ae=te-N*j,oe=ie*I-ae*re,se=P*ae-F*ie,ce=re*F-I*P;if(r){if(oe<0||se<0||ce<0)return null}else if((oe<0||se<0||ce<0)&&(oe>0||se>0||ce>0))return null;let le=oe+se+ce;if(le===0)return null;let ue=ne*(oe*D+se*k+ce*j);return(le>0?ue<0:ue>0)?null:this.at(ue/le,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ts=class extends So{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new Y(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mr,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ns=new J,rs=new es,is=new to,as=new K,os=new K,ss=new K,cs=new K,ls=new K,us=new K,ds=new K,fs=new W,ps=new W,ms=new W,hs=new er,gs=new er,_s=new K,vs=new K,Z=class extends oi{constructor(e=new fo,t=new ts){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){gs.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(hs.fromBufferAttribute(a[e],t),o?gs.addScaledVector(hs,r):gs.addScaledVector(hs.sub(n),r))}n.add(gs)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),is.copy(n.boundingSphere),is.applyMatrix4(i),rs.copy(e.ray).recast(e.near),is.containsPoint(rs.origin)===!1&&(rs.intersectSphere(is,as)===null||rs.origin.distanceToSquared(as)>(e.far-e.near)**2)||(ns.copy(i).invert(),rs.copy(e.ray).applyMatrix4(ns),(n.boundingBox===null||rs.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,rs)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=ys(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=ys(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=ys(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=ys(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function ys(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,os),e.getVertexAttribute(`position`,c,ss),e.getVertexAttribute(`position`,l,cs);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;vs.copy(s),vs.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(vs);return c<n.near||c>n.far?null:{distance:c,point:vs.clone(),object:e}}(e,t,n,r,os,ss,cs,_s);if(u){let t=new K;na.getBarycoord(_s,os,ss,cs,t),i&&(e.getVertexAttribute(`uv`,s,fs),e.getVertexAttribute(`uv`,c,ps),e.getVertexAttribute(`uv`,l,ms),u.uv=new W().addScaledVector(fs,t.x).addScaledVector(ps,t.y).addScaledVector(ms,t.z)),a&&(e.getVertexAttribute(`uv1`,s,fs),e.getVertexAttribute(`uv1`,c,ps),e.getVertexAttribute(`uv1`,l,ms),u.uv1=new W().addScaledVector(fs,t.x).addScaledVector(ps,t.y).addScaledVector(ms,t.z)),o&&(e.getVertexAttribute(`normal`,s,ls),e.getVertexAttribute(`normal`,c,us),e.getVertexAttribute(`normal`,l,ds),u.normal=new K().addScaledVector(ls,t.x).addScaledVector(us,t.y).addScaledVector(ds,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new K,materialIndex:0};na.getNormal(os,ss,cs,n.normal),u.face=n,u.barycoord=t}return u}var bs=new er,xs=new er,Ss=new er,Cs=new er,ws=new er,Ts=new K,Es=new to,ec=new J,tc=new es,nc=class extends Z{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=hi,this.bindMatrix=new J,this.bindMatrixInverse=new J,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ra),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,Ts),this.boundingBox.expandByPoint(Ts)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new to),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,Ts),this.boundingSphere.expandByPoint(Ts)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Es.copy(this.boundingSphere),Es.applyMatrix4(r),e.ray.intersectsSphere(Es)!==!1&&(ec.copy(r).invert(),tc.copy(e.ray).applyMatrix4(ec),this.boundingBox===null||tc.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,tc))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e===`position`?this.applyBoneTransform(t,n):(e===`normal`||e===`tangent`)&&(ws.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,ws),n.x=ws.x,n.y=ws.y,n.z=ws.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new er,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():B(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;xs.fromBufferAttribute(r.attributes.skinIndex,e),Ss.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(bs.copy(t),t.set(0,0,0,0)):(bs.set(t.x,t.y,t.z,1),t.set(0,0,0)),bs.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=Ss.getComponent(e);if(r!==0){let i=xs.getComponent(e);Cs.copy(bs).applyMatrix4(n.boneInverses[i]).applyMatrix4(n.bones[i].matrixWorld),t.addScaledVector(Cs,r)}}return t.isVector4&&(t.w=bs.w),t.applyMatrix4(this.bindMatrixInverse)}},rc=class extends oi{constructor(){super(),this.isBone=!0,this.type=`Bone`}},ic=class extends En{constructor(e=null,t=1,n=1,r,a,o,s,c,l=i,u=i,d,f){super(null,o,s,c,l,u,r,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ac=new J,oc=new J,sc=class e{constructor(e=[],t=[]){this.uuid=rn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){B(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new J)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new J;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:oc;ac.multiplyMatrices(i,t[r]),ac.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new ic(t,e,e,T,g);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(B(`Skeleton: No bone found with UUID:`,r),i=new rc),this.bones.push(i),this.boneInverses.push(new J().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},cc=class extends Sa{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},lc=new J,uc=new J,dc=[],fc=new ra,pc=new J,mc=new Z,hc=new to,gc=class extends Z{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new cc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,pc)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ra),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,lc),fc.copy(e.boundingBox).applyMatrix4(lc),this.boundingBox.union(fc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new to),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,lc),hc.copy(e.boundingSphere).applyMatrix4(lc),this.boundingSphere.union(hc)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(mc.geometry=this.geometry,mc.material=this.material,mc.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),hc.copy(this.boundingSphere),hc.applyMatrix4(n),e.ray.intersectsSphere(hc)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,lc),uc.multiplyMatrices(n,lc),mc.matrixWorld=uc,mc.raycast(e,dc);for(let e=0,n=dc.length;e<n;e++){let n=dc[e];n.instanceId=i,n.object=this,t.push(n)}dc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new cc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new ic(new Float32Array(r*this.count),r,this.count,ee,g));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},_c=new to,vc=new W(.5,.5),yc=new K,bc=class{constructor(e=new bo,t=new bo,n=new bo,r=new bo,i=new bo,a=new bo){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=vt,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),_c.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),_c.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(_c)}intersectsSprite(e){return _c.center.set(0,0,0),_c.radius=.7071067811865476+vc.distanceTo(e.center),_c.applyMatrix4(e.matrixWorld),this.intersectsSphere(_c)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(yc.x=r.normal.x>0?e.max.x:e.min.x,yc.y=r.normal.y>0?e.max.y:e.min.y,yc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(yc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},xc=new J,Sc=class e{constructor(){this.coordinateSystem=vt,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];xc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new bc),n[e].setFromProjectionMatrix(xc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new bc),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},Cc=class extends So{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new Y(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},wc=new K,Tc=new K,Ec=new J,el=new es,tl=new to,nl=new K,rl=new K,il=class extends oi{constructor(e=new fo,t=new Cc){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)wc.fromBufferAttribute(t,e-1),Tc.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=wc.distanceTo(Tc);e.setAttribute(`lineDistance`,new X(n,1))}else B(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),tl.copy(n.boundingSphere),tl.applyMatrix4(r),tl.radius+=i,e.ray.intersectsSphere(tl)===!1)return;Ec.copy(r).invert(),el.copy(e.ray).applyMatrix4(Ec);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=al(this,e,el,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=al(this,e,el,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=al(this,e,el,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=al(this,e,el,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function al(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(wc.fromBufferAttribute(s,i),Tc.fromBufferAttribute(s,a),n.distanceSqToSegment(wc,Tc,nl,rl)>r)return;nl.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(nl);if(!(c<t.near||c>t.far))return{distance:c,point:rl.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var ol=new K,sl=new K,cl=class extends il{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)ol.fromBufferAttribute(t,e),sl.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+ol.distanceTo(sl);e.setAttribute(`lineDistance`,new X(n,1))}else B(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},ll=class extends il{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type=`LineLoop`}},ul=class extends So{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new Y(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},dl=new J,fl=new es,pl=new to,ml=new K,hl=class extends oi{constructor(e=new fo,t=new ul){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),pl.copy(n.boundingSphere),pl.applyMatrix4(r),pl.radius+=i,e.ray.intersectsSphere(pl)===!1)return;dl.copy(r).invert(),fl.copy(e.ray).applyMatrix4(dl);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);ml.fromBufferAttribute(l,n),gl(ml,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)ml.fromBufferAttribute(l,a),gl(ml,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function gl(e,t,n,r,i,a,o){let s=fl.distanceSqToPoint(e);if(s<n){let n=new K;fl.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var _l=class extends En{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},vl=class extends En{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},yl=class extends En{constructor(e,t,n=h,r,a,o,s=i,c=i,l,u=E,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},r,a,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Sn(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},bl=class extends yl{constructor(e,t=h,n=301,r,a,o=i,s=i,c,l=E){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,r,a,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},xl=class extends En{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Sl=class e extends fo{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new X(c,3)),this.setAttribute(`normal`,new X(l,3)),this.setAttribute(`uv`,new X(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new K;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Cl=class e extends fo{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new K,l=new W;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new X(a,3)),this.setAttribute(`normal`,new X(o,3)),this.setAttribute(`uv`,new X(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},wl=class e extends fo{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new K,_=new K,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new X(u,3)),this.setAttribute(`normal`,new X(d,3)),this.setAttribute(`uv`,new X(f,2));function _(n){let i=p,a=new W,m=new K,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Tl=class e extends fo{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new K,r=new K,i=new K;for(let a=0;a<t.length;a+=3)c(t[a+0],n),c(t[a+1],r),c(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new K;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new K;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=u(e)/2/Math.PI+.5,r=d(e)/Math.PI+.5;a.push(n,1-r)}(function(){let e=new K,t=new K,n=new K,r=new K,o=new W,s=new W,c=new W;for(let d=0,f=0;d<i.length;d+=9,f+=6){e.set(i[d+0],i[d+1],i[d+2]),t.set(i[d+3],i[d+4],i[d+5]),n.set(i[d+6],i[d+7],i[d+8]),o.set(a[f+0],a[f+1]),s.set(a[f+2],a[f+3]),c.set(a[f+4],a[f+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=u(r);l(o,f+0,e,p),l(s,f+2,t,p),l(c,f+4,n,p)}})(),function(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}()}(),this.setAttribute(`position`,new X(i,3)),this.setAttribute(`normal`,new X(i.slice(),3)),this.setAttribute(`uv`,new X(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(s(a[e][n+1]),s(a[e+1][n]),s(a[e][n])):(s(a[e][n+1]),s(a[e+1][n+1]),s(a[e+1][n]))}}function s(e){i.push(e.x,e.y,e.z)}function c(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function l(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function u(e){return Math.atan2(e.z,-e.x)}function d(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},El=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){B(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let i=this.getPoint(n),a=this.getPoint(r),o=t||(i.isVector2?new W:new K);return o.copy(a).sub(i).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new K,r=[],i=[],a=[],o=new K,s=new J;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new K)}i[0]=new K,a[0]=new K;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(H(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(H(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},eu=class extends El{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new W){let n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,i=Math.abs(r)<2**-52;for(;r<0;)r+=n;for(;r>n;)r-=n;r<2**-52&&(r=i?0:n),this.aClockwise===!0&&!i&&(r===n?r=-n:r-=n);let a=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(a),s=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=o-this.aX,r=s-this.aY;o=n*e-r*t+this.aX,s=n*t+r*e+this.aY}return t.set(o,s)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},t=class extends eu{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function n(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var ru=new K,iu=new K,au=new n,ou=new n,su=new n,cu=class extends El{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new K){let n=this.points,r=n.length,i=(r-+!this.closed)*e,a=Math.floor(i),o=i-a,s,c;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:o===0&&a===r-1&&(a=r-2,o=1),this.closed||a>0?s=n[(a-1)%r]:(iu.subVectors(n[0],n[1]).add(n[0]),s=iu);let l=n[a%r],u=n[(a+1)%r];if(this.closed||a+2<r?c=n[(a+2)%r]:(ru.subVectors(n[r-1],n[r-2]).add(n[r-1]),c=ru),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=s.distanceToSquared(l)**+e,n=l.distanceToSquared(u)**+e,r=u.distanceToSquared(c)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),au.initNonuniformCatmullRom(s.x,l.x,u.x,c.x,t,n,r),ou.initNonuniformCatmullRom(s.y,l.y,u.y,c.y,t,n,r),su.initNonuniformCatmullRom(s.z,l.z,u.z,c.z,t,n,r)}else this.curveType===`catmullrom`&&(au.initCatmullRom(s.x,l.x,u.x,c.x,this.tension),ou.initCatmullRom(s.y,l.y,u.y,c.y,this.tension),su.initCatmullRom(s.z,l.z,u.z,c.z,this.tension));return t.set(au.calc(o),ou.calc(o),su.calc(o)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new K().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function lu(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function uu(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+2*(1-e)*e*n+e*e*r}function du(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+3*(1-e)*e*e*r+e*e*e*i}var fu=class extends El{constructor(e=new W,t=new W,n=new W,r=new W){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new W){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(du(e,n.x,r.x,i.x,a.x),du(e,n.y,r.y,i.y,a.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},pu=class extends El{constructor(e=new K,t=new K,n=new K,r=new K){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new K){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(du(e,n.x,r.x,i.x,a.x),du(e,n.y,r.y,i.y,a.y),du(e,n.z,r.z,i.z,a.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},mu=class extends El{constructor(e=new W,t=new W){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new W){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new W){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},hu=class extends El{constructor(e=new K,t=new K){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new K){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new K){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},gu=class extends El{constructor(e=new W,t=new W,n=new W){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new W){let n=this.v0,r=this.v1,i=this.v2;return t.set(uu(e,n.x,r.x,i.x),uu(e,n.y,r.y,i.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_u=class extends El{constructor(e=new K,t=new K,n=new K){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new K){let n=this.v0,r=this.v1,i=this.v2;return t.set(uu(e,n.x,r.x,i.x),uu(e,n.y,r.y,i.y),uu(e,n.z,r.z,i.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},vu=class extends El{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new W){let n=this.points,r=(n.length-1)*e,i=Math.floor(r),a=r-i,o=n[i===0?i:i-1],s=n[i],c=n[i>n.length-2?n.length-1:i+1],l=n[i>n.length-3?n.length-1:i+2];return t.set(lu(a,o.x,s.x,c.x,l.x),lu(a,o.y,s.y,c.y,l.y)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new W().fromArray(n))}return this}},yu=Object.freeze({__proto__:null,ArcCurve:t,CatmullRomCurve3:cu,CubicBezierCurve:fu,CubicBezierCurve3:pu,EllipseCurve:eu,LineCurve:mu,LineCurve3:hu,QuadraticBezierCurve:gu,QuadraticBezierCurve3:_u,SplineCurve:vu}),bu=class extends El{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new yu[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new yu[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},xu=class extends bu{constructor(e){super(),this.type=`Path`,this.currentPoint=new W,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new mu(this.currentPoint.clone(),new W(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new gu(this.currentPoint.clone(),new W(e,t),new W(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new fu(this.currentPoint.clone(),new W(e,t),new W(n,r),new W(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new vu([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new eu(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Su=class extends xu{constructor(e){super(e),this.uuid=rn(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new xu().fromJSON(n))}return this}};function Cu(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=wu(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=function(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=wu(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(cd(o))}i.sort(id);for(let e=0;e<i.length;e++)n=ad(i[e],n);return n}(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return Eu(a,o,n,s,c,l,0),o}function wu(e,t,n,r,i){let a;if(i===function(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=yd(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=yd(i/r|0,e[i],e[i+1],a);return a&&pd(a,a.next)&&(bd(a),a=a.next),a}function Tu(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(pd(n,n.next)||fd(n.prev,n,n.next)===0)){if(bd(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function Eu(e,t,n,r,i,a,o){if(!e)return;!o&&a&&function(e,t,n,r){let i=e;do i.z===0&&(i.z=sd(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,function(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}(i)}(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?td(e,r,i,a):ed(e))t.push(c.i,e.i,l.i),bd(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=nd(Tu(e),t),Eu(e,t,n,r,i,a,2)):o===2&&rd(e,t,n,r,i,a):Eu(Tu(e),t,n,r,i,a,1);break}}}function ed(e){let t=e.prev,n=e.next;if(fd(t,e,n)>=0)return!1;let r=t.x,i=e.x,a=n.x,o=t.y,s=e.y,c=n.y,l=Math.min(r,i,a),u=Math.min(o,s,c),d=Math.max(r,i,a),f=Math.max(o,s,c),p=n.next;for(;p!==t;){if(p.x>=l&&p.x<=d&&p.y>=u&&p.y<=f&&ud(r,o,i,s,a,c,p.x,p.y)&&fd(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function td(e,t,n,r){let i=e.prev,a=e.next;if(fd(i,e,a)>=0)return!1;let o=i.x,s=e.x,c=a.x,l=i.y,u=e.y,d=a.y,f=Math.min(o,s,c),p=Math.min(l,u,d),m=Math.max(o,s,c),h=Math.max(l,u,d),g=sd(f,p,t,n,r),_=sd(m,h,t,n,r),v=e.prevZ,y=e.nextZ;for(;v&&v.z>=g&&y&&y.z<=_;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&ud(o,l,s,u,c,d,v.x,v.y)&&fd(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&ud(o,l,s,u,c,d,y.x,y.y)&&fd(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=g;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&ud(o,l,s,u,c,d,v.x,v.y)&&fd(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&ud(o,l,s,u,c,d,y.x,y.y)&&fd(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function nd(e,t){let n=e;do{let r=n.prev,i=n.next.next;!pd(r,i)&&md(r,n,n.next,i)&&_d(r,i)&&_d(i,r)&&(t.push(r.i,n.i,i.i),bd(n),bd(n.next),n=e=i),n=n.next}while(n!==e);return Tu(n)}function rd(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&dd(o,e)){let s=vd(o,e);o=Tu(o,o.next),s=Tu(s,s.next),Eu(o,t,n,r,i,a,0),Eu(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function id(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function ad(e,t){let n=function(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(pd(e,n))return n;do{if(pd(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&ld(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);_d(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&od(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}(e,t);if(!n)return t;let r=vd(n,e);return Tu(r,r.next),Tu(n,n.next)}function od(e,t){return fd(e.prev,e,t.prev)<0&&fd(t.next,e,e.next)<0}function sd(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function cd(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function ld(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function ud(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&ld(e,t,n,r,i,a,o,s)}function dd(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!function(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&md(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}(e,t)&&(_d(e,t)&&_d(t,e)&&function(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}(e,t)&&(fd(e.prev,e,t.prev)||fd(e,t.prev,t))||pd(e,t)&&fd(e.prev,e,e.next)>0&&fd(t.prev,t,t.next)>0)}function fd(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function pd(e,t){return e.x===t.x&&e.y===t.y}function md(e,t,n,r){let i=gd(fd(e,t,n)),a=gd(fd(e,t,r)),o=gd(fd(n,r,e)),s=gd(fd(n,r,t));return!!(i!==a&&o!==s||i===0&&hd(e,n,t)||a===0&&hd(e,r,t)||o===0&&hd(n,e,r)||s===0&&hd(n,t,r))}function hd(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function gd(e){return e>0?1:e<0?-1:0}function _d(e,t){return fd(e.prev,e,e.next)<0?fd(e,t,e.next)>=0&&fd(e,e.prev,t)>=0:fd(e,t,e.prev)<0||fd(e,e.next,t)<0}function vd(e,t){let n=xd(e.i,e.x,e.y),r=xd(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function yd(e,t,n,r){let i=xd(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function bd(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function xd(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var Sd=class{static triangulate(e,t,n=2){return Cu(e,t,n)}},Cd=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];wd(e),Td(n,e);let a=e.length;t.forEach(wd);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,Td(n,t[e]);let o=Sd.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function wd(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function Td(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var Ed=class e extends fo{constructor(e=new Su([new W(.5,.5),new W(-.5,.5),new W(-.5,-.5),new W(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new X(r,3)),this.setAttribute(`uv`,new X(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?ef:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new K,b=new K,x=new K}l||(f=d=u=p=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;Cd.isClockWise(C)||(C=C.reverse());for(let e=0,t=w.length;e<t;e++){let t=w[e];Cd.isClockWise(t)&&(w[e]=t.reverse())}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function ee(e,t,n){return t||V(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let O=C.length;function k(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new W(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new W(r/a,i/a)}let A=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),A[e]=k(D[e],D[n],D[r]);let te=[],j,M=A.concat();for(let e=0,t=E;e<t;e++){let t=w[e];j=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),j[e]=k(t[e],t[r],t[i]);te.push(j),M=M.concat(j)}let N;if(p===0)N=Cd.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=ee(D[t],A[t],a);re(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];j=te[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=ee(n[e],j[e],a);re(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}N=Cd.triangulateShape(e,t)}let ne=N.length,P=d+f;for(let e=0;e<O;e++){let t=l?ee(C[e],M[e],P):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),re(x.x,x.y,x.z)):re(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<O;t++){let n=l?ee(C[t],M[t],P):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),re(x.x,x.y,x.z)):re(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=ee(D[e],A[e],r);re(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];j=te[e];for(let e=0,i=t.length;e<i;e++){let i=ee(t[e],j[e],r);_?re(i.x,i.y+g[s-1].y,g[s-1].x+n):re(i.x,i.y,c+n)}}}(function(){let e=r.length/3;if(l){let e=0,t=O*e;for(let e=0;e<ne;e++){let n=N[e];I(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=O*e;for(let e=0;e<ne;e++){let n=N[e];I(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<ne;e++){let t=N[e];I(t[2],t[1],t[0])}for(let e=0;e<ne;e++){let t=N[e];I(t[0]+O*s,t[1]+O*s,t[2]+O*s)}}n.addGroup(e,r.length/3-e,0)})(),function(){let e=r.length/3,t=0;F(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];F(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}();function F(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=O*e,a=O*(e+1);ie(t+r+n,t+i+n,t+i+a,t+r+a)}}}function re(e,t,n){a.push(e),a.push(t),a.push(n)}function I(e,t,i){ae(e),ae(t),ae(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);oe(o[0]),oe(o[1]),oe(o[2])}function ie(e,t,i,a){ae(e),ae(t),ae(a),ae(t),ae(i),ae(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);oe(s[0]),oe(s[1]),oe(s[3]),oe(s[1]),oe(s[2]),oe(s[3])}function ae(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function oe(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new yu[i.type]().fromJSON(i)),new e(r,t.options)}},ef={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new W(a,o),new W(s,c),new W(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new W(o,1-c),new W(l,1-d),new W(f,1-m),new W(h,1-_)]:[new W(s,1-c),new W(u,1-d),new W(p,1-m),new W(g,1-_)]}},tf=class e extends Tl{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},nf=class e extends fo{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new X(p,3)),this.setAttribute(`normal`,new X(m,3)),this.setAttribute(`uv`,new X(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},rf=class e extends fo{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new K,p=new W;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r+n+1,a=r+n+2,s=r+1;o.push(r,i,s),o.push(i,a,s)}}this.setIndex(o),this.setAttribute(`position`,new X(s,3)),this.setAttribute(`normal`,new X(c,3)),this.setAttribute(`uv`,new X(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},af=class e extends fo{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new K,d=new K,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new X(p,3)),this.setAttribute(`normal`,new X(m,3)),this.setAttribute(`uv`,new X(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},of=class e extends fo{constructor(e=new _u(new K(-1,-1,0),new K(-1,1,0),new K(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new K,s=new K,c=new W,l=new K,u=[],d=[],f=[],p=[];(function(){for(let e=0;e<t;e++)m(e);m(i===!1?t:0),function(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}(),function(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}()})(),this.setIndex(p),this.setAttribute(`position`,new X(u,3)),this.setAttribute(`normal`,new X(d,3)),this.setAttribute(`uv`,new X(f,2));function m(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new yu[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function sf(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(lf(i))i.isRenderTargetTexture?(B(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(lf(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function r(e){let t={};for(let n=0;n<e.length;n++){let r=sf(e[n]);for(let e in r)t[e]=r[e]}return t}function lf(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function uf(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:gn.workingColorSpace}var df={clone:sf,merge:r},ff=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,pf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,mf=class extends So{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ff,this.fragmentShader=pf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=sf(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new Y().setHex(r.value);break;case`v2`:this.uniforms[n].value=new W().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new K().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new er().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new q().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new J().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},hf=class extends mf{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},gf=class extends So{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new Y(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Y(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new W(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},_f=class extends gf{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new W(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Y(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Y(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Y(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return H(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Ct(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Ct(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},vf=class extends So{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=dt,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},yf=class extends So{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function bf(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function xf(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}function Sf(e){let t=e.length,n=Array(t);for(let e=0;e!==t;++e)n[e]=e;return n.sort(function(t,n){return e[t]-e[n]}),n}function Cf(e,t,n){let r=e.length,i=new e.constructor(r);for(let a=0,o=0;o!==r;++a){let r=n[a]*t;for(let n=0;n!==t;++n)i[o++]=e[r+n]}return i}var wf=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},Tf=class extends wf{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ct,endingEnd:ct}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case lt:i=e,o=2*t-n;break;case ut:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case lt:a=e,s=2*n-t;break;case ut:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Ef=class extends wf{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},ep=class extends wf{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},tp=class extends wf{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=ip(n,t,g,y,r);i[p]=np(x,o,_,b,m)}return i}};function np(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function rp(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function ip(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=np(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=rp(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var ap=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=bf(t,this.TimeBufferType),this.values=bf(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:bf(e.times,Array),values:bf(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),xf(e.settings)&&(n.settings={inTangents:bf(e.settings.inTangents,Array),outTangents:bf(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ep(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ef(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Tf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new tp(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case at:t=this.InterpolantFactoryMethodDiscrete;break;case ot:t=this.InterpolantFactoryMethodLinear;break;case st:t=this.InterpolantFactoryMethodSmooth;break;case L:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return B(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return at;case this.InterpolantFactoryMethodLinear:return ot;case this.InterpolantFactoryMethodSmooth:return st;case this.InterpolantFactoryMethodBezier:return L}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;xf(this.settings)&&(op(this.settings.inTangents,e),op(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;xf(this.settings)&&(sp(this.settings.inTangents,e),sp(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(V(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(V(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){V(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){V(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){V(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===st,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,xf(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function op(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function sp(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}ap.prototype.ValueTypeName=``,ap.prototype.TimeBufferType=Float32Array,ap.prototype.ValueBufferType=Float32Array,ap.prototype.DefaultInterpolation=ot;var cp=class extends ap{constructor(e,t,n){super(e,t,n)}};cp.prototype.ValueTypeName=`bool`,cp.prototype.ValueBufferType=Array,cp.prototype.DefaultInterpolation=at,cp.prototype.InterpolantFactoryMethodLinear=void 0,cp.prototype.InterpolantFactoryMethodSmooth=void 0;var lp=class extends ap{constructor(e,t,n,r){super(e,t,n,r)}};lp.prototype.ValueTypeName=`color`;var up=class extends ap{constructor(e,t,n,r){super(e,t,n,r)}};up.prototype.ValueTypeName=`number`;var dp=class extends wf{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)G.slerpFlat(i,0,a,c-o,a,c,s);return i}},fp=class extends ap{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new dp(this.times,this.values,this.getValueSize(),e)}};fp.prototype.ValueTypeName=`quaternion`,fp.prototype.InterpolantFactoryMethodSmooth=void 0;var pp=class extends ap{constructor(e,t,n){super(e,t,n)}};pp.prototype.ValueTypeName=`string`,pp.prototype.ValueBufferType=Array,pp.prototype.DefaultInterpolation=at,pp.prototype.InterpolantFactoryMethodLinear=void 0,pp.prototype.InterpolantFactoryMethodSmooth=void 0;var mp=class extends ap{constructor(e,t,n,r){super(e,t,n,r)}};mp.prototype.ValueTypeName=`vector`;var hp=class{constructor(e=``,t=-1,n=[],r=R){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=rn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let e=0,i=n.length;e!==i;++e)t.push(gp(n[e]).scale(r));let i=new this(e.name,e.duration,t,e.blendMode);return i.uuid=e.uuid,i.userData=JSON.parse(e.userData||`{}`),i}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let e=0,r=n.length;e!==r;++e)t.push(ap.toJSON(n[e]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let i=t.length,a=[];for(let e=0;e<i;e++){let o=[],s=[];o.push((e+i-1)%i,e,(e+1)%i),s.push(0,1,0);let c=Sf(o);o=Cf(o,1,c),s=Cf(s,1,c),!r&&o[0]===0&&(o.push(i),s.push(s[0])),a.push(new up(`.morphTargetInfluences[`+t[e].name+`]`,o,s).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;Array.isArray(e)||(n=e.geometry&&e.geometry.animations||e.animations);for(let e=0;e<n.length;e++)if(n[e].name===t)return n[e];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},i=/^([\w-]*?)([\d]+)$/;for(let t=0,n=e.length;t<n;t++){let n=e[t],a=n.name.match(i);if(a&&a.length>1){let e=a[1],t=r[e];t||(r[e]=t=[]),t.push(n)}}let a=[];for(let e in r)a.push(this.CreateFromMorphTargetSequence(e,r[e],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let e=this.tracks[n];t=Math.max(t,e.times[e.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e&&=this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function gp(e){if(e.type===void 0)throw Error(`THREE.KeyframeTrack: track type undefined, can not parse`);let t=function(e){switch(e.toLowerCase()){case`scalar`:case`double`:case`float`:case`number`:case`integer`:return up;case`vector`:case`vector2`:case`vector3`:case`vector4`:return mp;case`color`:return lp;case`quaternion`:return fp;case`bool`:case`boolean`:return cp;case`string`:return pp}throw Error(`THREE.KeyframeTrack: Unsupported typeName: `+e)}(e.type),n;if(e.times===void 0){let t=[],n=[];(function(e,t,n,r){let i=1,a=e[0];for(;a!==void 0&&a[r]===void 0;)a=e[i++];if(a===void 0)return;let o=a[r];if(o!==void 0){if(Array.isArray(o))do(o=a[r])!==void 0&&(t.push(a.time),n.push(...o)),a=e[i++];while(a!==void 0);else if(o.toArray!==void 0)do(o=a[r])!==void 0&&(t.push(a.time),o.toArray(n,n.length)),a=e[i++];while(a!==void 0);else do(o=a[r])!==void 0&&(t.push(a.time),n.push(o)),a=e[i++];while(a!==void 0)}})(e.keys,t,n,`value`),e.times=t,e.values=n}return n=t.parse===void 0?new t(e.name,e.times,e.values,e.interpolation):t.parse(e),xf(e.settings)&&(n.settings={inTangents:bf(e.settings.inTangents,Float32Array),outTangents:bf(e.settings.outTangents,Float32Array)}),n}var _p={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(vp(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!vp(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function vp(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var yp=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},bp=class{constructor(e){this.manager=e===void 0?yp:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};bp.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var xp={},Sp=class extends Error{constructor(e,t){super(e),this.response=t}},Cp=class extends bp{constructor(e){super(e),this.mimeType=``,this.responseType=``,this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=_p.get(`file:${e}`);if(i!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(i),this.manager.itemEnd(e)},0);return}if(xp[e]!==void 0){xp[e].push({onLoad:t,onProgress:n,onError:r});return}xp[e]=[],xp[e].push({onLoad:t,onProgress:n,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?`include`:`same-origin`,priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,s=this.responseType;fetch(a).then(t=>{if(t.status===200||t.status===0){if(t.status===0&&B(`FileLoader: HTTP Status 0 received.`),typeof ReadableStream>`u`||t.body===void 0||t.body.getReader===void 0)return t;let n=xp[e],r=t.body.getReader(),i=t.headers.get(`X-File-Size`)||t.headers.get(`Content-Length`),a=i?parseInt(i):0,o=a!==0,s=0,c=new ReadableStream({start(e){t();function t(){r.read().then(({done:r,value:i})=>{if(r)e.close();else{s+=i.byteLength;let r=new ProgressEvent(`progress`,{lengthComputable:o,loaded:s,total:a});for(let e=0,t=n.length;e<t;e++){let t=n[e];t.onProgress&&t.onProgress(r)}e.enqueue(i),t()}},t=>{e.error(t)})}}});return new Response(c)}throw new Sp(`fetch for "${t.url}" responded with ${t.status}: ${t.statusText}`,t)}).then(e=>{switch(s){case`arraybuffer`:return e.arrayBuffer();case`blob`:return e.blob();case`document`:return e.text().then(e=>new DOMParser().parseFromString(e,o));case`json`:return e.json();default:if(o===``)return e.text();{let t=/charset="?([^;"\s]*)"?/i.exec(o),n=t&&t[1]?t[1].toLowerCase():void 0,r=new TextDecoder(n);return e.arrayBuffer().then(e=>r.decode(e))}}}).then(t=>{_p.add(`file:${e}`,t);let n=xp[e];delete xp[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onLoad&&r.onLoad(t)}}).catch(t=>{let n=xp[e];if(n===void 0)throw this.manager.itemError(e),t;delete xp[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onError&&r.onError(t)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},wp=new WeakMap,Tp=class extends bp{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=_p.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=wp.get(a);e===void 0&&(e=[],wp.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=yt(`img`);function s(){l(),t&&t(this);let n=wp.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}wp.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),_p.remove(`image:${e}`);let n=wp.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}wp.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),_p.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},Ep=class extends bp{constructor(e){super(e)}load(e,t,n,r){let i=this,a=new ic,o=new Cp(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setResponseType(`arraybuffer`),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(i.withCredentials),o.load(e,function(e){let n;try{n=i.parse(e)}catch(e){r===void 0?V(e):r(e);return}i._applyTexData(a,n),t&&t(a,n)},n,r),a}createDataTexture(e){let t=new ic;return this._applyTexData(t,this.parse(e)),t}_applyTexData(e,t){t.image===void 0?t.data!==void 0&&(e.image.width=t.width,e.image.height=t.height,e.image.data=t.data):e.image=t.image,e.wrapS=t.wrapS===void 0?nu:t.wrapS,e.wrapT=t.wrapT===void 0?nu:t.wrapT,e.magFilter=t.magFilter===void 0?s:t.magFilter,e.minFilter=t.minFilter===void 0?s:t.minFilter,e.anisotropy=t.anisotropy===void 0?1:t.anisotropy,t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.mipmaps!==void 0&&(e.mipmaps=t.mipmaps,e.minFilter=l),t.mipmapCount===1&&(e.minFilter=s),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),e.needsUpdate=!0}},em=class extends bp{constructor(e){super(e)}load(e,t,n,r){let i=new En,a=new Tp(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},tm=class extends oi{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new Y(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},nm=new J,rm=new K,im=new K,am=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new W(512,512),this.mapType=u,this.map=null,this.mapPass=null,this.matrix=new J,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new bc,this._frameExtents=new W(1,1),this._viewportCount=1,this._viewports=[new er(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;rm.setFromMatrixPosition(e.matrixWorld),t.position.copy(rm),im.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(im),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){nm.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(nm,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(nm)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},om=new K,sm=new G,cm=new K,lm=class extends oi{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new J,this.projectionMatrix=new J,this.projectionMatrixInverse=new J,this.coordinateSystem=vt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(om,sm,cm),cm.x===1&&cm.y===1&&cm.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(om,sm,cm.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(om,sm,cm),cm.x===1&&cm.y===1&&cm.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(om,sm,cm.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},um=new K,dm=new W,fm=new W,pm=class extends lm{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=nn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(tn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return nn*2*Math.atan(Math.tan(tn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){um.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(um.x,um.y).multiplyScalar(-e/um.z),um.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(um.x,um.y).multiplyScalar(-e/um.z)}getViewSize(e,t){return this.getViewBounds(e,dm,fm),t.subVectors(fm,dm)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(tn*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},mm=class extends am{constructor(){super(new pm(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=nn*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},hm=class extends tm{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(oi.DEFAULT_UP),this.updateMatrix(),this.target=new oi,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new mm}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},gm=class extends am{constructor(){super(new pm(90,1,.5,500)),this.isPointLightShadow=!0}},_m=class extends tm{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new gm}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},vm=class extends lm{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ym=class extends am{constructor(){super(new vm(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},bm=class extends tm{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(oi.DEFAULT_UP),this.updateMatrix(),this.target=new oi,this.shadow=new ym}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},xm=class{static extractUrlBase(e){let t=e.lastIndexOf(`/`);return t===-1?`./`:e.slice(0,t+1)}static resolveURL(e,t){return typeof e!=`string`||e===``?``:(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,`$1`)),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Sm=new WeakMap,Cm=class extends bp{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>`u`&&B(`ImageBitmapLoader: createImageBitmap() not supported.`),typeof fetch>`u`&&B(`ImageBitmapLoader: fetch() not supported.`),this.options={premultiplyAlpha:`none`},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=_p.get(`image-bitmap:${e}`);if(a!==void 0){if(i.manager.itemStart(e),a.then){a.then(n=>{Sm.has(a)===!0?(r&&r(Sm.get(a)),i.manager.itemError(e)):t&&t(n),i.manager.itemEnd(e)});return}setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!==`anonymous`?`include`:`same-origin`,o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let s=fetch(e,o).then(function(e){return e.blob()}).then(function(e){return createImageBitmap(e,Object.assign({},i.options,{colorSpaceConversion:`none`}))}).then(function(n){return _p.add(`image-bitmap:${e}`,n),t&&t(n),i.manager.itemEnd(e),n}).catch(function(t){r&&r(t),Sm.set(s,t),_p.remove(`image-bitmap:${e}`),i.manager.itemError(e),i.manager.itemEnd(e)});_p.add(`image-bitmap:${e}`,s),i.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},wm=-90,Tm=1,Em=class extends oi{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new pm(wm,Tm,e,t);r.layers=this.layers,this.add(r);let i=new pm(wm,Tm,e,t);i.layers=this.layers,this.add(i);let a=new pm(wm,Tm,e,t);a.layers=this.layers,this.add(a);let o=new pm(wm,Tm,e,t);o.layers=this.layers,this.add(o);let s=new pm(wm,Tm,e,t);s.layers=this.layers,this.add(s);let c=new pm(wm,Tm,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},eh=class extends pm{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},th=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=nh.bind(this),e.addEventListener(`visibilitychange`,this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener(`visibilitychange`,this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e===void 0?performance.now():e)-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function nh(){this._document.hidden===!1&&this.reset()}var rh=RegExp(`[\\[\\]\\.:\\/]`,`g`),ih=`[^\\[\\]\\.:\\/]`,ah=`((?:WC+[\\/:])*)`.replace(`WC`,ih),oh=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,ih),sh=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,ih),ch=RegExp(`^`+ah+`([^\\[\\]:\\/]+)?`+oh+sh+`$`),lh=[`material`,`materials`,`bones`,`map`],uh=[`__proto__`,`constructor`,`prototype`],dh=class{constructor(e,t,n){let r=n||fh.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},fh=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(rh,``)}static parseTrackName(e){let t=ch.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);lh.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){B(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(uh.includes(r)||uh.includes(n.objectIndex)||uh.includes(i)||uh.includes(a)){V(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){V(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){V(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){V(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){V(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){V(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){V(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){V(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){V(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){V(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){V(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){V(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};fh.Composite=dh,fh.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},fh.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},fh.prototype.GetterByBindingType=[fh.prototype._getValue_direct,fh.prototype._getValue_array,fh.prototype._getValue_arrayElement,fh.prototype._getValue_toArray],fh.prototype.SetterByBindingTypeAndVersioning=[[fh.prototype._setValue_direct,fh.prototype._setValue_direct_setNeedsUpdate,fh.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[fh.prototype._setValue_array,fh.prototype._setValue_array_setNeedsUpdate,fh.prototype._setValue_array_setMatrixWorldNeedsUpdate],[fh.prototype._setValue_arrayElement,fh.prototype._setValue_arrayElement_setNeedsUpdate,fh.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[fh.prototype._setValue_fromArray,fh.prototype._setValue_fromArray_setNeedsUpdate,fh.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ph=new J,mh=class{constructor(e,t,n=0,r=1/0){this.ray=new es(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new hr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):V(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return ph.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ph),this}intersectObject(e,t=!0,n=[]){return gh(e,this,n,t),n.sort(hh),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)gh(e[r],this,n,t);return n.sort(hh),n}};function hh(e,t){return e.distance-t.distance}function gh(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)gh(r[e],t,n,!0)}}(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});var _h=new K,vh=new K,yh=new K,bh=new K,xh=new K,Sh=new K,Ch=new K,wh=class{constructor(e=new K,t=new K){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){_h.subVectors(e,this.start),vh.subVectors(this.end,this.start);let n=vh.dot(vh);if(n===0)return 0;let r=vh.dot(_h)/n;return t&&(r=H(r,0,1)),r}closestPointToPoint(e,t,n){let r=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(r).add(this.start)}distanceSqToLine3(e,t=Sh,n=Ch){let r=1e-8*1e-8,i,a,o=this.start,s=e.start,c=this.end,l=e.end;yh.subVectors(c,o),bh.subVectors(l,s),xh.subVectors(o,s);let u=yh.dot(yh),d=bh.dot(bh),f=bh.dot(xh);if(u<=r&&d<=r)return t.copy(o),n.copy(s),t.distanceToSquared(n);if(u<=r)i=0,a=f/d,a=H(a,0,1);else{let e=yh.dot(xh);if(d<=r)a=0,i=H(-e/u,0,1);else{let t=yh.dot(bh),n=u*d-t*t;i=n===0?0:H((t*f-e*d)/n,0,1),(a=(t*i+f)/d)<0?(a=0,i=H(-e/u,0,1)):a>1&&(a=1,i=H((t-e)/u,0,1))}}return t.copy(o).addScaledVector(yh,i),n.copy(s).addScaledVector(bh,a),t.distanceToSquared(n)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}},Th=function(){let e=new ArrayBuffer(4),t=new Float32Array(e),n=new Uint32Array(e),r=new Uint32Array(512),i=new Uint32Array(512);for(let e=0;e<256;++e){let t=e-127;t<-27?(r[e]=0,r[e|256]=32768,i[e]=24,i[e|256]=24):t<-14?(r[e]=1024>>-t-14,r[e|256]=1024>>-t-14|32768,i[e]=-t-1,i[e|256]=-t-1):t<=15?(r[e]=t+15<<10,r[e|256]=t+15<<10|32768,i[e]=13,i[e|256]=13):t<128?(r[e]=31744,r[e|256]=64512,i[e]=24,i[e|256]=24):(r[e]=31744,r[e|256]=64512,i[e]=13,i[e|256]=13)}let a=new Uint32Array(2048),o=new Uint32Array(64),s=new Uint32Array(64);for(let e=1;e<1024;++e){let t=e<<13,n=0;for(;!(t&8388608);)t<<=1,n-=8388608;t&=-8388609,n+=947912704,a[e]=t|n}for(let e=1024;e<2048;++e)a[e]=939524096+(e-1024<<13);for(let e=1;e<31;++e)o[e]=e<<23;o[31]=0x47800000,o[32]=0x80000000;for(let e=33;e<63;++e)o[e]=0x80000000+(e-32<<23);o[63]=0xc7800000;for(let e=1;e<64;++e)e!==32&&(s[e]=1024);return{floatView:t,uint32View:n,baseTable:r,shiftTable:i,mantissaTable:a,exponentTable:o,offsetTable:s}}(),Q=class{static toHalfFloat(e){return function(e){Math.abs(e)>65504&&B(`DataUtils.toHalfFloat(): Value out of range.`),e=H(e,-65504,65504),Th.floatView[0]=e;let t=Th.uint32View[0],n=t>>23&511;return Th.baseTable[n]+((t&8388607)>>Th.shiftTable[n])}(e)}static fromHalfFloat(e){return function(e){let t=e>>10;return Th.uint32View[0]=Th.mantissaTable[Th.offsetTable[t]+(e&1023)]+Th.exponentTable[t],Th.floatView[0]}(e)}};function Eh(e,t,n,r){let i=function(e){switch(e){case u:case d:return{byteLength:1,components:1};case p:case f:case _:return{byteLength:2,components:1};case v:case y:return{byteLength:2,components:4};case h:case m:case g:return{byteLength:4,components:1};case x:case S:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case C:return e*t;case ee:case O:return e*t/i.components*i.byteLength;case k:case A:return e*t*2/i.components*i.byteLength;case w:return e*t*3/i.components*i.byteLength;case T:case te:return e*t*4/i.components*i.byteLength;case j:case M:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case N:case ne:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case F:case I:return Math.max(e,16)*Math.max(t,8)/4;case P:case re:return Math.max(e,8)*Math.max(t,8)/2;case ie:case ae:case se:case ce:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case oe:case le:case ue:case de:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case fe:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case pe:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case me:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case he:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case ge:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case _e:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case ve:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case ye:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case be:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case xe:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Se:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Ce:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case we:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Te:case Ee:case et:return Math.ceil(e/4)*Math.ceil(t/4)*16;case tt:case nt:return Math.ceil(e/4)*Math.ceil(t/4)*8;case rt:case it:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?B(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function eg(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function tg(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var ng={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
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
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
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
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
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
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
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
}`},rg=class extends nr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new _l(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Sl(5,5,5),i=new mf({name:`CubemapFromEquirect`,uniforms:sf(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new Z(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=s),new Em(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},ig=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Em(1,10,null),this._boxMesh=new Z(new Sl(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=cg(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=sg(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=cg(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=sg(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ag(e,t,n){return new rg(e,{minFilter:l,generateMipmaps:t,type:_,colorSpace:z,depthBuffer:n})}function og(e,t,n){return new mf({name:e,uniforms:t,vertexShader:ng.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function sg(e){return og(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function cg(e){return og(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var lg=256,ug=256,dg=512,fg=class{constructor(e){this._cubeMapGenerator=new ig(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(sn(6/i),16),lg),o=Math.min(2*a,ug),c=2/o,l=2/a,u=Math.max(Math.sqrt(Math.max(i*i-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=ag(a,!1,!1),n.texture.minFilter=s);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=og(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`));let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(d.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(sn(n),ug),dg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ag(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},$={common:{diffuse:{value:new Y(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new q},alphaMap:{value:null},alphaMapTransform:{value:new q},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new q}},envmap:{envMap:{value:null},envMapRotation:{value:new q},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new q}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new q}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new q},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new q},normalScale:{value:new W(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new q},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new q}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new q}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new q}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Y(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Y(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new q},alphaTest:{value:0},uvTransform:{value:new q}},sprite:{diffuse:{value:new Y(0xffffff)},opacity:{value:1},center:{value:new W(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new q},alphaMap:{value:null},alphaMapTransform:{value:new q},alphaTest:{value:0}}},pg={basic:{uniforms:r([$.common,$.specularmap,$.envmap,$.aomap,$.lightmap,$.fog]),vertexShader:ng.meshbasic_vert,fragmentShader:ng.meshbasic_frag},lambert:{uniforms:r([$.common,$.specularmap,$.envmap,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.fog,$.lights,{emissive:{value:new Y(0)},envMapIntensity:{value:1}}]),vertexShader:ng.meshlambert_vert,fragmentShader:ng.meshlambert_frag},phong:{uniforms:r([$.common,$.specularmap,$.envmap,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.fog,$.lights,{emissive:{value:new Y(0)},specular:{value:new Y(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ng.meshphong_vert,fragmentShader:ng.meshphong_frag},standard:{uniforms:r([$.common,$.envmap,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.roughnessmap,$.metalnessmap,$.fog,$.lights,{emissive:{value:new Y(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ng.meshphysical_vert,fragmentShader:ng.meshphysical_frag},toon:{uniforms:r([$.common,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.gradientmap,$.fog,$.lights,{emissive:{value:new Y(0)}}]),vertexShader:ng.meshtoon_vert,fragmentShader:ng.meshtoon_frag},matcap:{uniforms:r([$.common,$.bumpmap,$.normalmap,$.displacementmap,$.fog,{matcap:{value:null}}]),vertexShader:ng.meshmatcap_vert,fragmentShader:ng.meshmatcap_frag},points:{uniforms:r([$.points,$.fog]),vertexShader:ng.points_vert,fragmentShader:ng.points_frag},dashed:{uniforms:r([$.common,$.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ng.linedashed_vert,fragmentShader:ng.linedashed_frag},depth:{uniforms:r([$.common,$.displacementmap]),vertexShader:ng.depth_vert,fragmentShader:ng.depth_frag},normal:{uniforms:r([$.common,$.bumpmap,$.normalmap,$.displacementmap,{opacity:{value:1}}]),vertexShader:ng.meshnormal_vert,fragmentShader:ng.meshnormal_frag},sprite:{uniforms:r([$.sprite,$.fog]),vertexShader:ng.sprite_vert,fragmentShader:ng.sprite_frag},background:{uniforms:{uvTransform:{value:new q},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ng.background_vert,fragmentShader:ng.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new q}},vertexShader:ng.backgroundCube_vert,fragmentShader:ng.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ng.cube_vert,fragmentShader:ng.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ng.equirect_vert,fragmentShader:ng.equirect_frag},distance:{uniforms:r([$.common,$.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ng.distance_vert,fragmentShader:ng.distance_frag},shadow:{uniforms:r([$.lights,$.fog,{color:{value:new Y(0)},opacity:{value:1}}]),vertexShader:ng.shadow_vert,fragmentShader:ng.shadow_frag}};pg.physical={uniforms:r([pg.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new q},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new q},clearcoatNormalScale:{value:new W(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new q},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new q},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new q},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new q},sheen:{value:0},sheenColor:{value:new Y(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new q},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new q},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new q},transmissionSamplerSize:{value:new W},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new q},attenuationDistance:{value:0},attenuationColor:{value:new Y(0)},specularColor:{value:new Y(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new q},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new q},anisotropyVector:{value:new W},anisotropyMap:{value:null},anisotropyMapTransform:{value:new q}}]),vertexShader:ng.meshphysical_vert,fragmentShader:ng.meshphysical_frag};var mg={r:0,b:0,g:0},hg=new J,gg=new q;gg.set(-1,0,0,0,1,0,0,0,1);function _g(e,t,n,r,i,a){let o=new Y(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new fg(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(mg,uf(e)),n.buffers.color.setClear(mg.r,mg.g,mg.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new Z(new Sl(1,1,1),new mf({name:`BackgroundCubeMaterial`,uniforms:sf(pg.backgroundCube.uniforms),vertexShader:pg.backgroundCube.vertexShader,fragmentShader:pg.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(hg.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(gg),l.material.toneMapped=gn.getTransfer(i.colorSpace)!==mt,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new Z(new nf(2,2),new mf({name:`BackgroundMaterial`,uniforms:sf(pg.background.uniforms),vertexShader:pg.background.vertexShader,fragmentShader:pg.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=gn.getTransfer(i.colorSpace)!==mt,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function vg(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function yg(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function bg(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(B(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&B(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&B(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function xg(e){let t=this,n=null,r=0,i=!1,a=!1,o=new bo,s=new q,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var Sg=256,Cg=3,wg=20,Tg=256,Eg=16,e_=3,t_=new K,n_=new Y,r_=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ig(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=t_}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(n_));let h=new Em(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Sg,sn(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?Sg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=ag(e,!1,!1),n=Math.log2(e)-Cg;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ag(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=og(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Tg}u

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
	`),this._integrationMaterial=og(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Eg}},`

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
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/Eg);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-e_)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(Tg*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=og(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${wg}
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
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function i_(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new r_(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new r_(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new rg(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function a_(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Ct(`WebGLRenderer: `+e+` extension not supported.`),t}}}function o_(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?wa:Ca)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function s_(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function c_(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:V(`WebGLInfo: Unknown draw mode:`,r)}}}}function l_(e,t,n){let r=new WeakMap,i=new er;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),_=new rr(h,p,m,u);_.type=g,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}d={count:u,texture:_,size:new W(p,m)},r.set(o,d),o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function u_(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var d_={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function f_(e,t,n,r,i,a){let o=new nr(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new fo;u.setAttribute(`position`,new X([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new X([0,2,0,0,2,0],2));let d=new hf({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Z(u,d),p=new vm(-1,1,1,-1,0,1),m=null,h=null,g=!1,v,y=null,x=[],S=!1,C=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new nr(t,n,{type:_,depthBuffer:!1,stencilBuffer:!1}),c=new nr(t,n,{type:_,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new yl(t,n),a===!0&&(l.format=D,l.type=b)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&x.length===0)return!1;if(y=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e){e.toneMapping=v,g=!0;let t=performance.now(),n=(t-C)/1e3;C=t;let r=o,i=s;for(let t=0;t<x.length;t++){let a=x[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},gn.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=d_[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(y),e.render(f,p),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var p_=new En,m_=new yl(1,1),h_=new bl(1),g_=new rr,__=new ir,v_=new _l,y_=[],b_=[],x_=new Float32Array(16),S_=new Float32Array(9),C_=new Float32Array(4);function w_(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=y_[i];if(a===void 0&&(a=new Float32Array(i),y_[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function T_(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function E_(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function e1(e,t){let n=b_[t];n===void 0&&(n=new Int32Array(t),b_[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function t1(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function n1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(T_(n,t))return;e.uniform2fv(this.addr,t),E_(n,t)}}function r1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(T_(n,t))return;e.uniform3fv(this.addr,t),E_(n,t)}}function i1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(T_(n,t))return;e.uniform4fv(this.addr,t),E_(n,t)}}function a1(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(T_(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),E_(n,t)}else{if(T_(n,r))return;C_.set(r),e.uniformMatrix2fv(this.addr,!1,C_),E_(n,r)}}function o1(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(T_(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),E_(n,t)}else{if(T_(n,r))return;S_.set(r),e.uniformMatrix3fv(this.addr,!1,S_),E_(n,r)}}function s1(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(T_(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),E_(n,t)}else{if(T_(n,r))return;x_.set(r),e.uniformMatrix4fv(this.addr,!1,x_),E_(n,r)}}function c1(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function l1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(T_(n,t))return;e.uniform2iv(this.addr,t),E_(n,t)}}function u1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(T_(n,t))return;e.uniform3iv(this.addr,t),E_(n,t)}}function d1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(T_(n,t))return;e.uniform4iv(this.addr,t),E_(n,t)}}function f1(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function p1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(T_(n,t))return;e.uniform2uiv(this.addr,t),E_(n,t)}}function m1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(T_(n,t))return;e.uniform3uiv(this.addr,t),E_(n,t)}}function h1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(T_(n,t))return;e.uniform4uiv(this.addr,t),E_(n,t)}}function g1(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function _1(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?g1(m_):p_,n.setTexture2D(t||a,i)}function v1(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||__,i)}function y1(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?g1(h_):v_,n.setTextureCube(t||a,i)}function b1(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||g_,i)}function x1(e,t){e.uniform1fv(this.addr,t)}function S1(e,t){let n=w_(t,this.size,2);e.uniform2fv(this.addr,n)}function C1(e,t){let n=w_(t,this.size,3);e.uniform3fv(this.addr,n)}function w1(e,t){let n=w_(t,this.size,4);e.uniform4fv(this.addr,n)}function T1(e,t){let n=w_(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function E1(e,t){let n=w_(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function e0(e,t){let n=w_(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function t0(e,t){e.uniform1iv(this.addr,t)}function n0(e,t){e.uniform2iv(this.addr,t)}function r0(e,t){e.uniform3iv(this.addr,t)}function i0(e,t){e.uniform4iv(this.addr,t)}function a0(e,t){e.uniform1uiv(this.addr,t)}function o0(e,t){e.uniform2uiv(this.addr,t)}function s0(e,t){e.uniform3uiv(this.addr,t)}function c0(e,t){e.uniform4uiv(this.addr,t)}function l0(e,t,n){let r=this.cache,i=t.length,a=e1(n,i),o;T_(r,a)||(e.uniform1iv(this.addr,a),E_(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?g1(m_):p_;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function u0(e,t,n){let r=this.cache,i=t.length,a=e1(n,i);T_(r,a)||(e.uniform1iv(this.addr,a),E_(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||__,a[e])}function d0(e,t,n){let r=this.cache,i=t.length,a=e1(n,i),o;T_(r,a)||(e.uniform1iv(this.addr,a),E_(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?g1(h_):v_;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function f0(e,t,n){let r=this.cache,i=t.length,a=e1(n,i);T_(r,a)||(e.uniform1iv(this.addr,a),E_(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||g_,a[e])}var p0=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return t1;case 35664:return n1;case 35665:return r1;case 35666:return i1;case 35674:return a1;case 35675:return o1;case 35676:return s1;case 5124:case 35670:return c1;case 35667:case 35671:return l1;case 35668:case 35672:return u1;case 35669:case 35673:return d1;case 5125:return f1;case 36294:return p1;case 36295:return m1;case 36296:return h1;case 35678:case 36198:case 36298:case 36306:case 35682:return _1;case 35679:case 36299:case 36307:return v1;case 35680:case 36300:case 36308:case 36293:return y1;case 36289:case 36303:case 36311:case 36292:return b1}}(t.type)}},m0=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return x1;case 35664:return S1;case 35665:return C1;case 35666:return w1;case 35674:return T1;case 35675:return E1;case 35676:return e0;case 5124:case 35670:return t0;case 35667:case 35671:return n0;case 35668:case 35672:return r0;case 35669:case 35673:return i0;case 5125:return a0;case 36294:return o0;case 36295:return s0;case 36296:return c0;case 35678:case 36198:case 36298:case 36306:case 35682:return l0;case 35679:case 36299:case 36307:return u0;case 35680:case 36300:case 36308:case 36293:return d0;case 36289:case 36303:case 36311:case 36292:return f0}}(t.type)}},h0=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},g0=/(\w+)(\])?(\[|\.)?/g;function _0(e,t){e.seq.push(t),e.map[t.id]=t}function v0(e,t,n){let r=e.name,i=r.length;for(g0.lastIndex=0;;){let a=g0.exec(r),o=g0.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){_0(n,l===void 0?new p0(s,e,t):new m0(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new h0(s),_0(n,e)),n=e}}}var y0=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);v0(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function b0(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var x0=37297,S0=0,C0=new q;function w0(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var T0={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},E0=new K;function ev(e){return e!==``}function tv(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function nv(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var rv=/^[ \t]*#include +<([\w\d./]+)>/gm;function iv(e){return e.replace(rv,av)}function av(e,t){let n=ng[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return iv(n)}var ov=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function sv(e){return e.replace(ov,cv)}function cv(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function lv(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var uv={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},dv={302:`ENVMAP_MODE_REFRACTION`},fv={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function pv(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return uv[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:dv[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:fv[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(ev).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(ev).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(ev).join(`
`)).length>0&&(g+=`
`)):(h=[lv(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(ev).join(`
`),g=[lv(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:ng.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=T0[t];return n===void 0?(B(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,ng.colorspace_pars_fragment,function(e,t){let n=function(e){gn._getMatrix(C0,gn.workingColorSpace,e);let t=`mat3( ${C0.elements.map(e=>e.toFixed(4))} )`;switch(gn.getTransfer(e)){case pt:return[t,`LinearTransferOETF`];case mt:return[t,`sRGBTransferOETF`];default:return B(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(gn.getLuminanceCoefficients(E0),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${E0.x.toFixed(4)}, ${E0.y.toFixed(4)}, ${E0.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(ev).join(`
`)),o=iv(o),o=tv(o,n),o=nv(o,n),s=iv(s),s=tv(s,n),s=nv(s,n),o=sv(o),s=sv(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=b0(i,i.VERTEX_SHADER,v),x=b0(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=w0(i,b,`vertex`),n=w0(i,x,`fragment`);V(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):B(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new y0(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,x0)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=S0++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var mv=0,hv=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new gv(e),t.set(e,n)),n}},gv=class{constructor(e){this.id=mv++,this.code=e,this.usedTimes=0}};function _v(e,t,n,r,i,a){let o=new hr,s=new hv,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&B(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,ee,O,k;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=pg[S];D=e.vertexShader,ee=e.fragmentShader}else{D=i.vertexShader,ee=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),te=e.state.buffers.depth.getReversed(),j=m.isInstancedMesh===!0,M=m.isBatchedMesh===!0,N=!!i.map,ne=!!i.matcap,P=!!x,F=P&&x.isPMREMTexture===!0,re=!!i.aoMap,I=!!i.lightMap,ie=!!i.bumpMap&&i.wireframe===!1,ae=!!i.normalMap,oe=!!i.displacementMap,se=!!i.emissiveMap,ce=!!i.metalnessMap,le=!!i.roughnessMap,ue=i.anisotropy>0,de=i.clearcoat>0,fe=i.diffuseRoughness>0,pe=i.dispersion>0,me=i.retroreflectivity>0,he=i.iridescence>0,ge=i.sheen>0,_e=i.transmission>0,ve=ue&&!!i.anisotropyMap,ye=de&&!!i.clearcoatMap,be=de&&!!i.clearcoatNormalMap,xe=de&&!!i.clearcoatRoughnessMap,Se=fe&&!!i.diffuseRoughnessMap,Ce=he&&!!i.iridescenceMap,we=he&&!!i.iridescenceThicknessMap,Te=ge&&!!i.sheenColorMap,Ee=ge&&!!i.sheenRoughnessMap,et=!!i.specularMap,tt=!!i.specularColorMap,nt=!!i.specularIntensityMap,rt=_e&&!!i.transmissionMap,it=_e&&!!i.thicknessMap,at=!!i.gradientMap,ot=!!i.alphaMap,st=i.alphaTest>0,L=!!i.alphaHash,ct=!!i.extensions,lt=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(lt=e.toneMapping);let ut=F?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,R={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:ee,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:M,batchingColor:M&&m._colorsTexture!==null,instancing:j,instancingColor:j&&m.instanceColor!==null,instancingMorph:j&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:gn.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:N,matcap:ne,envMap:P,envMapMode:P&&x.mapping,envMapPMREM:F,envMapMaxLod:F?ut.length-1:null,envMapSize:F?ut[0].width:null,aoMap:re,lightMap:I,bumpMap:ie,normalMap:ae,displacementMap:oe,emissiveMap:se,normalMapObjectSpace:ae&&i.normalMapType===1,normalMapTangentSpace:ae&&i.normalMapType===0,packedNormalMap:ae&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:ce,roughnessMap:le,anisotropy:ue,anisotropyMap:ve,clearcoat:de,clearcoatMap:ye,clearcoatNormalMap:be,clearcoatRoughnessMap:xe,diffuseRoughness:fe,diffuseRoughnessMap:Se,dispersion:pe,retroreflection:me,iridescence:he,iridescenceMap:Ce,iridescenceThicknessMap:we,sheen:ge,sheenColorMap:Te,sheenRoughnessMap:Ee,specularMap:et,specularColorMap:tt,specularIntensityMap:nt,transmission:_e,transmissionMap:rt,thicknessMap:it,gradientMap:at,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:ot,alphaTest:st,alphaHash:L,combine:i.combine,mapUv:N&&p(i.map.channel),aoMapUv:re&&p(i.aoMap.channel),lightMapUv:I&&p(i.lightMap.channel),bumpMapUv:ie&&p(i.bumpMap.channel),normalMapUv:ae&&p(i.normalMap.channel),displacementMapUv:oe&&p(i.displacementMap.channel),emissiveMapUv:se&&p(i.emissiveMap.channel),metalnessMapUv:ce&&p(i.metalnessMap.channel),roughnessMapUv:le&&p(i.roughnessMap.channel),anisotropyMapUv:ve&&p(i.anisotropyMap.channel),clearcoatMapUv:ye&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:be&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xe&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Se&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Ce&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:we&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Ee&&p(i.sheenRoughnessMap.channel),specularMapUv:et&&p(i.specularMap.channel),specularColorMapUv:tt&&p(i.specularColorMap.channel),specularIntensityMapUv:nt&&p(i.specularIntensityMap.channel),transmissionMapUv:rt&&p(i.transmissionMap.channel),thicknessMapUv:it&&p(i.thicknessMap.channel),alphaMapUv:ot&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(ae||ue),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(N||ot),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&ae===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:te,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:lt,decodeVideoTexture:N&&i.map.isVideoTexture===!0&&gn.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:se&&i.emissiveMap.isVideoTexture===!0&&gn.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:ct&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(ct&&i.extensions.multiDraw===!0||M)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return R.vertexUv1s=c.has(1),R.vertexUv2s=c.has(2),R.vertexUv3s=c.has(3),c.clear(),R},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=pg[t];n=df.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new pv(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function vv(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function yv(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function bv(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function xv(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||yv),r.length>1&&r.sort(t||bv),i.length>1&&i.sort(t||bv)}}}function Sv(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new xv,e.set(t,[i])):n>=r.length?(i=new xv,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function Cv(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new K,color:new Y};break;case`SpotLight`:n={position:new K,direction:new K,color:new Y,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new K,color:new Y,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new K,skyColor:new Y,groundColor:new Y};break;case`RectAreaLight`:n={color:new Y,position:new K,halfWidth:new K,halfHeight:new K}}return e[t.id]=n,n}}}var wv=0;function Tv(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Ev(e){let t=new Cv,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new W};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new W,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new K,a=new J,o=new J;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(Tv);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=$.LTC_FLOAT_1,r.rectAreaLTC2=$.LTC_FLOAT_2):(r.rectAreaLTC1=$.LTC_HALF_1,r.rectAreaLTC2=$.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=wv++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function ey(e){let t=new Ev(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function ty(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new ey(e),t.set(n,[a])):r>=i.length?(a=new ey(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var ny=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ry=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,iy=[new K(1,0,0),new K(-1,0,0),new K(0,1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1)],ay=[new K(0,-1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1),new K(0,-1,0),new K(0,-1,0)],oy=new J,sy=new K,cy=new K;function ly(e,t,n){let r=new bc,a=new W,o=new W,c=new er,l=new vf,u=new yf,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},m=new mf({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new W},radius:{value:4}},vertexShader:ny,fragmentShader:ry}),v=m.clone();v.defines.HORIZONTAL_PASS=1;let y=new fo;y.setAttribute(`position`,new Sa(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Z(y,m),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(B(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.state;m.setBlending(0),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let v=S!==this.type;v&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){B(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;a.copy(p.mapSize);let y=p.getFrameExtents();a.multiply(y),o.copy(p.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(o.x=Math.floor(f/y.x),a.x=o.x*y.x,p.mapSize.x=o.x),a.y>f&&(o.y=Math.floor(f/y.y),a.y=o.y*y.y,p.mapSize.y=o.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||v===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){B(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new nr(a.x,a.y,{format:k,type:_,minFilter:s,magFilter:s,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new yl(a.x,a.y,g),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=E,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=i,p.map.depthTexture.magFilter=i}else d.isPointLight?(p.map=new rg(a.x),p.map.depthTexture=new bl(a.x,h)):(p.map=new nr(a.x,a.y),p.map.depthTexture=new yl(a.x,a.y,h)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=E,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=s,p.map.depthTexture.magFilter=s):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=i,p.map.depthTexture.magFilter=i);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==a.x||p.map.height!==a.y)&&p.map.setSize(a.x,a.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:l.layers;for(let t=0;t<x;t++){let i=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),sy.setFromMatrixPosition(d.matrixWorld),e.position.copy(sy),cy.copy(e.position),cy.add(iy[t]),e.up.copy(ay[t]),e.lookAt(cy),e.updateMatrixWorld(),n.makeTranslation(-sy.x,-sy.y,-sy.z),oy.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(oy,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);c.set(o.x*n.x,o.y*n.y,o.x*n.z,o.y*n.w),m.viewport(c)}r=p.getFrustum(t),T(n,l,i,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let i=t.update(b);m.defines.VSM_SAMPLES!==n.blurSamples&&(m.defines.VSM_SAMPLES=n.blurSamples,v.defines.VSM_SAMPLES=n.blurSamples,m.needsUpdate=!0,v.needsUpdate=!0),n.mapPass===null?n.mapPass=new nr(a.x,a.y,{format:k,type:_}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),m.uniforms.shadow_pass.value=n.map.depthTexture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,m,b,null),v.uniforms.shadow_pass.value=n.mapPass.texture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,v,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function T(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)T(l[e],i,a,o,s,c)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function uy(e,t){let n=new function(){let t=!1,n=new er,r=null,i=new er(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ie(e.DEPTH_TEST):ae(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=wt[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ie(e.STENCIL_TEST):ae(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new Y(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,ee=null,O=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,A=0,te=e.getParameter(e.VERSION);te.indexOf(`WebGL`)===-1?te.indexOf(`OpenGL ES`)!==-1&&(A=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),k=A>=2):(A=parseFloat(/^WebGL (\d)/.exec(te)[1]),k=A>=1);let j=null,M={},N=e.getParameter(e.SCISSOR_BOX),ne=e.getParameter(e.VIEWPORT),P=new er().fromArray(N),F=new er().fromArray(ne);function re(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let I={};I[e.TEXTURE_2D]=re(e.TEXTURE_2D,e.TEXTURE_2D,1),I[e.TEXTURE_CUBE_MAP]=re(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),I[e.TEXTURE_2D_ARRAY]=re(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),I[e.TEXTURE_3D]=re(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ie(e.DEPTH_TEST),r.setFunc(3),le(!1),ue(1),ie(e.CULL_FACE),ce(0);function ie(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function ae(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let oe={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};oe[103]=e.MIN,oe[104]=e.MAX;let se={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ce(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(ae(e.BLEND),p=!1);else if(p===!1&&(ie(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:V(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:V(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:V(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:V(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(oe[n],oe[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(se[r],se[i],se[o],se[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function le(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function ue(t){t===0?ae(e.CULL_FACE):(ie(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function de(t,n,i){t?(ie(e.POLYGON_OFFSET_FILL),(D!==n||ee!==i)&&(D=n,ee=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):ae(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ie,disable:ae,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:ce,setMaterial:function(t,a){t.side===2?ae(e.CULL_FACE):ie(e.CULL_FACE);let o=t.side===1;a&&(o=!o),le(o),t.blending===1&&t.transparent===!1?ce(0):ce(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),de(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ie(e.SAMPLE_ALPHA_TO_COVERAGE):ae(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:le,setCullFace:ue,setLineWidth:function(t){t!==E&&(k&&e.lineWidth(t),E=t)},setPolygonOffset:de,setScissorTest:function(t){t?ie(e.SCISSOR_TEST):ae(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+O-1),j!==t&&(e.activeTexture(t),j=t)},bindTexture:function(t,n,r){r===void 0&&(r=j===null?e.TEXTURE0+O-1:j);let i=M[r];i===void 0&&(i={type:void 0,texture:void 0},M[r]=i),(i.type!==t||i.texture!==n)&&(j!==r&&(e.activeTexture(r),j=r),e.bindTexture(t,n||I[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=M[j];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},scissor:function(t){P.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),P.copy(t))},viewport:function(t){F.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),F.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},j=null,M={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new Y(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,ee=null,P.set(0,0,e.canvas.width,e.canvas.height),F.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function dy(e,t,n,r,u,d,f){let p=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,m=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),h=new W,g=new WeakMap,_=new Set,v,y=new WeakMap,b=new Set,x=new FinalizationRegistry(e=>b.delete(e)),S=!1;try{S=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function C(e,t){return S?new OffscreenCanvas(e,t):yt(`canvas`)}function w(e,t,n){let r=1,i=be(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);v===void 0&&(v=C(n,a));let o=t?C(n,a):v;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),B(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&B(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function T(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function E(t){e.generateMipmap(t)}function ee(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function O(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];B(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||B(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?pt:gn.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function k(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,B(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function A(e,t){return T(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function te(e){let t=new WeakRef(e);r.get(e).__ref=t,b.add(t),x.register(e,t,t)}function j(e){let t=r.get(e).__ref;t!==void 0&&(b.delete(t),x.unregister(t))}function M(e){ne(e.target)}function N(e){P(e.target)}function ne(e){e.removeEventListener(`dispose`,M),j(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=y.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&F(e),Object.keys(i).length===0&&y.delete(n)}r.remove(e)}(e),e.isVideoTexture&&g.delete(e),e.isHTMLTexture&&_.delete(e)}function P(t){t.removeEventListener(`dispose`,N),j(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&ne(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),f.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function F(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=y.get(i);delete a[n.__cacheKey],f.memory.textures--}let re=0;function I(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=f.render.frame;g.get(e)!==t&&(g.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)B(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)B(`WebGLRenderer: Texture marked for update but image is incomplete`);else{de(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function ie(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?function(t,i,a){if(i.image.length!==6)return;let o=le(t,i),s=i.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+a);let c=r.get(s);if(s.version!==c.__version||o===!0){n.activeTexture(e.TEXTURE0+a);let t=gn.getPrimaries(gn.workingColorSpace),r=i.colorSpace===``?null:gn.getPrimaries(i.colorSpace),l=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,l);let f=i.isCompressedTexture||i.image[0].isCompressedTexture,p=i.image[0]&&i.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=w(i.image[e],!0,u.maxCubemapSize):m[e]=p?i.image[e].image:i.image[e],m[e]=ye(i,m[e]);let h=m[0],g=d.convert(i.format,i.colorSpace),_=d.convert(i.type),v=O(i.internalFormat,g,_,i.normalized,i.colorSpace),y=i.isVideoTexture!==!0,b=c.__version===void 0||o===!0,x=s.dataReady,S=A(i,h),C;if(ce(e.TEXTURE_CUBE_MAP,i),i.isDepthTexture){if(v=k(i.format===D,i.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=m[t].mipmaps;for(let r=0;r<C.length;r++){let a=C[r];i.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,_,a.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,g,_,a.data):g===null?B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,a.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,a.data)}}}else{if(C=i.mipmaps,y&&b){C.length>0&&S++;let t=be(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<C.length;r++){let i=C[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<C.length;r++){let i=C[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}T(i)&&i.mipmapsAutoUpdate===!0&&E(e.TEXTURE_CUBE_MAP),c.__version=s.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let ae={[tu]:e.REPEAT,[nu]:e.CLAMP_TO_EDGE,[cf]:e.MIRRORED_REPEAT},oe={[i]:e.NEAREST,[a]:e.NEAREST_MIPMAP_NEAREST,[o]:e.NEAREST_MIPMAP_LINEAR,[s]:e.LINEAR,[c]:e.LINEAR_MIPMAP_NEAREST,[l]:e.LINEAR_MIPMAP_LINEAR},se={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ce(n,o){let s=o.magFilter,c=o.minFilter;if(o.type===1015&&o.format!==1026&&o.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((s!==1003||c!==1003&&c!==1004)&&Ct(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),s=i,c=c!==1003&&c!==1006&&o.mipmaps.length>0?a:i),e.texParameteri(n,e.TEXTURE_WRAP_S,ae[o.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ae[o.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ae[o.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,oe[s]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,oe[c]),o.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,se[o.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(o.magFilter===1003||o.minFilter!==1005&&o.minFilter!==1008||o.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(o.anisotropy>1||r.get(o).__currentAnisotropy){let i=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,i.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(o.anisotropy,u.getMaxAnisotropy())),r.get(o).__currentAnisotropy=o.anisotropy}}}function le(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,M),te(n));let i=n.source,a=y.get(i);a===void 0&&(a={},y.set(i,a));let o=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},f.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&F(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function ue(e,t,n){return Math.floor(Math.floor(e/n)/t)}function de(t,i,a){let o=e.TEXTURE_2D;(i.isDataArrayTexture||i.isCompressedArrayTexture)&&(o=e.TEXTURE_2D_ARRAY),i.isData3DTexture&&(o=e.TEXTURE_3D);let s=le(t,i),c=i.source;n.bindTexture(o,t.__webglTexture,e.TEXTURE0+a);let l=r.get(c);if(c.version!==l.__version||s===!0){if(n.activeTexture(e.TEXTURE0+a),!(typeof ImageBitmap<`u`&&i.image instanceof ImageBitmap)){let t=gn.getPrimaries(gn.workingColorSpace),r=i.colorSpace===``?null:gn.getPrimaries(i.colorSpace),a=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,a)}n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment);let r=w(i.image,!1,u.maxTextureSize);r=ye(i,r);let f=d.convert(i.format,i.colorSpace),p=d.convert(i.type),m=O(i.internalFormat,f,p,i.normalized,i.colorSpace,i.isVideoTexture);ce(o,i);let h,g=i.mipmaps,v=i.isVideoTexture!==!0,y=l.__version===void 0||s===!0,b=c.dataReady,x=A(i,r);if(i.isDepthTexture)m=k(i.format===D,i.type),y&&(v?n.texStorage2D(e.TEXTURE_2D,1,m,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,null));else if(i.isDataTexture){if(g.length>0){v&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data);i.generateMipmaps=!1}else v?(y&&n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height),b&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ue(n.start,r.width,4),c=ue(t.start,r.width,4);n.start<=i+1&&a===c&&ue(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(i,r,f,p)):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,r.data)}else if(i.isCompressedTexture){if(i.isCompressedArrayTexture){v&&y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,g[0].width,g[0].height,r.depth);for(let t=0,a=g.length;t<a;t++)if(h=g[t],i.format!==1023){if(f!==null){if(v){if(b){if(i.layerUpdates.size>0){let r=Eh(h.width,h.height,i.format,i.type);for(let a of i.layerUpdates){let i=h.data.subarray(a*r/h.data.BYTES_PER_ELEMENT,(a+1)*r/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,a,h.width,h.height,1,f,i)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,h.data,0,0)}else B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else v?b&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,f,p,h.data);i.layerUpdates.size>0&&i.clearLayerUpdates()}else{v&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],i.format===1023?v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data):f===null?B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):v?b&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(i.isDataArrayTexture){if(v){if(y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,r.width,r.height,r.depth),b){if(i.layerUpdates.size>0){let t=Eh(r.width,r.height,i.format,i.type);for(let a of i.layerUpdates){let i=r.data.subarray(a*t/r.data.BYTES_PER_ELEMENT,(a+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,r.width,r.height,1,f,p,i)}i.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,r.width,r.height,r.depth,0,f,p,r.data)}else if(i.isData3DTexture)v?(y&&n.texStorage3D(e.TEXTURE_3D,x,m,r.width,r.height,r.depth),b&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)):n.texImage3D(e.TEXTURE_3D,0,m,r.width,r.height,r.depth,0,f,p,r.data);else if(i.isFramebufferTexture){if(y){if(v)n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<x;r++)n.texImage2D(e.TEXTURE_2D,r,m,t,i,0,f,p,null),t>>=1,i>>=1}}}else if(i.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let a=e.canvas,o;if(a.getAttribute(`content`)!==`drawable`&&a.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==a){a.appendChild(r),_.add(i),a.onpaint=e=>{let t=e.changedElements;for(let e of _)t.includes(e.image)&&(e.needsUpdate=!0)},a.requestPaint();return}try{o=a.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;a.requestPaint();return}let s=Math.ceil(o.width),c=Math.ceil(o.height);if(s===0||c===0)return;(y||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(v&&y){let t=be(g[0]);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}for(let t=0,r=g.length;t<r;t++)h=g[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,f,p,h):n.texImage2D(e.TEXTURE_2D,t,m,f,p,h);i.generateMipmaps=!1}else if(v){if(y){let t=be(r);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}b&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,f,p,r)}else n.texImage2D(e.TEXTURE_2D,0,m,f,p,r);T(i)&&i.mipmapsAutoUpdate===!0&&E(o),l.__version=c.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}function fe(t,i,a,o,s,c){let l=d.convert(a.format,a.colorSpace),u=d.convert(a.type),f=O(a.internalFormat,l,u,a.normalized,a.colorSpace),m=r.get(i),h=r.get(a);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>c),r=Math.max(1,i.height>>c);s===e.TEXTURE_3D||s===e.TEXTURE_2D_ARRAY?n.texImage3D(s,c,f,t,r,i.depth,0,l,u,null):n.texImage2D(s,c,f,t,r,0,l,u,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),ve(i)?p.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,o,s,h.__webglTexture,0,_e(i)):(s===e.TEXTURE_2D||s>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&s<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,o,s,h.__webglTexture,c),n.bindFramebuffer(e.FRAMEBUFFER,null)}function pe(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=k(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ve(n)?p.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,_e(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,_e(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=d.convert(a.format,a.colorSpace),s=d.convert(a.type),c=O(a.internalFormat,o,s,a.normalized,a.colorSpace);ve(n)?p.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,_e(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,_e(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function me(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);s.__renderTarget=i;let c=o?i.depthTexture.image[0]:i.depthTexture.image;s.__webglTexture&&c.width===i.width&&c.height===i.height||(c.width=i.width,c.height=i.height,i.depthTexture.needsUpdate=!0),o?ie(i.depthTexture,0):I(i.depthTexture,0);let l=s.__webglTexture,u=_e(i),d=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,f=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)ve(i)?p.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,f,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,f,d,l,0);else if(i.depthTexture.format===1027)ve(i)?p.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,f,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,f,d,l,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function he(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)me(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?me(i.__webglFramebuffer[0],t,0):me(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),pe(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),pe(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let ge=[];function _e(e){return Math.min(u.maxSamples,e.samples)}function ve(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function ye(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(gn.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&B(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):V(`WebGLTextures: Unsupported texture color space:`,n)),t}function be(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(h.width=e.naturalWidth||e.width,h.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(h.width=e.displayWidth,h.height=e.displayHeight):(h.width=e.width,h.height=e.height),h}this.allocateTextureUnit=function(){let e=re;return e>=u.maxTextures&&B(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+u.maxTextures),re+=1,e},this.resetTextureUnits=function(){re=0},this.getTextureUnits=function(){return re},this.setTextureUnits=function(e){re=e},this.setTexture2D=I,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?de(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?de(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=ie,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&fe(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&he(t)},this.setupRenderTarget=function(t){let i=t.texture,a=r.get(t),o=r.get(i);t.addEventListener(`dispose`,N),te(t);let s=t.textures,c=t.isWebGLCubeRenderTarget===!0,l=s.length>1;if(l||(o.__webglTexture===void 0&&(o.__webglTexture=e.createTexture()),o.__version=i.version,f.memory.textures++),c){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)a.__webglFramebuffer[t][n]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(l)for(let t=0,n=s.length;t<n;t++){let n=r.get(s[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),f.memory.textures++)}if(t.samples>0&&ve(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<s.length;n++){let r=s[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=d.convert(r.format,r.colorSpace),o=d.convert(r.type),c=O(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),l=_e(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),pe(a.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(c){n.bindTexture(e.TEXTURE_CUBE_MAP,o.__webglTexture),ce(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)fe(a.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else fe(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);T(i)?E(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(l){for(let i=0,o=s.length;i<o;i++){let o=s[i],c=r.get(o),l=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(l=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(l,c.__webglTexture),ce(l,o),fe(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+i,l,0),T(o)&&E(l)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,o.__webglTexture),ce(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)fe(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else fe(a.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);T(i)?E(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&he(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(T(a)&&a.mipmapsAutoUpdate===!0){let t=ee(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),E(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(ve(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=r.get(t),u=i.length>1;if(u)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),u){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),m===!0&&(ge.length=0,ge.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&ge.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ge))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),u)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&m){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=he,this.setupFrameBufferTexture=fe,this.useMultisampledRTT=ve,this.dispose=function(){for(let e of b){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?P(t):ne(t))}b.clear(),_.clear()}}function fy(e,t){return{convert:function(n,r=``){let i,a=gn.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var py=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,my=`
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

}`,hy=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new xl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new mf({vertexShader:py,fragmentShader:my,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Z(new nf(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},gy=class extends Tt{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,d=null,f=null,p=null,m=null,g=typeof XRWebGLBinding<`u`,_=new hy,v={},y=t.getContextAttributes(),x=null,S=null,C=[],w=[],ee=new W,O=null,k=null,A=new pm;A.viewport=new er;let te=new pm;te.viewport=new er;let j=[A,te],M=new eh,N=null,ne=null;function P(e){let t=w.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function F(){r.removeEventListener(`select`,P),r.removeEventListener(`selectstart`,P),r.removeEventListener(`selectend`,P),r.removeEventListener(`squeeze`,P),r.removeEventListener(`squeezestart`,P),r.removeEventListener(`squeezeend`,P),r.removeEventListener(`end`,F),r.removeEventListener(`inputsourceschange`,re);for(let e=0;e<C.length;e++){let t=w[e];t!==null&&(w[e]=null,C[e].disconnect(t))}N=null,ne=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,ae.stop(),n.isPresenting=!1,e.setPixelRatio(O),e.setSize(ee.width,ee.height,!1),k!==null){let e=k.camera;e.fov=k.fov,e.zoom=k.zoom,e.updateProjectionMatrix(),k=null}n.dispatchEvent({type:`sessionend`})}function re(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=w.indexOf(n);r>=0&&(w[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=w.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=w.length){w.push(n),r=e;break}else if(w[e]===null){w[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function I(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new li,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new li,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new li,C[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&B(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&B(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,P),r.addEventListener(`selectstart`,P),r.addEventListener(`selectend`,P),r.addEventListener(`squeeze`,P),r.addEventListener(`squeezestart`,P),r.addEventListener(`squeezeend`,P),r.addEventListener(`end`,F),r.addEventListener(`inputsourceschange`,re),y.xrCompatible!==!0&&await t.makeXRCompatible(),O=e.getPixelRatio(),e.getSize(ee),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;y.depth&&(o=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=y.stencil?D:E,a=y.stencil?b:h);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new nr(f.textureWidth,f.textureHeight,{format:T,type:u,depthTexture:new yl(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new nr(p.framebufferWidth,p.framebufferHeight,{format:T,type:u,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ae.setContext(r),ae.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),M.near=te.near=A.near=t,M.far=te.far=A.far=n,(N!==M.near||ne!==M.far)&&(r.updateRenderState({depthNear:M.near,depthFar:M.far}),N=M.near,ne=M.far),M.layers.mask=e.layers.mask|6,A.layers.mask=M.layers.mask&-5,te.layers.mask=M.layers.mask&-3;let i=e.parent,a=M.cameras;I(M,i);for(let e=0;e<a.length;e++)I(a[e],i);M.projectionMatrix.copy(A.projectionMatrix),M.projectionMatrixInverse.copy(A.projectionMatrixInverse),k===null&&e.isPerspectiveCamera&&(k={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=nn*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,M,i)},this.getCamera=function(){return M},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)},this.getCameraTexture=function(e){return v[e]};let ie=null,ae=new eg;ae.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),m=i,l!==null){let t=l.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==M.cameras.length&&(M.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=j[n];o===void 0&&(o=new pm,o.layers.enable(n),o.viewport=new er,j[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(M.matrix.copy(o.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),i===!0&&M.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new xl,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=w[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ie&&ie(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}),this.setAnimationLoop=function(e){ie=e},this.dispose=function(){}}},_y=new J,vy=new q;vy.set(-1,0,0,0,1,0,0,0,1);function yy(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(_y.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(vy),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,uf(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function by(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?B(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):B(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var xy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Sy=null,Cy=class{constructor(e={}){let{canvas:t=function(){let e=yt(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:d=!1,powerPreference:f=`default`,failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:g=!1,outputBufferType:x=u}=e;this.isWebGLRenderer=!0;let S;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);S=n.getContextAttributes().alpha}else S=a;let C=x,w=new Set([te,A,O]),T=new Set([u,h,p,b,v,y]),E=new Uint32Array(4),D=new Int32Array(4),ee={textures:[],min:[],max:[],resolution:[],intensity:[]},j=null,M=null,N=[],ne=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let F=this,re=!1,I=null,ie=null,ae=null,oe=null;this._outputColorSpace=ft;let se=0,ce=0,le=null,ue=-1,de=null,fe=new er,pe=new er,me=null,he=new Y(0),ge=0,_e=t.width,ve=t.height,ye=1,be=null,xe=null,Se=new er(0,0,_e,ve),Ce=new er(0,0,_e,ve),we=!1,Te=new bc,Ee=new Sc,et=!1,tt=!1,nt=new J,rt=new K,it=new er,at={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ot=!1;function st(){return le===null?ye:1}let L=n;function ct(e,n){return t.getContext(e,n)}let lt,ut,R,dt,z,pt,mt,ht,gt,_t,bt,St,Ct,wt,Tt,Et,en,tn,nn,rn,H,an,on;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:d,powerPreference:f,failIfMajorPerformanceCaveat:m};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,ln,!1),t.addEventListener(`webglcontextrestored`,un,!1),t.addEventListener(`webglcontextcreationerror`,U,!1),L===null){let t=`webgl2`;if((L=ct(t,e))===null)throw ct(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}sn()}catch(e){throw t.removeEventListener(`webglcontextlost`,ln,!1),t.removeEventListener(`webglcontextrestored`,un,!1),t.removeEventListener(`webglcontextcreationerror`,U,!1),V(`WebGLRenderer: `+e.message),e}function sn(){lt=new a_(L),lt.init(),H=new fy(L,lt),ut=new bg(L,lt,e,H),R=new uy(L,lt),ut.reversedDepthBuffer&&g&&R.buffers.depth.setReversed(!0),ie=L.createFramebuffer(),ae=L.createFramebuffer(),oe=L.createFramebuffer(),dt=new c_(L),z=new vv,pt=new dy(L,lt,R,z,ut,H,dt),mt=new i_(F),ht=new tg(L),an=new vg(L,ht),gt=new o_(L,ht,dt,an),_t=new u_(L,gt,ht,an,dt),tn=new l_(L,ut,pt),Tt=new xg(z),bt=new _v(F,mt,lt,ut,an,Tt),St=new yy(F,z),Ct=new Sv,wt=new ty(lt),en=new _g(F,mt,R,_t,S,c),Et=new ly(F,_t,ut),on=new by(L,dt,ut,R),nn=new yg(L,lt,dt),rn=new s_(L,lt,dt),dt.programs=bt.programs,F.capabilities=ut,F.extensions=lt,F.properties=z,F.renderLists=Ct,F.shadowMap=Et,F.state=R,F.info=dt}C!==1009&&(P=new f_(C,t.width,t.height,o,r,i));let cn=new gy(F,L);function ln(e){e.preventDefault(),xt(`WebGLRenderer: Context Lost.`),re=!0}function un(){xt(`WebGLRenderer: Context Restored.`),re=!1;let e=dt.autoReset,t=Et.enabled,n=Et.autoUpdate,r=Et.needsUpdate,i=Et.type;sn(),dt.autoReset=e,Et.enabled=t,Et.autoUpdate=n,Et.needsUpdate=r,Et.type=i}function U(e){V(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function W(e){let t=e.target;t.removeEventListener(`dispose`,W),function(e){(function(e){let t=z.get(e).programs;t!==void 0&&(t.forEach(function(e){bt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&bt.releaseShaderCache(e)})(e),z.remove(e)}(t)}function G(e,t,n,r){I!==null&&e.isNodeMaterial&&I.setObject(r,e),et===!0&&Tt.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,xn(e,t,r),e.side=0,e.needsUpdate=!0,xn(e,t,r),e.side=2):xn(e,t,r)}this.xr=cn,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let e=lt.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=lt.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ye},this.setPixelRatio=function(e){e!==void 0&&e!==ye&&(ye=e,this.setSize(_e,ve,!1))},this.getSize=function(e){return e.set(_e,ve)},this.setSize=function(e,n,r=!0){cn.isPresenting?B(`WebGLRenderer: Can't change size while VR device is presenting.`):(_e=e,ve=n,t.width=Math.floor(e*ye),t.height=Math.floor(n*ye),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(_e*ye,ve*ye).floor()},this.setDrawingBufferSize=function(e,n,r){_e=e,ve=n,ye=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(C===1009)V(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){B(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}P.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(fe)},this.getViewport=function(e){return e.copy(Se)},this.setViewport=function(e,t,n,r){e.isVector4?Se.set(e.x,e.y,e.z,e.w):Se.set(e,t,n,r),R.viewport(fe.copy(Se).multiplyScalar(st()).round())},this.getScissor=function(e){return e.copy(Ce)},this.setScissor=function(e,t,n,r){e.isVector4?Ce.set(e.x,e.y,e.z,e.w):Ce.set(e,t,n,r),R.scissor(pe.copy(Ce).multiplyScalar(st()).round())},this.getScissorTest=function(){return we},this.setScissorTest=function(e){R.setScissorTest(we=e)},this.setOpaqueSort=function(e){be=e},this.setTransparentSort=function(e){xe=e},this.getClearColor=function(e){return e.copy(en.getClearColor())},this.setClearColor=function(){en.setClearColor(...arguments)},this.getClearAlpha=function(){return en.getClearAlpha()},this.setClearAlpha=function(){en.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(le!==null){let t=le.texture.format;e=w.has(t)}if(e){let e=le.texture.type,t=T.has(e),n=en.getClearColor(),r=en.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(E[0]=i,E[1]=a,E[2]=o,E[3]=r,L.clearBufferuiv(L.COLOR,0,E)):(D[0]=i,D[1]=a,D[2]=o,D[3]=r,L.clearBufferiv(L.COLOR,0,D))}else r|=L.COLOR_BUFFER_BIT}t&&(r|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&L.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),I=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,ln,!1),t.removeEventListener(`webglcontextrestored`,un,!1),t.removeEventListener(`webglcontextcreationerror`,U,!1),P!==null&&P.dispose(),en.dispose(),Ct.dispose(),wt.dispose(),pt.dispose(),z.dispose(),mt.dispose(),_t.dispose(),gt.dispose(),an.dispose(),on.dispose(),bt.dispose(),cn.dispose(),cn.removeEventListener(`sessionstart`,fn),cn.removeEventListener(`sessionend`,q),pn.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=at);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,c=function(e,t,n,r,i){t.isScene!==!0&&(t=at),pt.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,c=le===null?F.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:gn.workingColorSpace,l=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,u=mt.get(r.envMap||o,l),d=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,f=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),p=!!n.morphAttributes.position,m=!!n.morphAttributes.normal,h=!!n.morphAttributes.color,g=0;r.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(g=F.toneMapping);let v=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,y=v===void 0?0:v.length,b=z.get(r),x=M.state.lights;if(et===!0&&(tt===!0||e!==de)){let t=e===de&&r.id===ue;Tt.setState(r,e,t)}let S=!1,C=!1;r.version===b.__version?b.needsLights&&b.lightsStateVersion!==x.state.version||i.isBatchedMesh&&b.batching===!1||!i.isBatchedMesh&&b.batching===!0||i.isBatchedMesh&&b.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&b.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&b.instancing===!1||!i.isInstancedMesh&&b.instancing===!0||i.isSkinnedMesh&&b.skinning===!1||!i.isSkinnedMesh&&b.skinning===!0||i.isInstancedMesh&&b.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&b.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&b.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&b.instancingMorph===!1&&i.morphTexture!==null?S=!0:b.envMap===u?r.fog===!0&&b.fog!==a||b.numClippingPlanes!==void 0&&(b.numClippingPlanes!==Tt.numPlanes||b.numIntersection!==Tt.numIntersection)?S=!0:b.vertexAlphas===d&&b.vertexTangents===f&&b.morphTargets===p&&b.morphNormals===m&&b.morphColors===h&&b.morphTargetsCount===y&&b.numLightProbeGrids===bn(M.state.lightProbeGridArray)?(b.outputColorSpace!==c||b.toneMapping!==g)&&(C=!0):S=!0:S=!0:(S=!0,b.__version=r.version);let w=b.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=z.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=xn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,c,g):xn(r,t,i),I&&r.isNodeMaterial&&I.onUpdateProgram(r,w,b));let T=!1,E=!1,D=!1,O=w.getUniforms(),A=b.uniforms;if(R.useProgram(w.program)&&(D=E=T=!0),r.id!==ue&&(ue=r.id,E=!0),T||de!==e){R.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),O.setValue(L,`projectionMatrix`,e.projectionMatrix),O.setValue(L,`viewMatrix`,e.matrixWorldInverse);let t=O.map.cameraPosition;t!==void 0&&t.setValue(L,rt.setFromMatrixPosition(e.matrixWorld)),ut.logarithmicDepthBuffer&&O.setValue(L,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&O.setValue(L,`isOrthographic`,e.isOrthographicCamera===!0),de!==e&&(de=e,D=E=!0)}if(b.needsLights&&(x.state.sunShadowMap.length>0&&O.setValue(L,`sunShadowMap`,x.state.sunShadowMap,pt),x.state.directionalShadowMap.length>0&&O.setValue(L,`directionalShadowMap`,x.state.directionalShadowMap,pt),x.state.spotShadowMap.length>0&&O.setValue(L,`spotShadowMap`,x.state.spotShadowMap,pt),x.state.pointShadowMap.length>0&&O.setValue(L,`pointShadowMap`,x.state.pointShadowMap,pt)),i.isSkinnedMesh){O.setOptional(L,i,`bindMatrix`),O.setOptional(L,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),O.setValue(L,`boneTexture`,e.boneTexture,pt))}i.isBatchedMesh&&(O.setOptional(L,i,`batchingTexture`),O.setValue(L,`batchingTexture`,i._matricesTexture,pt),O.setOptional(L,i,`batchingIdTexture`),O.setValue(L,`batchingIdTexture`,i._indirectTexture,pt),O.setOptional(L,i,`batchingColorTexture`),i._colorsTexture!==null&&O.setValue(L,`batchingColorTexture`,i._colorsTexture,pt));let te=n.morphAttributes;if((te.position!==void 0||te.normal!==void 0||te.color!==void 0)&&tn.update(i,n,w),(E||b.receiveShadow!==i.receiveShadow)&&(b.receiveShadow=i.receiveShadow,O.setValue(L,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(A.envMapIntensity.value=t.environmentIntensity),A.dfgLUT!==void 0&&(A.dfgLUT.value=(Sy===null&&(Sy=new ic(xy,16,16,k,_),Sy.name=`DFG_LUT`,Sy.minFilter=s,Sy.magFilter=s,Sy.wrapS=nu,Sy.wrapT=nu,Sy.generateMipmaps=!1,Sy.needsUpdate=!0),Sy)),E){if(O.setValue(L,`toneMappingExposure`,F.toneMappingExposure),b.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(A,D),a&&r.fog===!0&&St.refreshFogUniforms(A,a),St.refreshMaterialUniforms(A,r,ye,ve,M.state.transmissionRenderTarget[e.id]),b.needsLights&&b.numLightProbeGrids>0){let e=ee,t=0;for(let n of M.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;A.probesSH.value=e.textures,A.probesMin.value=e.min,A.probesMax.value=e.max,A.probesResolution.value=e.resolution,A.probesIntensity.value=e.intensity}y0.upload(L,Sn(b),A,pt)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(y0.upload(L,Sn(b),A,pt),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&O.setValue(L,`center`,i.center),O.setValue(L,`modelViewMatrix`,i.modelViewMatrix),O.setValue(L,`normalMatrix`,i.normalMatrix),O.setValue(L,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];on.update(n,w),on.bind(n,w)}}return w}(e,t,n,r,i);R.setMaterial(r,o);let l=n.index,u=1;if(r.wireframe===!0){if((l=gt.getWireframeAttribute(n))===void 0)return;u=2}let d=n.drawRange,f=n.attributes.position,p=d.start*u,m=(d.start+d.count)*u;a!==null&&(p=Math.max(p,a.start*u),m=Math.min(m,(a.start+a.count)*u)),l===null?f!=null&&(p=Math.max(p,0),m=Math.min(m,f.count)):(p=Math.max(p,0),m=Math.min(m,l.count));let h=m-p;if(h<0||h===1/0)return;an.setup(i,r,c,n,l);let g,v=nn;if(l!==null&&(g=ht.get(l),(v=rn).setIndex(g)),i.isMesh)r.wireframe===!0?(R.setLineWidth(r.wireframeLinewidth*st()),v.setMode(L.LINES)):v.setMode(L.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),R.setLineWidth(e*st()),i.isLineSegments?v.setMode(L.LINES):i.isLineLoop?v.setMode(L.LINE_LOOP):v.setMode(L.LINE_STRIP)}else i.isPoints?v.setMode(L.POINTS):i.isSprite&&v.setMode(L.TRIANGLES);if(i.isBatchedMesh){if(lt.get(`WEBGL_multi_draw`))v.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=l?ht.get(l).bytesPerElement:1,o=z.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(L,`_gl_DrawID`,r),v.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)v.renderInstances(p,h,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);v.renderInstances(p,h,t)}else v.render(p,h)},this.compile=function(e,t,n=null){n===null&&(n=e),I!==null&&I.renderStart(e,t,n),M=wt.get(n),M.init(t),ne.push(M),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(M.pushLight(e),e.castShadow&&M.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(M.pushLight(e),e.castShadow&&M.pushShadow(e))}),M.setupLights(),I!==null&&I.updateLights(M.state.lightsArray),tt=this.localClippingEnabled,(et=Tt.init(this.clippingPlanes,tt))===!0&&Tt.setGlobalState(this.clippingPlanes,t),I!==null&&Et.render(M.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];G(o,n,t,e),r.add(o)}else G(i,n,t,e),r.add(i)}}),M=ne.pop(),I!==null&&I.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=z.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}lt.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let dn=null;function fn(){pn.stop()}function q(){pn.start()}let pn=new eg;function mn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)M.pushLight(e),e.castShadow&&M.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?Ee:Te;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&it.setFromMatrixPosition(e.matrixWorld).applyMatrix4(nt);let i=_t.update(e),a=e.material;a.visible&&j.push(e,i,a,n,it.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?Ee:Te;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=_t.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),it.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),it.copy(e.boundingSphere.center)),it.applyMatrix4(e.matrixWorld).applyMatrix4(nt)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&j.push(e,i,c,n,it.z,s,t)}}else a.visible&&j.push(e,i,a,n,it.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)mn(i[e],t,n,r)}function hn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;M.setupLightsView(n),et===!0&&Tt.setGlobalState(F.clippingPlanes,n),r&&R.viewport(fe.copy(r)),i.length>0&&vn(i,t,n),a.length>0&&vn(a,t,n),o.length>0&&vn(o,t,n),R.buffers.depth.setTest(!0),R.buffers.depth.setMask(!0),R.buffers.color.setMask(!0),R.setPolygonOffset(!1)}function _n(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[r.id]===void 0){let e=lt.has(`EXT_color_buffer_half_float`)||lt.has(`EXT_color_buffer_float`);M.state.transmissionRenderTarget[r.id]=new nr(1,1,{generateMipmaps:!0,type:e?_:u,minFilter:l,samples:Math.max(4,ut.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:gn.workingColorSpace})}let a=M.state.transmissionRenderTarget[r.id],o=r.viewport||fe;a.setSize(o.z*F.transmissionResolutionScale,o.w*F.transmissionResolutionScale);let s=F.getRenderTarget(),c=F.getActiveCubeFace(),d=F.getActiveMipmapLevel();F.setRenderTarget(a),F.getClearColor(he),(ge=F.getClearAlpha())<1&&F.setClearColor(0xffffff,.5),F.clear(),ot&&en.render(n);let f=F.toneMapping;F.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),M.setupLightsView(r),et===!0&&Tt.setGlobalState(F.clippingPlanes,r),vn(e,n,r),pt.updateMultisampleRenderTarget(a),pt.updateRenderTargetMipmap(a),lt.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,yn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(pt.updateMultisampleRenderTarget(a),pt.updateRenderTargetMipmap(a))}F.setRenderTarget(s,c,d),F.setClearColor(he,ge),p!==void 0&&(r.viewport=p),F.toneMapping=f}function vn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&yn(o,t,n,s,l,c)}}function yn(e,t,n,r,i,a){I!==null&&i.isNodeMaterial&&I.setObject(e,i),e.onBeforeRender(F,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(F,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,F.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,F.renderBufferDirect(n,t,r,i,e,a),i.side=2):F.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(F,t,n,r,i,a)}function bn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function xn(e,t,n){t.isScene!==!0&&(t=at);let r=z.get(e),i=M.state.lights,a=M.state.shadowsArray,o=i.state.version,s=bt.getParameters(e,i.state,a,t,n,M.state.lightProbeGridArray),c=bt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=mt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,W),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Cn(e,s),d}else s.uniforms=bt.getUniforms(e),I!==null&&e.isNodeMaterial&&I.build(e,n,s),e.onBeforeCompile(s,F),d=bt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Tt.uniform),Cn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=bn(M.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function Sn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=y0.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Cn(e,t){let n=z.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function wn(e){let t=z.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=ut.textureFormatReadable(e.format),t.__typeReadable=ut.textureTypeReadable(e.type)),t}pn.setAnimationLoop(function(e){dn&&dn(e)}),typeof self<`u`&&pn.setContext(self),this.setAnimationLoop=function(e){dn=e,cn.setAnimationLoop(e),e===null?pn.stop():pn.start()},cn.addEventListener(`sessionstart`,fn),cn.addEventListener(`sessionend`,q),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){V(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(re===!0)return;I!==null&&I.renderStart(e,t);let n=cn.enabled===!0&&cn.isPresenting===!0,r=P!==null&&(le===null||n)&&P.begin(F,le);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),cn.enabled===!0&&cn.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(cn.cameraAutoUpdate===!0&&cn.updateCamera(t),t=cn.getCamera()),e.isScene===!0&&e.onBeforeRender(F,e,t,le),M=wt.get(e,ne.length),M.init(t),M.state.textureUnits=pt.getTextureUnits(),ne.push(M),nt.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?Ee.setFromArrayCamera(t):Te.setFromProjectionMatrix(nt,vt,t.reversedDepth),tt=this.localClippingEnabled,et=Tt.init(this.clippingPlanes,tt),j=Ct.get(e,N.length),j.init(),N.push(j),this.info.render.frame++,cn.enabled===!0&&cn.isPresenting===!0){let e=F.xr.getDepthSensingMesh();e!==null&&mn(e,t,-1/0,F.sortObjects)}mn(e,t,0,F.sortObjects),j.finish(),I!==null&&I.updateLights(M.state.lightsArray),F.sortObjects===!0&&j.sort(be,xe),(ot=cn.enabled===!1||cn.isPresenting===!1||cn.hasDepthSensing()===!1)&&en.addToRenderList(j,e),this.info.autoReset===!0&&this.info.reset(),et===!0&&Tt.beginShadows();let i=M.state.shadowsArray;if(Et.render(i,e,t),et===!0&&Tt.endShadows(),(r&&P.hasRenderPass())===!1){let n=j.opaque,r=j.transmissive;if(M.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)_n(n,r,e,i[t]);ot&&en.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];hn(j,e,n,n.viewport)}}else r.length>0&&_n(n,r,e,t),ot&&en.render(e),hn(j,e,t)}le!==null&&ce===0&&(pt.updateMultisampleRenderTarget(le),pt.updateRenderTargetMipmap(le)),r&&P.end(F),e.isScene===!0&&e.onAfterRender(F,e,t),an.resetDefaultState(),ue=-1,de=null,ne.pop(),ne.length>0?(M=ne[ne.length-1],pt.setTextureUnits(M.state.textureUnits),et===!0&&Tt.setGlobalState(F.clippingPlanes,M.state.camera)):M=null,N.pop(),j=N.length>0?N[N.length-1]:null,I!==null&&I.renderEnd()},this.getActiveCubeFace=function(){return se},this.getActiveMipmapLevel=function(){return ce},this.getRenderTarget=function(){return le},this.setRenderTargetTextures=function(e,t,n){let r=z.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),z.get(e.texture).__webglTexture=t,z.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=z.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){le=e,se=t,ce=n;let r=null,i=!1,a=!1;if(e){let o=z.get(e);if(o.__useDefaultFramebuffer!==void 0){R.bindFramebuffer(L.FRAMEBUFFER,o.__webglFramebuffer),fe.copy(e.viewport),pe.copy(e.scissor),me=e.scissorTest,R.viewport(fe),R.scissor(pe),R.setScissorTest(me),ue=-1;return}if(o.__webglFramebuffer===void 0)pt.setupRenderTarget(e);else if(o.__hasExternalTextures)pt.rebindTextures(e,z.get(e.texture).__webglTexture,z.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&z.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);pt.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=z.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&pt.useMultisampledRTT(e)===!1?z.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,fe.copy(e.viewport),pe.copy(e.scissor),me=e.scissorTest}else fe.copy(Se).multiplyScalar(ye).round(),pe.copy(Ce).multiplyScalar(ye).round(),me=we;if(n!==0&&(r=ie),R.bindFramebuffer(L.FRAMEBUFFER,r)&&R.drawBuffers(e,r),R.viewport(fe),R.scissor(pe),R.setScissorTest(me),i){let r=z.get(e.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=z.get(e.textures[r]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=z.get(e.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,t.__webglTexture,n)}ue=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=z.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=R.getBoundFramebuffer(L.READ_FRAMEBUFFER);R.bindFramebuffer(L.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+s);let u=wn(o);if(u.__formatReadable===!1){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&L.readPixels(t,n,r,i,H.convert(c),H.convert(l),a)}finally{R.bindFramebuffer(L.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=z.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=R.getBoundFramebuffer(L.READ_FRAMEBUFFER);R.bindFramebuffer(L.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+s);let f=wn(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,p),L.bufferData(L.PIXEL_PACK_BUFFER,a.byteLength,L.STREAM_READ),L.readPixels(t,n,r,i,H.convert(u),H.convert(d),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),R.bindFramebuffer(L.READ_FRAMEBUFFER,o);let m=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(L,m,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,p),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,a),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(p),L.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;pt.setTexture2D(e,0),R.activeTexture(L.TEXTURE0),L.copyTexSubImage2D(L.TEXTURE_2D,n,0,0,o,s,i,a),R.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=H.convert(t.format),_=H.convert(t.type),v;t.isData3DTexture?(pt.setTexture3D(t,0),v=L.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(pt.setTexture2DArray(t,0),v=L.TEXTURE_2D_ARRAY):(pt.setTexture2D(t,0),v=L.TEXTURE_2D),R.activeTexture(L.TEXTURE0),R.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,t.flipY),R.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),R.pixelStorei(L.UNPACK_ALIGNMENT,t.unpackAlignment);let y=R.getParameter(L.UNPACK_ROW_LENGTH),b=R.getParameter(L.UNPACK_IMAGE_HEIGHT),x=R.getParameter(L.UNPACK_SKIP_PIXELS),S=R.getParameter(L.UNPACK_SKIP_ROWS),C=R.getParameter(L.UNPACK_SKIP_IMAGES);R.pixelStorei(L.UNPACK_ROW_LENGTH,h.width),R.pixelStorei(L.UNPACK_IMAGE_HEIGHT,h.height),R.pixelStorei(L.UNPACK_SKIP_PIXELS,l),R.pixelStorei(L.UNPACK_SKIP_ROWS,u),R.pixelStorei(L.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=z.get(e),r=z.get(t),h=z.get(n.__renderTarget),g=z.get(r.__renderTarget);R.bindFramebuffer(L.READ_FRAMEBUFFER,h.__webglFramebuffer),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,z.get(e).__webglTexture,i,d+n),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,z.get(t).__webglTexture,a,m+n)),L.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,L.DEPTH_BUFFER_BIT,L.NEAREST);R.bindFramebuffer(L.READ_FRAMEBUFFER,null),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||z.has(e)){let n=z.get(e),r=z.get(t);R.bindFramebuffer(L.READ_FRAMEBUFFER,ae),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,oe);for(let e=0;e<c;e++)w?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,n.__webglTexture,i),T?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,r.__webglTexture,a),i===0?T?L.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):L.copyTexSubImage2D(v,a,f,p,l,u,o,s):L.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,L.COLOR_BUFFER_BIT,L.NEAREST);R.bindFramebuffer(L.READ_FRAMEBUFFER,null),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?L.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?L.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):L.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):L.texSubImage2D(L.TEXTURE_2D,a,f,p,o,s,g,_,h);R.pixelStorei(L.UNPACK_ROW_LENGTH,y),R.pixelStorei(L.UNPACK_IMAGE_HEIGHT,b),R.pixelStorei(L.UNPACK_SKIP_PIXELS,x),R.pixelStorei(L.UNPACK_SKIP_ROWS,S),R.pixelStorei(L.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&L.generateMipmap(v),R.unbindTexture()},this.initRenderTarget=function(e){z.get(e).__webglFramebuffer===void 0&&pt.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?pt.setTextureCube(e,0):e.isData3DTexture?pt.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?pt.setTexture2DArray(e,0):pt.setTexture2D(e,0),R.unbindTexture()},this.resetState=function(){se=0,ce=0,le=null,R.reset(),an.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return vt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=gn._getDrawingBufferColorSpace(e),t.unpackColorSpace=gn._getUnpackColorSpace()}},wy=new WeakMap,Ty=new URL(`/doner-simulator/assets/draco_decoder-C32yEggz.wasm`,``+import.meta.url).toString(),Ey=new URL(`/doner-simulator/assets/draco_wasm_wrapper-DxJM36Ib.js`,``+import.meta.url).toString(),e2=new URL(`/doner-simulator/assets/draco_decoder-fzg4nYZr.js`,``+import.meta.url).toString();new URL(`/doner-simulator/assets/draco_wasm_wrapper-fZCQGLGb.js`,``+import.meta.url).toString(),new URL(`/doner-simulator/assets/draco_decoder-Z1_iN-Ht.wasm`,``+import.meta.url).toString();var t2=class extends bp{constructor(e){super(e),this.decoderPaths={js:Ey,wasm:Ty,dep_js:e2},this.decoderConfig={},this.decoderBinary=null,this.decoderPending=null,this.workerLimit=4,this.workerPool=[],this.workerNextTaskID=1,this.workerSourceURL=``,this.defaultAttributeIDs={position:`POSITION`,normal:`NORMAL`,color:`COLOR`,uv:`TEX_COORD`},this.defaultAttributeTypes={position:`Float32Array`,normal:`Float32Array`,color:`Float32Array`,uv:`Float32Array`}}setDecoderPath(e){let{decoderPaths:t}=this;return typeof e==`object`?(t.js=e.js,t.wasm=e.wasm,t.dep_js=null):(t.js=xm.resolveURL(`draco_wasm_wrapper.js`,e),t.wasm=xm.resolveURL(`draco_decoder.wasm`,e),t.dep_js=xm.resolveURL(`draco_decoder.js`,e)),this}setDecoderConfig(e){return console.warn(`THREE.DRACOLoader: setDecoderConfig to has been deprecated and will be removed in r194.`),this.decoderConfig=e,this}setWorkerLimit(e){return this.workerLimit=e,this}load(e,t,n,r){let i=new Cp(this.manager);i.setPriority(this.priority),i.setCache(this.cache),i.setPath(this.path),i.setResponseType(`arraybuffer`),i.setRequestHeader(this.requestHeader),i.setWithCredentials(this.withCredentials),i.load(e,e=>{this.parse(e,t,r)},n,r)}parse(e,t,n=()=>{}){this.decodeDracoFile(e,t,null,null,ft,n).catch(n)}decodeDracoFile(e,t,n,r,i=z,a=()=>{}){let o={attributeIDs:n||this.defaultAttributeIDs,attributeTypes:r||this.defaultAttributeTypes,useUniqueIDs:!!n,vertexColorSpace:i};return this.decodeGeometry(e,o).then(t).catch(a)}decodeGeometry(e,t){let n=JSON.stringify(t);if(wy.has(e)){let t=wy.get(e);if(t.key===n)return t.promise;if(e.byteLength===0)throw Error(`THREE.DRACOLoader: Unable to re-decode a buffer with different settings. Buffer has already been transferred.`)}let r,i=this.workerNextTaskID++,a=e.byteLength,o=this._getWorker(i,a).then(n=>(r=n,new Promise((n,a)=>{r._callbacks[i]={resolve:n,reject:a},r.postMessage({type:`decode`,id:i,taskConfig:t,buffer:e},[e])}))).then(e=>this._createGeometry(e.geometry));return o.catch(()=>!0).then(()=>{r&&i&&this._releaseTask(r,i)}),wy.set(e,{key:n,promise:o}),o}_createGeometry(e){let t=new fo;e.index&&t.setIndex(new Sa(e.index.array,1));for(let n=0;n<e.attributes.length;n++){let{name:r,array:i,itemSize:a,stride:o,vertexColorSpace:s}=e.attributes[n],c;c=a===o?new Sa(i,a):new go(new po(i,o),a,0),r===`color`&&(this._assignVertexColorSpace(c,s),c.normalized=!(i instanceof Float32Array)),t.setAttribute(r,c)}return t}_assignVertexColorSpace(e,t){if(t!==`srgb`)return;let n=new Y;for(let t=0,r=e.count;t<r;t++)n.fromBufferAttribute(e,t),gn.colorSpaceToWorking(n,ft),e.setXYZ(t,n.r,n.g,n.b)}_loadLibrary(e,t){let n=new Cp(this.manager);return n.setPriority(this.priority),n.setCache(this.cache),n.setResponseType(t),n.setWithCredentials(this.withCredentials),new Promise((t,r)=>{n.load(e,t,void 0,r)})}preload(){return this._initDecoder(),this}_initDecoder(){if(this.decoderPending)return this.decoderPending;let e=typeof WebAssembly!=`object`||this.decoderConfig.type===`js`,t=[],{decoderPaths:n}=this;if(e){if(n.dep_js===null)throw Error(`THREE.DRACOLoader: WebAssembly is required when using a custom decoder paths.`);t.push(this._loadLibrary(n.dep_js,`text`))}else t.push(this._loadLibrary(n.js,`text`)),t.push(this._loadLibrary(n.wasm,`arraybuffer`));return this.decoderPending=Promise.all(t).then(t=>{let n=t[0];e||(this.decoderConfig.wasmBinary=t[1]);let r=n2.toString(),i=[`/* draco decoder */`,n,``,`/* worker */`,r.substring(r.indexOf(`{`)+1,r.lastIndexOf(`}`))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([i]))}),this.decoderPending}_getWorker(e,t){return this._initDecoder().then(()=>{if(this.workerPool.length<this.workerLimit){let e=new Worker(this.workerSourceURL);e._callbacks={},e._taskCosts={},e._taskLoad=0,e.postMessage({type:`init`,decoderConfig:this.decoderConfig}),e.onmessage=function(t){let n=t.data;switch(n.type){case`decode`:e._callbacks[n.id].resolve(n);break;case`error`:e._callbacks[n.id].reject(n);break;default:console.error(`THREE.DRACOLoader: Unexpected message, "`+n.type+`"`)}},this.workerPool.push(e)}else this.workerPool.sort(function(e,t){return e._taskLoad>t._taskLoad?-1:1});let n=this.workerPool[this.workerPool.length-1];return n._taskCosts[e]=t,n._taskLoad+=t,n})}_releaseTask(e,t){e._taskLoad-=e._taskCosts[t],delete e._callbacks[t],delete e._taskCosts[t]}debug(){console.log(`Task load: `,this.workerPool.map(e=>e._taskLoad))}dispose(){for(let e=0;e<this.workerPool.length;++e)this.workerPool[e].terminate();return this.workerPool.length=0,this.workerSourceURL!==``&&URL.revokeObjectURL(this.workerSourceURL),this}};function n2(){let e,t;onmessage=function(r){let i=r.data;switch(i.type){case`init`:e=i.decoderConfig,t=new Promise(function(t){e.onModuleLoaded=function(e){t({draco:e})},DracoDecoderModule(e)});break;case`decode`:let r=i.buffer,a=i.taskConfig;t.then(e=>{let t=e.draco,o=new t.Decoder;try{let e=n(t,o,new Int8Array(r),a),s=e.attributes.map(e=>e.array.buffer);e.index&&s.push(e.index.array.buffer),self.postMessage({type:`decode`,id:i.id,geometry:e},s)}catch(e){console.error(e),self.postMessage({type:`error`,id:i.id,error:e.message})}finally{t.destroy(o)}})}};function n(e,t,n,i){let a=i.attributeIDs,o=i.attributeTypes,s,c,l=t.GetEncodedGeometryType(n);if(l===e.TRIANGULAR_MESH)s=new e.Mesh,c=t.DecodeArrayToMesh(n,n.byteLength,s);else if(l===e.POINT_CLOUD)s=new e.PointCloud,c=t.DecodeArrayToPointCloud(n,n.byteLength,s);else throw Error(`THREE.DRACOLoader: Unexpected geometry type.`);if(!c.ok()||s.ptr===0)throw Error(`THREE.DRACOLoader: Decoding failed: `+c.error_msg());let u={index:null,attributes:[]};for(let n in a){let c=self[o[n]],l,d;if(i.useUniqueIDs)d=a[n],l=t.GetAttributeByUniqueId(s,d);else{if((d=t.GetAttributeId(s,e[a[n]]))===-1)continue;l=t.GetAttribute(s,d)}let f=r(e,t,s,n,c,l);n===`color`&&(f.vertexColorSpace=i.vertexColorSpace),u.attributes.push(f)}return l===e.TRIANGULAR_MESH&&(u.index=function(e,t,n){let r=n.num_faces()*3,i=r*4,a=e._malloc(i);t.GetTrianglesUInt32Array(n,i,a);let o=new Uint32Array(e.HEAPF32.buffer,a,r).slice();return e._free(a),{array:o,itemSize:1}}(e,t,s)),e.destroy(s),u}function r(e,t,n,r,i,a){let o=n.num_points(),s=a.num_components(),c=function(e,t){switch(t){case Float32Array:return e.DT_FLOAT32;case Int8Array:return e.DT_INT8;case Int16Array:return e.DT_INT16;case Int32Array:return e.DT_INT32;case Uint8Array:return e.DT_UINT8;case Uint16Array:return e.DT_UINT16;case Uint32Array:return e.DT_UINT32}}(e,i),l=s*i.BYTES_PER_ELEMENT,u=Math.ceil(l/4)*4,d=u/i.BYTES_PER_ELEMENT,f=o*l,p=o*u,m=e._malloc(f);t.GetAttributeDataArrayForAllPoints(n,a,c,f,m);let h=new i(e.HEAPF32.buffer,m,f/i.BYTES_PER_ELEMENT),g;if(l===u)g=h.slice();else{g=new i(p/i.BYTES_PER_ELEMENT);let e=0;for(let t=0;t<o;t++){for(let n=0;n<s;n++)g[e+n]=h[t*s+n];e+=d}}return e._free(m),{name:r,count:o,itemSize:s,array:g,stride:d}}}var r2=Uint8Array,i2=Uint16Array,a2=Int32Array,o2=new r2([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),s2=new r2([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),c2=new r2([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),l2=function(e,t){for(var n=new i2(31),r=0;r<31;++r)n[r]=t+=1<<e[r-1];for(var i=new a2(n[30]),r=1;r<30;++r)for(var a=n[r];a<n[r+1];++a)i[a]=a-n[r]<<5|r;return{b:n,r:i}},u2=l2(o2,2),d2=u2.b,f2=u2.r;d2[28]=258,f2[258]=28;var p2=l2(s2,0),m2=p2.b;p2.r;for(var h2=new i2(32768),g2=0;g2<32768;++g2){var _2=(g2&43690)>>1|(g2&21845)<<1;_2=(_2&52428)>>2|(_2&13107)<<2,_2=(_2&61680)>>4|(_2&3855)<<4,h2[g2]=((_2&65280)>>8|(_2&255)<<8)>>1}for(var v2=(function(e,t,n){for(var r=e.length,i=0,a=new i2(t);i<r;++i)e[i]&&++a[e[i]-1];var o=new i2(t);for(i=1;i<t;++i)o[i]=o[i-1]+a[i-1]<<1;var s;if(n){s=new i2(1<<t);var c=15-t;for(i=0;i<r;++i)if(e[i])for(var l=i<<4|e[i],u=t-e[i],d=o[e[i]-1]++<<u,f=d|(1<<u)-1;d<=f;++d)s[h2[d]>>c]=l}else for(s=new i2(r),i=0;i<r;++i)e[i]&&(s[i]=h2[o[e[i]-1]++]>>15-e[i]);return s}),y2=new r2(288),g2=0;g2<144;++g2)y2[g2]=8;for(var g2=144;g2<256;++g2)y2[g2]=9;for(var g2=256;g2<280;++g2)y2[g2]=7;for(var g2=280;g2<288;++g2)y2[g2]=8;for(var b2=new r2(32),g2=0;g2<32;++g2)b2[g2]=5;var x2=v2(y2,9,1),S2=v2(b2,5,1),C2=function(e){for(var t=e[0],n=1;n<e.length;++n)e[n]>t&&(t=e[n]);return t},w2=function(e,t,n){var r=t/8|0;return(e[r]|e[r+1]<<8)>>(t&7)&n},T2=function(e,t){var n=t/8|0;return(e[n]|e[n+1]<<8|e[n+2]<<16)>>(t&7)},E2=function(e){return(e+7)/8|0},e4=[`unexpected EOF`,`invalid block type`,`invalid length/literal`,`invalid distance`,`stream finished`,`no stream handler`,,`no callback`,`invalid UTF-8 data`,`invalid extra field`,`date not in range 1980-2099`,`filename too long`,`stream finishing`,`invalid zip data`,`comment too long`],t4=function(e,t,n){var r=Error(t||e4[e]);if(r.code=e,Error.captureStackTrace&&Error.captureStackTrace(r,t4),!n)throw r;return r},n4=function(e,t,n,r){var i=e.length,a=r?r.length:0,o=i*8,s=!n,c=t.i,l=s||c!=2,u=t.f||0,d=t.p||0,f=t.b||0,p=t.l,m=t.d,h=t.m,g=t.n;if(!i||u&&!p)return s?new r2(0):n.subarray(0,t.b||0);s&&(n=new r2(i*3));var _=function(e){var t=n.length;if(e>t){var r=new r2(Math.max(t*2,e));r.set(n),n=r}};do{if(!p){u=w2(e,d,1);var v=w2(e,d+1,3);if(d+=3,!v){var y=E2(d)+4,b=e[y-4]|e[y-3]<<8,x=y+b;if(x>i){c&&t4(0);break}l&&_(f+b),n.set(e.subarray(y,Math.min(x,y+n.length-f)),f),t.b=f+=b,t.p=d=x*8,t.f=u;continue}if(v==1)p=x2,m=S2,h=9,g=5;else if(v==2){var S=w2(e,d,31)+257,C=w2(e,d+10,15)+4,w=S+w2(e,d+5,31)+1;d+=14;for(var T=new r2(w),E=new r2(19),D=0;D<C;++D)E[c2[D]]=w2(e,d+D*3,7);d+=C*3;for(var ee=C2(E),O=(1<<ee)-1,k=v2(E,ee,1),D=0;D<w;){var A=k[w2(e,d,O)];d+=A&15;var y=A>>4;if(y<16)T[D++]=y;else{var te=0,j=0;for(y==16?(j=3+w2(e,d,3),d+=2,te=T[D-1]):y==17?(j=3+w2(e,d,7),d+=3):y==18&&(j=11+w2(e,d,127),d+=7);j--;)T[D++]=te}}var M=T.subarray(0,S),N=T.subarray(S);h=C2(M),g=C2(N),p=v2(M,h,1),m=v2(N,g,1)}else t4(1);if(d>o){c&&t4(0);break}}l&&_(f+131072);for(var ne=(1<<h)-1,P=(1<<g)-1,F=d;;F=d){var te=p[T2(e,d)&ne],re=te>>4;if((d+=te&15)>o){c&&t4(0);break}if(te||t4(2),re<256)n[f++]=re;else if(re==256){F=d,p=null;break}else{var I=re-254;if(re>264){var D=re-257,ie=o2[D];I=w2(e,d,(1<<ie)-1)+d2[D],d+=ie}var ae=m[T2(e,d)&P],oe=ae>>4;ae||t4(3),d+=ae&15;var N=m2[oe];if(oe>3){var ie=s2[oe];N+=T2(e,d)&(1<<ie)-1,d+=ie}if(d>o){c&&t4(0);break}l&&_(f+131072);var se=f+I;if(f<N){var ce=a-N,le=Math.min(N,se);for(ce+f<0&&t4(3);f<le;++f)n[f]=r[ce+f]}for(;f<se;++f)n[f]=n[f-N]}}t.l=p,t.p=F,t.b=f,t.f=u,p&&(u=1,t.m=h,t.d=m,t.n=g)}while(!u&&(l||f<n.length));return f!=n.length&&s?function(e,t,n){return(t==null||t<0)&&(t=0),(n==null||n>e.length)&&(n=e.length),new r2(e.subarray(t,n))}(n,0,f):n.subarray(0,f)},r4=new r2(0),i4=function(e,t){return((e[0]&15)!=8||e[0]>>4>7||(e[0]<<8|e[1])%31)&&t4(6,`invalid zlib data`),(e[1]>>5&1)==+!t&&t4(6,`invalid zlib data: `+(e[1]&32?`need`:`unexpected`)+` dictionary`),(e[1]>>3&4)+2};function a4(e,t){return n4(e.subarray(i4(e,t&&t.dictionary),-4),{i:2},t&&t.out,t&&t.dictionary)}var o4=typeof TextDecoder<`u`&&new TextDecoder;try{o4.decode(r4,{stream:!0})}catch{}var s4=class extends Ep{constructor(e){super(e),this.type=_,this.outputFormat=T,this.part=0}parse(e){let t=65537,n=2.7182818**2.2,r=null,i=null,a={l:0,c:0,lc:0};function o(e,t,n,r,i){for(;n<e;)t=t<<8|fe(r,i),n+=8;n-=e,a.l=t>>n&(1<<e)-1,a.c=t,a.lc=n}let c=Array(59);function l(e){return e&63}function u(e){return e>>6}let d={c:0,lc:0};function f(e,t,n,r){e=e<<8|fe(n,r),t+=8,d.c=e,d.lc=t}let p={c:0,lc:0};function m(e,t,n,r,i,a,o,s,c){if(e==t){r<8&&(f(n,r,i,a),n=d.c,r=d.lc),r-=8;let e=n>>r;if(e=new Uint8Array([e])[0],s.value+e>c)return!1;let t=o[s.value-1];for(;e-->0;)o[s.value++]=t}else if(s.value<c)o[s.value++]=e;else return!1;p.c=n,p.lc=r}function h(e){return e&65535}function v(e){let t=h(e);return t>32767?t-65536:t}let y={a:0,b:0};function b(e,t){let n=v(e),r=v(t),i=n+(r&1)+(r>>1),a=i-r;y.a=i,y.b=a}function x(e,t){let n=h(e),r=h(t),i=n-(r>>1)&65535,a=r+i-32768&65535;y.a=a,y.b=i}function S(e,t,n,r,i,a,o){let s=o<16384,c=n>i?i:n,l=1,u,d;for(;l<=c;)l<<=1;for(u=l>>=1,l>>=1;l>=1;){d=0;let o=d+a*(i-u),c=a*l,f=a*u,p=r*l,m=r*u,h,g,_,v;for(;d<=o;d+=f){let i=d,a=d+r*(n-u);for(;i<=a;i+=m){let n=i+p,r=i+c,a=r+p;s?(b(e[i+t],e[r+t]),h=y.a,_=y.b,b(e[n+t],e[a+t]),g=y.a,v=y.b,b(h,g),e[i+t]=y.a,e[n+t]=y.b,b(_,v)):(x(e[i+t],e[r+t]),h=y.a,_=y.b,x(e[n+t],e[a+t]),g=y.a,v=y.b,x(h,g),e[i+t]=y.a,e[n+t]=y.b,x(_,v)),e[r+t]=y.a,e[a+t]=y.b}if(n&l){let n=i+c;s?b(e[i+t],e[n+t]):x(e[i+t],e[n+t]),h=y.a,e[n+t]=y.b,e[i+t]=h}}if(i&l){let i=d,a=d+r*(n-u);for(;i<=a;i+=m){let n=i+p;s?b(e[i+t],e[n+t]):x(e[i+t],e[n+t]),h=y.a,e[n+t]=y.b,e[i+t]=h}}u=l,l>>=1}return d}function C(e,n,r,i,s,h){let g={value:0},_=r.value,v=de(n,r),y=de(n,r);r.value+=4;let b=de(n,r);if(r.value+=4,v<0||v>=t||y<0||y>=t)throw Error(`THREE.EXRLoader: Something wrong with HUF_ENCSIZE`);let x=Array(t),S=Array(16384);if(function(e){for(let t=0;t<16384;t++)e[t]={},e[t].len=0,e[t].lit=0,e[t].p=null}(S),function(e,n,r,i,s,l){let u=0,d=0;for(;i<=s;i++){if(n.value-n.value>r)return!1;o(6,u,d,e,n);let t=a.l;if(u=a.c,d=a.lc,l[i]=t,t==63){if(n.value-n.value>r)throw Error(`THREE.EXRLoader: Something wrong with hufUnpackEncTable`);o(8,u,d,e,n);let t=a.l+6;if(u=a.c,d=a.lc,i+t>s+1)throw Error(`THREE.EXRLoader: Something wrong with hufUnpackEncTable`);for(;t--;)l[i++]=0;i--}else if(t>=59){let e=t-59+2;if(i+e>s+1)throw Error(`THREE.EXRLoader: Something wrong with hufUnpackEncTable`);for(;e--;)l[i++]=0;i--}}{for(let e=0;e<=58;++e)c[e]=0;for(let e=0;e<t;++e)c[l[e]]+=1;let e=0;for(let t=58;t>0;--t){let n=e+c[t]>>1;c[t]=e,e=n}for(let e=0;e<t;++e){let t=l[e];t>0&&(l[e]=t|c[t]++<<6)}}}(e,r,i-(r.value-_),v,y,x),b>8*(i-(r.value-_)))throw Error(`THREE.EXRLoader: Something wrong with hufUncompress`);(function(e,t,n,r){for(;t<=n;t++){let n=u(e[t]),i=l(e[t]);if(n>>i)throw Error(`THREE.EXRLoader: Invalid table entry`);if(i>14){let e=r[n>>i-14];if(e.len)throw Error(`THREE.EXRLoader: Invalid table entry`);if(e.lit++,e.p){let t=e.p;e.p=Array(e.lit);for(let n=0;n<e.lit-1;++n)e.p[n]=t[n]}else e.p=[,];e.p[e.lit-1]=t}else if(i){let e=0;for(let a=1<<14-i;a>0;a--){let a=r[(n<<14-i)+e];if(a.len||a.p)throw Error(`THREE.EXRLoader: Invalid table entry`);a.len=i,a.lit=t,e++}}}return!0})(x,v,y,S),function(e,t,n,r,i,a,o,s,c){let h=0,g=0,_=Math.trunc(r.value+(i+7)/8);for(;r.value<_;)for(f(h,g,n,r),h=d.c,g=d.lc;g>=14;){let i=t[h>>g-14&16383];if(i.len)g-=i.len,m(i.lit,a,h,g,n,r,s,c,o),h=p.c,g=p.lc;else{if(!i.p)throw Error(`THREE.EXRLoader: hufDecode issues`);let t=0;for(;t<i.lit;t++){let v=l(e[i.p[t]]);for(;g<v&&r.value<_;)f(h,g,n,r),h=d.c,g=d.lc;if(g>=v&&u(e[i.p[t]])==(h>>g-v&(1<<v)-1)){g-=v,m(i.p[t],a,h,g,n,r,s,c,o),h=p.c,g=p.lc;break}}if(t==i.lit)throw Error(`THREE.EXRLoader: hufDecode issues`)}}let v=8-i&7;for(h>>=v,g-=v;g>0;){let e=t[h<<14-g&16383];if(e.len)g-=e.len,m(e.lit,a,h,g,n,r,s,c,o),h=p.c,g=p.lc;else throw Error(`THREE.EXRLoader: hufDecode issues`)}return!0}(x,S,e,r,b,y,h,s,g)}function w(e){for(let t=1;t<e.length;t++){let n=e[t-1]+e[t]-128;e[t]=n}}function E(e,t){let n=0,r=Math.floor((e.length+1)/2),i=0,a=e.length-1;for(;!(i>a||(t[i++]=e[n++],i>a));)t[i++]=e[r++]}function D(e){let t=e.byteLength,n=[],r=0,i=new DataView(e);for(;t>0;){let e=i.getInt8(r++);if(e<0){let a=-e;t-=a+1;for(let e=0;e<a;e++)n.push(i.getUint8(r++))}else{t-=2;let a=i.getUint8(r++);for(let t=0;t<e+1;t++)n.push(a)}}return n}function O(e,t,n,r,i,a){let o=new DataView(a.buffer),s=n[e],c=s.width,l=s.height,u=Math.ceil(c/8),d=Math.ceil(l/8),f=Math.floor(c/8),p=c-(u-1)*8,m=l-(d-1)*8,h={value:0},g=0,_=new Float32Array(64),v=new Uint16Array(64),y=new Uint16Array(u*64);for(let n=0;n<d;++n){let a=8;n==d-1&&(a=m);for(let e=0;e<u;++e)v.fill(0),v[0]=i[g++],A(h,r,v),te(v,_),j(_),F(_,y,e*64);for(let r=8*n;r<8*n+a;++r){let n=t[e][r];for(let e=0;e<f;++e){let t=e*64+(r&7)*8;for(let e=0;e<8;++e)o.setUint16(n+e*2*s.type,y[t+e],!0);n+=16*s.type}if(u!=f){let e=f*64+(r&7)*8;for(let t=0;t<p;++t)o.setUint16(n+t*2*s.type,y[e+t],!0)}}}s.decoded=!0}function A(e,t,n){let r,i=1;for(;i<64;)(r=t[e.value])==65280?i=64:r>>8==255?i+=r&255:(n[i]=r,i++),e.value++}function te(e,t){t[0]=Q.fromHalfFloat(e[0]),t[1]=Q.fromHalfFloat(e[1]),t[2]=Q.fromHalfFloat(e[5]),t[3]=Q.fromHalfFloat(e[6]),t[4]=Q.fromHalfFloat(e[14]),t[5]=Q.fromHalfFloat(e[15]),t[6]=Q.fromHalfFloat(e[27]),t[7]=Q.fromHalfFloat(e[28]),t[8]=Q.fromHalfFloat(e[2]),t[9]=Q.fromHalfFloat(e[4]),t[10]=Q.fromHalfFloat(e[7]),t[11]=Q.fromHalfFloat(e[13]),t[12]=Q.fromHalfFloat(e[16]),t[13]=Q.fromHalfFloat(e[26]),t[14]=Q.fromHalfFloat(e[29]),t[15]=Q.fromHalfFloat(e[42]),t[16]=Q.fromHalfFloat(e[3]),t[17]=Q.fromHalfFloat(e[8]),t[18]=Q.fromHalfFloat(e[12]),t[19]=Q.fromHalfFloat(e[17]),t[20]=Q.fromHalfFloat(e[25]),t[21]=Q.fromHalfFloat(e[30]),t[22]=Q.fromHalfFloat(e[41]),t[23]=Q.fromHalfFloat(e[43]),t[24]=Q.fromHalfFloat(e[9]),t[25]=Q.fromHalfFloat(e[11]),t[26]=Q.fromHalfFloat(e[18]),t[27]=Q.fromHalfFloat(e[24]),t[28]=Q.fromHalfFloat(e[31]),t[29]=Q.fromHalfFloat(e[40]),t[30]=Q.fromHalfFloat(e[44]),t[31]=Q.fromHalfFloat(e[53]),t[32]=Q.fromHalfFloat(e[10]),t[33]=Q.fromHalfFloat(e[19]),t[34]=Q.fromHalfFloat(e[23]),t[35]=Q.fromHalfFloat(e[32]),t[36]=Q.fromHalfFloat(e[39]),t[37]=Q.fromHalfFloat(e[45]),t[38]=Q.fromHalfFloat(e[52]),t[39]=Q.fromHalfFloat(e[54]),t[40]=Q.fromHalfFloat(e[20]),t[41]=Q.fromHalfFloat(e[22]),t[42]=Q.fromHalfFloat(e[33]),t[43]=Q.fromHalfFloat(e[38]),t[44]=Q.fromHalfFloat(e[46]),t[45]=Q.fromHalfFloat(e[51]),t[46]=Q.fromHalfFloat(e[55]),t[47]=Q.fromHalfFloat(e[60]),t[48]=Q.fromHalfFloat(e[21]),t[49]=Q.fromHalfFloat(e[34]),t[50]=Q.fromHalfFloat(e[37]),t[51]=Q.fromHalfFloat(e[47]),t[52]=Q.fromHalfFloat(e[50]),t[53]=Q.fromHalfFloat(e[56]),t[54]=Q.fromHalfFloat(e[59]),t[55]=Q.fromHalfFloat(e[61]),t[56]=Q.fromHalfFloat(e[35]),t[57]=Q.fromHalfFloat(e[36]),t[58]=Q.fromHalfFloat(e[48]),t[59]=Q.fromHalfFloat(e[49]),t[60]=Q.fromHalfFloat(e[57]),t[61]=Q.fromHalfFloat(e[58]),t[62]=Q.fromHalfFloat(e[62]),t[63]=Q.fromHalfFloat(e[63])}function j(e){let t=.5*Math.cos(.7853975),n=.5*Math.cos(.196349375),r=.5*Math.cos(.39269875),i=.5*Math.cos(3*3.14159/16),a=.5*Math.cos(.981746875),o=.5*Math.cos(3*3.14159/8),s=.5*Math.cos(1.374445625),c=[,,,,],l=[,,,,],u=[,,,,],d=[,,,,];for(let f=0;f<8;++f){let p=f*8;c[0]=r*e[p+2],c[1]=o*e[p+2],c[2]=r*e[p+6],c[3]=o*e[p+6],l[0]=n*e[p+1]+i*e[p+3]+a*e[p+5]+s*e[p+7],l[1]=i*e[p+1]-s*e[p+3]-n*e[p+5]-a*e[p+7],l[2]=a*e[p+1]-n*e[p+3]+s*e[p+5]+i*e[p+7],l[3]=s*e[p+1]-a*e[p+3]+i*e[p+5]-n*e[p+7],u[0]=t*(e[p+0]+e[p+4]),u[3]=t*(e[p+0]-e[p+4]),u[1]=c[0]+c[3],u[2]=c[1]-c[2],d[0]=u[0]+u[1],d[1]=u[3]+u[2],d[2]=u[3]-u[2],d[3]=u[0]-u[1],e[p+0]=d[0]+l[0],e[p+1]=d[1]+l[1],e[p+2]=d[2]+l[2],e[p+3]=d[3]+l[3],e[p+4]=d[3]-l[3],e[p+5]=d[2]-l[2],e[p+6]=d[1]-l[1],e[p+7]=d[0]-l[0]}for(let f=0;f<8;++f)c[0]=r*e[16+f],c[1]=o*e[16+f],c[2]=r*e[48+f],c[3]=o*e[48+f],l[0]=n*e[8+f]+i*e[24+f]+a*e[40+f]+s*e[56+f],l[1]=i*e[8+f]-s*e[24+f]-n*e[40+f]-a*e[56+f],l[2]=a*e[8+f]-n*e[24+f]+s*e[40+f]+i*e[56+f],l[3]=s*e[8+f]-a*e[24+f]+i*e[40+f]-n*e[56+f],u[0]=t*(e[f]+e[32+f]),u[3]=t*(e[f]-e[32+f]),u[1]=c[0]+c[3],u[2]=c[1]-c[2],d[0]=u[0]+u[1],d[1]=u[3]+u[2],d[2]=u[3]-u[2],d[3]=u[0]-u[1],e[0+f]=d[0]+l[0],e[8+f]=d[1]+l[1],e[16+f]=d[2]+l[2],e[24+f]=d[3]+l[3],e[32+f]=d[3]-l[3],e[40+f]=d[2]-l[2],e[48+f]=d[1]-l[1],e[56+f]=d[0]-l[0]}function M(e){for(let t=0;t<64;++t){let n=e[0][t],r=e[1][t],i=e[2][t];e[0][t]=n+1.5747*i,e[1][t]=n-.1873*r-.4682*i,e[2][t]=n+1.8556*r}}let N=new Float32Array(1),ne=new Uint32Array(N.buffer);function P(e){N[0]=e;let t=ne[0],n=t>>>16&32768,r=t&0x7fffffff;return r>=0x47800000?n|(r>0x7f800000?32256:31744):r<947912704?(N[0]=Math.abs(e)+.5,n|ne[0]-0x3f000000):n|r+4095+(r>>>13&1)-939524096>>>13}function F(e,t,r){if(i===null){i=new Uint16Array(65536);for(let e=1;e<65536;++e){if((e&31744)==31744)continue;let t=Q.fromHalfFloat(e),r=Math.abs(t),a=r<=1?r**2.2:n**(r-1);i[e]=P(t<0?-a:a)}}for(let n=0;n<64;++n)t[r+n]=i[P(e[n])]}function re(e){return new DataView(e.array.buffer,e.offset.value,e.size)}function I(e){let t=e.viewer.buffer.slice(e.offset.value,e.offset.value+e.size),n=new Uint8Array(D(t)),r=new Uint8Array(n.length);return w(n),E(n,r),new DataView(r.buffer)}function ie(e){let t=a4(e.array.slice(e.offset.value,e.offset.value+e.size)),n=new Uint8Array(t.length);return w(t),E(t,n),new DataView(n.buffer)}function ae(e){let t=e.viewer,n={value:e.offset.value},r=new Uint16Array(e.columns*e.lines*(e.inputChannels.length*e.type)),i=new Uint8Array(8192),a=0,o=Array(e.inputChannels.length);for(let t=0,n=e.inputChannels.length;t<n;t++)o[t]={},o[t].start=a,o[t].end=o[t].start,o[t].nx=e.columns,o[t].ny=e.lines,o[t].size=e.type,a+=o[t].nx*o[t].ny*o[t].size;let s=_e(t,n),c=_e(t,n);if(c>=8192)throw Error(`THREE.EXRLoader: Something is wrong with PIZ_COMPRESSION BITMAP_SIZE`);if(s<=c)for(let e=0;e<c-s+1;e++)i[e+s]=pe(t,n);let l=new Uint16Array(65536),u=function(e,t){let n=0;for(let r=0;r<65536;++r)(r==0||e[r>>3]&1<<(r&7))&&(t[n++]=r);let r=n-1;for(;n<65536;)t[n++]=0;return r}(i,l),d=de(t,n);C(e.array,t,n,d,r,a);for(let t=0;t<e.inputChannels.length;++t){let e=o[t];for(let n=0;n<o[t].size;++n)S(r,e.start+n,e.nx,e.size,e.ny,e.nx*e.size,u)}{let e=a;for(let t=0;t<e;++t)r[t]=l[r[t]]}let f=0,p=new Uint8Array(r.buffer.byteLength);for(let t=0;t<e.lines;t++)for(let t=0;t<e.inputChannels.length;t++){let e=o[t],n=e.nx*e.size,i=new Uint8Array(r.buffer,e.end*2,n*2);p.set(i,f),f+=n*2,e.end+=n}return new DataView(p.buffer)}function oe(e){let t=a4(e.array.slice(e.offset.value,e.offset.value+e.size)),n=e.inputChannels.length*e.lines*e.columns*e.totalBytes,r=new ArrayBuffer(n),i=new DataView(r),a=0,o=0,s=[,,,,];for(let n=0;n<e.lines;n++)for(let n=0;n<e.inputChannels.length;n++){let r=0;switch(e.inputChannels[n].pixelType){case 1:s[0]=a,s[1]=s[0]+e.columns,a=s[1]+e.columns;for(let n=0;n<e.columns;++n){let e=t[s[0]++]<<8|t[s[1]++];r+=e,i.setUint16(o,r,!0),o+=2}break;case 2:s[0]=a,s[1]=s[0]+e.columns,s[2]=s[1]+e.columns,a=s[2]+e.columns;for(let n=0;n<e.columns;++n){let e=t[s[0]++]<<24|t[s[1]++]<<16|t[s[2]++]<<8;r+=e,i.setUint32(o,r,!0),o+=4}}}return i}function se(e){let t=e.array,n=e.offset.value,i=e.columns,a=e.lines,o=e.inputChannels,s=e.totalBytes,c=ot.compression===`B44A_COMPRESSION`,l=new Uint8Array(a*i*s),u=new Uint16Array(16),d=0;for(let e=0;e<o.length;e++){let f=o[e],p=f.pixelType*2,m=Math.ceil(i/f.xSampling),h=Math.ceil(a/f.ySampling),g=f.xSampling===1&&f.ySampling===1;if(f.pixelType!==1){for(let e=0;e<h;e++)if(g){let r=e*i*s+d*i;for(let e=0;e<m*p;e++)l[r+e]=t[n++]}else n+=m*p;d+=p;continue}let _=Math.ceil(m/4),v=Math.ceil(h/4);for(let e=0;e<v;e++)for(let o=0;o<_;o++){if(c&&t[n+2]>=52){let e=t[n]<<8|t[n+1],r=e&32768?e&32767:~e&65535;u.fill(r),n+=3}else{let e=t[n]<<8|t[n+1],r=t[n+2]>>2,i=32<<r,a=e+((t[n+2]<<4|t[n+3]>>4)&63)*(1<<r)-i&65535,o=a+((t[n+3]<<2|t[n+4]>>6)&63)*(1<<r)-i&65535,s=o+(t[n+4]&63)*(1<<r)-i&65535,c=e+(t[n+5]>>2&63)*(1<<r)-i&65535,l=a+((t[n+5]<<4|t[n+6]>>4)&63)*(1<<r)-i&65535,d=o+((t[n+6]<<2|t[n+7]>>6)&63)*(1<<r)-i&65535,f=s+(t[n+7]&63)*(1<<r)-i&65535,p=c+(t[n+8]>>2&63)*(1<<r)-i&65535,m=l+((t[n+8]<<4|t[n+9]>>4)&63)*(1<<r)-i&65535,h=d+((t[n+9]<<2|t[n+10]>>6)&63)*(1<<r)-i&65535,g=f+(t[n+10]&63)*(1<<r)-i&65535,_=[e,c,p,p+(t[n+11]>>2&63)*(1<<r)-i&65535,a,l,m,m+((t[n+11]<<4|t[n+12]>>4)&63)*(1<<r)-i&65535,o,d,h,h+((t[n+12]<<2|t[n+13]>>6)&63)*(1<<r)-i&65535,s,f,g,g+(t[n+13]&63)*(1<<r)-i&65535];for(let e=0;e<16;e++)u[e]=_[e]&32768?_[e]&32767:~_[e]&65535;n+=14}if(f.pLinear){if(r===null){r=new Uint16Array(65536);for(let e=0;e<65536;e++)if((e&31744)==31744||e>32768)r[e]=0;else{let t=Q.fromHalfFloat(e);r[e]=t<=0?0:Q.toHalfFloat(8*Math.log(t))}}for(let e=0;e<16;e++)u[e]=r[u[e]]}for(let t=0;t<4;t++){let n=e*4+t;if(!(n>=h))for(let e=0;e<4;e++){let r=o*4+e;if(r>=m)continue;let c=u[t*4+e];for(let e=0;e<f.ySampling;e++){let t=n*f.ySampling+e;if(!(t>=a))for(let e=0;e<f.xSampling;e++){let n=r*f.xSampling+e;if(n>=i)continue;let a=t*i*s+d*i+n*2;l[a]=c&255,l[a+1]=c>>8&255}}}}}d+=2}return new DataView(l.buffer)}function ce(e){let t=e.viewer,n={value:e.offset.value},r=new Uint8Array(e.columns*e.lines*(e.inputChannels.length*e.type*2)),i={version:me(t,n),unknownUncompressedSize:me(t,n),unknownCompressedSize:me(t,n),acCompressedSize:me(t,n),dcCompressedSize:me(t,n),rleCompressedSize:me(t,n),rleUncompressedSize:me(t,n),rleRawSize:me(t,n),totalAcUncompressedCount:me(t,n),totalDcUncompressedCount:me(t,n),acCompression:me(t,n)};if(i.version<2)throw Error(`THREE.EXRLoader: `+ot.compression+` version `+i.version+` is unsupported`);let a=[],o=_e(t,n)-2;for(;o>0;){let e=le(t.buffer,n),r=pe(t,n),i=r>>2&3,s=(r>>4)-1,c=new Int8Array([s])[0],l=pe(t,n);a.push({name:e,index:c,type:l,compression:i}),o-=e.length+3}let s=ot.channels,c=Array(e.inputChannels.length);for(let t=0;t<e.inputChannels.length;++t){let n=c[t]={},r=s[t];n.name=r.name,n.compression=0,n.decoded=!1,n.type=r.pixelType,n.pLinear=r.pLinear,n.width=e.columns,n.height=e.lines}let l={idx:[,,,]},u,d,f;for(let t=0;t<e.inputChannels.length;++t){let e=c[t],n=e.name.lastIndexOf(`.`),r=n>=0?e.name.substring(n+1):e.name;for(let n=0;n<a.length;++n){let i=a[n];r===i.name&&e.type===i.type&&(e.compression=i.compression,i.index>=0&&(l.idx[i.index]=t),e.offset=t)}}if(i.acCompressedSize>0)switch(i.acCompression){case 0:u=new Uint16Array(i.totalAcUncompressedCount),C(e.array,t,n,i.acCompressedSize,u,i.totalAcUncompressedCount);break;case 1:let r=a4(e.array.slice(n.value,n.value+i.totalAcUncompressedCount));u=new Uint16Array(r.buffer),n.value+=i.totalAcUncompressedCount}if(i.dcCompressedSize>0){let t={array:e.array,offset:n,size:i.dcCompressedSize};d=new Uint16Array(ie(t).buffer),n.value+=i.dcCompressedSize}i.rleRawSize>0&&(f=D(a4(e.array.slice(n.value,n.value+i.rleCompressedSize)).buffer),n.value+=i.rleCompressedSize);let p=0,m=Array(c.length);for(let e=0;e<m.length;++e)m[e]=[];for(let t=0;t<e.lines;++t)for(let t=0;t<c.length;++t)m[t].push(p),p+=c[t].width*e.type*2;l.idx[0]!==void 0&&c[l.idx[0]]&&function(e,t,n,r,i,a){let o=new DataView(a.buffer),s=n[e.idx[0]].width,c=n[e.idx[0]].height,l=Math.floor(s/8),u=Math.ceil(s/8),d=Math.ceil(c/8),f=s-(u-1)*8,p=c-(d-1)*8,m={value:0},h=[,,,],g=[,,,],_=[,,,],v=[,,,],y=[,,,];for(let n=0;n<3;++n)y[n]=t[e.idx[n]],h[n]=n<1?0:h[n-1]+u*d,g[n]=new Float32Array(64),_[n]=new Uint16Array(64),v[n]=new Uint16Array(u*64);for(let t=0;t<d;++t){let a=8;t==d-1&&(a=p);let s=8;for(let e=0;e<u;++e){e==u-1&&(s=f);for(let e=0;e<3;++e)_[e].fill(0),_[e][0]=i[h[e]++],A(m,r,_[e]),te(_[e],g[e]),j(g[e]);M(g);for(let t=0;t<3;++t)F(g[t],v[t],e*64)}let c=0;for(let r=0;r<3;++r){let i=n[e.idx[r]].type;for(let e=8*t;e<8*t+a;++e){c=y[r][e];for(let t=0;t<l;++t){let n=t*64+(e&7)*8;o.setUint16(c+0*i,v[r][n+0],!0),o.setUint16(c+2*i,v[r][n+1],!0),o.setUint16(c+4*i,v[r][n+2],!0),o.setUint16(c+6*i,v[r][n+3],!0),o.setUint16(c+8*i,v[r][n+4],!0),o.setUint16(c+10*i,v[r][n+5],!0),o.setUint16(c+12*i,v[r][n+6],!0),o.setUint16(c+14*i,v[r][n+7],!0),c+=16*i}}if(l!=u)for(let e=8*t;e<8*t+a;++e){let t=y[r][e]+8*l*2*i,n=l*64+(e&7)*8;for(let e=0;e<s;++e)o.setUint16(t+e*2*i,v[r][n+e],!0)}}}let b=new Uint16Array(s);o=new DataView(a.buffer);for(let t=0;t<3;++t){n[e.idx[t]].decoded=!0;let r=n[e.idx[t]].type;if(n[t].type==2)for(let e=0;e<c;++e){let n=y[t][e];for(let e=0;e<s;++e)b[e]=o.getUint16(n+e*2*r,!0);for(let e=0;e<s;++e)o.setFloat32(n+e*2*r,Q.fromHalfFloat(b[e]),!0)}}}(l,m,c,u,d,r);for(let t=0;t<c.length;++t){let n=c[t];if(!n.decoded)switch(n.compression){case 2:let i=0,a=0;for(let o=0;o<e.lines;++o){let e=m[t][i];for(let t=0;t<n.width;++t){for(let t=0;t<2*n.type;++t)r[e++]=f[a+t*n.width*n.height];a++}i++}break;case 1:O(t,m,c,u,d,r);break;default:throw Error(`THREE.EXRLoader: unsupported channel compression`)}}return new DataView(r.buffer)}function le(e,t){let n=new Uint8Array(e),r=0;for(;n[t.value+r]!=0;)r+=1;let i=new TextDecoder().decode(n.slice(t.value,t.value+r));return t.value=t.value+r+1,i}function ue(e,t){let n=e.getInt32(t.value,!0);return t.value+=4,n}function de(e,t){let n=e.getUint32(t.value,!0);return t.value+=4,n}function fe(e,t){let n=e[t.value];return t.value+=1,n}function pe(e,t){let n=e.getUint8(t.value);return t.value+=1,n}let me=function(e,t){let n=Number(e.getBigInt64(t.value,!0));return t.value+=8,n};function he(e,t){let n=e.getFloat32(t.value,!0);return t.value+=4,n}function ge(e,t){return Q.toHalfFloat(he(e,t))}function _e(e,t){let n=e.getUint16(t.value,!0);return t.value+=2,n}function ve(e,t){return Q.fromHalfFloat(_e(e,t))}function ye(e,t,n,r,i){if(r===`string`||r===`stringvector`||r===`iccProfile`)return function(e,t,n){let r=new TextDecoder().decode(new Uint8Array(e).slice(t.value,t.value+n));return t.value+=n,r}(t,n,i);if(r===`chlist`)return function(e,t,n,r){let i=n.value,a=[];for(;n.value<i+r-1;){let r=le(t,n),i=ue(e,n),o=pe(e,n);n.value+=3;let s=ue(e,n),c=ue(e,n);a.push({name:r,pixelType:i,pLinear:o,xSampling:s,ySampling:c})}return n.value+=1,a}(e,t,n,i);if(r===`chromaticities`)return{redX:he(e,n),redY:he(e,n),greenX:he(e,n),greenY:he(e,n),blueX:he(e,n),blueY:he(e,n),whiteX:he(e,n),whiteY:he(e,n)};if(r===`compression`)return[`NO_COMPRESSION`,`RLE_COMPRESSION`,`ZIPS_COMPRESSION`,`ZIP_COMPRESSION`,`PIZ_COMPRESSION`,`PXR24_COMPRESSION`,`B44_COMPRESSION`,`B44A_COMPRESSION`,`DWAA_COMPRESSION`,`DWAB_COMPRESSION`][pe(e,n)];if(r===`box2i`)return{xMin:ue(e,n),yMin:ue(e,n),xMax:ue(e,n),yMax:ue(e,n)};if(r===`envmap`)return[`ENVMAP_LATLONG`,`ENVMAP_CUBE`][pe(e,n)];if(r===`tiledesc`)return function(e,t){let n=[`ONE_LEVEL`,`MIPMAP_LEVELS`,`RIPMAP_LEVELS`],r=[`ROUND_DOWN`,`ROUND_UP`],i=de(e,t),a=de(e,t),o=pe(e,t);return{xSize:i,ySize:a,levelMode:n[o&15],roundingMode:r[o>>4]}}(e,n);if(r===`lineOrder`)return[`INCREASING_Y`,`DECREASING_Y`,`RANDOM_Y`][pe(e,n)];if(r===`float`)return he(e,n);if(r===`v2f`)return[he(e,n),he(e,n)];if(r===`v3f`)return[he(e,n),he(e,n),he(e,n)];if(r===`int`)return ue(e,n);if(r===`rational`)return[ue(e,n),de(e,n)];if(r===`timecode`)return[de(e,n),de(e,n)];if(r===`preview`||r===`deepImageState`||r===`idmanifest`)return n.value+=i,`skipped`;n.value+=i}function be(e,t){let n=Math.log2(e);return t==`ROUND_DOWN`?Math.floor(n):Math.ceil(n)}function xe(e,t,n,r){let i=Array(e);for(let a=0;a<e;a++){let e=1<<a,o=t/e|0;r==`ROUND_UP`&&o*e<t&&(o+=1),i[a]=(Math.max(o,1)+n-1)/n|0}return i}function Se(){let e=this,t=e.offset,n={value:0};for(let r=0;r<e.tileCount;r++){let r=ue(e.viewer,t),i=ue(e.viewer,t);t.value+=8,e.size=de(e.viewer,t);let a=r*e.blockWidth,o=i*e.blockHeight;e.columns=a+e.blockWidth>e.width?e.width-a:e.blockWidth,e.lines=o+e.blockHeight>e.height?e.height-o:e.blockHeight;let s=e.columns*e.totalBytes,c=e.size<e.lines*s?e.uncompress(e):re(e);t.value+=e.size;for(let t=0;t<e.lines;t++){let r=t*e.columns*e.totalBytes;for(let i=0;i<e.inputChannels.length;i++){let s=ot.channels[i].name,l=e.channelByteOffsets[s]*e.columns,u=e.decodeChannels[s];if(u===void 0)continue;n.value=r+l;let d=(e.height-(1+o+t))*e.outLineWidth;for(let t=0;t<e.columns;t++){let r=d+(t+a)*e.outputChannels+u;e.byteArray[r]=e.getter(c,n)}}}}}function Ce(){let e=this,t=e.offset,n={value:0};for(let r=0;r<e.height/e.blockHeight;r++){let r=ue(e.viewer,t)-ot.dataWindow.yMin;e.size=de(e.viewer,t),e.lines=r+e.blockHeight>e.height?e.height-r:e.blockHeight;let i=e.columns*e.totalBytes,a=e.size<e.lines*i?e.uncompress(e):re(e);t.value+=e.size;for(let t=0;t<e.lines;t++){let o=r+t,s=t*i,c=(e.height-1-o)*e.outLineWidth;for(let t=0;t<e.inputChannels.length;t++){let r=ot.channels[t].name,i=e.channelByteOffsets[r]*e.columns,o=e.decodeChannels[r];if(o!==void 0){n.value=s+i;for(let t=0;t<e.columns;t++){let r=c+t*e.outputChannels+o;e.byteArray[r]=e.getter(a,n)}}}}}}function we(){let e=this,t=e.chunkOffsets,n={value:0};for(let r=0;r<t.length;r++){let i={value:t[r]};i.value+=4;let a=ue(e.viewer,i)-ot.dataWindow.yMin;e.size=de(e.viewer,i),e.lines=a+e.blockHeight>e.height?e.height-a:e.blockHeight;let o=e.columns*e.totalBytes,s=e.size<e.lines*o,c=e.offset;e.offset=i;let l=s?e.uncompress(e):re(e);e.offset=c;for(let t=0;t<e.lines;t++){let r=a+t,i=t*o,s=(e.height-1-r)*e.outLineWidth;for(let t=0;t<e.inputChannels.length;t++){let r=ot.channels[t].name,a=e.channelByteOffsets[r]*e.columns,o=e.decodeChannels[r];if(o!==void 0){n.value=i+a;for(let t=0;t<e.columns;t++){let r=s+t*e.outputChannels+o;e.byteArray[r]=e.getter(l,n)}}}}}}function Te(e,t,n,r){if(n===0)return null;let i=e.slice(t,t+n);switch(r){case`NO_COMPRESSION`:return new DataView(i.buffer,i.byteOffset,i.byteLength);case`RLE_COMPRESSION`:{let e=new Uint8Array(D(i.buffer.slice(i.byteOffset,i.byteOffset+i.byteLength))),t=new Uint8Array(e.length);return w(e),E(e,t),new DataView(t.buffer)}case`ZIPS_COMPRESSION`:{let e=a4(i),t=new Uint8Array(e.length);return w(e),E(e,t),new DataView(t.buffer)}default:throw Error(`THREE.EXRLoader: `+r+` is unsupported for deep data`)}}function Ee(){let e=this,t=e.chunkOffsets,n=e.width,r=e.height,i=e.deepChannels,a=ot.compression,o=e.multiPart,s=e.decodeChannels,c=e.outputChannels,l=e.byteArray instanceof Uint16Array,u=-1;for(let e=0;e<i.length;e++)if(i[e].name===`A`){u=e;break}for(let d=0;d<t.length;d++){let f={value:t[d]};o&&(f.value+=4);let p=ue(e.viewer,f)-ot.dataWindow.yMin,m=me(e.viewer,f),h=me(e.viewer,f);me(e.viewer,f);let g=Te(e.array,f.value,m,a);if(f.value+=m,g===null)continue;let _=new Uint32Array(n);for(let e=0;e<n;e++)_[e]=g.getUint32(e*4,!0);let v=_[n-1];if(v===0){f.value+=h;continue}let y=Te(e.array,f.value,h,a),b=[],x=0;for(let e=0;e<i.length;e++)b.push(x),x+=v*i[e].bytesPerSample;let S=(r-1-p)*e.outLineWidth;for(let t=0;t<n;t++){let n=t===0?0:_[t-1],r=_[t]-n;if(r===0)continue;let a=new Float32Array(c),o=0;for(let e=0;e<r;e++){let t=n+e,r=1-o;if(r<=0)break;let c=1;if(u>=0){let e=i[u].bytesPerSample,n=b[u]+t*e;c=e===2?Q.fromHalfFloat(y.getUint16(n,!0)):y.getFloat32(n,!0)}for(let e=0;e<i.length;e++){let n=i[e],o=s[n.name];if(o===void 0)continue;let c=n.bytesPerSample,l=b[e]+t*c,u=c===2?Q.fromHalfFloat(y.getUint16(l,!0)):y.getFloat32(l,!0);a[o]+=u*r}o+=c*r}s.A!==void 0&&(a[s.A]=o);let d=S+t*c;for(let t=0;t<c;t++)e.byteArray[d+t]=l?Q.toHalfFloat(a[t]):a[t]}}}function et(e,t,n){let r={},i=!1;for(;;){let a=le(t,n);if(a===``)break;i=!0;let o=le(t,n),s=ye(e,t,n,o,de(e,n));s===void 0?console.warn(`THREE.EXRLoader: Skipped unknown header attribute type '${o}'.`):r[a]=s}return i?r:null}let tt={value:0},nt=new DataView(e),rt=new Uint8Array(e),it=function(e,t,n){if(e.getUint32(0,!0)!=20000630)throw Error(`THREE.EXRLoader: Provided file doesn't appear to be in OpenEXR format.`);let r=e.getUint8(4),i=e.getUint8(5),a={singleTile:!!(i&2),longName:!!(i&4),deepFormat:!!(i&8),multiPart:!!(i&16)};n.value=8;let o=[];if(a.multiPart){for(;;){let i=et(e,t,n);if(i===null)break;i.version=r,i.spec=a,o.push(i)}if(o.length===0)throw Error(`THREE.EXRLoader: No valid part headers found.`)}else{let i=et(e,t,n);i.version=r,i.spec=a,o.push(i)}return o}(nt,e,tt),at=Math.max(0,Math.min(this.part,it.length-1)),ot=it[at];if(ot.spec.multiPart||ot.spec.deepFormat)for(let e=0;e<it.length;e++){let t=it[e].chunkCount;if(e===at){ot._chunkOffsets=[];for(let e=0;e<t;e++)ot._chunkOffsets.push(me(nt,tt))}else for(let e=0;e<t;e++)me(nt,tt)}let st=function(e,t,n,r,i,a){let o={size:0,viewer:t,array:n,offset:r,width:e.dataWindow.xMax-e.dataWindow.xMin+1,height:e.dataWindow.yMax-e.dataWindow.yMin+1,inputChannels:e.channels,channelByteOffsets:{},shouldExpand:!1,yCbCr:!1,totalBytes:null,columns:null,lines:null,type:null,uncompress:null,getter:null,format:null,colorSpace:z};switch(e.compression){case`NO_COMPRESSION`:o.blockHeight=1,o.uncompress=re;break;case`RLE_COMPRESSION`:o.blockHeight=1,o.uncompress=I;break;case`ZIPS_COMPRESSION`:o.blockHeight=1,o.uncompress=ie;break;case`ZIP_COMPRESSION`:o.blockHeight=16,o.uncompress=ie;break;case`PIZ_COMPRESSION`:o.blockHeight=32,o.uncompress=ae;break;case`PXR24_COMPRESSION`:o.blockHeight=16,o.uncompress=oe;break;case`B44_COMPRESSION`:case`B44A_COMPRESSION`:o.blockHeight=32,o.uncompress=se;break;case`DWAA_COMPRESSION`:o.blockHeight=32,o.uncompress=ce;break;case`DWAB_COMPRESSION`:o.blockHeight=256,o.uncompress=ce;break;default:throw Error(`THREE.EXRLoader: `+e.compression+` is unsupported`)}let s={};for(let t of e.channels)switch(t.name){case`BY`:case`RY`:case`Y`:case`R`:case`G`:case`B`:case`A`:s[t.name]=!0,o.type=t.pixelType}let c=!1,l=!1;if(s.Y&&s.RY&&s.BY)o.outputChannels=4,o.yCbCr=!0;else if(s.R&&s.G&&s.B)o.outputChannels=4;else if(s.Y)o.outputChannels=1;else throw Error(`THREE.EXRLoader: file contains unsupported data channels.`);switch(o.outputChannels){case 4:a==1023?(c=!s.A,o.format=T,o.colorSpace=z,o.outputChannels=4,o.decodeChannels={R:0,G:1,B:2,A:3}):a==1030?(o.format=k,o.colorSpace=z,o.outputChannels=2,o.decodeChannels={R:0,G:1}):a==1028?(o.format=ee,o.colorSpace=z,o.outputChannels=1,o.decodeChannels={R:0}):l=!0;break;case 1:a==1023?(c=!0,o.format=T,o.colorSpace=z,o.outputChannels=4,o.shouldExpand=!0,o.decodeChannels={Y:0}):a==1030?(o.format=k,o.colorSpace=z,o.outputChannels=2,o.shouldExpand=!0,o.decodeChannels={Y:0}):a==1028?(o.format=ee,o.colorSpace=z,o.outputChannels=1,o.decodeChannels={Y:0}):l=!0;break;default:l=!0}if(l)throw Error(`THREE.EXRLoader: invalid output format for specified file.`);if(o.yCbCr&&(o.format=T,o.outputChannels=4,o.decodeChannels={Y:0,RY:1,BY:2},c=!0),o.type==1)switch(i){case g:o.getter=ve;break;case _:o.getter=_e}else if(o.type==2)switch(i){case g:o.getter=he;break;case _:o.getter=ge}else throw Error(`THREE.EXRLoader: unsupported pixelType `+o.type+` for `+e.compression+`.`);o.columns=o.width;let u=o.width*o.height*o.outputChannels;switch(i){case g:o.byteArray=new Float32Array(u),c&&o.byteArray.fill(1,0,u);break;case _:o.byteArray=new Uint16Array(u),c&&o.byteArray.fill(15360,0,u);break;default:console.error(`THREE.EXRLoader: unsupported type: `,i)}let d=0;for(let t of e.channels)o.decodeChannels[t.name]!==void 0&&(o.channelByteOffsets[t.name]=d),d+=t.pixelType*2;if(o.totalBytes=d,o.outLineWidth=o.width*o.outputChannels,e.spec.deepFormat){o.deepChannels=[];let t=0;for(let n of e.channels){let e=n.pixelType===0?4:n.pixelType*2;o.deepChannels.push({name:n.name,pixelType:n.pixelType,bytesPerSample:e}),t+=e}o.deepBytesPerSample=t,o.chunkOffsets=e._chunkOffsets,o.multiPart=e.spec.multiPart,o.decode=Ee.bind(o)}else if(e.spec.singleTile){o.blockHeight=e.tiles.ySize,o.blockWidth=e.tiles.xSize;let n=function(e,t,n){let r=0;switch(e.levelMode){case`ONE_LEVEL`:r=1;break;case`MIPMAP_LEVELS`:r=be(Math.max(t,n),e.roundingMode)+1;break;case`RIPMAP_LEVELS`:throw Error(`THREE.EXRLoader: RIPMAP_LEVELS tiles currently unsupported.`)}return r}(e.tiles,o.width,o.height),i=xe(n,o.width,e.tiles.xSize,e.tiles.roundingMode),a=xe(n,o.height,e.tiles.ySize,e.tiles.roundingMode);o.tileCount=i[0]*a[0];for(let e=0;e<n;e++)for(let n=0;n<a[e];n++)for(let n=0;n<i[e];n++)me(t,r);o.decode=Se.bind(o)}else if(e.spec.multiPart)o.blockWidth=o.width,o.chunkOffsets=e._chunkOffsets,o.decode=we.bind(o);else{o.blockWidth=o.width;let e=Math.ceil(o.height/o.blockHeight);for(let n=0;n<e;n++)me(t,r);o.decode=Ce.bind(o)}return o}(ot,nt,rt,tt,this.type,this.outputFormat);if(st.decode(),st.shouldExpand){let e=st.byteArray;if(this.outputFormat==1023)for(let t=0;t<e.length;t+=4)e[t+2]=e[t+1]=e[t];else if(this.outputFormat==1030)for(let t=0;t<e.length;t+=2)e[t+1]=e[t]}if(st.yCbCr){let e=st.byteArray,t=st.width*st.height;if(this.type===1016)for(let n=0;n<t;n++){let t=n*4,r=Q.fromHalfFloat(e[t]),i=Q.fromHalfFloat(e[t+1]),a=Q.fromHalfFloat(e[t+2]),o=(1+i)*r,s=(1+a)*r,c=(r-o*.2126-s*.0722)/.7152;e[t]=Q.toHalfFloat(Math.max(0,o)),e[t+1]=Q.toHalfFloat(Math.max(0,c)),e[t+2]=Q.toHalfFloat(Math.max(0,s))}else for(let n=0;n<t;n++){let t=n*4,r=e[t],i=e[t+1],a=e[t+2],o=(1+i)*r,s=(1+a)*r;e[t]=Math.max(0,o),e[t+1]=Math.max(0,(r-o*.2126-s*.0722)/.7152),e[t+2]=Math.max(0,s)}}return{header:ot,width:st.width,height:st.height,data:st.byteArray,format:st.format,colorSpace:st.colorSpace,type:this.type,minFilter:s,magFilter:s,generateMipmaps:!1,flipY:!1}}setDataType(e){return this.type=e,this}setOutputFormat(e){return this.outputFormat=e,this}setPart(e){return this.part=e,this}};new Int32Array(new Float64Array(1).buffer);function c4(e,t){if(t===0)return console.warn(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles.`),e;if(t===2||t===1){let n=e.getIndex();if(n===null){let t=[],r=e.getAttribute(`position`);if(r!==void 0){for(let e=0;e<r.count;e++)t.push(e);e.setIndex(t),n=e.getIndex()}else return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.`),e}let r=n.count-2,i=[];if(t===2)for(let e=1;e<=r;e++)i.push(n.getX(0)),i.push(n.getX(e)),i.push(n.getX(e+1));else for(let e=0;e<r;e++)e%2==0?(i.push(n.getX(e)),i.push(n.getX(e+1)),i.push(n.getX(e+2))):(i.push(n.getX(e+2)),i.push(n.getX(e+1)),i.push(n.getX(e)));return i.length/3!==r&&console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.`),e.setIndex(i),e.clearGroups(),e}return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:`,t),e}function l4(e){let t=new Map,n=new Map,r=e.clone();return u4(e,r,function(e,r){t.set(r,e),n.set(e,r)}),r.traverse(function(e){if(!e.isSkinnedMesh)return;let r=t.get(e),i=r.skeleton.bones;e.skeleton=r.skeleton.clone(),e.bindMatrix.copy(r.bindMatrix),e.skeleton.bones=i.map(function(e){return n.get(e)}),e.bind(e.skeleton,e.bindMatrix)}),r}function u4(e,t,n){n(e,t);for(let r=0;r<e.children.length;r++)u4(e.children[r],t.children[r],n)}var d4=class extends bp{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new v4(e)}),this.register(function(e){return new y4(e)}),this.register(function(e){return new b4(e)}),this.register(function(e){return new n3(e)}),this.register(function(e){return new r3(e)}),this.register(function(e){return new i3(e)}),this.register(function(e){return new S4(e)}),this.register(function(e){return new C4(e)}),this.register(function(e){return new w4(e)}),this.register(function(e){return new T4(e)}),this.register(function(e){return new _4(e)}),this.register(function(e){return new E4(e)}),this.register(function(e){return new x4(e)}),this.register(function(e){return new t3(e)}),this.register(function(e){return new e3(e)}),this.register(function(e){return new h4(e)}),this.register(function(e){return new a3(e,m4.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new a3(e,m4.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new o3(e)})}load(e,t,n,r){let i=this,a;if(this.resourcePath!==``)a=this.resourcePath;else if(this.path!==``){let t=xm.extractUrlBase(e);a=xm.resolveURL(t,this.path)}else a=xm.extractUrlBase(e);this.manager.itemStart(e);let o=function(t){r?r(t):console.error(t),i.manager.itemError(e),i.manager.itemEnd(e)},s=new Cp(this.manager);s.setPriority(this.priority),s.setCache(this.cache),s.setPath(this.path),s.setResponseType(`arraybuffer`),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(e,function(n){try{i.parse(n,a,function(n){t(n),i.manager.itemEnd(e)},o)}catch(e){o(e)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let i,a={},o={},s=new TextDecoder;if(typeof e==`string`)i=JSON.parse(e);else if(e instanceof ArrayBuffer){if(s.decode(new Uint8Array(e,0,4))===s3){try{a[m4.KHR_BINARY_GLTF]=new u3(e)}catch(e){r&&r(e);return}i=JSON.parse(a[m4.KHR_BINARY_GLTF].content)}else i=JSON.parse(s.decode(e))}else i=e;if(i.asset===void 0||i.asset.version[0]<2){r&&r(Error(`THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported.`));return}let c=new s6(i,{path:t||this.resourcePath||``,crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let e=0;e<this.pluginCallbacks.length;e++){let t=this.pluginCallbacks[e](c);t.name||console.error(`THREE.GLTFLoader: Invalid plugin found: missing name`),o[t.name]=t,a[t.name]=!0}if(i.extensionsUsed)for(let e=0;e<i.extensionsUsed.length;++e){let t=i.extensionsUsed[e],n=i.extensionsRequired||[];switch(t){case m4.KHR_MATERIALS_UNLIT:a[t]=new g4;break;case m4.KHR_DRACO_MESH_COMPRESSION:a[t]=new d3(i,this.dracoLoader);break;case m4.KHR_TEXTURE_TRANSFORM:a[t]=new f3;break;case m4.KHR_MESH_QUANTIZATION:a[t]=new p3;break;default:n.indexOf(t)>=0&&o[t]===void 0&&console.warn(`THREE.GLTFLoader: Unknown extension "`+t+`".`)}}c.setExtensions(a),c.setPlugins(o),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,i){n.parse(e,t,r,i)})}};function f4(){let e={};return{get:function(t){return e[t]},add:function(t,n){e[t]=n},remove:function(t){delete e[t]},removeAll:function(){e={}}}}function p4(e,t,n){let r=e.json.materials[t];return r.extensions&&r.extensions[n]?r.extensions[n]:null}var m4={KHR_BINARY_GLTF:`KHR_binary_glTF`,KHR_DRACO_MESH_COMPRESSION:`KHR_draco_mesh_compression`,KHR_LIGHTS_PUNCTUAL:`KHR_lights_punctual`,KHR_MATERIALS_CLEARCOAT:`KHR_materials_clearcoat`,KHR_MATERIALS_DIFFUSE_ROUGHNESS:`KHR_materials_diffuse_roughness`,KHR_MATERIALS_DISPERSION:`KHR_materials_dispersion`,KHR_MATERIALS_IOR:`KHR_materials_ior`,KHR_MATERIALS_SHEEN:`KHR_materials_sheen`,KHR_MATERIALS_SPECULAR:`KHR_materials_specular`,KHR_MATERIALS_TRANSMISSION:`KHR_materials_transmission`,KHR_MATERIALS_IRIDESCENCE:`KHR_materials_iridescence`,KHR_MATERIALS_ANISOTROPY:`KHR_materials_anisotropy`,KHR_MATERIALS_UNLIT:`KHR_materials_unlit`,KHR_MATERIALS_VOLUME:`KHR_materials_volume`,KHR_TEXTURE_BASISU:`KHR_texture_basisu`,KHR_TEXTURE_TRANSFORM:`KHR_texture_transform`,KHR_MESH_QUANTIZATION:`KHR_mesh_quantization`,KHR_MATERIALS_EMISSIVE_STRENGTH:`KHR_materials_emissive_strength`,EXT_MATERIALS_BUMP:`EXT_materials_bump`,EXT_TEXTURE_WEBP:`EXT_texture_webp`,EXT_TEXTURE_AVIF:`EXT_texture_avif`,EXT_MESHOPT_COMPRESSION:`EXT_meshopt_compression`,KHR_MESHOPT_COMPRESSION:`KHR_meshopt_compression`,EXT_MESH_GPU_INSTANCING:`EXT_mesh_gpu_instancing`},h4=class{constructor(e){this.parser=e,this.name=m4.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n=`light:`+e,r=t.cache.get(n);if(r)return r;let i=t.json,a=((i.extensions&&i.extensions[this.name]||{}).lights||[])[e],o,s=new Y(0xffffff);a.color!==void 0&&s.setRGB(a.color[0],a.color[1],a.color[2],z);let c=a.range===void 0?0:a.range;switch(a.type){case`directional`:(o=new bm(s)).target.position.set(0,0,-1),o.add(o.target);break;case`point`:o=new _m(s),o.distance=c;break;case`spot`:o=new hm(s),o.distance=c,a.spot=a.spot||{},a.spot.innerConeAngle=a.spot.innerConeAngle===void 0?0:a.spot.innerConeAngle,a.spot.outerConeAngle=a.spot.outerConeAngle===void 0?Math.PI/4:a.spot.outerConeAngle,o.angle=a.spot.outerConeAngle,o.penumbra=1-a.spot.innerConeAngle/a.spot.outerConeAngle,o.target.position.set(0,0,-1),o.add(o.target);break;default:throw Error(`THREE.GLTFLoader: Unexpected light type: `+a.type)}return o.position.set(0,0,0),t6(o,a),a.intensity!==void 0&&(o.intensity=a.intensity),o.name=t.createUniqueName(a.name||`light_`+e),r=Promise.resolve(o),t.cache.add(n,r),r}getDependency(e,t){if(e===`light`)return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],i=(r.extensions&&r.extensions[this.name]||{}).light;return i===void 0?null:this._loadLight(i).then(function(e){return n._getNodeRef(t.cache,i,e)})}},g4=class{constructor(){this.name=m4.KHR_MATERIALS_UNLIT}getMaterialType(){return ts}extendParams(e,t,n){let r=[];e.color=new Y(1,1,1),e.opacity=1;let i=t.pbrMetallicRoughness;if(i){if(Array.isArray(i.baseColorFactor)){let t=i.baseColorFactor;e.color.setRGB(t[0],t[1],t[2],z),e.opacity=t[3]}i.baseColorTexture!==void 0&&r.push(n.assignTexture(e,`map`,i.baseColorTexture,ft))}return Promise.all(r)}},_4=class{constructor(e){this.parser=e,this.name=m4.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=p4(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},v4=class{constructor(e){this.parser=e,this.name=m4.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return p4(this.parser,e,this.name)===null?null:_f}extendMaterialParams(e,t){let n=p4(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatMap`,n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatRoughnessMap`,n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,`clearcoatNormalMap`,n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let e=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new W(e,e)}return Promise.all(r)}},y4=class{constructor(e){this.parser=e,this.name=m4.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return p4(this.parser,e,this.name)===null?null:_f}extendMaterialParams(e,t){let n=p4(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.diffuseRoughness=n.diffuseRoughnessFactor===void 0?0:n.diffuseRoughnessFactor,n.diffuseRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`diffuseRoughnessMap`,n.diffuseRoughnessTexture)),Promise.all(r)}},b4=class{constructor(e){this.parser=e,this.name=m4.KHR_MATERIALS_DISPERSION}getMaterialType(e){return p4(this.parser,e,this.name)===null?null:_f}extendMaterialParams(e,t){let n=p4(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion===void 0?0:n.dispersion),Promise.resolve()}},x4=class{constructor(e){this.parser=e,this.name=m4.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return p4(this.parser,e,this.name)===null?null:_f}extendMaterialParams(e,t){let n=p4(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceMap`,n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceThicknessMap`,n.iridescenceThicknessTexture)),Promise.all(r)}},S4=class{constructor(e){this.parser=e,this.name=m4.KHR_MATERIALS_SHEEN}getMaterialType(e){return p4(this.parser,e,this.name)===null?null:_f}extendMaterialParams(e,t){let n=p4(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(t.sheenColor=new Y(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let e=n.sheenColorFactor;t.sheenColor.setRGB(e[0],e[1],e[2],z)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenColorMap`,n.sheenColorTexture,ft)),n.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenRoughnessMap`,n.sheenRoughnessTexture)),Promise.all(r)}},C4=class{constructor(e){this.parser=e,this.name=m4.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return p4(this.parser,e,this.name)===null?null:_f}extendMaterialParams(e,t){let n=p4(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,`transmissionMap`,n.transmissionTexture)),Promise.all(r)}},w4=class{constructor(e){this.parser=e,this.name=m4.KHR_MATERIALS_VOLUME}getMaterialType(e){return p4(this.parser,e,this.name)===null?null:_f}extendMaterialParams(e,t){let n=p4(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.thickness=n.thicknessFactor===void 0?0:n.thicknessFactor,n.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`thicknessMap`,n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let i=n.attenuationColor||[1,1,1];return t.attenuationColor=new Y().setRGB(i[0],i[1],i[2],z),Promise.all(r)}},T4=class{constructor(e){this.parser=e,this.name=m4.KHR_MATERIALS_IOR}getMaterialType(e){return p4(this.parser,e,this.name)===null?null:_f}extendMaterialParams(e,t){let n=p4(this.parser,e,this.name);return n===null||(t.ior=n.ior===void 0?1.5:n.ior,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},E4=class{constructor(e){this.parser=e,this.name=m4.KHR_MATERIALS_SPECULAR}getMaterialType(e){return p4(this.parser,e,this.name)===null?null:_f}extendMaterialParams(e,t){let n=p4(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.specularIntensity=n.specularFactor===void 0?1:n.specularFactor,n.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularIntensityMap`,n.specularTexture));let i=n.specularColorFactor||[1,1,1];return t.specularColor=new Y().setRGB(i[0],i[1],i[2],z),n.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularColorMap`,n.specularColorTexture,ft)),Promise.all(r)}},e3=class{constructor(e){this.parser=e,this.name=m4.EXT_MATERIALS_BUMP}getMaterialType(e){return p4(this.parser,e,this.name)===null?null:_f}extendMaterialParams(e,t){let n=p4(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.bumpScale=n.bumpFactor===void 0?1:n.bumpFactor,n.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,`bumpMap`,n.bumpTexture)),Promise.all(r)}},t3=class{constructor(e){this.parser=e,this.name=m4.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return p4(this.parser,e,this.name)===null?null:_f}extendMaterialParams(e,t){let n=p4(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,`anisotropyMap`,n.anisotropyTexture)),Promise.all(r)}},n3=class{constructor(e){this.parser=e,this.name=m4.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let i=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures`);return null}return t.loadTextureImage(e,i.source,a)}},r3=class{constructor(e){this.parser=e,this.name=m4.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},i3=class{constructor(e){this.parser=e,this.name=m4.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},a3=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let e=n.extensions[this.name],r=this.parser.getDependency(`buffer`,e.buffer),i=this.parser.options.meshoptDecoder;if(!i||!i.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files`);return null}return r.then(function(t){let n=e.byteOffset||0,r=e.byteLength||0,a=e.count,o=e.byteStride,s=new Uint8Array(t,n,r);return i.decodeGltfBufferAsync?i.decodeGltfBufferAsync(a,o,s,e.mode,e.filter).then(function(e){return e.buffer}):i.ready.then(function(){let t=new ArrayBuffer(a*o);return i.decodeGltfBuffer(new Uint8Array(t),a,o,s,e.mode,e.filter),t})})}return null}},o3=class{constructor(e){this.name=m4.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let e of r.primitives)if(e.mode!==_3.TRIANGLES&&e.mode!==_3.TRIANGLE_STRIP&&e.mode!==_3.TRIANGLE_FAN&&e.mode!==void 0)return null;let i=n.extensions[this.name].attributes,a=[],o={};for(let e in i)a.push(this.parser.getDependency(`accessor`,i[e]).then(t=>(o[e]=t,o[e])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(e=>{let t=e.pop(),n=t.isGroup?t.children:[t],r=e[0].count,i=[];for(let e of n){let t=new J,n=new K,a=new G,s=new K(1,1,1),c=new gc(e.geometry,e.material,r);for(let e=0;e<r;e++)o.TRANSLATION&&n.fromBufferAttribute(o.TRANSLATION,e),o.ROTATION&&a.fromBufferAttribute(o.ROTATION,e),o.SCALE&&s.fromBufferAttribute(o.SCALE,e),c.setMatrixAt(e,t.compose(n,a,s));let l=null;for(let e in o)if(e===`_COLOR_0`){let t=o[e];c.instanceColor=new cc(t.array,t.itemSize,t.normalized)}else if(e!==`TRANSLATION`&&e!==`ROTATION`&&e!==`SCALE`){if(l===null){let e=c.geometry;l=new fo,l.name=e.name;for(let t in e.attributes)l.setAttribute(t,e.attributes[t]);for(let t in e.morphAttributes)l.morphAttributes[t]=e.morphAttributes[t];e.index!==null&&l.setIndex(e.index),l.morphTargetsRelative=e.morphTargetsRelative;for(let t of e.groups)l.addGroup(t.start,t.count,t.materialIndex);e.boundingBox!==null&&(l.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(l.boundingSphere=e.boundingSphere.clone()),l.drawRange.start=e.drawRange.start,l.drawRange.count=e.drawRange.count,l.userData=Object.assign({},e.userData),c.geometry=l}let t=o[e];l.setAttribute(e,new cc(t.array,t.itemSize,t.normalized))}oi.prototype.copy.call(c,e),this.parser.assignFinalMaterial(c),i.push(c)}return t.isGroup?(t.clear(),t.add(...i),t):i[0]}))}},s3=`glTF`,c3=12,l3={JSON:0x4e4f534a,BIN:5130562},u3=class{constructor(e){this.name=m4.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,c3),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==s3)throw Error(`THREE.GLTFLoader: Unsupported glTF-Binary header.`);if(this.header.version<2)throw Error(`THREE.GLTFLoader: Legacy binary file detected.`);let r=this.header.length-c3,i=new DataView(e,c3),a=0;for(;a<r;){let t=i.getUint32(a,!0);a+=4;let r=i.getUint32(a,!0);if(a+=4,r===l3.JSON){let r=new Uint8Array(e,c3+a,t);this.content=n.decode(r)}else if(r===l3.BIN){let n=c3+a;this.body=e.slice(n,n+t)}a+=t}if(this.content===null)throw Error(`THREE.GLTFLoader: JSON content not found.`)}},d3=class{constructor(e,t){if(!t)throw Error(`THREE.GLTFLoader: No DRACOLoader instance provided.`);this.name=m4.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,i=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},s={},c={};for(let e in a){let t=S3[e]||e.toLowerCase();o[t]=a[e]}for(let t in e.attributes){let r=S3[t]||t.toLowerCase();if(a[t]!==void 0){let i=n.accessors[e.attributes[t]];c[r]=v3[i.componentType].name,s[r]=i.normalized===!0}}return t.getDependency(`bufferView`,i).then(function(e){return new Promise(function(t,n){r.decodeDracoFile(e,function(e){for(let t in e.attributes){let n=e.attributes[t],r=s[t];r!==void 0&&(n.normalized=r)}t(e)},o,c,z,n)})})}},f3=class{constructor(){this.name=m4.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let t=Math.cos(e.rotation),n=Math.sin(e.rotation);e.matrix.set(e.repeat.x*t,e.repeat.y*n,e.offset.x,-e.repeat.x*n,e.repeat.y*t,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},p3=class{constructor(){this.name=m4.KHR_MESH_QUANTIZATION}},m3=class extends wf{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r*3+r;for(let e=0;e!==r;e++)t[e]=n[i+e];return t}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=o*2,c=o*3,l=r-t,u=(n-t)/l,d=u*u,f=d*u,p=e*c,m=p-c,h=-2*f+3*d,g=f-d,_=1-h,v=g-d+u;for(let e=0;e!==o;e++){let t=a[m+e+o],n=a[m+e+s]*l,r=a[p+e+o],c=a[p+e]*l;i[e]=_*t+v*n+h*r+g*c}return i}},h3=new G,g3=class extends m3{interpolate_(e,t,n,r){let i=super.interpolate_(e,t,n,r);return h3.fromArray(i).normalize().toArray(i),i}},_3={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},v3={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},y3={9728:i,9729:s,9984:a,9985:c,9986:o,9987:l},b3={33071:nu,33648:cf,10497:tu},x3={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},S3={POSITION:`position`,NORMAL:`normal`,TANGENT:`tangent`,TEXCOORD_0:`uv`,TEXCOORD_1:`uv1`,TEXCOORD_2:`uv2`,TEXCOORD_3:`uv3`,COLOR_0:`color`,WEIGHTS_0:`skinWeight`,JOINTS_0:`skinIndex`},C3={scale:`scale`,translation:`position`,rotation:`quaternion`,weights:`morphTargetInfluences`},w3={CUBICSPLINE:void 0,LINEAR:ot,STEP:at},T3={OPAQUE:`OPAQUE`,MASK:`MASK`,BLEND:`BLEND`};function E3(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new gf({color:0xffffff,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:0})),e.DefaultMaterial}function e6(e,t,n){for(let r in n.extensions)e[r]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[r]=n.extensions[r])}function t6(e,t){t.extras!==void 0&&(typeof t.extras==`object`?Object.assign(e.userData,t.extras):console.warn(`THREE.GLTFLoader: Ignoring primitive type .extras, `+t.extras))}function n6(e,t){if(e.updateMorphTargets(),t.weights!==void 0)for(let n=0,r=t.weights.length;n<r;n++)e.morphTargetInfluences[n]=t.weights[n];if(t.extras&&Array.isArray(t.extras.targetNames)){let n=t.extras.targetNames;if(e.morphTargetInfluences.length===n.length){e.morphTargetDictionary={};for(let t=0,r=n.length;t<r;t++)e.morphTargetDictionary[n[t]]=t}else console.warn(`THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.`)}}function r6(e){let t,n=e.extensions&&e.extensions[m4.KHR_DRACO_MESH_COMPRESSION];if(t=n?`draco:`+n.bufferView+`:`+n.indices+`:`+i6(n.attributes):e.indices+`:`+i6(e.attributes)+`:`+e.mode,e.targets!==void 0)for(let n=0,r=e.targets.length;n<r;n++)t+=`:`+i6(e.targets[n]);return t}function i6(e){let t=``,n=Object.keys(e).sort();for(let r=0,i=n.length;r<i;r++)t+=n[r]+`:`+e[n[r]]+`;`;return t}function a6(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw Error(`THREE.GLTFLoader: Unsupported normalized accessor component type.`)}}var o6=new J,s6=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new f4,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,r=-1,i=!1,a=-1;if(typeof navigator<`u`&&navigator.userAgent!==void 0){let e=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(e)===!0;let t=e.match(/Version\/(\d+)/);r=n&&t?parseInt(t[1],10):-1,i=e.indexOf(`Firefox`)>-1,a=i?e.match(/Firefox\/([0-9]+)\./)[1]:-1}this.textureLoader=typeof createImageBitmap>`u`||n&&r<17||i&&a<98?new em(this.options.manager):new Cm(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Cp(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType(`arraybuffer`),(this.options.withCredentials||this.options.crossOrigin===`use-credentials`)&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,i=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(e){return e._markDefs&&e._markDefs()}),Promise.all(this._invokeAll(function(e){return e.beforeRoot&&e.beforeRoot()})).then(function(){return Promise.all([n.getDependencies(`scene`),n.getDependencies(`animation`),n.getDependencies(`camera`)])}).then(function(t){let a={scene:t[0][r.scene||0],scenes:t[0],animations:t[1],cameras:t[2],asset:r.asset,parser:n,userData:{}};return e6(i,a,r),t6(a,r),Promise.all(n._invokeAll(function(e){return e.afterRoot&&e.afterRoot(a)})).then(function(){for(let e of a.scenes)e.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n].joints;for(let t=0,n=r.length;t<n;t++)e[r[t]].isBone=!0}for(let t=0,r=e.length;t<r;t++){let r=e[t];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),i=(e,t)=>{let n=this.associations.get(e);n!=null&&this.associations.set(t,n);for(let[n,r]of e.children.entries())i(r,t.children[n])};return i(n,r),r.name+=`_instance_`+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let i=e(t[r]);i&&n.push(i)}return n}getDependency(e,t){let n=e+`:`+t,r=this.cache.get(n);if(!r){switch(e){case`scene`:r=this.loadScene(t);break;case`node`:r=this._invokeOne(function(e){return e.loadNode&&e.loadNode(t)});break;case`mesh`:r=this._invokeOne(function(e){return e.loadMesh&&e.loadMesh(t)});break;case`accessor`:r=this.loadAccessor(t);break;case`bufferView`:r=this._invokeOne(function(e){return e.loadBufferView&&e.loadBufferView(t)});break;case`buffer`:r=this.loadBuffer(t);break;case`material`:r=this._invokeOne(function(e){return e.loadMaterial&&e.loadMaterial(t)});break;case`texture`:r=this._invokeOne(function(e){return e.loadTexture&&e.loadTexture(t)});break;case`skin`:r=this.loadSkin(t);break;case`animation`:r=this._invokeOne(function(e){return e.loadAnimation&&e.loadAnimation(t)});break;case`camera`:r=this.loadCamera(t);break;default:if(!(r=this._invokeOne(function(n){return n!=this&&n.getDependency&&n.getDependency(e,t)})))throw Error(`Unknown type: `+e)}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e===`mesh`?`es`:`s`)]||[];t=Promise.all(r.map(function(t,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!==`arraybuffer`)throw Error(`THREE.GLTFLoader: `+t.type+` buffer type is not supported.`);if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[m4.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(e,i){n.load(xm.resolveURL(t.uri,r.path),e,void 0,function(){i(Error(`THREE.GLTFLoader: Failed to load buffer "`+t.uri+`".`))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency(`buffer`,t.buffer).then(function(e){let n=t.byteLength||0,r=t.byteOffset||0;return e.slice(r,r+n)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let e=x3[r.type],t=v3[r.componentType],n=r.normalized===!0,i=new t(r.count*e);return Promise.resolve(new Sa(i,e,n))}let i=[];return r.bufferView===void 0?i.push(null):i.push(this.getDependency(`bufferView`,r.bufferView)),r.sparse!==void 0&&(i.push(this.getDependency(`bufferView`,r.sparse.indices.bufferView)),i.push(this.getDependency(`bufferView`,r.sparse.values.bufferView))),Promise.all(i).then(function(e){let i=e[0],a=x3[r.type],o=v3[r.componentType],s=o.BYTES_PER_ELEMENT,c=s*a,l=r.byteOffset||0,u=r.bufferView===void 0?void 0:n.bufferViews[r.bufferView].byteStride,d=r.normalized===!0,f,p;if(u&&u!==c){let e=Math.floor(l/u),n=`InterleavedBuffer:`+r.bufferView+`:`+r.componentType+`:`+e+`:`+r.count,c=t.cache.get(n);c||(f=new o(i,e*u,r.count*u/s),c=new po(f,u/s),t.cache.add(n,c)),p=new go(c,a,l%u/s,d)}else f=i===null?new o(r.count*a):new o(i,l,r.count*a),p=new Sa(f,a,d);if(r.sparse!==void 0){let t=x3.SCALAR,n=v3[r.sparse.indices.componentType],s=r.sparse.indices.byteOffset||0,c=r.sparse.values.byteOffset||0,l=new n(e[1],s,r.sparse.count*t),u=new o(e[2],c,r.sparse.count*a);i!==null&&(p=new Sa(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let e=0,t=l.length;e<t;e++){let t=l[e];if(p.setX(t,u[e*a]),a>=2&&p.setY(t,u[e*a+1]),a>=3&&p.setZ(t,u[e*a+2]),a>=4&&p.setW(t,u[e*a+3]),a>=5)throw Error(`THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.`)}p.normalized=d}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,i=t.images[r],a=this.textureLoader;if(i.uri){let e=n.manager.getHandler(i.uri);e!==null&&(a=e)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let r=this,i=this.json,a=i.textures[e],o=i.images[t],s=(o.uri||o.bufferView)+`:`+a.sampler;if(this.textureCache[s])return this.textureCache[s];let c=this.loadImageSource(t,n).then(function(t){t.flipY=!1,t.name=a.name||o.name||``,t.name===``&&typeof o.uri==`string`&&o.uri.startsWith(`data:image/`)===!1&&(t.name=o.uri);let n=(i.samplers||{})[a.sampler]||{};return t.magFilter=y3[n.magFilter]||1006,t.minFilter=y3[n.minFilter]||1008,t.wrapS=b3[n.wrapS]||1e3,t.wrapT=b3[n.wrapT]||1e3,t.generateMipmaps=!t.isCompressedTexture&&t.minFilter!==1003&&t.minFilter!==1006,r.associations.set(t,{textures:e}),t}).catch(function(){return null});return this.textureCache[s]=c,c}loadImageSource(e,t){let n=this,r=this.json,i=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(e=>e.clone());let a=r.images[e],o=self.URL||self.webkitURL,s=a.uri||``,c=!1,l;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)l=n.getDependency(`bufferView`,a.bufferView).then(function(e){return new Promise(function(n,r){t.parse(e,n,r)})});else{if(a.bufferView!==void 0)s=n.getDependency(`bufferView`,a.bufferView).then(function(e){c=!0;let t=new Blob([e],{type:a.mimeType});return s=o.createObjectURL(t)});else if(a.uri===void 0)throw Error(`THREE.GLTFLoader: Image `+e+` is missing URI and bufferView`);l=Promise.resolve(s).then(function(e){return new Promise(function(n,r){let a=n;t.isImageBitmapLoader===!0&&(a=function(e){let t=new En(e);t.needsUpdate=!0,n(t)}),t.load(xm.resolveURL(e,i.path),a,void 0,r)})})}let u=l.then(function(e){var t;return c===!0&&o.revokeObjectURL(s),t6(e,a),e.userData.mimeType=a.mimeType||((t=a.uri).search(/\.jpe?g($|\?)/i)>0||t.search(/^data\:image\/jpeg/)===0?`image/jpeg`:t.search(/\.webp($|\?)/i)>0||t.search(/^data\:image\/webp/)===0?`image/webp`:t.search(/\.ktx2($|\?)/i)>0||t.search(/^data\:image\/ktx2/)===0?`image/ktx2`:`image/png`),e}).catch(function(e){throw console.error(`THREE.GLTFLoader: Couldn't load texture`,s),e});return this.sourceCache[e]=u,u}assignTexture(e,t,n,r){let i=this;return this.getDependency(`texture`,n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),i.extensions[m4.KHR_TEXTURE_TRANSFORM]){let e=n.extensions===void 0?void 0:n.extensions[m4.KHR_TEXTURE_TRANSFORM];if(e){let t=i.associations.get(a);a=i.extensions[m4.KHR_TEXTURE_TRANSFORM].extendTexture(a,e),i.associations.set(a,t)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,i=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let e=`PointsMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new ul,So.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,t.sizeAttenuation=!1,this.cache.add(e,t)),n=t}else if(e.isLine){let e=`LineBasicMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new Cc,So.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,this.cache.add(e,t)),n=t}if(r||i||a){let e=`ClonedMaterial:`+n.uuid+`:`;r&&(e+=`derivative-tangents:`),i&&(e+=`vertex-colors:`),a&&(e+=`flat-shading:`);let t=this.cache.get(e);t||(t=n.clone(),i&&(t.vertexColors=!0),a&&(t.flatShading=!0),r&&(t.normalScale&&(t.normalScale.y*=-1),t.clearcoatNormalScale&&(t.clearcoatNormalScale.y*=-1)),this.cache.add(e,t),this.associations.set(t,this.associations.get(n))),n=t}e.material=n}getMaterialType(){return gf}loadMaterial(e){let t=this,n=this.json,r=this.extensions,i=n.materials[e],a,o={},s=i.extensions||{},c=[];if(s[m4.KHR_MATERIALS_UNLIT]){let e=r[m4.KHR_MATERIALS_UNLIT];a=e.getMaterialType(),c.push(e.extendParams(o,i,t))}else{let n=i.pbrMetallicRoughness||{};if(o.color=new Y(1,1,1),o.opacity=1,Array.isArray(n.baseColorFactor)){let e=n.baseColorFactor;o.color.setRGB(e[0],e[1],e[2],z),o.opacity=e[3]}n.baseColorTexture!==void 0&&c.push(t.assignTexture(o,`map`,n.baseColorTexture,ft)),o.metalness=n.metallicFactor===void 0?1:n.metallicFactor,o.roughness=n.roughnessFactor===void 0?1:n.roughnessFactor,n.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,`metalnessMap`,n.metallicRoughnessTexture)),c.push(t.assignTexture(o,`roughnessMap`,n.metallicRoughnessTexture))),a=this._invokeOne(function(t){return t.getMaterialType&&t.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(t){return t.extendMaterialParams&&t.extendMaterialParams(e,o)})))}i.doubleSided===!0&&(o.side=2);let l=i.alphaMode||T3.OPAQUE;if(l===T3.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,l===T3.MASK&&(o.alphaTest=i.alphaCutoff===void 0?.5:i.alphaCutoff)),i.normalTexture!==void 0&&a!==ts&&(c.push(t.assignTexture(o,`normalMap`,i.normalTexture)),o.normalScale=new W(1,1),i.normalTexture.scale!==void 0)){let e=i.normalTexture.scale;o.normalScale.set(e,e)}if(i.occlusionTexture!==void 0&&a!==ts&&(c.push(t.assignTexture(o,`aoMap`,i.occlusionTexture)),i.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=i.occlusionTexture.strength)),i.emissiveFactor!==void 0&&a!==ts){let e=i.emissiveFactor;o.emissive=new Y().setRGB(e[0],e[1],e[2],z)}return i.emissiveTexture!==void 0&&a!==ts&&c.push(t.assignTexture(o,`emissiveMap`,i.emissiveTexture,ft)),Promise.all(c).then(function(){let n=new a(o);return i.name&&(n.name=i.name),t6(n,i),t.associations.set(n,{materials:e}),i.extensions&&e6(r,n,i),n})}createUniqueName(e){let t=fh.sanitizeNodeName(e||``);if(this.nodeNamesUsed.has(t)){let e=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,e),t+`_`+e}return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function i(e){return n[m4.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(e,t).then(function(n){return c6(n,e,t)})}let a=[];for(let n=0,o=e.length;n<o;n++){let o=e[n],s=r6(o),c=r[s];if(c)a.push(c.promise);else{let e;e=o.extensions&&o.extensions[m4.KHR_DRACO_MESH_COMPRESSION]?i(o):c6(new fo,o,t),o.mode===_3.TRIANGLE_STRIP?e=e.then(e=>c4(e,1)):o.mode===_3.TRIANGLE_FAN&&(e=e.then(e=>c4(e,2))),r[s]={primitive:o,promise:e},a.push(e)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,r=this.extensions,i=n.meshes[e],a=i.primitives,o=[];for(let e=0,t=a.length;e<t;e++){let t=a[e].material===void 0?E3(this.cache):this.getDependency(`material`,a[e].material);o.push(t)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(n){let o=n.slice(0,n.length-1),s=n[n.length-1],c=[];for(let n=0,l=s.length;n<l;n++){let l=s[n],u=a[n],d,f=o[n];if(u.mode===_3.TRIANGLES||u.mode===_3.TRIANGLE_STRIP||u.mode===_3.TRIANGLE_FAN||u.mode===void 0){let e=i.isSkinnedMesh===!0,t=l.hasAttribute(`skinIndex`)&&l.hasAttribute(`skinWeight`);e&&t===!1&&console.warn(`THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled.`),d=e&&t?new nc(l,f):new Z(l,f),d.isSkinnedMesh===!0&&d.normalizeSkinWeights()}else if(u.mode===_3.LINES)d=new cl(l,f);else if(u.mode===_3.LINE_STRIP)d=new il(l,f);else if(u.mode===_3.LINE_LOOP)d=new ll(l,f);else if(u.mode===_3.POINTS)d=new hl(l,f);else throw Error(`THREE.GLTFLoader: Primitive mode unsupported: `+u.mode);Object.keys(d.geometry.morphAttributes).length>0&&n6(d,i),d.name=t.createUniqueName(i.name||`mesh_`+e),t6(d,i),u.extensions&&e6(r,d,u),t.assignFinalMaterial(d),c.push(d)}for(let n=0,r=c.length;n<r;n++)t.associations.set(c[n],{meshes:e,primitives:n});if(c.length===1)return i.extensions&&e6(r,c[0],i),c[0];let l=new si;i.extensions&&e6(r,l,i),t.associations.set(l,{meshes:e});for(let e=0,t=c.length;e<t;e++)l.add(c[e]);return l})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r)console.warn(`THREE.GLTFLoader: Missing camera parameters.`);else return n.type===`perspective`?t=new pm(U.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type===`orthographic`&&(t=new vm(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),t6(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let e=0,r=t.joints.length;e<r;e++)n.push(this._loadNodeShallow(t.joints[e]));return t.inverseBindMatrices===void 0?n.push(null):n.push(this.getDependency(`accessor`,t.inverseBindMatrices)),Promise.all(n).then(function(e){let n=e.pop(),r=[],i=[];for(let a=0,o=e.length;a<o;a++){let o=e[a];if(o){r.push(o);let e=new J;n!==null&&e.fromArray(n.array,a*16),i.push(e)}else console.warn(`THREE.GLTFLoader: Joint "%s" could not be found.`,t.joints[a])}return new sc(r,i)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],i=r.name?r.name:`animation_`+e,a=[],o=[],s=[],c=[],l=[];for(let e=0,t=r.channels.length;e<t;e++){let t=r.channels[e],n=r.samplers[t.sampler],i=t.target,u=i.node,d=r.parameters===void 0?n.input:r.parameters[n.input],f=r.parameters===void 0?n.output:r.parameters[n.output];i.node!==void 0&&(a.push(this.getDependency(`node`,u)),o.push(this.getDependency(`accessor`,d)),s.push(this.getDependency(`accessor`,f)),c.push(n),l.push(i))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(s),Promise.all(c),Promise.all(l)]).then(function(e){let t=e[0],a=e[1],o=e[2],s=e[3],c=e[4],l=[];for(let e=0,r=t.length;e<r;e++){let r=t[e],i=a[e],u=o[e],d=s[e],f=c[e];if(r===void 0)continue;r.updateMatrix&&r.updateMatrix();let p=n._createAnimationTracks(r,i,u,d,f);if(p)for(let e=0;e<p.length;e++)l.push(p[e])}let u=new hp(i,void 0,l);return t6(u,r),u})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency(`mesh`,r.mesh).then(function(e){let t=n._getNodeRef(n.meshCache,r.mesh,e);return r.weights!==void 0&&t.traverse(function(e){if(e.isMesh)for(let t=0,n=r.weights.length;t<n;t++)e.morphTargetInfluences[t]=r.weights[t]}),t})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],i=n._loadNodeShallow(e),a=[],o=r.children||[];for(let e=0,t=o.length;e<t;e++)a.push(n.getDependency(`node`,o[e]));let s=r.skin===void 0?Promise.resolve(null):n.getDependency(`skin`,r.skin);return Promise.all([i,Promise.all(a),s]).then(function(e){let t=e[0],n=e[1],r=e[2];r!==null&&t.traverse(function(e){e.isSkinnedMesh&&e.bind(r,o6)});for(let e=0,r=n.length;e<r;e++)t.add(n[e]);if(t.userData.pivot!==void 0&&n.length>0){let e=t.userData.pivot,r=n[0];t.pivot=new K().fromArray(e),t.position.x-=e[0],t.position.y-=e[1],t.position.z-=e[2],r.position.set(0,0,0),delete t.userData.pivot}return t})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let i=t.nodes[e],a=i.name?r.createUniqueName(i.name):``,o=[],s=r._invokeOne(function(t){return t.createNodeMesh&&t.createNodeMesh(e)});return s&&o.push(s),i.camera!==void 0&&o.push(r.getDependency(`camera`,i.camera).then(function(e){return r._getNodeRef(r.cameraCache,i.camera,e)})),r._invokeAll(function(t){return t.createNodeAttachment&&t.createNodeAttachment(e)}).forEach(function(e){o.push(e)}),this.nodeCache[e]=Promise.all(o).then(function(t){let o;if((o=i.isBone===!0?new rc:t.length>1?new si:t.length===1?t[0]:new oi)!==t[0])for(let e=0,n=t.length;e<n;e++)o.add(t[e]);if(i.name&&(o.userData.name=i.name,o.name=a),t6(o,i),i.extensions&&e6(n,o,i),i.matrix!==void 0){let e=new J;e.fromArray(i.matrix),o.applyMatrix4(e)}else i.translation!==void 0&&o.position.fromArray(i.translation),i.rotation!==void 0&&o.quaternion.fromArray(i.rotation),i.scale!==void 0&&o.scale.fromArray(i.scale);if(!r.associations.has(o))r.associations.set(o,{});else if(i.mesh!==void 0&&r.meshCache.refs[i.mesh]>1){let e=r.associations.get(o);r.associations.set(o,{...e})}return r.associations.get(o).nodes=e,o}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,i=new si;n.name&&(i.name=r.createUniqueName(n.name)),t6(i,n),n.extensions&&e6(t,i,n);let a=n.nodes||[],o=[];for(let e=0,t=a.length;e<t;e++)o.push(r.getDependency(`node`,a[e]));return Promise.all(o).then(function(e){for(let t=0,n=e.length;t<n;t++){let n=e[t];n.parent===null?i.add(n):i.add(l4(n))}return r.associations=(e=>{let t=new Map;for(let[e,n]of r.associations)(e instanceof So||e instanceof En)&&t.set(e,n);return e.traverse(e=>{let n=r.associations.get(e);n!=null&&t.set(e,n)}),t})(i),i})}_createAnimationTracks(e,t,n,r,i){let a=[],o=e.name?e.name:e.uuid,s=[],c;function l(e){e.morphTargetInfluences&&s.push(e.name?e.name:e.uuid)}switch(C3[i.path]===C3.weights?(l(e),e.isGroup&&e.children.forEach(l)):s.push(o),C3[i.path]){case C3.weights:c=up;break;case C3.rotation:c=fp;break;case C3.translation:case C3.scale:c=mp;break;default:c=n.itemSize===1?up:mp}let u=r.interpolation===void 0?ot:w3[r.interpolation],d=this._getArrayFromAccessor(n);for(let e=0,n=s.length;e<n;e++){let n=new c(s[e]+`.`+C3[i.path],t.array,d,u);r.interpolation===`CUBICSPLINE`&&this._createCubicSplineTrackInterpolant(n),a.push(n)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let e=a6(t.constructor),n=new Float32Array(t.length);for(let r=0,i=t.length;r<i;r++)n[r]=t[r]*e;t=n}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(e){return new(this instanceof fp?g3:m3)(this.times,this.values,this.getValueSize()/3,e)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function c6(e,t,n){let r=t.attributes,i=[];function a(t,r){return n.getDependency(`accessor`,t).then(function(t){e.setAttribute(r,t)})}for(let t in r){let n=S3[t]||t.toLowerCase();n in e.attributes||i.push(a(r[t],n))}if(t.indices!==void 0&&!e.index){let r=n.getDependency(`accessor`,t.indices).then(function(t){e.setIndex(t)});i.push(r)}return gn.workingColorSpace!==`srgb-linear`&&`COLOR_0`in r&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${gn.workingColorSpace}" not supported.`),t6(e,t),function(e,t,n){let r=t.attributes,i=new ra;if(r.POSITION!==void 0){let e=n.json.accessors[r.POSITION],t=e.min,a=e.max;if(t!==void 0&&a!==void 0){if(i.set(new K(t[0],t[1],t[2]),new K(a[0],a[1],a[2])),e.normalized){let t=a6(v3[e.componentType]);i.min.multiplyScalar(t),i.max.multiplyScalar(t)}}else{console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`);return}}else return;let a=t.targets;if(a!==void 0){let e=new K,t=new K;for(let r=0,i=a.length;r<i;r++){let i=a[r];if(i.POSITION!==void 0){let r=n.json.accessors[i.POSITION],a=r.min,o=r.max;if(a!==void 0&&o!==void 0){if(t.setX(Math.max(Math.abs(a[0]),Math.abs(o[0]))),t.setY(Math.max(Math.abs(a[1]),Math.abs(o[1]))),t.setZ(Math.max(Math.abs(a[2]),Math.abs(o[2]))),r.normalized){let e=a6(v3[r.componentType]);t.multiplyScalar(e)}e.max(t)}else console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`)}}i.expandByVector(e)}e.boundingBox=i;let o=new to;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,e.boundingSphere=o}(e,t,n),Promise.all(i).then(function(){return t.targets===void 0?e:function(e,t,n){let r=!1,i=!1,a=!1;for(let e=0,n=t.length;e<n;e++){let n=t[e];if(n.POSITION!==void 0&&(r=!0),n.NORMAL!==void 0&&(i=!0),n.COLOR_0!==void 0&&(a=!0),r&&i&&a)break}if(!r&&!i&&!a)return Promise.resolve(e);let o=[],s=[],c=[];for(let l=0,u=t.length;l<u;l++){let u=t[l];if(r){let t=u.POSITION===void 0?e.attributes.position:n.getDependency(`accessor`,u.POSITION);o.push(t)}if(i){let t=u.NORMAL===void 0?e.attributes.normal:n.getDependency(`accessor`,u.NORMAL);s.push(t)}if(a){let t=u.COLOR_0===void 0?e.attributes.color:n.getDependency(`accessor`,u.COLOR_0);c.push(t)}}return Promise.all([Promise.all(o),Promise.all(s),Promise.all(c)]).then(function(t){let n=t[0],o=t[1],s=t[2];return r&&(e.morphAttributes.position=n),i&&(e.morphAttributes.normal=o),a&&(e.morphAttributes.color=s),e.morphTargetsRelative=!0,e})}(e,t.targets,n)})}var l6={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`},u6=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},d6=new vm(-1,1,1,-1,0,1),f6=new class extends fo{constructor(){super(),this.setAttribute(`position`,new X([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new X([0,2,0,0,2,0],2))}},p6=class{constructor(e){this._mesh=new Z(f6,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,d6)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},m6=class extends u6{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof mf?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=df.clone(e.uniforms),this.material=new mf({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new p6(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?e.setRenderTarget(null):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)),this._fsQuad.render(e)}dispose(){this.material.dispose(),this._fsQuad.dispose()}},h6=class extends u6{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state,a,o;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0),this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,0xffffffff),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,0xffffffff),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},g6=class extends u6{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},_6=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new W);this._width=n.width,this._height=n.height,t=new nr(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:_}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new m6(l6),this.copyPass.material.blending=0,this.timer=new th}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,0xffffffff),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,0xffffffff)}this.swapBuffers()}h6!==void 0&&(r instanceof h6?n=!0:r instanceof g6&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new W);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,(e=this.renderTarget1.clone()).setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},v6={name:`OutputShader`,uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`},y6=class extends u6{constructor(){super(),this.isOutputPass=!0,this.uniforms=df.clone(v6.uniforms),this.material=new hf({name:v6.name,uniforms:this.uniforms,vertexShader:v6.vertexShader,fragmentShader:v6.fragmentShader}),this._fsQuad=new p6(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},gn.getTransfer(this._outputColorSpace)===`srgb`&&(this.material.defines.SRGB_TRANSFER=``),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING=``:this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING=``:this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING=``:this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING=``:this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING=``:this._toneMapping===7?this.material.defines.NEUTRAL_TONE_MAPPING=``:this._toneMapping===5&&(this.material.defines.CUSTOM_TONE_MAPPING=``),this.material.needsUpdate=!0),this.renderToScreen===!0?e.setRenderTarget(null):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)),this._fsQuad.render(e)}dispose(){this.material.dispose(),this._fsQuad.dispose()}},b6=class e extends Z{constructor(t,n={}){super(t),this.isReflector=!0,this.type=`Reflector`,this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let r=this,i=n.color===void 0?new Y(8355711):new Y(n.color),a=n.textureWidth||512,o=n.textureHeight||512,s=n.clipBias||0,c=n.shader||e.ReflectorShader,l=n.multisample===void 0?4:n.multisample,u=new bo,d=new K,f=new K,p=new K,m=new J,h=new K(0,0,-1),g=new er,v=new K,y=new K,b=new er,x=new J,S=new nr(a,o,{samples:l,type:_}),C=new mf({name:c.name===void 0?`unspecified`:c.name,uniforms:df.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});C.uniforms.tDiffuse.value=S.texture,C.uniforms.color.value=i,C.uniforms.textureMatrix.value=x,this.material=C,this.onBeforeRender=function(e,t,n){let i=this.getReflectionCamera(n);if(f.setFromMatrixPosition(r.matrixWorld),p.setFromMatrixPosition(n.matrixWorld),m.extractRotation(r.matrixWorld),d.set(0,0,1),d.applyMatrix4(m),v.subVectors(f,p),v.dot(d)>0&&this.forceUpdate===!1)return;v.reflect(d).negate(),v.add(f),m.extractRotation(n.matrixWorld),h.set(0,0,-1),h.applyMatrix4(m),h.add(p),y.subVectors(f,h),y.reflect(d).negate(),y.add(f),i.position.copy(v),i.up.set(0,1,0),i.up.applyMatrix4(m),i.up.reflect(d),i.lookAt(y),i.far=n.far,i.updateMatrixWorld(),i.projectionMatrix.copy(n.projectionMatrix),i.projectionMatrix.elements[8]*=-1,i.projectionMatrix.elements[12]*=-1,x.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),x.multiply(i.projectionMatrix),x.multiply(i.matrixWorldInverse),x.multiply(r.matrixWorld),u.setFromNormalAndCoplanarPoint(d,f),u.applyMatrix4(i.matrixWorldInverse),g.set(u.normal.x,u.normal.y,u.normal.z,u.constant);let a=i.projectionMatrix;i.isOrthographicCamera?(b.x=(Math.sign(g.x)+a.elements[8])/a.elements[0],b.y=(Math.sign(g.y)+a.elements[9])/a.elements[5],b.z=-n.far,b.w=1):(b.x=(Math.sign(g.x)+a.elements[8])/a.elements[0],b.y=(Math.sign(g.y)+a.elements[9])/a.elements[5],b.z=-1,b.w=(1+a.elements[10])/a.elements[14]),g.multiplyScalar(2/g.dot(b)),a.elements[2]=g.x,a.elements[6]=g.y,i.isOrthographicCamera?(a.elements[10]=g.z-s,a.elements[14]=g.w-1):(a.elements[10]=g.z+1-s,a.elements[14]=g.w),r.visible=!1;let o=e.getRenderTarget(),c=e.xr.enabled,l=e.shadowMap.autoUpdate;e.xr.enabled=!1,e.shadowMap.autoUpdate=!1,e.setRenderTarget(S),e.state.buffers.depth.setMask(!0),e.autoClear===!1&&e.clear(),e.render(t,i),e.xr.enabled=c,e.shadowMap.autoUpdate=l,e.setRenderTarget(o);let _=n.viewport;_!==void 0&&e.state.viewport(_),r.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return S},this.dispose=()=>{super.dispose(),S.dispose(),r.material.dispose()},this.getReflectionCamera=function(e){let t=this._reflectionCameras.get(e);return t===void 0&&(t=e.clone(),this._reflectionCameras.set(e,t)),t}}};b6.ReflectorShader={name:`ReflectorShader`,uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};var x6=class extends u6{constructor(e,t=1){super();let n=l6;this.map=e,this.opacity=t,this.needsSwap=!1,this.uniforms=df.clone(n.uniforms),this.material=new mf({uniforms:this.uniforms,vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,depthTest:!1,depthWrite:!1,premultipliedAlpha:!0}),this._fsQuad=new p6(null)}render(e,t,n){let r=e.autoClear;e.autoClear=!1,this._fsQuad.material=this.material,this.uniforms.opacity.value=this.opacity,this.uniforms.tDiffuse.value=this.map,this.material.transparent=this.opacity<1,e.setRenderTarget(this.renderToScreen?null:n),this.clear&&e.clear(),this._fsQuad.render(e),e.autoClear=r}dispose(){this.material.dispose(),this._fsQuad.dispose()}},S6={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Y(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = clamp( texture2D( tDiffuse, vUv ), 0.0, 65504.0 ); // clamp to the half float range to prevent NaN, negative and infinite values from propagating

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`},C6=class e extends u6{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new W(256,256):new W(e.x,e.y),this.clearColor=new Y(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new nr(i,a,{type:_,depthBuffer:!1}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new nr(i,a,{type:_,depthBuffer:!1});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new nr(i,a,{type:_,depthBuffer:!1});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),i=Math.round(i/2),a=Math.round(a/2)}let o=S6;this.highPassUniforms=df.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new mf({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let s=[6,10,14,18,22];i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(s[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new W(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new K(1,1,1),new K(1,1,1),new K(1,1,1),new K(1,1,1),new K(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=df.clone(l6.uniforms),this.blendMaterial=new mf({uniforms:this.copyUniforms,vertexShader:l6.vertexShader,fragmentShader:l6.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Y,this._oldClearAlpha=1,this._basic=new ts,this._fsQuad=new p6(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new W(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?t.setRenderTarget(null):t.setRenderTarget(r),this._fsQuad.render(t),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let r=[],i=[];for(let n=1;n<e;n+=2){let a=t[n],o=n+1<e?t[n+1]:0,s=a+o;r.push((n*a+(n+1)*o)/s),i.push(s)}return new mf({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new W(.5,.5)},direction:{value:new W(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:i}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new mf({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};C6.BlurDirectionX=new W(1,0),C6.BlurDirectionY=new W(0,1);var w6=new K(0,1,0),T6=class{constructor({scene:e,leaves:t,hinge:n,closed:r,turn:i,width:a,height:o=2,base:s=0,angle:c=1.6,player:l,sounds:u}){Object.assign(this,{closed:r,turn:i,limit:c,sounds:u}),this.hinge=new si,this.hinge.position.set(n[0],0,n[1]);for(let e of t)e.removeFromParent(),e.position.set(-n[0],0,-n[1]),e.traverse(e=>e.matrixAutoUpdate=!0),this.hinge.add(e);e.add(this.hinge),this.leaf=t[0],this.box=new Z(new Sl(Math.abs(r.x)*a+.05,o,Math.abs(r.z)*a+.05)),this.box.position.copy(r).multiplyScalar(a/2).setY(s+o/2),this.box.visible=!1,this.hinge.add(this.box),this.barrier={x:n[0],z:n[1],dx:r.x,dz:r.z,length:a,thickness:.03},l.barriers.push(this.barrier),Object.assign(this,{angle:0,speed:0,open:!1}),this.along=new K}get shut(){return!this.open&&this.angle<.002}toggle(){this.open=!this.open,this.sounds.move(this.hinge.position,this.open)}update(e){let t=this.open?this.limit:0,n=this.angle;this.speed+=((t-this.angle)*22-this.speed*8.6)*e,this.angle=U.clamp(this.angle+this.speed*e,0,this.limit+.04),!this.open&&this.angle<.012&&n>0&&(n>=.012&&this.sounds.shut(this.hinge.position),this.angle=this.speed=0),this.hinge.rotation.y=this.turn*this.angle,this.along.copy(this.closed).applyAxisAngle(w6,this.hinge.rotation.y),this.barrier.dx=this.along.x,this.barrier.dz=this.along.z}},E6=new K(.06,.06,.06),eb=new K(4.54,7.34,2.76),tb=new K(31,49,19),nb={lightVolume:{value:null},washroomLight:{value:new Y(.8,.78,.72)},backroomLight:{value:new Y(.5,.5,.42)}},rb=null;function ib(e){let t=new Uint16Array(e);rb=t;let n=new ir(t,tb.x,tb.y,tb.z*6);n.format=T,n.type=_,n.minFilter=n.magFilter=s,n.needsUpdate=!0,nb.lightVolume.value=n}var ab=({x:e,y:t,z:n})=>`vec3( ${[e,t,n].map(e=>e.toFixed(3)).join(`, `)} )`,ob=({x:e})=>e<-.06,sb=({z:e})=>e<-7.45;function cb(e){if(ob(e))return nb.backroomLight.value;if(sb(e))return nb.washroomLight.value;let t=[e.x,-e.z,e.y].map((e,t)=>{let[n,r,i]=[E6,eb,tb].map(e=>e.getComponent(t));return U.clamp(Math.round((e-n)/(r-n)*(i-1)),0,i-1)}),n=[0,0,0];for(let e=0;e<6;e++){let r=(((e*tb.z+t[2])*tb.y+t[1])*tb.x+t[0])*4;for(let e=0;e<3;e++)n[e]+=Q.fromHalfFloat(rb[r+e])/6}return new Y(...n)}var lb=`
  uniform highp sampler3D lightVolume;
  uniform vec3 washroomLight;
  uniform vec3 backroomLight;
  vec3 lightFrom( vec3 cell, float side ) {
    return textureLod( lightVolume, vec3( cell.xy, ( side * ${tb.z}.0 + cell.z ) / ${tb.z*6}.0 ), 0.0 ).rgb;
  }
  vec3 volumeLight( vec3 position, vec3 facing ) {
    if ( position.x < - 0.06 ) return backroomLight * ( 0.85 + 0.45 * facing.y );
    if ( position.z < - 7.45 ) return washroomLight * ( 0.85 + 0.45 * facing.y );
    vec3 at = clamp( ( vec3( position.x, - position.z, position.y ) - ${ab(E6)} ) / ${ab(eb.clone().sub(E6))}, 0.0, 1.0 );
    vec3 cell = at * ( ${ab(tb)} - 1.0 ) + 0.5;
    cell.xy /= ${ab(tb)}.xy;
    vec3 n = vec3( facing.x, - facing.z, facing.y );
    vec3 share = n * n;
    return share.x * lightFrom( cell, n.x > 0.0 ? 0.0 : 1.0 ) + share.y * lightFrom( cell, n.y > 0.0 ? 2.0 : 3.0 ) + share.z * lightFrom( cell, n.z > 0.0 ? 4.0 : 5.0 );
  }`,ub=256,db=256,fb=.052,pb=.0026,mb=.012,hb=7e-4,gb={reach:1.7,step:.003,rise:.32},_b=1.2,vb=1,yb=Q.toHalfFloat,bb=.05,xb=class{constructor(e,t,n){this.mesh=e,this.height=t,this.axis=new K().setFromMatrixPosition(e.matrixWorld),this.raw=this.measure(e.geometry),this.limit=new Float32Array(ub*db).fill(vb),this.cutAt=new Float32Array(ub*db).fill(-1e6),this.passStart=Float32Array.from(this.raw),this.lastTouched=new Float32Array(ub*db).fill(-1e6),this.texels=new Uint16Array(ub*db*2),this.cuts=new ic(this.texels,ub,db,k,_),this.cuts.wrapS=tu,this.cuts.minFilter=this.cuts.magFilter=s,this.uniforms={spitLight:{value:n},spitAxis:{value:this.axis},spitHeight:{value:t},cuts:{value:this.cuts},cutTime:{value:0}};for(let e=0;e<ub*db;e++)this.write(e);this.cuts.needsUpdate=!0,this.plane=null}measure(e){let t=e.getAttribute(`position`),n=new Float32Array(ub*db),r=new Uint16Array(ub*db);for(let e=0;e<t.count;e++){let[i,a,o]=[t.getX(e),t.getY(e),t.getZ(e)],s=Math.hypot(i,o);if(s<.02)continue;let c=this.cell(Math.atan2(-o,i),a);n[c]+=s,r[c]++}let i=new Float32Array(ub*db);for(let e=0;e<db;e++)for(let t=0;t<ub;t++){let a=e*ub+t;for(let o=0;o<8&&!i[a];o++){let s=0,c=0;for(let i=-o;i<=o;i++)for(let a=-o;a<=o;a++){let o=e+i;if(o<0||o>=db)continue;let l=o*ub+(t+a+ub)%ub;s+=n[l],c+=r[l]}c&&(i[a]=s/c)}}return i}cell(e,t){let n=(Math.floor(e/(Math.PI*2)*ub)%ub+ub)%ub;return U.clamp(Math.floor(t/this.height*db),0,255)*ub+n}write(e){this.texels[e*2]=yb(Math.min(this.limit[e],this.raw[e]+.008)),this.texels[e*2+1]=yb(Math.max(this.cutAt[e],-400))}radiusAt(e,t){let n=this.cell(e-this.mesh.rotation.y,t);return Math.min(this.raw[n],this.limit[n])}intersect(e,t){let n=e.direction,r=e.origin;for(let e=.05;e<t;e+=.004){let t=r.x+n.x*e-this.axis.x,i=r.y+n.y*e-this.axis.y,a=r.z+n.z*e-this.axis.z;if(i<0||i>this.height||t*t+a*a>.0576)continue;let o=Math.atan2(-a,t);if(Math.hypot(t,a)<=this.radiusAt(o,i))return{angle:o,y:i,distance:e}}return null}uncutThisPass(e,t){return t-this.lastTouched[e]<_b?this.passStart[e]:Math.min(this.raw[e],this.limit[e])}contact(e,t,n){let r=e-this.mesh.rotation.y,i=0,a=0,o=0,s=0,c=0;for(let e=-.9;e<=.91;e+=.3){let l=U.clamp(t+e*bb,.005,this.height-.005);for(let t=-.6;t<=.61;t+=.3){let u=this.cell(r+t*bb/.16,l),d=this.uncutThisPass(u,n);i+=d,a+=this.raw[u]-d,e>.2&&(o+=d),e<-.2&&(s+=d),c++}}return{radius:i/c,depth:a/c,slope:(o-s)/(c*.43)/(1.2*bb)}}depthBeside(e,t){let n=e-this.mesh.rotation.y,r=0,i=0;for(let e of[-1.35,1.35]){let a=t+e*bb;if(!(a<.01||a>this.height-.01))for(let e of[-.2,0,.2]){let t=this.cell(n+e,a);r+=this.raw[t]-Math.min(this.raw[t],this.limit[t]),i++}}return i?r/i:0}shave(e,t,n){let{radius:r,depth:i,slope:a}=this.contact(e,t,n),o=this.depthBeside(e,t)+mb-i,s=Math.max(r-U.clamp(o,hb,pb),fb);this.plane=this.plane===null||Math.abs(this.plane-s)>.03?r:U.lerp(this.plane,s,.25);let c=e-this.mesh.rotation.y,l=Math.asin(Math.min(.95,bb/Math.max(this.plane,.055))),u=Math.ceil(l/(Math.PI*2)*ub),d=Math.ceil(bb*gb.reach/this.height*db),f=this.height/db,p=0;for(let e=-d;e<=d;e++){let r=t+e*f;if(r<.004||r>this.height-.004)continue;let i=e*f;for(let e=-u;e<=u;e++){let t=e/ub*Math.PI*2,o=Math.tan(t)*this.plane,s=Math.hypot(o,i)-bb;if(s>0&&(Math.abs(o)>.025||Math.abs(i)<.05*.8))continue;let l=this.cell(c+t,r);this.passStart[l]=this.uncutThisPass(l,n),this.lastTouched[l]=n;let u=Math.min(this.raw[l],this.limit[l]),d=(this.plane+a*i)/Math.cos(t),m=s<-.006?this.passStart[l]-hb:1/0,h=Math.max(fb,s>0?d+gb.step+s*gb.rise:Math.min(d,m));h>=u-2e-4||(p+=(u-h)*f*u*(Math.PI*2/ub)*1e6,this.limit[l]=h,this.cutAt[l]=n,this.write(l))}}return p&&(this.cuts.needsUpdate=!0),p}release(){this.plane=null}lightAt(e,t){let{data:n,width:r,height:i}=this.uniforms.spitLight.value.image,a=Math.floor((e/(Math.PI*2)%1+1)%1*r),o=(Math.floor(U.clamp(t,.05,.95)*i)*r+a)*4;return[0,1,2].map(e=>Q.fromHalfFloat(n[o+e]))}},Sb={vertexHead:`
    uniform sampler2D cuts;
    uniform float spitHeight;
    varying vec4 vMeat;
    vec2 meatCell( vec3 p ) { return vec2( atan( - p.z, p.x ) / 6.28318531, p.y / spitHeight ); }`,normal:`
    vec2 meatAt = meatCell( position );
    float crust = length( position.xz );
    float stand = texture2D( cuts, meatAt ).r;
    float shaved = smoothstep( 0.0, 0.0015, crust - stand );
    vMeat = vec4( position, crust );
    if ( shaved > 0.0 && crust > 0.02 ) {
      vec2 texel = vec2( 2.0 / ${ub}.0, 2.0 / ${db}.0 );
      float dAround = min( texture2D( cuts, meatAt + vec2( texel.x, 0.0 ) ).r, crust ) - min( texture2D( cuts, meatAt - vec2( texel.x, 0.0 ) ).r, crust );
      float dUp = min( texture2D( cuts, meatAt + vec2( 0.0, texel.y ) ).r, crust ) - min( texture2D( cuts, meatAt - vec2( 0.0, texel.y ) ).r, crust );
      vec3 outward = vec3( position.x, 0.0, position.z ) / crust;
      vec3 sideways = vec3( outward.z, 0.0, - outward.x );
      vec3 facet = normalize( outward - sideways * clamp( dAround / ( 2.0 * texel.x * 6.28318531 * stand ), - 0.7, 0.7 ) - vec3( 0.0, 1.0, 0.0 ) * clamp( dUp / ( 2.0 * texel.y * spitHeight ), - 0.8, 0.8 ) );
      objectNormal = normalize( mix( objectNormal, facet, shaved ) );
    }`,position:`
    if ( crust > 0.02 ) transformed.xz *= min( crust, stand ) / crust;`,fragmentHead:`
    uniform sampler2D cuts;
    uniform float cutTime;
    varying vec4 vMeat;
    float rawness = 0.0;
    float juice = 0.0;
    float mtHash( vec2 p ) { return fract( sin( dot( p, vec2( 127.1, 311.7 ) ) ) * 43758.5453 ); }
    float mtGrain( vec2 p ) { vec2 c = floor( p ), f = fract( p ); f = f * f * ( 3.0 - 2.0 * f );
      return mix( mix( mtHash( c ), mtHash( c + vec2( 1, 0 ) ), f.x ), mix( mtHash( c + vec2( 0, 1 ) ), mtHash( c + vec2( 1, 1 ) ), f.x ), f.y ); }`,color:`
    vec2 meatAt = vec2( atan( - vMeat.z, vMeat.x ) / 6.28318531, vMeat.y / spitHeight );
    vec2 cutHere = textureLod( cuts, meatAt, 0.0 ).rg;
    float ragged = ( dot( texture2D( map, vMapUv * 3.0 ).rgb, vec3( 0.4 ) ) - 0.2 ) * 0.0022;
    float shaved = smoothstep( 0.0002, 0.0011, vMeat.w - cutHere.r + ragged ) * smoothstep( - 390.0, - 250.0, cutHere.g );
    if ( shaved > 0.001 ) {
      float age = max( cutTime - cutHere.g, 0.0 );
      float fresh = exp( - age / 140.0 );
      vec3 grain = texture2D( map, vMapUv * vec2( 2.0, 0.55 ) + 0.37 ).rgb;
      float fibre = dot( grain, vec3( 0.5, 0.4, 0.1 ) );
      float strata = 0.5 + 0.5 * sin( meatAt.y * 235.0 + 5.0 * fibre + 2.0 * sin( meatAt.x * 25.13274 ) );
      vec3 juicy = mix( vec3( 0.62, 0.30, 0.17 ), vec3( 1.0, 0.68, 0.45 ), clamp( fibre * 2.2 + strata * 0.30, 0.0, 1.0 ) );
      vec3 seared = mix( juicy * vec3( 0.50, 0.34, 0.24 ), diffuseColor.rgb, 0.45 );
      diffuseColor.rgb = mix( diffuseColor.rgb, mix( seared, juicy, fresh ), shaved );
      rawness = shaved * fresh;
    }
    vec2 skin = vec2( atan( - vMeat.z, vMeat.x ) * 0.16, vMeat.y );
    float pooled = smoothstep( 0.40, 0.74, mtGrain( skin * vec2( 34.0, 26.0 ) ) * 0.6 + mtGrain( skin * vec2( 90.0, 60.0 ) ) * 0.4 );
    float running = smoothstep( 0.60, 0.86, mtGrain( vec2( skin.x * 120.0, skin.y * 7.0 + cutTime * 0.045 ) ) );
    juice = clamp( pooled * 0.75 + running * 0.45 + rawness * 0.35, 0.0, 1.0 );
    diffuseColor.rgb *= mix( vec3( 1.0 ), vec3( 0.86, 0.79, 0.72 ), juice );`,roughness:`
    roughnessFactor = mix( roughnessFactor, 0.34, rawness * 0.8 );
    roughnessFactor = mix( roughnessFactor, 0.15, juice * 0.88 );`},Cb=new K(-3.4,-.05,-9.7),wb=.05,Tb=new K(164,60,200),Eb=Tb.clone().multiplyScalar(wb),e8=2,t8=.07,n8=({x:e,y:t,z:n})=>`vec3( ${[e,t,n].map(e=>e.toFixed(3)).join(`, `)} )`,r8=new Uint8Array(Tb.x*Tb.y*Tb.z),i8=new ir(r8,Tb.x,Tb.y,Tb.z);i8.format=ee,i8.minFilter=i8.magFilter=s,i8.unpackAlignment=1,i8.needsUpdate=!0;var a8={powder:{value:i8},powdered:{value:0}},o8=`
  uniform highp sampler3D powder;
  uniform float powdered;
  float pwHash( vec3 p ) { p = fract( p * 0.3183099 + 0.1 ); p *= 17.0; return fract( p.x * p.y * p.z * ( p.x + p.y + p.z ) ); }
  float pwGrain( vec3 p ) {
    vec3 c = floor( p ), f = fract( p );
    f = f * f * ( 3.0 - 2.0 * f );
    return mix( mix( mix( pwHash( c ), pwHash( c + vec3( 1, 0, 0 ) ), f.x ), mix( pwHash( c + vec3( 0, 1, 0 ) ), pwHash( c + vec3( 1, 1, 0 ) ), f.x ), f.y ),
                mix( mix( pwHash( c + vec3( 0, 0, 1 ) ), pwHash( c + vec3( 1, 0, 1 ) ), f.x ), mix( pwHash( c + vec3( 0, 1, 1 ) ), pwHash( c + vec3( 1, 1, 1 ) ), f.x ), f.y ), f.z );
  }
  float powderAt( vec3 p ) {
    if ( powdered < 0.5 ) return 0.0;
    vec3 at = ( p - ${n8(Cb)} ) / ${n8(Eb)};
    if ( any( lessThan( at, vec3( 0.0 ) ) ) || any( greaterThan( at, vec3( 1.0 ) ) ) ) return 0.0;
    float thick = textureLod( powder, at, 0.0 ).r;
    if ( thick < 0.004 ) return 0.0;
    float breakup = pwGrain( p * 34.0 ) * 0.45 + pwGrain( p * 110.0 ) * 0.35 + pwGrain( p * 420.0 ) * 0.20;
    return smoothstep( breakup * 0.75, breakup * 0.75 + 0.38, thick ) * 0.95;
  }`;function s8(e,t=new K){let n=e.onBeforeCompile,r=e.customProgramCacheKey;e.onBeforeCompile=(r,i)=>{n.call(e,r,i),Object.assign(r.uniforms,a8,{dustOffset:{value:t}}),r.vertexShader=r.vertexShader.replace(`#include <common>`,`#include <common>
uniform vec3 dustOffset;
varying vec3 vDust;`).replace(`#include <project_vertex>`,`#include <project_vertex>
vDust = position + dustOffset;`),r.fragmentShader=r.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vDust;
${o8}`).replace(`#include <metalnessmap_fragment>`,`#include <metalnessmap_fragment>
        float dusted = powderAt( vDust );
        diffuseColor.rgb = mix( diffuseColor.rgb, vec3( 0.90, 0.885, 0.84 ), dusted );
        roughnessFactor = mix( roughnessFactor, 1.0, dusted );
        metalnessFactor *= 1.0 - dusted;`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
totalEmissiveRadiance *= 1.0 - 0.9 * dusted;`)},e.customProgramCacheKey=()=>`${r.call(e)}-dust`}var c8=!1,l8=0;function u8(e,t){let[n,r,i]=[(e.x-Cb.x)/wb-.5,(e.y-Cb.y)/wb-.5,(e.z-Cb.z)/wb-.5],[a,o,s]=[Math.round(n),Math.round(r),Math.round(i)];for(let e=Math.max(0,s-e8);e<=Math.min(Tb.z-1,s+e8);e++)for(let s=Math.max(0,o-e8);s<=Math.min(Tb.y-1,o+e8);s++)for(let o=Math.max(0,a-e8);o<=Math.min(Tb.x-1,a+e8);o++){let a=Math.exp(-((o-n)**2+(s-r)**2+(e-i)**2)/1.5),c=(e*Tb.y+s)*Tb.x+o,l=t*a;r8[c]=Math.min(255,r8[c]+Math.floor(l)+ +(Math.random()<l%1))}c8=!0}var d8=new K(0,0,-7.4),f8=new K(4.6,2.9,.12),p8=new K(3.05,1.5,-3.3),m8=new K(1.08,1.5,-2.9),h8=new K(-25,-.12,.2),g8=new K(29,17,12.4),_8=new K(2.2,1.7,5.6),v8=new K(1.2,0,-9.6),y8=new K(3,2.5,-7.5),b8=new K(2.02,1.35,-8.45),x8=new K(-3.3,0,-6.72),S8=new K(-.12,2.6,-3.95),C8=new K(-1.5,1.35,-5.35),w8={spit_kalb:{height:.72,speed:.42},spit_haehnchen:{height:.66,speed:-.36}},T8={staffMap:{value:null},streetMap:{value:null},customerSharp:{value:null},staffSharp:{value:null},washroomMap:{value:null},washroomSharp:{value:null},backroomMap:{value:null},backroomSharp:{value:null},mirror:{value:null},mirrorMatrix:{value:new J}},E8={roomMin:{value:d8},roomMax:{value:f8},probeCustomer:{value:p8},probeStaff:{value:m8}},ex={roomMin:{value:h8},roomMax:{value:g8},probeCustomer:{value:_8},probeStaff:{value:_8}},tx={roomMin:{value:v8},roomMax:{value:y8},probeCustomer:{value:b8},probeStaff:{value:b8}},nx={roomMin:{value:x8},roomMax:{value:S8},probeCustomer:{value:C8},probeStaff:{value:C8}},rx={shop:{constants:E8,probe:T8.staffMap},street:{constants:ex,probe:T8.streetMap},washroom:{constants:tx,probe:T8.washroomMap},backroom:{constants:nx,probe:T8.backroomMap}},ix=`
  uniform vec3 roomMin;
  uniform vec3 roomMax;
  uniform vec3 probeCustomer;
  uniform vec3 probeStaff;
  vec3 boxProject( vec3 direction, vec3 position, vec3 probe ) {
    vec3 safe = mix( direction, vec3( 1e-5 ), vec3( lessThan( abs( direction ), vec3( 1e-5 ) ) ) );
    vec3 far = max( ( roomMax - position ) / safe, ( roomMin - position ) / safe );
    float reach = max( min( min( far.x, far.y ), far.z ), 0.0 );
    return position + safe * reach - probe;
  }
  float staffSide( vec3 position ) {
    return 1.0 - smoothstep( 1.45, 1.95, position.x );
  }
`,ax={shell:`vec3 baked = texture2D( lightMap, vLightMapUv ).rgb;`,vertex:`vec3 baked = vBaked * vBaked * 16.0;`,volume:`vec3 facingWorld = transformDirectionByInverseViewMatrix( normal, viewMatrix );
    vec3 baked = volumeLight( vWorld + facingWorld * 0.02, facingWorld );`,spit:`
    vec2 around = vWorld.xz - spitAxis.xz;
    float turn = fract( atan( - around.y, around.x ) / PI2 );
    vec3 baked = textureLod( spitLight, vec2( turn, clamp( ( vWorld.y - spitAxis.y ) / spitHeight, 0.02, 0.98 ) ), 0.0 ).rgb;
    baked = mix( baked, vec3( dot( baked, vec3( 0.3, 0.55, 0.15 ) ) ) * vec3( 1.12, 1.0, 0.86 ), 0.62 ) * 1.15;`};function ox(e,t,{spit:n,mirrored:r=!1,setting:i=`shop`,shade:a=``}={}){return e.envMapIntensity=1,e.onBeforeCompile=e=>{Object.assign(e.uniforms,rx[i].constants,T8,{staffMap:rx[i].probe}),t===`volume`&&Object.assign(e.uniforms,nb),n&&Object.assign(e.uniforms,n),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
        varying vec3 vWorld;
        ${t===`vertex`?`attribute vec3 baked; varying vec3 vBaked;`:``}`).replace(`#include <project_vertex>`,`#include <project_vertex>
        vec4 placed = vec4( transformed, 1.0 );
        #ifdef USE_INSTANCING
          placed = instanceMatrix * placed;
        #endif
        vWorld = ( modelMatrix * placed ).xyz;
        ${t===`vertex`?`vBaked = baked;`:``}`),t===`spit`&&(e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>${Sb.vertexHead}`).replace(`#include <beginnormal_vertex>`,`#include <beginnormal_vertex>${Sb.normal}`).replace(`#include <begin_vertex>`,`#include <begin_vertex>${Sb.position}`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>${Sb.fragmentHead}`).replace(`#include <map_fragment>`,`#include <map_fragment>${Sb.color}`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>${Sb.roughness}`)),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
        varying vec3 vWorld;
        ${t===`vertex`?`varying vec3 vBaked;`:``}
        ${t===`spit`?`uniform sampler2D spitLight; uniform vec3 spitAxis; uniform float spitHeight;`:``}
        ${r?`uniform sampler2D mirror; uniform mat4 mirrorMatrix;`:``}
        uniform samplerCube staffMap;
        ${t===`volume`?lb:``}
        ${ix}`).replace(`#include <lights_fragment_maps>`,`
        ${ax[t]}
        ${a}
        vec3 upView = normalize( ( viewMatrix * vec4( 0.0, 1.0, 0.0, 0.0 ) ).xyz );
        float relief = clamp( dot( normal - nonPerturbedNormal, upView ) * 1.1, - 0.55, 0.7 );
        irradiance += baked * PI * ( 1.0 + relief );

        #if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
          vec3 bounce = reflect( - geometryViewDir, normal );
          bounce = normalize( mix( bounce, normal, pow4( material.roughness ) ) );
          bounce = transformDirectionByInverseViewMatrix( bounce, viewMatrix );
          float lod = roughnessToMip( material.roughness );
          vec3 fromCustomer = textureLod( envMap, envMapRotation * boxProject( bounce, vWorld, probeCustomer ), lod ).rgb;
          vec3 fromStaff = textureLod( staffMap, envMapRotation * boxProject( bounce, vWorld, probeStaff ), lod ).rgb;
          vec3 reflected = mix( fromCustomer, fromStaff, staffSide( vWorld ) );
          float reaching = dot( baked, vec3( 0.3, 0.55, 0.15 ) );
          float openness = mix( 0.12, 1.0, smoothstep( 0.0, 0.42, reaching ) );
          ${r?`
          vec4 mirrorPoint = mirrorMatrix * vec4( vWorld, 1.0 );
          vec2 mirrorUv = mirrorPoint.xy / mirrorPoint.w;
          vec3 tilt = transformDirectionByInverseViewMatrix( normal, viewMatrix );
          mirrorUv += tilt.xz * vec2( 0.05, 0.10 );
          float blur = material.roughness * 0.030;
          vec3 polished = vec3( 0.0 );
          float swirl = fract( 52.9829189 * fract( dot( gl_FragCoord.xy, vec2( 0.06711056, 0.00583715 ) ) ) ) * PI2;
          for ( int i = 0; i < 12; i ++ ) {
            float fi = float( i );
            float radius = sqrt( ( fi + 0.5 ) / 12.0 );
            float angle = fi * 2.39996 + swirl;
            polished += min( textureLod( mirror, mirrorUv + vec2( cos( angle ), 1.8 * sin( angle ) ) * radius * blur, material.roughness * 6.0 ).rgb, vec3( 6.0 ) );
          }
          reflected = polished / 12.0;
          openness = 1.0;`:``}
          float scatter = 0.5 * smoothstep( 0.12, 0.55, material.roughness ) * metalnessFactor;
          radiance += mix( reflected * openness, baked * 1.25, scatter )${t===`spit`?` * ( 1.0 + 1.7 * juice )`:``};
        #endif`)},e.customProgramCacheKey=()=>`${t}-${r}`,e}var sx=-.06,cx={width:400,height:300,every:1/7},lx=new K(.245,2.545,-6.965),ux=new K(2.5,.75,-3.6),dx={vertexShader:`varying vec2 vUv; varying vec3 vWorld; varying vec3 vFacing; void main() { vUv = uv; vec4 world = modelMatrix * vec4( position, 1.0 ); vWorld = world.xyz; vFacing = normal; gl_Position = projectionMatrix * viewMatrix * world; }`,fragmentShader:`
    uniform sampler2D feed;
    uniform sampler2D caption;
    uniform samplerCube surroundings;
    uniform float time;
    uniform float power;
    varying vec2 vUv;
    varying vec3 vWorld;
    varying vec3 vFacing;
    float hash( vec2 p ) { return fract( sin( dot( p, vec2( 127.1, 311.7 ) ) ) * 43758.5453 ); }
    void main() {
      vec2 off = vec2( vUv.x - 0.5, 0.5 - vUv.y );
      vec2 at = 0.5 + off * ( 0.97 + 0.10 * dot( off, off ) );
      at.x += 0.0022 * ( hash( vec2( floor( at.y * 240.0 ), floor( time * 24.0 ) ) ) - 0.5 );
      at.y = 0.5 + ( at.y - 0.5 ) / mix( 0.006, 1.0, power );
      float seen = 0.0;
      for ( int i = - 1; i <= 1; i ++ ) seen += dot( texture2D( feed, at + vec2( float( i ) * 0.0022, 0.0 ) ).rgb, vec3( 0.25, 0.60, 0.15 ) ) / 3.0;
      seen = pow( 1.0 - exp( - seen * 2.6 ), 0.85 );
      seen = mix( seen, 1.0, texture2D( caption, at ).r );
      seen += ( hash( gl_FragCoord.xy + fract( time ) * 71.0 ) - 0.5 ) * 0.07 + 0.05 * smoothstep( 0.93, 1.0, sin( at.y * 5.0 - time * 1.1 ) );
      float fine = clamp( 1.4 - fwidth( at.y * 240.0 ) * 2.2, 0.0, 1.0 );
      seen *= 0.80 + 0.20 * fine * sin( at.y * 240.0 * 6.2832 );
      float inside = step( max( abs( at.x - 0.5 ), abs( at.y - 0.5 ) ), 0.5 ) * smoothstep( 0.0, 0.03, power );
      float corner = 1.0 - smoothstep( 0.86, 1.0, pow( pow( abs( off.x * 2.0 ), 8.0 ) + pow( abs( off.y * 2.0 ), 8.0 ), 0.125 ) );
      vec3 glow = vec3( 0.80, 0.98, 1.0 ) * max( seen, 0.0 ) * inside * mix( 3.0, 0.95, power );
      vec3 view = normalize( vWorld - cameraPosition );
      vec3 facing = normalize( vFacing );
      float fresnel = 0.05 + 0.6 * pow( 1.0 - abs( dot( view, facing ) ), 4.0 );
      gl_FragColor = vec4( ( vec3( 0.010, 0.013, 0.012 ) + glow ) * corner + textureCube( surroundings, reflect( view, facing ) ).rgb * fresnel, 1.0 );
    }`};function fx(e,t){let n=new Z(new Sl(t[0]-e[0],t[1]-e[1],t[2]-e[2]));return n.position.set((e[0]+t[0])/2,(e[1]+t[1])/2,(e[2]+t[2])/2),n.updateMatrixWorld(),n}var px=class{constructor({scene:e,model:t,player:n,ambience:r}){Object.assign(this,{scene:e,model:t,player:n,ambience:r}),this.door=new T6({scene:e,player:n,leaves:[t.getObjectByName(`backdoor`)],hinge:[-.03,-6.55],closed:new K(0,0,1),turn:-1,width:.72,angle:1.57,sounds:{move:(e,t)=>r.door(e,t),shut:e=>r.latch(e)}}),this.caster=new mh,this.targets=[{box:this.door.box,act:()=>this.door.toggle(),reach:2,swings:!0},{box:fx([-.11,0,-5.8],[-.02,2.9,0])},{box:fx([-.11,0,-7.4],[-.02,2.9,-6.58])},{box:fx([-.11,2.04,-6.6],[-.02,2.9,-5.78])},{box:fx([-2.9,.75,-4.55],[-2.32,1.2,-4.05]),act:()=>this.switchScreen(),reach:1.9}],this.feed=new nr(cx.width,cx.height,{type:_}),this.eye=new pm(74,cx.width/cx.height,.16,40),this.eye.position.copy(lx),this.eye.lookAt(ux),this.eye.updateMatrixWorld(),this.canvas=Object.assign(document.createElement(`canvas`),{width:cx.width,height:cx.height}),this.caption=new vl(this.canvas),this.screen=new mf({...dx,uniforms:{feed:{value:this.feed.texture},caption:{value:this.caption},surroundings:T8.backroomSharp,time:{value:0},power:{value:1}}}),this.glass=t.getObjectByName(`backscreen`),this.glass.traverse(e=>e.isMesh&&(e.material=this.screen)),this.on=!0,this.waited=1/0}get inside(){return this.player.position.x<sx}get sealed(){return this.inside&&this.door.shut}switchScreen(){this.on=!this.on,this.ambience.clack()}under(e){this.caster.ray.copy(e);let t=null;for(let e of this.targets){let n=this.caster.intersectObject(e.box)[0];n&&(!t||n.distance<t.distance)&&(t={distance:n.distance,act:n.distance<e.reach?e.act:null,swings:e.swings})}return t}stamp(){let e=new Date;if(e.getSeconds()===this.stamped)return;this.stamped=e.getSeconds();let t=this.canvas.getContext(`2d`);t.fillStyle=`#000`,t.fillRect(0,0,cx.width,cx.height),t.fillStyle=`#fff`,t.font=`17px monospace`,t.fillText(`KAM 1`,26,40),t.fillText(e.toLocaleString(`de-DE`),26,cx.height-26),this.caption.needsUpdate=!0}film(e,t,n){this.waited+=t,!this.model.visible||!this.on||this.waited<cx.every||(this.waited=0,this.stamp(),this.glass.visible=!1,n(this.eye,this.feed),this.glass.visible=!0)}update(e,t){this.door.update(e),this.model.visible=this.inside||!this.door.shut;let{power:n}=this.screen.uniforms;n.value=U.lerp(n.value,+!!this.on,1-Math.exp(-(this.on?7:16)*e)),this.screen.uniforms.time.value=t%600}},mx=1.9,hx=new K(2.795,.64,-6.995),gx=.28,_x=.37,vx=.008,yx={from:[0,.06],to:[.24,.26]},bx=Math.hypot(yx.to[0]-yx.from[0],yx.to[1]-yx.from[1]),xx=Math.atan2(yx.to[1]-yx.from[1],yx.to[0]-yx.from[0]),Sx={wide:.226,long:.25,margin:.027},Cx=1.15,wx=.3,Tx=e=>new K(hx.x,hx.y+.15+Math.cos(xx)*e,hx.z-.13+Math.sin(xx)*e),Ex=Tx(.15),e5=Tx(-.15),t5=e5.clone().setY(.35),n5=class{constructor({scene:e,ambience:t,hands:n}){Object.assign(this,{ambience:t,hands:n}),this.falling=[],this.angle=this.speed=0;let r=e=>ox(new gf(e),`volume`),i=r({color:1842462,roughness:.42}),a=r({color:0xb9bab8,roughness:.38,metalness:.6}),o=r({map:function(){let e=document.createElement(`canvas`);[e.width,e.height]=[452,500];let t=e.getContext(`2d`);t.fillStyle=`#c9cac8`,t.fillRect(0,0,452,500),t.strokeStyle=t.fillStyle=`#1b1d1e`,t.lineWidth=17,t.lineJoin=t.lineCap=`round`,t.beginPath(),t.moveTo(146,128),t.lineTo(306,128),t.moveTo(200,124),t.lineTo(200,98),t.lineTo(252,98),t.lineTo(252,124),t.moveTo(163,156),t.lineTo(176,326),t.lineTo(276,326),t.lineTo(289,156);for(let[e,n]of[[203,208],[226,226],[249,244]])t.moveTo(e,182),t.lineTo(n,298);t.stroke(),t.font=`700 76px "DIN Condensed", "Arial Narrow", Arial, sans-serif`,t.textAlign=`center`,t.fillText(`ABFALL`,226,430);let n=new vl(e);return n.colorSpace=ft,n.anisotropy=8,n}(),roughness:.42,metalness:.15}),s=new si;s.position.copy(hx);let c=(e,t,n,r,a,o,c=s)=>{let l=new Z(new Sl(e,t,n),i);l.position.set(r,a,o),c.add(l)},l=new Su([[0,0],yx.from,yx.to,[_x,yx.to[1]],[_x,0]].map(([e,t])=>new W(e,t)));for(let e of[-.14,gx/2-vx]){let t=new Z(new Ed(l,{depth:vx,bevelEnabled:!1}).rotateY(Math.PI/2),i);t.position.x=e,s.add(t)}let u=gx-2*vx;c(u,yx.from[1],vx,0,yx.from[1]/2,-.004),c(u,yx.to[1],vx,0,yx.to[1]/2,-.366),c(u,vx,_x-yx.to[0],0,yx.to[1]-vx/2,-(_x+yx.to[0])/2);let d=new si;d.position.set(0,yx.from[1],0),d.rotation.x=xx,s.add(d);let f=bx-Sx.long-Sx.margin;c(u,vx,f,0,-.004,-f/2,d),c(u,vx,Sx.margin,0,-.004,-bx+Sx.margin/2,d);let p=(u-Sx.wide)/2;for(let e of[-1,1])c(p,vx,Sx.long,e*(u-p)/2,-.004,-bx+Sx.margin+Sx.long/2,d);this.hinge=new si,this.hinge.position.set(0,-.004,-bx+Sx.margin);let m=new Z(new Sl(Sx.wide-.004,.005,Sx.long-.004),[a,a,o,i,a,a]);m.position.z=Sx.long/2,this.hinge.add(m),d.add(this.hinge),e.add(s),this.box=new Z(new Sl(gx,.9,_x)),this.box.position.set(hx.x,.45,hx.z-_x/2),this.box.updateMatrixWorld(),this.caster=new mh}under(e){this.caster.ray.copy(e);let t=this.caster.intersectObject(this.box)[0];if(!t||t.distance>mx)return null;let n=this.hands.find(({hand:e})=>e);return{distance:t.distance,bin:!!n,act:()=>n?this.swallow(n.handOver()):this.nudge()}}nudge(){this.speed=7,this.ambience.pat(hx,1)}swallow({thing:e,gone:t}){e.goal.position.copy(Ex),this.falling.push({thing:e,gone:t,route:[e5,t5]})}update(e,t){this.falling=this.falling.filter(e=>{let{thing:t,gone:n,route:r}=e;return t.position.distanceTo(t.goal.position)>.05?!0:r.length?(r.length===2&&this.ambience.pat(hx,1),t.goal.position.copy(r.shift()),!0):(this.ambience.thud(t5),n(),!1)});let n=this.falling.some(({route:e})=>e.length<2),r=n?Cx:t?.bin?wx:0,[i,a]=n?[420,34]:[70,4.5];for(let t=Math.min(e,.1);t>1e-6;t-=1/240){let e=Math.min(t,1/240);this.speed+=((r-this.angle)*i-this.speed*a)*e,this.angle=Math.min(this.angle+this.speed*e,1.25)}this.hinge.rotation.x=this.angle}},r5=3.2,i5={radius:.139,lift:.0272},a5={hour:{reach:.076,tail:.02,width:.0095,lift:.0284,colour:1118740},minute:{reach:.114,tail:.022,width:.007,lift:.029,colour:1118740},second:{reach:.12,tail:.034,width:.0028,lift:.0298,colour:0xc2181d}};function o5(e){let t=new gf({roughness:.6,...e});return ox(t,`volume`),t}var s5=class{constructor(e,t,n){this.ambience=n;let r=Object.keys(a5).map(n=>e.getObjectByName(`${t}${n}`));r.forEach(e=>e.visible=!1),this.position=r[0].getWorldPosition(new K);let i=new si;i.position.copy(r[0].position),i.quaternion.copy(r[0].quaternion),r[0].parent.add(i);let a=new Z(new Cl(i5.radius,72),o5({map:function(){let e=1024,t=Object.assign(document.createElement(`canvas`),{width:e,height:e}),n=t.getContext(`2d`);n.fillStyle=`#e9e6dc`,n.fillRect(0,0,e,e),n.translate(e/2,e/2),n.fillStyle=`#17181a`;for(let e=0;e<60;e++){let t=e%5==0;n.save(),n.rotate(e/60*Math.PI*2),n.fillRect(t?-9:-3.5,-484,t?18:7,t?62:30),n.restore()}n.font=`600 104px "Helvetica Neue", Arial, sans-serif`,n.textAlign=`center`,n.textBaseline=`middle`;for(let e=1;e<=12;e++){let t=e/12*Math.PI*2;n.fillText(e,Math.sin(t)*356,-Math.cos(t)*356+6)}let r=new vl(t);return r.colorSpace=ft,r.anisotropy=16,r}()}));a.position.z=i5.lift,i.add(a),this.hands=Object.values(a5).map(({reach:e,tail:t,width:n,lift:r,colour:a})=>{let o=new Z(new Sl(n,e+t,5e-4).translate(0,(e-t)/2,r),o5({color:a}));return i.add(o),o});let o=new Z(new Cl(.0066,24),o5({color:a5.second.colour}));o.position.z=.0303,i.add(o),this.last=-1}update(e){let t=new Date,n=t.getSeconds(),r=t.getMilliseconds()/1e3,i=1-Math.exp(-r*26)*Math.cos(r*62),a=t.getMinutes()+n/60,o=[(t.getHours()%12+a/60)/12,a/60,(n-1+i)/60];this.hands.forEach((e,t)=>e.rotation.z=-o[t]*Math.PI*2),n!==this.last&&e.distanceTo(this.position)<r5&&this.ambience.tick(this.position),this.last=n}},c5=12,l5=2.1,u5=46,d5=new W,f5=class{constructor({element:e,player:t,slicer:n,kitchen:r,extinguisher:i,tongs:a,places:o,pad:s,reticle:c}){Object.assign(this,{element:e,player:t,slicer:n,kitchen:r,extinguisher:i,tongs:a,places:o,pad:s,reticle:c}),this.fingers=new Map,this.knob=s.firstElementChild,this.hovered=null,this.mouse=new W(9,9),matchMedia(`(pointer: coarse)`).matches&&this.showPad(),e.addEventListener(`pointerdown`,e=>e.pointerType===`mouse`?this.mouseDown(e):this.fingerDown(e)),addEventListener(`pointermove`,e=>e.pointerType===`mouse`?this.mouseMove(e):this.fingerMove(e));for(let e of[`pointerup`,`pointercancel`])addEventListener(e,t=>t.pointerType===`mouse`?this.release():this.fingerUp(t,e===`pointerup`));s.addEventListener(`pointerdown`,e=>this.padDown(e));for(let e of[`contextmenu`,`gesturestart`,`dblclick`])addEventListener(e,e=>e.preventDefault());e.addEventListener(`touchstart`,e=>e.preventDefault(),{passive:!1})}get locked(){return document.pointerLockElement===this.element}toScreen(e){return new W(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2)}under(e){let t=this.slicer.castFrom(e).clone(),n=[this.slicer,this.kitchen,this.extinguisher,this.tongs,...this.places].flatMap(e=>e.under(t)??[]),r=this.extinguisher.held?n.filter(({swings:e,act:t,hook:n,spray:r})=>r||n||e&&t):n;if(r.some(({drops:e})=>e))return r.filter(({vessel:e,act:t,press:n})=>!e&&(t||n)).sort((e,t)=>e.distance-t.distance)[0];r.sort((e,t)=>e.distance-t.distance);let i=r.some(({meat:e})=>e)?r.find(({meat:e,swings:t,act:n})=>e||t&&n):r[0];return i?.act||i?.press?i:null}get working(){return this.slicer.pressing||this.kitchen.cutting||this.extinguisher.spraying}aim(e){this.slicer.aim.copy(e),this.kitchen.aim.copy(e),this.extinguisher.aim.copy(e)}release(){this.slicer.release(),this.kitchen.release(),this.extinguisher.release()}mouseDown(e){if(e.button!==0)return;let t=this.locked?d5:this.toScreen(e),n=this.under(t);n?.act?.(),n?.press?.(t),this.locked&&!n&&this.slicer.press(t),this.locked||this.element.requestPointerLock()?.catch?.(()=>{})}mouseMove(e){if(this.mouse.copy(this.toScreen(e)),!this.locked){this.working?this.aim(this.mouse):e.buttons&1&&this.player.look(-e.movementX,-e.movementY);return}let t=this.working?.45:1;this.player.look(e.movementX*t,e.movementY*t)}showPad(){this.pad.hidden=!1}fingerDown(e){this.showPad(),e.preventDefault();let t=this.under(this.toScreen(e)),n=t?.press&&![...this.fingers.values()].some(({role:e})=>e===`press`);this.fingers.set(e.pointerId,{role:n?`press`:`look`,target:t,x:e.clientX,y:e.clientY,travelled:0}),n&&t.press(this.toScreen(e))}padDown(e){e.preventDefault(),e.stopPropagation();let t=this.pad.getBoundingClientRect();this.fingers.set(e.pointerId,{role:`walk`,x:t.left+t.width/2,y:t.top+t.height/2}),this.pad.classList.add(`active`),this.fingerMove(e)}fingerMove(e){let t=this.fingers.get(e.pointerId);if(!t)return;let n=e.clientX-t.x,r=e.clientY-t.y;if(t.role===`walk`){let e=Math.hypot(n,r),t=Math.min(1,u5/(e||1));this.knob.style.transform=`translate(${n*t}px, ${r*t}px)`;let i=Math.max(0,Math.min(1,(e/u5-.12)/.88));this.player.stick.set(n/(e||1)*i,-r/(e||1)*i)}else t.role===`press`?this.aim(this.toScreen(e)):this.player.look(-n*l5,-r*l5),t.travelled+=Math.hypot(n,r),t.x=e.clientX,t.y=e.clientY}fingerUp(e,t){let n=this.fingers.get(e.pointerId);n&&(this.fingers.delete(e.pointerId),n.role===`walk`?(this.player.stick.set(0,0),this.knob.style.transform=``,this.pad.classList.remove(`active`)):n.role===`press`?this.release():t&&n.travelled<c5&&n.target?.act?.())}update(){let{reticle:e,element:t}=this;return this.locked&&this.aim(d5),this.hovered=this.locked?this.under(d5):this.fingers.size?null:this.under(this.mouse),e.classList.toggle(`shown`,this.locked),e.classList.toggle(`inviting`,this.hovered!==null&&!this.hovered.spray&&!this.working),t.classList.toggle(`inviting`,this.hovered!==null&&!this.hovered.spray),this.hovered}},p5=1.7,m5=-6.702,h5=[{name:`left`,x:2.98,angle:1.72},{name:`right`,x:3.76,angle:1.5}],g5=class{constructor({scene:e,shop:t,player:n,ambience:r}){this.caster=new mh;let i={move:(e,t)=>t?r.unseal(e):r.pat(e,.5),shut:e=>r.thud(e)};this.doors=h5.map(({name:r,x:a,angle:o})=>new T6({scene:e,player:n,sounds:i,angle:o,leaves:[t.getObjectByName(`fridgedoor${r}`),t.getObjectByName(`fridgeglass${r}`)],hinge:[a+.696,m5],closed:new K(-1,0,0),turn:1,width:.692,height:1.58,base:.14})),this.panes=h5.map(({x:e},t)=>({plane:-6.697,low:new K(e,.17,-7.36),high:new K(e+.7,1.7,-6.697),shut:()=>this.doors[t].shut}))}under(e){return this.caster.ray.copy(e),this.doors.flatMap(e=>{let t=this.caster.intersectObject(e.box)[0];return t?{distance:t.distance,swings:!0,act:t.distance<p5?()=>e.toggle():null}:[]}).sort((e,t)=>e.distance-t.distance)[0]??null}update(e){this.doors.forEach(t=>t.update(e))}},_5=.05,v5={value:new K},y5=`uniform vec3 viewer;`,b5={viewer:v5},x5=e=>`
  if ( distance( cameraPosition, viewer ) < 0.001 ) gl_Position.z = mix( gl_Position.z, - gl_Position.w + ( gl_Position.z + gl_Position.w ) * ${_5}, ${e} );`;function S5(e){let t={value:0};for(let n of e){let e=n.onBeforeCompile,r=n.customProgramCacheKey;n.onBeforeCompile=(r,i)=>{e.call(n,r,i),Object.assign(r.uniforms,b5,{carried:t}),r.vertexShader=r.vertexShader.replace(`#include <common>`,`#include <common>
${y5}
uniform float carried;`).replace(`#include <project_vertex>`,`#include <project_vertex>${x5(`carried`)}`)},n.customProgramCacheKey=()=>`${r.call(n)}-carried`}return t}var C5=new K(0,1,0),w5={tab:.1113,reach:.0175,pivot:.1118,mouth:.0118,mouthHeight:.11132},T5={radius:.0362,foil:.0912,curl:.0095,peeled:1.72},E5={neck:.2121,opening:.0108,outer:.0132},e7={can:.55,bottle:.75,cup:1.3},t7={can:26,bottle:12,cup:0},n7=9.81,r7=U.smoothstep,i7=(e,t)=>e.rotateX(-Math.PI/2).translate(0,t,0);function a7(e,t,n){let r=t.map((e,t)=>({shape:e,material:t})),i=t.length;if(e===`can_ayran`){let e=n.indexOf(`tin`),t=new Cl(.0338,40),a=new rf(.0325,T5.radius,40);return{type:`cup`,from:.086,extraMaterials:()=>[new gf({color:0xf3efe6,roughness:.35}),new gf({color:0xc9ccd0,metalness:.85,roughness:.34,side:2})],pieces:r.map(t=>({...t,lid:t.material===e})).concat([{shape:i7(t,.0868),material:i,hidden:!0,opening:!0},{shape:i7(a,.0884),material:i,hidden:!0,opening:!0},{shape:function(){let[e,t]=[20,44],n=[],r=[];for(let r=0;r<=t;r++){let i=T5.radius*Math.cos(r/t*Math.PI),a=Math.sqrt(Math.max(0,T5.radius**2-i*i));for(let t=0;t<=e;t++)n.push((t/e*2-1)*a,T5.foil,i)}for(let n=0;n<t;n++)for(let t=0;t<e;t++){let i=n*(e+1)+t;r.push(i,i+1,i+e+1,i+1,i+e+2,i+e+1)}let i=new fo;return i.setAttribute(`position`,new X(n,3)),i.setIndex(r),i.computeVertexNormals(),i}(),material:i+1,hidden:!0,foil:!0}])}}if(e.startsWith(`can_`)){let e=n.indexOf(`can_metal`),[a,o]=function(e,t){let n=e.getAttribute(`position`),[r,i]=[[],[]],a=new K,o=new K;for(let s=0;s<e.index.count;s+=3){let c=[0,1,2].map(t=>e.index.getX(s+t));a.set(0,0,0),c.forEach(e=>a.add(o.fromBufferAttribute(n,e))),(t(a.divideScalar(3))?r:i).push(...c)}return[r,i].map(t=>{let n=new fo;for(let[t,r]of Object.entries(e.attributes))n.setAttribute(t,r.clone());return n.setIndex(t),n})}(t[e],({x:e,y:t,z:n})=>t>w5.tab&&Math.hypot(e,n)<w5.reach),s=function(e){let t=e.getAttribute(`position`),n=new K;for(let r of new Set(e.index.array)){let[e,i]=[t.getX(r),t.getZ(r)];Math.hypot(e,i)>.0125&&n.add(new K(e,0,i))}return n.lengthSq()?n.normalize():new K(0,0,1)}(a),c=i7(new Cl(1,28).scale(.0082,.0072,1),0).rotateY(Math.atan2(s.x,s.z));return c.translate(-s.x*w5.mouth,w5.mouthHeight,-s.z*w5.mouth),{type:`can`,from:.105,hinge:new K().crossVectors(s,C5),extraMaterials:()=>[new gf({color:525572,roughness:.95})],pieces:r.map(t=>t.material===e?{...t,shape:o}:t).concat([{shape:a.translate(0,-w5.pivot,0),material:e,tab:!0,height:w5.pivot},{shape:c,material:i,hidden:!0,opening:!0}])}}let a=n.findIndex(e=>e===`yellow`||e===`nazar_blue`),o=n.findIndex(e=>e.startsWith(`bottle_`));t[a].computeBoundingBox();let s=t[a].boundingBox.getCenter(new K).y;return{type:`bottle`,from:.2,capMiddle:s,extraMaterials:()=>[new gf({color:723464,roughness:.95})],pieces:r.map(e=>e.material===a?{...e,shape:e.shape.clone().translate(0,-s,0),cap:!0,height:s}:e).concat([{shape:i7(new rf(E5.opening,E5.outer,28),E5.neck),material:o,hidden:!0,opening:!0},{shape:i7(new Cl(E5.opening,28),E5.neck-2e-4),material:i,hidden:!0,opening:!0}])}}var o7=class{constructor({drink:e,kind:t,scene:n,solids:r,camera:i,droplets:a,steam:o,ambience:s}){Object.assign(this,{drink:e,kind:t,scene:n,solids:r,camera:i,droplets:a,steam:o,ambience:s,seconds:0,cap:null,burst:!1}),this.piece=n=>e.body.children[t.closure.pieces.findIndex(e=>e[n])];let{type:c}=t.closure;if(c===`cup`){let e=this.piece(`foil`);this.flatFoil=e.geometry.getAttribute(`position`).clone(),e.geometry=e.geometry.clone(),e.visible=!0,this.piece(`lid`).visible=!1,this.uncover()}s.open(e.position,c)}uncover(){this.kind.closure.pieces.forEach(({opening:e},t)=>e&&(this.drink.body.children[t].visible=!0))}mouth(){return new K(0,this.kind.height+.002,0).applyQuaternion(this.drink.quaternion).add(this.drink.position)}fizz(){if(this.burst)return;this.burst=!0;let e=this.mouth(),t=t7[this.kind.closure.type];for(let n=0;n<t;n++){let t=new K((Math.random()-.5)*.7,.35+Math.random()*.75,(Math.random()-.5)*.7);this.droplets.throw(e,t,{colour:0xe8dcc8,size:5e-4+Math.random()*8e-4,floor:e.y-.12})}for(let n=0;n<t/6;n++)this.steam.release(e,0,.007+Math.random()*.006)}update(e){if(this.cap)return this.drop(e);let{drink:t,kind:n}=this;if(!t.body)return!1;this.seconds+=e;let{type:r,hinge:i}=n.closure,a=Math.min(1,this.seconds/e7[r]);if(r===`can`)this.piece(`tab`).quaternion.setFromAxisAngle(i,1.15*r7(a,0,.45)-1.03*r7(a,.55,1)),a>.35&&(this.uncover(),this.fizz());else if(r===`cup`){let e=this.piece(`foil`).geometry,t=this.flatFoil,n=T5.radius*T5.peeled*r7(a,0,1),r=e.getAttribute(`position`);for(let e=0;e<r.count;e++){let i=T5.radius-t.getZ(e),a=n-i,[o,s]=[i,0];if(a>0){let e=a/T5.curl;e<Math.PI?[o,s]=[n-T5.curl*Math.sin(e),T5.curl*(1-Math.cos(e))]:[o,s]=[n+a-Math.PI*T5.curl,2*T5.curl]}r.setY(e,t.getY(e)+s),r.setZ(e,T5.radius-o)}r.needsUpdate=!0,e.computeVertexNormals()}else{let e=this.piece(`cap`);if(e.rotation.y=a*9,e.position.y=n.closure.capMiddle+a*.01,a>.4&&this.fizz(),a===1)return this.release(e)}return a<1}release(e){this.uncover();let{drink:t,kind:n,camera:r}=this,i=new Z(e.geometry,n.standing[n.closure.pieces.find(e=>e.cap).material]);t.body.updateMatrixWorld(!0),e.getWorldPosition(i.position),e.getWorldQuaternion(i.quaternion),e.visible=!1,this.scene.add(i);let a=new K(1,0,0).applyQuaternion(r.quaternion);return this.cap={mesh:i,velocity:a.multiplyScalar(.35+Math.random()*.2).setY(.9),spin:new K().randomDirection()},!0}drop(e){let{mesh:t,velocity:n,spin:r}=this.cap;n.y-=n7*e;let{x:i,y:a,z:o}=t.position,s=n.y<0?this.solids.below(i,a,o,3):null;return t.position.addScaledVector(n,e),t.quaternion.premultiply(new G().setFromAxisAngle(r,9*e)),t.position.y<-.5?(this.scene.remove(t),!1):s===null||t.position.y>s+.0106||(t.position.y=s+.0106,this.ambience.clink(t.position,.25),n.y<-.6?(n.multiplyScalar(.4).setY(-n.y*.3),!0):(t.quaternion.setFromAxisAngle(C5,Math.random()*6),!1))}};function s7(e,t){let{index:n}=e.geometry,r=e.geometry.getAttribute(`position`),i=[new K,new K,new K];for(let a=0;a<n.count/3;a++)i.forEach((t,i)=>t.fromBufferAttribute(r,n.getX(a*3+i)).applyMatrix4(e.matrixWorld)),t(a,...i)}function c7({geometry:e},t){for(let n of t){let t=e.index.getX(n*3);for(let r=1;r<3;r++)e.index.setX(n*3+r,t)}e.index.needsUpdate=!0}function l7(e,t){let n=[];if(s7(e,(e,r,i,a)=>t(r,i,a)&&n.push(e)),!n.length)return null;let r=new fo;for(let[t,n]of Object.entries(e.geometry.attributes))r.setAttribute(t,n);r.setIndex(n.flatMap(t=>[0,1,2].map(n=>e.geometry.index.getX(t*3+n)))),c7(e,n);let i=new Z(r,e.material);return i.applyMatrix4(e.matrixWorld),i.frustumCulled=!1,i}var u7=2,d7=/^(can_|bottle_|label_(wasser|spezi)|nazar_blue$|yellow$|tin$)/,f7=/^(can_(?!metal)|label_)/,p7={first:.187,apart:.305,count:5},m7={front:-6.81,apart:.076,count:3},h7={first:.08,apart:.077,count:8},g7=new ra(new K(2.98,.16,-7.36),new K(4.46,1.7,-6.72)),_7=-6.6,v7=new K(.015,-.225,-.4),y7=new K(-.17,-.215,-.4),b7=new G().setFromEuler(new mr(.16,.1,-.05)),x7=.07,S7=.3,C7=50,w7={value:new er},T7={value:0};function E7(e){if(!d7.test(e.name))return e;let t=e.onBeforeCompile,n=e.customProgramCacheKey;return e.onBeforeCompile=(n,r)=>{t.call(e,n,r),Object.assign(n.uniforms,{spotlight:w7,spotlightFrom:T7}),n.fragmentShader=n.fragmentShader.replace(`#include <common>`,`#include <common>
uniform vec4 spotlight; uniform float spotlightFrom;`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
        vec3 fromBase = vWorld - spotlight.xyz;
        if ( length( fromBase.xz ) < 0.0385 && fromBase.y > spotlightFrom - 0.004 && fromBase.y < 0.24 ) totalEmissiveRadiance += vec3( 1.0, 0.50, 0.14 ) * spotlight.w * 0.07;`)},e.customProgramCacheKey=()=>`${n.call(e)}-spotlit`,e}function e9(e,t,n){let r=h5.findLastIndex(t=>e>t.x),i=(e,{count:t})=>U.clamp(Math.round(e),0,t-1),a=i((e-h5[Math.max(r,0)].x-h7.first)/h7.apart,h7),o=i(Math.floor((t-p7.first+.01)/p7.apart),p7);return{cabinet:Math.max(r,0),shelf:o,lane:a,row:i((m7.front-n)/m7.apart,m7)}}var t9=({cabinet:e,shelf:t,lane:n,row:r})=>((e*p7.count+t)*h7.count+n)*m7.count+r;function n9({mesh:e,triangles:t},n){let r=e.geometry,i=[...new Set(t.flatMap(e=>[0,1,2].map(t=>r.index.getX(e*3+t))))],a=new Map(i.map((e,t)=>[e,t])),o=new fo;for(let e of[`position`,`normal`,`uv`]){let t=r.getAttribute(e);if(!t)continue;let n=new Float32Array(i.length*t.itemSize);i.forEach((e,r)=>{for(let i=0;i<t.itemSize;i++)n[r*t.itemSize+i]=t.getComponent(e,i)}),o.setAttribute(e,new Sa(n,t.itemSize))}return o.setIndex(t.flatMap(e=>[0,1,2].map(t=>a.get(r.index.getX(e*3+t))))),o.applyMatrix4(e.matrixWorld).translate(-n.x,-n.y,-n.z)}function r9(e){let t=e.getAttribute(`position`),n=e.getAttribute(`uv`),[r,i]=[1,-1].map(e=>{let r=new W;for(let i=0;i<t.count;i++){let a=Math.atan2(-t.getZ(i),t.getX(i))-e*n.getX(i)*Math.PI*2;r.add(new W(Math.cos(a),Math.sin(a)))}return r.divideScalar(t.count)}),a=r.length()>i.length()?r:i;return a.length()>.8?a.angle()-Math.PI:0}var i9={vertexShader:`varying vec2 vAt; void main() { vAt = position.xz; gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 ); }`,fragmentShader:`varying vec2 vAt; void main() { gl_FragColor = vec4( 0.0, 0.0, 0.0, 0.72 * ( 1.0 - smoothstep( 0.45, 1.0, length( vAt ) ) ) ); }`},a9=class{constructor({scene:e,camera:t,shop:n,fridges:r,solids:i,player:a,ambience:o,droplets:s,steam:c,rightHandBusy:l,handTaken:u}){Object.assign(this,{camera:t,fridges:r,solids:i,player:a,ambience:o,droplets:s,steam:c,rightHandBusy:l,handTaken:u}),this.opening=[],this.hand=null,this.aside=0,this.loose=[],this.missing=[],this.group=new si,e.add(this.group),this.shadowMaterial=new mf({...i9,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),this.shadowShape=new nf(2,2).rotateX(-Math.PI/2),this.frustum=new bc,this.cylinderHit=new K,this.looked={at:-1,ray:new es,target:null},this.clock=0,this.stockFrom(n)}stockFrom(e){this.slots=[];for(let e=0;e<h5.length*p7.count*h7.count*m7.count;e++){let t=e%m7.count,n=Math.floor(e/m7.count)%h7.count,r=Math.floor(e/m7.count/h7.count)%p7.count,i=Math.floor(e/m7.count/h7.count/p7.count),a=new K(h5[i].x+h7.first+n*h7.apart,p7.first+r*p7.apart,m7.front-t*m7.apart);this.slots.push({i:e,row:t,lane:n,shelf:r,cabinet:i,base:a,parts:[],drink:null})}let t=new K;e.traverse(e=>{if(!e.isMesh||!d7.test(e.material.name)||!e.geometry.getAttribute(`baked`))return;let n=new Uint8Array(e.geometry.index.count/3);s7(e,(r,i,a,o)=>{if(t.copy(i).add(a).add(o).divideScalar(3),!g7.containsPoint(t))return;n[r]=1;let{parts:s}=this.slots[t9(e9(t.x,t.y,t.z))];s.at(-1)?.mesh!==e&&s.push({mesh:e,triangles:[]}),s.at(-1).triangles.push(r)}),this.solids.ignored.set(e,n)});let n=({parts:e})=>e.reduce((e,{triangles:t})=>e+t.length,0);this.kinds={};for(let e of this.slots){let t=e.parts.map(({mesh:e})=>e.material.name).find(e=>f7.test(e));t&&(e.drink={kind:t,home:e,slot:e,position:e.base},(!this.kinds[t]||n(e)>n(this.kinds[t].model))&&(this.kinds[t]={model:e}),e.parts.forEach(e=>e.corners=e.triangles.flatMap(t=>[0,1,2].map(n=>e.mesh.geometry.index.getX(t*3+n)))))}for(let[e,t]of Object.entries(this.kinds)){let{parts:n,base:r}=t.model;t.shapes=n.map(e=>n9(e,r));let i=r9(t.shapes[n.findIndex(({mesh:e})=>f7.test(e.material.name))]);t.shapes.forEach(e=>e.rotateY(-i)),t.closure=a7(e,t.shapes,n.map(({mesh:e})=>e.material.name));let a=()=>[...n.map(({mesh:e})=>e.material.clone()),...t.closure.extraMaterials()].map(e=>E7(ox(e,`volume`)));t.standing=a(),t.carried=a(),S5(t.carried).value=1;let o=new ra;for(let e of t.shapes)e.computeBoundingBox(),o.union(e.boundingBox);t.height=o.max.y,t.radius=Math.max(o.max.x,o.max.z,-o.min.x,-o.min.z)}}free(e){if(e.body)return;e.home.parts.forEach(({mesh:e,triangles:t})=>c7(e,t));let{closure:t,standing:n}=this.kinds[e.kind];e.body=new si;for(let{shape:r,material:i,hidden:a,height:o=0}of t.pieces){let t=new Z(r,n[i]);t.visible=!a,t.position.y=o,e.body.add(t)}e.shadow=new Z(this.shadowShape,this.shadowMaterial),e.position=e.home.base.clone(),e.quaternion=new G,e.goal={position:e.position.clone(),quaternion:new G},Object.assign(e,{route:[],support:e.position.y,stiffness:12,resting:!0,thrown:!1}),this.group.add(e.body,e.shadow),this.loose.push(e)}settleHome(e){e.home.parts.forEach(({mesh:e,triangles:t,corners:n})=>{t.forEach((t,r)=>{for(let i=0;i<3;i++)e.geometry.index.setX(t*3+i,n[r*3+i])}),e.geometry.index.needsUpdate=!0}),e.body&&(this.group.remove(e.body,e.shadow),this.loose.splice(this.loose.indexOf(e),1)),Object.assign(e,{body:null,shadow:null,position:e.home.base,slot:e.home,resting:!0,thrown:!1,opened:!1}),e.home.drink=e}dress(e,t){let{closure:n,[t]:r}=this.kinds[e.kind];n.pieces.forEach(({material:t},n)=>e.body.children[n].material=r[t])}take(e){this.free(e),this.unblock(e),e.slot&&(e.route=[e.position.clone().setZ(_7).add(new K(0,.012,0))],e.slot.drink=null),Object.assign(e,{slot:null,support:null,resting:!1,stiffness:14}),this.dress(e,`carried`),this.hand=e,this.looked.at=-1,this.ambience.clink(e.position,.5)}open(e){e.opened=!0,this.looked.at=-1,this.opening.push(new o7({drink:e,kind:this.kinds[e.kind],scene:this.group,solids:this.solids,camera:this.camera,droplets:this.droplets,steam:this.steam,ambience:this.ambience}))}letGo(){let e=this.hand;return this.hand=null,this.looked.at=-1,e.stiffness=12,this.dress(e,`standing`),e}setDown(e,t){let n=this.letGo();n.route=[t],n.support=e.y,n.goal.position.copy(e);let r=Math.atan2(this.camera.position.x-e.x,this.camera.position.z-e.z);return n.goal.quaternion.setFromAxisAngle(new K(0,1,0),r),n}putBack(e){let t=this.setDown(e.base,e.base.clone().setZ(_7).add(new K(0,.012,0)));t.goal.quaternion.identity(),t.slot=e,e.drink=t}handOver(){let e=this.letGo();return e.thrown=!0,e.goal.quaternion.setFromEuler(new mr(1.2,0,.3)),{thing:e,gone:()=>{this.group.remove(e.body,e.shadow),this.loose.splice(this.loose.indexOf(e),1),e.body=null,this.missing.push(e)}}}block(e){e.support>.3||e.slot||(e.barrier={x:e.goal.position.x,z:e.goal.position.z,dx:1,dz:0,length:0,thickness:this.kinds[e.kind].radius},this.player.barriers.push(e.barrier))}unblock(e){e.barrier&&=(this.player.barriers.splice(this.player.barriers.indexOf(e.barrier),1),null)}lane(e){let t=e.i-e.row;return this.slots.slice(t,t+m7.count)}reachable(e){return!this.fridges.doors[e.cabinet].shut}standing(){return[...this.slots.flatMap(e=>e.drink&&this.reachable(e)?[e.drink]:[]),...this.loose.filter(e=>!e.slot&&!e.thrown&&e!==this.hand)]}pointed(e){let t=null;for(let n of this.standing()){let r=this.meet(e,n);r<(t?.distance??u7)&&(t={drink:n,distance:r})}return t}meet({origin:e,direction:t},n){let{radius:r,height:i}=this.kinds[n.kind],[a,o,s]=[e.x-n.position.x,e.y-n.position.y,e.z-n.position.z],c=t.x**2+t.z**2,l=a*t.x+s*t.z,u=l*l-c*(a*a+s*s-r*r);if(u>0){let e=(-l-Math.sqrt(u))/c,n=o+t.y*e;if(e>0&&n>0&&n<i)return e}let d=(i-o)/t.y;return d>0&&Math.hypot(a+t.x*d,s+t.z*d)<r?d:1/0}under(e){let{looked:t}=this,n=t.ray.origin.distanceToSquared(e.origin)<1e-8&&t.ray.direction.distanceToSquared(e.direction)<1e-8;return t.at>=0&&(n?this.clock-t.at<.5:this.hand&&this.clock-t.at<x7&&t.ray.direction.dot(e.direction)>.99999)||(t.target=this.hand?this.holdingUnder(e):this.drinkUnder(e),t.ray.copy(e),t.at=this.clock),t.target}drinkUnder(e){let t=this.handTaken()?null:this.pointed(e);if(!t||this.solids.ready&&this.solids.hit(e,t.distance-.01))return null;let n=t.drink.slot?this.lane(t.drink.slot).find(e=>e.drink).drink:t.drink,{from:r}=this.kinds[n.kind].closure,i=!n.slot&&!n.opened&&e.origin.y+e.direction.y*t.distance-n.position.y>r-.004;return{drink:n,from:i?r:0,distance:t.distance,act:()=>i?this.open(n):this.take(n)}}holdingUnder(e){if(this.hand.opened)return this.placeUnder(e);let t=()=>this.open(this.hand),n=this.hand.quaternion.clone().invert(),r=new es(e.origin.clone().sub(this.hand.position).applyQuaternion(n).add(this.hand.position),e.direction.clone().applyQuaternion(n)),i=this.meet(r,this.hand);return Number.isFinite(i)?{distance:i,act:t}:this.placeUnder(e)??{distance:C7,act:t}}placeUnder(e){if(!this.solids.ready)return null;let t=this.solids.hit(e,u7),n=this.pointed(e),r=n&&n.distance<(t?.distance??1/0);if(!r&&!t)return null;let i=r?n.distance:t.distance,a=e.at(i,new K);if(g7.containsPoint(a.clone().addScaledVector(e.direction,.004)))return this.slotUnder(a,i);let{radius:o,height:s}=this.kinds[this.hand.kind],c=this.loose.flatMap(e=>{if(e===this.hand||e.slot||e.thrown)return[];let{x:t,y:n,z:r}=e.goal.position,i=this.kinds[e.kind];return{x:t,z:r,wide:i.radius*.7,deep:i.radius*.7,low:n,high:n+i.height}}),l=r?{point:n.drink.position,normal:new K(0,1,0)}:t,u=this.solids.spotNear(l,e,o,s,c);return u&&{distance:i,act:()=>this.setDown(u,u.clone().add(new K(0,.07,0)))}}slotUnder(e,t){let n=t9({...e9(e.x,e.y,e.z),lane:0,row:0});if(!this.reachable(this.slots[n]))return null;let r=this.slots.slice(n,n+h7.count*m7.count).filter(e=>e.row===0).flatMap(e=>{let t=this.lane(e).findIndex(e=>e.drink);return t===0?[]:[this.slots[e.i+(t<0?m7.count:t)-1]]}).sort((t,n)=>Math.abs(t.base.x-e.x)-Math.abs(n.base.x-e.x))[0];return r?{distance:t,act:()=>this.putBack(r)}:null}carry(e,t){let{goal:n}=this.hand;this.aside=U.damp(this.aside,+!!this.rightHandBusy(),9,e);let{height:r}=this.kinds[this.hand.kind];n.position.lerpVectors(v7,y7,this.aside),n.position.x*=Math.min(1,this.camera.aspect*.8),n.position.y+=Math.sin(t*1.4+1)*.002-Math.max(0,r-.12)*S7,n.position.applyMatrix4(this.camera.matrixWorld),n.quaternion.copy(b7).premultiply(this.camera.quaternion),this.hand.route.length||(this.hand.stiffness=U.damp(this.hand.stiffness,this.hand.position.distanceTo(n.position)<.05?26:12,6,e))}move(e,t){let n=e.route[0]??e.goal.position,r=1-Math.exp(-e.stiffness*t);e.position.lerp(n,r),e.quaternion.slerp(e.goal.quaternion,r),e.route.length&&e.position.distanceTo(n)<.025&&e.route.shift(),e.body.position.copy(e.position),e.body.quaternion.copy(e.quaternion);let i=e.support===null||e.thrown?1:e.position.y-e.support;e.shadow.visible=i<.03,e.shadow.visible&&(e.shadow.position.copy(e.position).setY(e.support+.0012),e.shadow.scale.setScalar(this.kinds[e.kind].radius*1.55)),e.resting||e===this.hand||e.thrown||e.route.length||e.position.distanceTo(e.goal.position)>.0015||(e.resting=!0,e.position.copy(e.goal.position),this.ambience.clink(e.position,1),this.block(e),e.slot===e.home&&!e.opened&&this.settleHome(e))}restockUnseen(){let e=this.missing.find(({home:e})=>!e.drink);e&&(this.frustum.setFromProjectionMatrix(new J().multiplyMatrices(this.camera.projectionMatrix,this.camera.matrixWorldInverse)),this.frustum.intersectsBox(g7)||(this.missing.splice(this.missing.indexOf(e),1),this.settleHome(e)))}update(e,t,n){this.clock+=e,this.hand&&this.carry(e,t);for(let t of[...this.loose])t.resting||this.move(t,e);let r=n?.drink;if(r){(r!==this.lit||n.from!==T7.value)&&(w7.value.w=0),T7.value=n.from;let{x:e,y:t,z:i}=r.position;w7.value.set(e,t,i,w7.value.w)}this.lit=r??this.lit,w7.value.w=U.damp(w7.value.w,+!!r,10,e),this.opening=this.opening.filter(t=>t.update(e)),this.missing.length&&this.restockUnseen()}},o9=140,s9=9.81,c9=class{constructor(e){this.mesh=new gc(new tf(1,1),new ts,o9),this.mesh.frustumCulled=!1,this.drops=Array.from({length:o9},()=>({alive:!1,position:new K,velocity:new K})),this.colour=new Y,this.light=new Y,this.matrix=new J().makeScale(0,0,0),this.drops.forEach((e,t)=>{this.mesh.setMatrixAt(t,this.matrix),this.mesh.setColorAt(t,this.colour)}),this.next=0,e.add(this.mesh)}throw(e,t,{colour:n,size:r,floor:i,landed:a}){let o=this.next;this.next=(o+1)%o9;let s=this.drops[o];s.position.copy(e),s.velocity.copy(t),Object.assign(s,{alive:!0,size:r,floor:i,landed:a}),this.mesh.setColorAt(o,this.colour.set(n).multiply(this.light.fromArray(cb(e).toArray()))),this.mesh.instanceColor.needsUpdate=!0}update(e){this.drops.forEach((t,n)=>{if(!t.alive)return;t.velocity.y-=s9*e,t.position.addScaledVector(t.velocity,e),t.alive=t.position.y>t.floor,t.alive||t.landed?.(t.position);let r=t.alive?t.size:0;this.mesh.setMatrixAt(n,this.matrix.makeScale(r,r*1.25,r).setPosition(t.position)),this.mesh.instanceMatrix.needsUpdate=!0})}},l9=new mh;function u9(e,t){return l9.ray.copy(t),e.updateMatrixWorld(),l9.intersectObject(e,!0).length>0}var d9=1.8,f9=new K(4.49,.885,-5.72),p9=new G().setFromEuler(new mr(0,-Math.PI/2,0)),m9=new K(.27,-.27,-.5),h9=new K(.085,-.155,-.5),g9=new K(.096,-.2,.01),_9=new G().setFromUnitVectors(new K(0,0,1),new K(0,-1,0)),v9=new K(0,-.004,-.036),y9=new K(0,.024,.008),b9=.13,x9=.0075,S9=.17,C9=20,w9=5.5,T9=.85,E9=560,eS=230,tS=.115,nS={vertexShader:`varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4( position.xy, 0.0, 1.0 ); }`,fragmentShader:`
    uniform sampler2D depth;
    uniform mat4 toWorld;
    uniform vec2 aim;
    uniform vec2 spread;
    uniform float turn;
    varying vec2 vUv;
    void main() {
      vec2 off = ( vUv - 0.5 ) * 2.0;
      off = mat2( cos( turn ), sin( turn ), - sin( turn ), cos( turn ) ) * off;
      vec2 at = aim + off * spread;
      vec4 world = toWorld * vec4( at, texture2D( depth, at * 0.5 + 0.5 ).r * 2.0 - 1.0, 1.0 );
      gl_FragColor = vec4( world.xyz / world.w, max( 0.0, 1.0 - length( off ) ) * step( max( abs( at.x ), abs( at.y ) ), 1.0 ) );
    }`},rS={vertexShader:`
    attribute vec4 puff;
    varying vec2 vAt;
    varying vec2 vLife;
    varying float vSeed;
    void main() {
      vAt = position.xy;
      vLife = puff.xw;
      vSeed = puff.y;
      vec4 centre = viewMatrix * vec4( instanceMatrix[ 3 ].xyz, 1.0 );
      centre.xy += position.xy * puff.z;
      gl_Position = projectionMatrix * centre;
    }`,fragmentShader:`
    uniform vec3 light;
    varying vec2 vAt;
    varying vec2 vLife;
    varying float vSeed;
    float hash( vec2 p ) { return fract( sin( dot( p, vec2( 127.1, 311.7 ) ) ) * 43758.5453 ); }
    float grain( vec2 p ) { vec2 c = floor( p ), f = fract( p ); f = f * f * ( 3.0 - 2.0 * f );
      return mix( mix( hash( c ), hash( c + vec2( 1, 0 ) ), f.x ), mix( hash( c + vec2( 0, 1 ) ), hash( c + vec2( 1, 1 ) ), f.x ), f.y ); }
    float billow( vec2 p ) { return grain( p ) * 0.5 + grain( p * 2.1 + 3.0 ) * 0.3 + grain( p * 4.7 + 8.0 ) * 0.2; }
    void main() {
      float turn = vSeed * 6.283 + vLife.x * ( vSeed - 0.5 ) * 2.0;
      vec2 p = mat2( cos( turn ), sin( turn ), - sin( turn ), cos( turn ) ) * vAt * 1.6 + vSeed * 50.0;
      float body = billow( p );
      float inside = 1.0 - smoothstep( 0.15, 1.0, length( vAt ) + ( 0.5 - body ) * 0.7 );
      float shade = 0.78 + 0.34 * ( billow( p + vec2( 0.0, 0.35 ) ) - body ) * 3.0 + 0.10 * vAt.y;
      float alpha = inside * vLife.y * ( 1.0 - smoothstep( 0.30, 1.0, vLife.x ) );
      gl_FragColor = vec4( vec3( 0.92, 0.905, 0.87 ) * light * shade, alpha );
    }`},iS=class{constructor({scene:e,camera:t,renderer:n,view:r,model:a,ambience:o,movers:s,kitchen:c,panes:l}){Object.assign(this,{camera:t,renderer:n,view:r,ambience:o,movers:s,kitchen:c,panes:l}),this.body=a.getObjectByName(`extinguisher`),this.lever=a.getObjectByName(`squeeze`),this.nozzle=a.getObjectByName(`nozzle`),this.materials=[],a.traverse(e=>{e.isMesh&&(e.frustumCulled=!1,e.material=e.material.clone(),ox(e.material,`volume`),this.materials.push(e.material))}),this.body.position.copy(f9),this.body.quaternion.copy(p9),this.lever.position.copy(y9),this.body.add(this.lever);let u=new gf({color:723724,roughness:.62});ox(u,`volume`),this.hose=new Z(new of(new hu(v9,f9),30,x9,10),u),this.hose.frustumCulled=!1,this.carried=S5([...this.materials,u]),e.add(this.body,this.nozzle,this.hose),this.box=new Z(new Sl(.24,.6,.24)),this.box.position.copy(f9).y-=.18,this.box.updateMatrixWorld(),this.caster=new mh,Object.assign(this,{held:!1,spraying:!1,squeeze:0,glow:0,owed:0,asking:!1,sinceAsked:0,still:0,limit:3}),this.aim=new W,this.goal={position:new K,quaternion:new G},this.tip={position:new K,quaternion:new G},this.placeAtRest(),this.nozzle.position.copy(this.tip.position),this.nozzle.quaternion.copy(this.tip.quaternion),this.found=new nr(C9,C9,{type:g,minFilter:i,magFilter:i,depthBuffer:!1}),this.points=new Float32Array(1600),this.probe=new p6(new mf({...nS,depthTest:!1,depthWrite:!1,uniforms:{depth:{value:r.depthTexture},toWorld:{value:new J},aim:{value:new W},spread:{value:new W},turn:{value:0}}})),this.buildCloud(e)}buildCloud(e){let t=new nf(2,2);this.puff=new cc(new Float32Array(E9*4),4).setUsage(_t),t.setAttribute(`puff`,this.puff),this.cloud=new gc(t,new mf({...rS,transparent:!0,depthWrite:!1,uniforms:{light:{value:new Y}}}),E9),this.cloud.frustumCulled=!1,this.cloud.renderOrder=4,this.cloud.visible=!1,e.add(this.cloud),this.puffs=Array.from({length:E9},()=>({age:1,life:1,seed:0,size:0,dense:0,room:0,position:new K,velocity:new K})),this.next=0}placeAtRest(){this.goal.position.copy(f9),this.goal.quaternion.copy(p9),this.tip.position.copy(g9).applyQuaternion(this.body.quaternion).add(this.body.position),this.tip.quaternion.copy(_9).premultiply(this.body.quaternion)}under(e){this.caster.ray.copy(e);let t=this.caster.intersectObject(this.box)[0];return t&&t.distance<d9?{distance:t.distance,hook:!0,over:!this.held&&u9(this.body,e),act:()=>this.toggle()}:this.held?{distance:1/0,spray:!0,press:e=>this.press(e)}:null}toggle(){this.held=!this.held,this.spraying=!1,this.held&&this.onTake?.(),this.ambience.clack()}press(e){this.aim.copy(e),this.spraying=this.held}release(){this.spraying=!1}carry(e){let{camera:t,goal:n,tip:r}=this,i=Math.min(1,t.aspect*.85),a=this.squeeze*.0025,o=(n,r)=>{r.copy(n),r.x=r.x*i+Math.sin(e*97)*a,r.y+=Math.sin(e*1.4)*.002+Math.sin(e*113)*a,r.applyMatrix4(t.matrixWorld)};o(m9,n.position),n.quaternion.setFromEuler(new mr(.1,Math.PI+.35,-.06)).premultiply(t.quaternion),o(h9,r.position),this.caster.setFromCamera(this.aim,t);let s=this.caster.ray.at(2.2,new K);r.quaternion.setFromRotationMatrix(new J().lookAt(s,r.position,new K(0,1,0)))}bendHose(){let e=new K(0,0,1).applyQuaternion(this.nozzle.quaternion),t=v9.clone().applyQuaternion(this.body.quaternion).add(this.body.position),n=new K(0,0,-1).applyQuaternion(this.body.quaternion),r=this.nozzle.position.clone().addScaledVector(e,-.008),i=.05+.1*Math.min(1,t.distanceTo(r)/.3),a=new of(new pu(t,t.clone().addScaledVector(n,i*1.1).add(new K(0,-i*.3,0)),r.clone().addScaledVector(e,-i*1.3),r),30,x9,10);for(let e of[`position`,`normal`]){let t=this.hose.geometry.getAttribute(e);t.copyArray(a.getAttribute(e).array),t.needsUpdate=!0}}get muzzle(){return new K(0,0,b9).applyQuaternion(this.nozzle.quaternion).add(this.nozzle.position)}async askWhereItLands(){let{camera:e,probe:t,renderer:n}=this,{uniforms:r}=t.material,i=S9/Math.tan(U.degToRad(e.fov/2));r.toWorld.value.multiplyMatrices(e.matrixWorld,e.projectionMatrixInverse),r.aim.value.copy(this.aim),r.spread.value.set(i/e.aspect,i),r.turn.value=Math.random()*6.28;let a=e.position.clone();n.setRenderTarget(this.found),t.render(n),n.setRenderTarget(null),this.asking=!0;let{spraying:o}=this;await n.readRenderTargetPixelsAsync(this.found,0,0,C9,C9,this.points),this.asking=!1,this.land(a,o)}land(e,t){let n=new K,r=this.body.position.clone().addScaledVector(new K(0,-1,0).applyQuaternion(this.body.quaternion),.2),i=this.movers.map(e=>({...e,inverse:e.node.matrixWorld.clone().invert()})),a=new K,o={total:0,count:0};for(let s=0;s<400;s++){let c=this.points[s*4+3];if(c<=0||(n.fromArray(this.points,s*4),n.distanceTo(r)<.34||n.distanceTo(e)<T9))continue;this.stopAtGlass(e,n);let l=e.distanceTo(n);if(c>.6&&(o.total+=Math.min(l,w9),o.count++),l>w9||!t)continue;let u=13*c*(1-(l/w9)**2),d=this.kitchen.batch.loaves.find(({position:e})=>e.distanceToSquared(n)<.0121);d&&(d.powder=Math.min(1,d.powder+u*.001));let f=i.find(({inverse:e,bounds:t})=>t.containsPoint(a.copy(n).applyMatrix4(e)));f?u8(a.copy(n).applyMatrix4(f.inverse).add(f.offset),u):d&&d.support===null||u8(n,u)}o.count&&(this.limit=o.total/o.count)}stopAtGlass(e,t){t.z>tS&&e.z<tS&&t.lerpVectors(e,t,(tS-e.z)/(t.z-e.z));for(let{plane:n,low:r,high:i,shut:a}of this.panes)!a()||e.z<n||t.x<r.x||t.x>i.x||t.y<r.y||t.y>i.y||t.z<r.z||t.z>n||t.lerpVectors(e,t,(e.z-n)/(e.z-t.z))}blow(e){this.owed+=e*eS;let t=this.muzzle;this.caster.setFromCamera(this.aim,this.camera);let n=this.caster.ray.at(this.limit,new K).sub(t),r=n.length();for(n.normalize();this.owed>=1;this.owed--){let i=this.puffs[this.next];this.next=(this.next+1)%E9,i.position.copy(t),i.velocity.copy(n).add(new K().randomDirection().multiplyScalar(.1*Math.random())).multiplyScalar(6+Math.random()*3.5),i.position.addScaledVector(i.velocity,Math.random()*e),Object.assign(i,{age:0,life:.7+Math.random()**2*2.6,seed:Math.random(),size:.17+Math.random()*.22,dense:.27+Math.random()*.17,room:Math.max(.12,r-.2)})}}drift(e,t){if(this.still<=0)return;let n=new J;this.puffs.forEach((r,i)=>{r.age=Math.min(1,r.age+e/r.life);let a=r.age*r.life,o=r.velocity.length()*e;if(r.room>0&&(r.room-=o)<=0){let e=r.velocity.length();r.velocity.randomDirection().multiplyScalar(.25+e*.16).y+=.1}r.velocity.multiplyScalar(Math.exp(-2.4*e)),r.velocity.y-=.1*e,r.velocity.x+=Math.sin(t*1.3+r.seed*20)*.1*e,r.position.addScaledVector(r.velocity,e);let s=r.age<1?.034+r.size*(1-Math.exp(-5*a)):0;this.puff.setXYZW(i,r.age,r.seed,s,r.dense),this.cloud.setMatrixAt(i,n.makeTranslation(r.position))}),this.puff.needsUpdate=this.cloud.instanceMatrix.needsUpdate=!0}update(e,t,n){this.held?this.carry(t):this.placeAtRest();let r=1-Math.exp(-(this.held?14:9)*e);this.body.position.lerp(this.goal.position,r),this.body.quaternion.slerp(this.goal.quaternion,r);let i=1-Math.exp(-(this.held?18:10)*e);this.nozzle.position.lerp(this.tip.position,i),this.nozzle.quaternion.slerp(this.tip.quaternion,i),this.carried.value=this.held||this.body.position.distanceTo(f9)>.25?1:0,this.squeeze=U.lerp(this.squeeze,+!!this.spraying,1-Math.exp(-24*e)),this.lever.rotation.x=-this.squeeze*.19,(this.held||this.body.position.distanceTo(f9)>1e-4||!this.settled)&&(this.bendHose(),this.settled=!this.held&&this.body.position.distanceTo(f9)<1e-4),this.spraying&&(this.blow(e),this.still=3.6),this.still-=e,this.cloud.visible=this.still>0,this.cloud.visible&&this.cloud.material.uniforms.light.value.copy(cb(this.camera.position)),this.drift(e,t),this.ambience.spray(this.nozzle.position,this.squeeze),function(e){l8+=e,!c8||l8<t8||(a8.powdered.value=1,i8.needsUpdate=!0,c8=!1,l8=0)}(e),this.glow=U.lerp(this.glow,n?.hook&&n.over?1:0,1-Math.exp(-10*e));for(let e of this.materials)e.emissive.set(0xffc27a),e.emissiveIntensity=this.glow*.1}afterDrawing(e){this.sinceAsked+=e,!this.held||this.asking||this.sinceAsked<(this.spraying?.06:.15)||(this.sinceAsked=0,this.askWhereItLands())}},aS=new K(.8,.7,1.2);function oS(e,t,{x:n,y:r,z:i}){let a=e.x/t,o=-.15*r,s=o+2*n*a+3*r*a*a,c=.5*a*(o*o+a*(2*o*n+a*((4*n*n+6*o*r)/3+a*(3*n*r+a*1.8*r*r)))),l=n*(a*a-1/12)+r*(a*a*a-.15*a),[u,d]=[Math.cos(i*a),Math.sin(i*a)],f=e.y*u+e.z*d,p=1/Math.sqrt(1+s*s);return e.set(e.x-c*t-f*s*p,l*t+f*p,e.z*u-e.y*d)}var sS=`
  void bend( inout vec3 point, inout vec3 facing, float len, vec3 flex ) {
    float t = point.x / len;
    float start = -0.15 * flex.y;
    float slope = start + 2.0 * flex.x * t + 3.0 * flex.y * t * t;
    float drawnIn = 0.5 * t * ( start * start + t * ( 2.0 * start * flex.x + t * ( ( 4.0 * flex.x * flex.x + 6.0 * start * flex.y ) / 3.0 + t * ( 3.0 * flex.x * flex.y + t * 1.8 * flex.y * flex.y ) ) ) );
    float lift = flex.x * ( t * t - 1.0 / 12.0 ) + flex.y * ( t * t * t - 0.15 * t );
    float c = cos( flex.z * t ), s = sin( flex.z * t );
    float tilt = inversesqrt( 1.0 + slope * slope );
    float y = point.y * c + point.z * s;
    point = vec3( point.x - drawnIn * len - y * slope * tilt, lift * len + y * tilt, point.z * c - point.y * s );
    float n = facing.y * c + facing.z * s;
    facing = vec3( ( facing.x - n * slope ) * tilt, ( n + facing.x * slope ) * tilt, facing.z * c - facing.y * s );
  }`,cS=500,lS=3,uS=56,dS=9.81,fS={x0:.17,x1:.625,halfDepth:.245,y:.957},pS={radius:.15,y:.998},mS=.0042,hS=.042,gS=.06,_S=new K(0,1,0),vS={vertexShader:`attribute float strength; varying float vStrength; varying vec2 vAt; void main() { vStrength = strength; vAt = position.xz; gl_Position = projectionMatrix * viewMatrix * instanceMatrix * vec4( position, 1.0 ); }`,fragmentShader:`varying float vStrength; varying vec2 vAt; void main() { float r = length( vAt ); gl_FragColor = vec4( 0.0, 0.0, 0.0, vStrength * ( 1.0 - smoothstep( 0.30, 1.0, r ) ) ); }`},yS=`
  varying float vCrust; varying vec4 vGlow; varying float vTone; varying vec2 vSpot;
  float hashed( vec2 p ) { vec3 q = fract( p.xyx * 0.1031 ); q += dot( q, q.yzx + 33.33 ); return fract( ( q.x + q.y ) * q.z ); }
  float grainy( vec2 p ) {
    vec2 i = floor( p ), f = fract( p );
    f = f * f * ( 3.0 - 2.0 * f );
    return mix( mix( hashed( i ), hashed( i + vec2( 1, 0 ) ), f.x ), mix( hashed( i + vec2( 0, 1 ) ), hashed( i + 1.0 ), f.x ), f.y );
  }
  float cloudy( vec2 p ) { return 0.55 * grainy( p ) + 0.30 * grainy( p * 2.3 + 7.0 ) + 0.15 * grainy( p * 5.1 + 19.0 ); }
  vec3 roughened( vec3 surface, vec3 facing, float height ) {
    vec3 across = dFdx( surface ), up = dFdy( surface );
    vec3 r1 = cross( up, facing ), r2 = cross( facing, across );
    float det = dot( across, r1 );
    return normalize( abs( det ) * facing - sign( det ) * ( dFdx( height ) * r1 + dFdy( height ) * r2 ) );
  }`,bS=class{constructor(e){let t=function(){let e=new gf({roughness:.5,envMapIntensity:0});return e.onBeforeCompile=e=>{Object.assign(e.uniforms,b5),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
${y5}
${sS}
attribute vec3 flex; attribute float carried; attribute float crust; attribute vec2 spot; attribute vec4 glow; attribute float tone; varying float vCrust; varying vec4 vGlow; varying float vTone; varying vec2 vSpot;`).replace(`#include <beginnormal_vertex>`,`#include <beginnormal_vertex>
        vec3 sized = max( vec3( length( instanceMatrix[ 0 ].xyz ), length( instanceMatrix[ 1 ].xyz ), length( instanceMatrix[ 2 ].xyz ) ), 1e-4 );
        vec3 bent = position * sized;
        bend( bent, objectNormal, ${hS} * sized.x, flex );`).replace(`#include <begin_vertex>`,`vec3 transformed = bent / sized;`).replace(`#include <project_vertex>`,`#include <project_vertex>${x5(`carried`)}
vCrust = crust; vGlow = glow; vTone = tone; vSpot = spot;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
${yS}`).replace(`#include <map_fragment>`,`
        vec2 onMeat = vec2( vSpot.x * 6.0 + vTone * 40.0, vSpot.y * 1.3 + vTone * 17.0 + vCrust * 5.0 );
        float blotch = cloudy( onMeat * 1.7 );
        float wander = grainy( onMeat * vec2( 1.1, 0.8 ) ) * 1.4;
        float fibre = 0.60 * grainy( vec2( onMeat.x * 1.4, ( onMeat.y + wander ) * 11.0 ) ) + 0.40 * grainy( vec2( onMeat.x * 4.0, ( onMeat.y + wander ) * 27.0 ) );
        float rim = smoothstep( 0.62, 1.05, max( abs( vSpot.y ), abs( vSpot.x ) * 2.0 ) + ( blotch - 0.5 ) * 0.9 );
        float browned = clamp( vCrust * ( 1.9 * blotch - 0.35 + 0.35 * vTone ) + rim * 0.85, 0.0, 1.0 );
        float fat = smoothstep( 0.66, 0.78, grainy( vec2( onMeat.x * 0.9, ( onMeat.y + wander * 0.5 ) * 3.2 ) + 9.0 ) ) * ( 1.0 - 0.8 * browned );
        float spice = smoothstep( 0.80, 0.88, grainy( onMeat * vec2( 8.0, 7.0 ) ) );
        float juice = smoothstep( 0.42, 0.64, cloudy( onMeat * 1.2 + 30.0 ) );
        vec3 inner = mix( vec3( 0.36, 0.175, 0.095 ), vec3( 0.74, 0.47, 0.30 ), fibre );
        vec3 seared = mix( vec3( 0.070, 0.027, 0.012 ), vec3( 0.44, 0.185, 0.070 ), clamp( fibre * 0.7 + blotch * 0.8 - 0.25, 0.0, 1.0 ) );
        diffuseColor.rgb = mix( inner, seared, browned );
        diffuseColor.rgb = mix( diffuseColor.rgb, vec3( 0.80, 0.60, 0.40 ), fat * 0.65 );
        diffuseColor.rgb = mix( diffuseColor.rgb, vTone > 0.5 ? vec3( 0.30, 0.050, 0.012 ) : vec3( 0.045, 0.024, 0.014 ), spice * 0.7 );
        diffuseColor.rgb *= 1.0 - 0.18 * juice;`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = mix( 0.66, 0.20, juice * ( 0.6 + 0.4 * fibre ) );`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
        float closeUp = 1.0 - smoothstep( 0.25, 0.9, max( fwidth( onMeat.x ) * 4.0, fwidth( onMeat.y ) * 11.0 ) );
        normal = roughened( - vViewPosition, normal, closeUp * ( 0.00042 * fibre + 0.00075 * blotch + 0.00025 * spice ) );`).replace(`#include <lights_fragment_maps>`,`
        float facing = dot( normal, normalize( ( viewMatrix * vec4( 0.0, 1.0, 0.0, 0.0 ) ).xyz ) );
        float buried = vGlow.a * ( 0.58 + 0.46 * facing );
        irradiance += vGlow.rgb * PI * buried;
        vec3 lamp = normalize( geometryViewDir + normalize( ( viewMatrix * vec4( 0.25, 1.0, 0.0, 0.0 ) ).xyz ) );
        vec3 heat = normalize( geometryViewDir + normalize( ( viewMatrix * vec4( -1.0, 0.35, 0.25, 0.0 ) ).xyz ) );
        float sheen = pow( max( dot( normal, lamp ), 0.0 ), mix( 14.0, 60.0, juice ) ) + 0.5 * pow( max( dot( normal, heat ), 0.0 ), mix( 14.0, 50.0, juice ) );
        radiance += vGlow.rgb * buried * ( 0.35 + mix( 2.0, 15.0, juice ) * sheen );`)},e}();t.side=2,this.shapes=Array.from({length:lS},(n,r)=>{let i=new gc(function(e){let t=(()=>{let t=e*7919+13;return()=>(t=t*16807%0x7fffffff)/0x7fffffff})(),[n,r,i]=[(t()-.5)*1.1+.75,(t()-.5)*1.1,t()*6],[a,o]=[t()*6,t()*6],s=()=>{let[e,n,r]=[t()*6,t()*6,t()*6];return i=>.1*Math.sin(e+i*17)+.07*Math.sin(n+i*41)+.05*Math.sin(r+i*73)+(t()-.5)*.1},c=[s(),s()],l=Array.from({length:33},(e,t)=>{let n=t/32,r=.0072*Math.sin(Math.PI*(.03+.94*n))**.45*(.96+.2*Math.sin(a+n*7.5));return{left:r*(1+c[0](n)),right:r*(1+c[1](n)),shift:.0018*Math.sin(o+n*6)}}),u=[],d=[],f=[],p=[],m=[];for(let e of[1,-1]){let t=u.length/3;for(let t=0;t<=32;t++){let a=t/32-.5,s=a*n,c=hS/Math.max(Math.abs(n),.2),{left:p,right:h,shift:g}=l[t];for(let l=0;l<=8;l++){let _=(l/8-.5)*2,v=_*(_<0?p:h)+g,y=Math.min(1,(.5-Math.abs(a))*9+.12),b=.0017*Math.sqrt(1-_*_*.97)*y*e,x=e*35e-5*Math.sin(a*34+_*3+i)*Math.sin(_*5+a*19)*(1-_*_),S=.0022*_*_+.0016*Math.sin(i+a*11+_*2)+8e-4*_*Math.sin(o+a*31),C=c*(1-Math.cos(s))*Math.sign(n)+S+v*Math.sin(a*r)+b+x,w=l%8==0||t%32==0;(t%2==0&&l%2==0||w&&e>0)&&m.push(u.length/3),u.push(c*Math.sin(s),C,v*Math.cos(a*r)),d.push(a,_),f.push(+(e>0))}}for(let n=0;n<32;n++)for(let r=0;r<8;r++){let i=t+n*9+r,a=i+8+1;e>0?p.push(i,i+1,a,a,i+1,a+1):p.push(i,a,i+1,a,a+1,i+1)}}let h=new fo;return h.setAttribute(`position`,new X(u,3)),h.setAttribute(`spot`,new X(d,2)),h.userData.touching=m,h.setAttribute(`crust`,new X(f,1)),h.setIndex(p),h.computeVertexNormals(),h}(r+1),t,cS);return i.frustumCulled=!1,i.count=0,i.geometry.setAttribute(`glow`,new cc(new Float32Array(cS*4),4)),i.geometry.setAttribute(`flex`,new cc(new Float32Array(cS*3),3)),i.geometry.setAttribute(`carried`,new cc(new Float32Array(cS),1)),i.geometry.setAttribute(`tone`,new cc(new Float32Array(cS),1)),e.add(i),{mesh:i,next:0,pieces:[]}});let n=new nf(2,2).rotateX(-Math.PI/2);this.strength=new cc(new Float32Array(cS*lS),1),n.setAttribute(`strength`,this.strength),this.shadows=new gc(n,new mf({...vS,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),cS*lS),this.shadows.frustumCulled=!1;for(let e=0;e<cS*lS;e++)this.shadows.setMatrixAt(e,new J().makeScale(0,0,0));e.add(this.shadows),this.turn=0,this.heaps=new Map,this.unbending=new Set,this.matrix=new J,this.scale=new K,this.spun=new G}heapFor(e){if(!this.heaps.has(e)){let t=new Float32Array(3136);for(let n=0;n<3136;n++){let[r,i]=this.cellCentre(e,n);t[n]=Math.hypot(r-e.axis.x,i-e.axis.z)<pS.radius?pS.y:fS.y}this.heaps.set(e,t)}return this.heaps.get(e)}cellCentre(e,t){let n=t%uS,r=Math.floor(t/uS);return[fS.x0+(n+.5)/uS*(fS.x1-fS.x0),e.axis.z-fS.halfDepth+(r+.5)/uS*2*fS.halfDepth]}cellIndex(e,t,n){let r=U.clamp(Math.floor((t-fS.x0)/(fS.x1-fS.x0)*uS),0,55);return U.clamp(Math.floor((n-e.axis.z+fS.halfDepth)/(2*fS.halfDepth)*uS),0,55)*uS+r}add(e,t,n,{size:r,length:i}){let a=this.shapes[this.turn++%lS],o=a.next;a.next=(a.next+1)%cS,a.mesh.count=Math.max(a.mesh.count,o+1);let s=e.lightAt(Math.atan2(-n.z,n.x),(t.y-e.axis.y)/e.height),c=a.pieces[o];c?.landedAt!==void 0&&this.pile(c,-1),c&&(c.gone=!0,this.lift(c));let l={shape:a,surface:e,index:o,size:r,length:i,position:t.clone(),velocity:new K,quaternion:new G,flex:new K,spin:new K,light:s,hanging:!1,slide:null,curl:gS,resting:!1};return a.pieces[o]=l,this.flex(l),a.mesh.geometry.getAttribute(`tone`).setX(o,Math.random()),a.mesh.geometry.getAttribute(`tone`).needsUpdate=!0,this.paint(a,l,1),this.show(l,!1),l}cast(e,t,n,r,i=_S){let a=this.shapes.indexOf(e.shape)*cS+e.index,o=new K(1,0,0).applyQuaternion(n).projectOnPlane(i),s=o.length();s<.05&&o.set(1,0,0).projectOnPlane(i),o.normalize();let c=new G().setFromRotationMatrix(this.matrix.makeBasis(o,i,new K().crossVectors(o,i))),l=Math.max(0,t.y-r),u=t.clone().setY(r).addScaledVector(i,.001),d=.01+l*.35;this.scale.set(e.length*.5*s+d,1,.0072*e.size+d),this.shadows.setMatrixAt(a,this.matrix.compose(u,c,this.scale)),this.shadows.instanceMatrix.needsUpdate=!0,this.strength.setX(a,.5*Math.exp(-l*34)),this.strength.needsUpdate=!0}lift(e){this.strength.setX(this.shapes.indexOf(e.shape)*cS+e.index,0),this.strength.needsUpdate=!0}flex(e){let t=e.shape.mesh.geometry.getAttribute(`flex`);t.setXYZ(e.index,...e.flex),t.needsUpdate=!0}slacken(e){this.unbending.add(e)}unbend(e){for(let t of this.unbending)t.gone||t.held||t.flex.lengthSq()<1e-5?this.unbending.delete(t):(t.flex.multiplyScalar(Math.exp(-7*e)),this.flex(t))}show(e,t){let n=e.shape.mesh.geometry.getAttribute(`carried`);n.getX(e.index)!==Number(t)&&(n.setX(e.index,Number(t)),n.needsUpdate=!0)}*lying(){for(let{pieces:e}of this.shapes)for(let t of e)t?.resting&&!t.gone&&!t.held&&(yield t)}along({origin:e,direction:t},n){let r=null,i=new K;for(let a of this.lying()){i.subVectors(a.position,e);let o=i.dot(t);o<0||o>(r?.distance??n)||i.lengthSq()-o*o<.014**2&&(r={piece:a,distance:o})}return r}gather(e,t,n,r){let i=[...this.lying()].filter(({position:n})=>Math.hypot(n.x-e.x,n.z-e.z)<t&&Math.abs(n.y-e.y)<.05).filter(r).sort((e,t)=>t.position.y-e.position.y).slice(0,n);for(let e of i)e.landedAt!==void 0&&this.pile(e,-1),e.landedAt=void 0,e.settling=null,this.lift(e),e.held=!0;for(let n of this.lying())n.position.distanceTo(e)>t+.02||!(n.openness<.9)||(n.openness=Math.min(.9,n.openness+.35),this.paint(n.shape,n,n.openness));return i}place(e,t,n,r=1,i=1){e.position.copy(t),e.quaternion.copy(n),this.scale.set(e.length/hS,e.size*i,e.size).multiplyScalar(r),e.shape.mesh.setMatrixAt(e.index,this.matrix.compose(t,n,this.scale)),e.shape.mesh.instanceMatrix.needsUpdate=!0}relight(e,t,n){e.light=t,e.openness=n,this.paint(e.shape,e,n)}returnTo(e,t){Object.assign(e,{surface:t,held:!1,resting:!1,settling:null,slide:null,curl:1,openness:void 0}),e.velocity.set((Math.random()-.5)*.1,0,(Math.random()-.5)*.1),e.spin.randomDirection().multiplyScalar(5)}vanish(e){this.lift(e),this.place(e,e.position,e.quaternion,0),e.gone=!0}tuck(e,t,n,r){let i=r.clone().addScaledVector(n,-r.dot(n)).normalize();e.quaternion.setFromRotationMatrix(this.matrix.makeBasis(n,i,new K().crossVectors(n,i))),e.position.copy(t).addScaledVector(n,e.length/2)}slip(e,{along:t,distance:n,outward:r,aside:i,tumble:a}){e.hanging=!1,e.slide={along:t,left:n,speed:.12+Math.random()*.2},e.velocity.copy(r).multiplyScalar(.03+Math.random()*.13).addScaledVector(i,Math.random()*.14),e.spin.set(Math.random()-.5,Math.random()-.5,Math.random()-.5).multiplyScalar(a)}paint(e,t,n){let r=e.mesh.geometry.getAttribute(`glow`),i=t.light[0]*.3+t.light[1]*.55+t.light[2]*.15,[a,o,s]=t.light.map((e,t)=>U.lerp(e,i*[1.12,1,.86][t],.4)*1.7);r.setXYZW(t.index,a,o,s,n),r.needsUpdate=!0}update(e){this.unbend(e);for(let t of this.shapes){let n=!1;for(let r of t.pieces){if(!r||r.resting)continue;n=!0;let i=Math.ceil(e/.008);for(let t=0;t<i&&!r.settling&&!r.hanging;t++)this.fall(r,e/i);r.settling&&this.settle(t,r,e),!r.hanging&&!r.slide&&(r.curl=Math.min(1,r.curl+e*5)),this.scale.set(r.length/hS,r.size*r.curl,r.size),t.mesh.setMatrixAt(r.index,this.matrix.compose(r.position,r.quaternion,this.scale))}n&&(t.mesh.instanceMatrix.needsUpdate=!0)}}fall(e,t){let{position:n,velocity:r,surface:i,spin:a}=e;if(e.slide){let{slide:i}=e;if(i.speed+=dS*t,n.addScaledVector(i.along,i.speed*t),i.left-=i.speed*t,i.left>0)return;r.addScaledVector(i.along,i.speed),e.slide=null}r.y-=dS*t,r.multiplyScalar(1-1.5*t),n.addScaledVector(r,t),this.spun.set(a.x*t*.5,a.y*t*.5,a.z*t*.5,1).normalize(),e.quaternion.premultiply(this.spun);let o=n.x-i.axis.x,s=n.z-i.axis.z,c=n.y-i.axis.y;if(c>0&&c<i.height){let t=Math.hypot(o,s)||.001,l=i.radiusAt(Math.atan2(-s,o),c)+.006*e.curl;t<l&&(n.x=i.axis.x+o/t*l,n.z=i.axis.z+s/t*l,r.x+=o/t*.12,r.z+=s/t*.12,r.y*=.72,a.multiplyScalar(.8))}this.keepInPan(e,n);let l=this.heapFor(i);n.y<=l[this.cellIndex(i,n.x,n.z)]+mS&&this.land(e,l)}keepInPan({surface:e,length:t},n){let r=Math.max(.022,t*.42);n.x=U.clamp(n.x,fS.x0+r,fS.x1-r),n.z=U.clamp(n.z,e.axis.z-fS.halfDepth+r,e.axis.z+fS.halfDepth-r)}land(e,t){let{surface:n,position:r}=e,i=this.cellIndex(n,r.x,r.z);for(let e=0;e<26;e++){let e=Math.floor(i/uS),n=i%uS,r=i;for(let[i,a]of[[2,0],[-2,0],[0,2],[0,-2],[2,2],[-2,2],[2,-2],[-2,-2]]){let o=U.clamp(e+i,2,53),s=U.clamp(n+a,2,53);t[o*uS+s]<t[r]-.0095-Math.random()*.004&&(r=o*uS+s)}if(r===i)break;i=r}let[a,o]=this.cellCentre(n,i),s=Math.floor(i/uS),c=i%uS,l=(e,n)=>t[U.clamp(s+e,0,55)*uS+U.clamp(c+n,0,55)],u=new K(l(0,-2)-l(0,2),.034,l(-2,0)-l(2,0)).normalize();u.x+=(Math.random()-.5)*.5,u.z+=(Math.random()-.5)*.5,u.normalize();let d=Math.random()<.45?-1:1;e.settling={position:new K(a+(Math.random()-.5)*.008,l(0,0)+mS*.7,o+(Math.random()-.5)*.008),quaternion:new G().setFromUnitVectors(new K(0,d,0),u).multiply(new G().setFromAxisAngle(new K(0,1,0),Math.random()*Math.PI*2)),time:0},this.keepInPan(e,e.settling.position);let{x:f,z:p}=e.settling.position,m=Math.hypot(f-n.axis.x,p-n.axis.z)<pS.radius;this.cast(e,e.settling.position,e.settling.quaternion,m?pS.y:fS.y),e.landedAt=i,this.pile(e,1),this.shadeNeighbours(e)}pile({surface:e,landedAt:t,size:n},r){let i=this.heapFor(e),a=Math.floor(t/uS),o=t%uS;for(let e=-3;e<=3;e++)for(let t=-3;t<=3;t++){let s=a+e,c=o+t,l=1-Math.hypot(e,t)/3.5;l>0&&s>=0&&c>=0&&s<uS&&c<uS&&(i[s*uS+c]+=r*mS*1.25*l*n)}}shadeNeighbours(e){let t=e.settling.position;for(let n of this.shapes)for(let r of n.pieces){if(!r||r===e||!(r.resting||r.settling))continue;let i=t.y-r.position.y,a=Math.hypot(r.position.x-t.x,r.position.z-t.z);a<.028&&i>0&&(r.openness=Math.max(.24,(r.openness??1)-.09*(1-a/.028)),this.paint(n,r,r.openness))}}settle(e,t,n){let{settling:r}=t;r.time+=n;let i=1-Math.exp(-26*n);if(t.position.lerp(r.position,i),t.quaternion.slerp(r.quaternion,i),r.time>.35){t.position.copy(r.position),t.quaternion.copy(r.quaternion),t.resting=!0;let n=t.position.x<t.surface.axis.x-.05?.6:.92;t.openness=Math.min(t.openness??1,n),this.paint(e,t,t.openness)}}},xS=960,SS=540,CS=class{constructor(e){this.canvas=document.createElement(`canvas`),this.canvas.width=xS,this.canvas.height=SS,this.context=this.canvas.getContext(`2d`),this.texture=new vl(this.canvas),this.texture.colorSpace=ft,this.texture.flipY=e.flipY,this.crowd=e.image,this.players=Array.from({length:16},(e,t)=>({home:t%2==0,x:80+t*197%1100,y:140+t*83%340,phase:t*1.7,drift:20+t*13%26})),this.clock=0,this.nextFrame=0}update(e){if(e<this.nextFrame)return;this.nextFrame=e+.04;let{context:t}=this,n=Math.sin(e*.23)*130+Math.sin(e*.61)*40;t.drawImage(this.crowd,0,0,1920,205,-170-n*.8,0,1300,103);for(let e=-4;e<14;e++){t.fillStyle=e%2?`#2f7d35`:`#2a7030`;let r=e*110-n,i=(e*110-480)*1.45+480-n*1.45;t.beginPath(),t.moveTo(r,103),t.lineTo(r+111,103),t.lineTo(i+161,SS),t.lineTo(i,SS),t.fill()}t.strokeStyle=`#dfeadb`,t.lineWidth=3,t.beginPath(),t.moveTo(480-n,103),t.lineTo(480-n*1.45,SS),t.moveTo(-20,150),t.lineTo(980,150),t.stroke(),t.beginPath(),t.ellipse(480-n*1.2,300,150,62,0,0,Math.PI*2),t.stroke();let r={x:480+Math.sin(e*.5)*300,y:300+Math.sin(e*.83+1)*110};for(let t of[...this.players].sort((e,t)=>e.y-t.y))this.drawPlayer(t,r,e,n);t.fillStyle=`#ffffff`,t.beginPath(),t.arc(r.x-n*1.2,r.y-Math.abs(Math.sin(e*2.1))*14,4,0,Math.PI*2),t.fill(),this.drawScore(e),this.texture.needsUpdate=!0}drawPlayer(e,t,n,r){let{context:i}=this,a=e.x+Math.sin(n*.4+e.phase)*e.drift*2,o=e.y+Math.cos(n*.33+e.phase)*e.drift,s=a+(t.x-a)*.28-r*1.2,c=o+(t.y-o)*.28,l=.5+c/620,u=Math.sin(n*9+e.phase)*7*l;i.fillStyle=`rgba(12,40,16,0.45)`,i.beginPath(),i.ellipse(s+8*l,c+1,15*l,4*l,0,0,Math.PI*2),i.fill(),i.strokeStyle=`#b07d5e`,i.lineWidth=5*l,i.beginPath(),i.moveTo(s-2,c-18*l),i.lineTo(s-u,c),i.moveTo(s+2,c-18*l),i.lineTo(s+u,c),i.stroke(),i.fillStyle=e.home?`#f2f2f2`:`#17181c`,i.fillRect(s-7*l,c-25*l,14*l,10*l),i.fillStyle=e.home?`#c8201c`:`#f0f0ee`,i.fillRect(s-8*l,c-44*l,16*l,21*l),i.fillStyle=`#a8744f`,i.beginPath(),i.arc(s,c-49*l,5*l,0,Math.PI*2),i.fill()}drawScore(e){let{context:t}=this,n=4422+Math.floor(e);t.fillStyle=`#10131c`,t.fillRect(40,28,300,38),t.fillStyle=`#c8201c`,t.fillRect(40,28,6,38),t.font=`bold 24px "DIN Condensed", "Arial Narrow", sans-serif`,t.textBaseline=`middle`,t.fillStyle=`#ffffff`,t.fillText(`IST  2 : 1  BER`,60,49),t.fillStyle=`#ffc82e`,t.fillText(`${Math.floor(n/60)}:${String(n%60).padStart(2,`0`)}`,262,49)}},wS=`
  vec2 at = vec2( vWorld.x + vWorld.z, vWorld.y );
  float low = exp( - max( vWorld.y, 0.0 ) * 6.5 ) * ( 0.35 + 0.8 * blotch( at * 4.0 ) );`,TS={br_floor:`
  vec2 at = vec2( vWorld.x, - vWorld.z );
  float toEdge = min( min( at.x + 3.30, - 0.12 - at.x ), min( at.y - 3.95, 6.72 - at.y ) );
  float worn = exp( - pow( length( ( at - vec2( - 1.4, 5.5 ) ) * vec2( 0.7, 1.4 ) ), 2.0 ) * 1.6 );
  dirt = exp( - max( toEdge, 0.0 ) * 6.0 ) * ( 0.35 + 0.8 * blotch( at * 5.0 ) ) * 0.80 + smoothstep( 0.42, 0.76, blotch( at * 1.9 ) ) * 0.36
       + worn * 0.18 * blotch( at * 7.0 ) + drops( at * 3.1, 0.80 ) * 0.42 + drops( at * 10.0 + 3.0, 0.90 ) * 0.5;
  dirtTint = vec3( 0.40, 0.31, 0.20 );`,wc_floor:`
  vec2 at = vec2( vWorld.x, - vWorld.z );
  float toEdge = min( min( at.x - 1.20, 3.00 - at.x ), min( at.y - 7.50, 9.42 - at.y ) );
  float foot = exp( - max( length( ( at - vec2( 2.42, 9.12 ) ) * vec2( 1.0, 0.7 ) ) - 0.10, 0.0 ) * 7.0 );
  float splash = exp( - length( at - vec2( 1.50, 8.90 ) ) * 6.0 );
  dirt = exp( - max( toEdge, 0.0 ) * 9.0 ) * ( 0.35 + 0.8 * blotch( at * 5.0 ) ) * 0.75 + smoothstep( 0.45, 0.78, blotch( at * 2.2 ) ) * 0.32
       + foot * 0.25 * blotch( at * 9.0 ) + splash * 0.45 * ( 0.4 + blotch( at * 8.0 ) ) + drops( at * 7.0, 0.90 ) * 0.35;
  dirtTint = vec3( 0.42, 0.33, 0.20 );`,wc_tile:`${wS}
    float runs = smoothstep( 0.68, 0.92, cloud( vec2( at.x * 20.0, at.y * 1.2 ) ) ) * ( 1.0 - smoothstep( 0.7, 1.5, vWorld.y ) );
    float beneath = ( 1.0 - smoothstep( 1.20, 1.24, vWorld.x ) ) * exp( - pow( ( vWorld.z + 8.90 ) * 5.0, 2.0 ) ) * ( 1.0 - smoothstep( 0.45, 0.75, vWorld.y ) );
    dirt = low * 0.80 + runs * 0.32 + smoothstep( 0.48, 0.80, blotch( at * 2.4 ) ) * 0.24 + drops( at * 15.0, 0.95 ) * 0.30 + beneath * 0.45 * ( 0.3 + blotch( at * 9.0 ) );
    dirtTint = vec3( 0.55, 0.43, 0.22 );`,wc_ceramic:`
    vec2 inBowl = ( vec2( vWorld.x - 2.42, vWorld.z + 9.135 ) ) / vec2( 0.13, 0.18 );
    float bowl = 1.0 - smoothstep( 0.95, 1.05, length( inBowl ) );
    float turn = atan( inBowl.y, inBowl.x );
    float ring = exp( - pow( ( vWorld.y - 0.243 ) * 75.0, 2.0 ) ) * ( 0.35 + 0.65 * cloud( vec2( turn * 5.0, 1.0 ) ) );
    float streak = smoothstep( 0.62, 0.90, cloud( vec2( turn * 13.0, vWorld.y * 3.0 ) ) ) * smoothstep( 0.22, 0.27, vWorld.y ) * ( 1.0 - smoothstep( 0.30, 0.36, vWorld.y ) );
    float urinal = ( 1.0 - smoothstep( 0.10, 0.13, length( vec2( vWorld.x - 1.365, vWorld.z + 8.90 ) ) ) ) * ( 1.0 - smoothstep( 0.64, 0.75, vWorld.y ) ) * step( 0.6, vWorld.y ) * ( 1.0 - step( 1.8, vWorld.x ) );
    dirt = bowl * ( ring * 0.42 + streak * 0.24 ) + urinal * 0.34 * ( 0.4 + blotch( vWorld.xz * 40.0 ) );
    dirtTint = vec3( 0.66, 0.50, 0.24 );`,floor:`
  vec2 at = vec2( vWorld.x, - vWorld.z );
  float toEdge = min( min( beside( at, vec2( 1.43, 0.78 ), vec2( 2.23, 5.12 ) ), at.x > 1.5 ? 4.6 - at.x : at.x - 0.70 ), 7.4 - at.y );
  float corner = exp( - max( toEdge, 0.0 ) * 11.0 ) * ( 0.45 + 0.75 * blotch( at * 5.0 ) );
  float tread = smoothstep( 0.46, 0.78, blotch( at * 1.7 ) ) * 0.34;
  float spill = drops( at * 2.6, 0.86 ) * 0.32 + drops( at * 9.0 + 3.0, 0.93 ) * 0.5;
  float behindCounter = ( 1.0 - smoothstep( 1.40, 1.60, at.x ) ) * smoothstep( 0.35, 0.70, blotch( at * 3.1 ) ) * 0.28;
  dirt = corner * 0.62 + tread + spill + behindCounter;
  dirtTint = vec3( 0.36, 0.29, 0.21 );`,walltile:`${wS}
    float cooking = ( 1.0 - smoothstep( 0.05, 0.30, vWorld.x ) ) * ( 1.0 - smoothstep( 3.6, 4.9, - vWorld.z ) );
    float height = smoothstep( 0.80, 0.95, vWorld.y ) * ( 1.0 - smoothstep( 1.15, 2.05, vWorld.y ) );
    float runs = smoothstep( 0.60, 0.88, cloud( vec2( at.x * 26.0, at.y * 1.6 ) ) );
    float film = smoothstep( 0.30, 0.75, blotch( at * 3.4 ) );
    dirt = low * 0.45 + cooking * height * ( film * 0.42 + runs * 0.26 + drops( at * 17.0, 0.86 ) * 0.40 ) + smoothstep( 0.60, 0.85, blotch( at * 2.1 ) ) * 0.12;
    dirtTint = vec3( 0.58, 0.40, 0.17 );`,plaster:`${wS}
    float scuff = smoothstep( 0.72, 0.88, cloud( vec2( at.x * 3.2, at.y * 34.0 ) ) ) * smoothstep( 0.62, 0.80, cloud( at * 2.3 + 5.0 ) ) * ( 1.0 - smoothstep( 1.25, 1.55, vWorld.y ) );
    float smoke = smoothstep( 2.25, 2.95, vWorld.y ) * ( 0.10 + 0.22 * blotch( at * 1.8 ) );
    dirt = scuff * 0.45 + smoke + smoothstep( 0.55, 0.85, blotch( at * 1.5 ) ) * 0.16;
    dirtTint = vec3( 0.50, 0.39, 0.24 );`,ceiling:`
    vec2 at = vec2( vWorld.x, - vWorld.z );
    float reach = length( at - vec2( 3.35, 5.05 ) ) + 0.10 * blotch( at * 6.0 );
    float leak = ( 1.0 - smoothstep( 0.25, 0.30, reach ) ) * ( 0.16 + 0.34 * smoothstep( 0.19, 0.28, reach ) );
    dirt = leak + ( 1.0 - smoothstep( 0.8, 2.4, at.x ) ) * 0.22 * ( 0.4 + blotch( at * 2.0 ) );
    dirtTint = vec3( 0.56, 0.42, 0.22 );`,steel:`
    vec2 at = abs( nonPerturbed.y ) > 0.5 ? vWorld.xz : vec2( vWorld.x + vWorld.z, vWorld.y );
    float runs = abs( nonPerturbed.y ) > 0.5 ? 0.0 : smoothstep( 0.66, 0.90, cloud( vec2( at.x * 30.0, at.y * 2.2 ) ) ) * 0.16;
    dirt = smoothstep( 0.46, 0.76, blotch( at * 7.0 ) ) * 0.19 + runs + drops( at * 14.0, 0.92 ) * 0.38;
    dirtTint = vec3( 0.50, 0.37, 0.22 );`,oak:`${wS}
    float kicks = smoothstep( 0.70, 0.86, cloud( vec2( at.x * 5.0, at.y * 40.0 ) ) ) * ( 1.0 - smoothstep( 0.22, 0.40, vWorld.y ) );
    float runs = smoothstep( 0.80, 0.93, cloud( vec2( at.x * 22.0, at.y * 1.3 ) ) ) * 0.26;
    dirt = vWorld.y < 0.74 ? low * 0.75 + kicks * 0.42 + runs : smoothstep( 0.55, 0.80, blotch( vWorld.xz * 8.0 ) ) * 0.16;`,door_paint:`${wS}
    float hands = smoothstep( 0.42, 0.72, blotch( at * 9.0 ) ) * exp( - pow( ( vWorld.y - 1.12 ) * 4.2, 2.0 ) );
    float kicks = smoothstep( 0.72, 0.88, cloud( vec2( at.x * 6.0, at.y * 36.0 ) ) ) * ( 1.0 - smoothstep( 0.20, 0.42, vWorld.y ) );
    dirt = low * 0.55 + hands * 0.26 + kicks * 0.40;`};TS.walnut=TS.oak,TS.wc_plaster=TS.br_upper=TS.plaster,TS.br_lower=TS.br_enamel=TS.br_metal=TS.door_paint;function ES(e,{moving:t=!1}={}){let n=TS[e.name];if(!n)return;let r=e.onBeforeCompile,i=e.customProgramCacheKey;e.onBeforeCompile=(i,a)=>{r.call(e,i,a),t&&(i.vertexShader=i.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vStill;`).replace(`#include <project_vertex>`,`#include <project_vertex>
vStill = position;`));let o=t?n.replaceAll(`vWorld`,`vStill`):n;i.fragmentShader=i.fragmentShader.replace(`void main() {`,`${t?`varying vec3 vStill;`:``}
  float speck( vec2 p ) { return fract( sin( dot( p, vec2( 127.1, 311.7 ) ) ) * 43758.5453 ); }
  float cloud( vec2 p ) {
    vec2 cell = floor( p ), f = fract( p );
    f = f * f * ( 3.0 - 2.0 * f );
    return mix( mix( speck( cell ), speck( cell + vec2( 1, 0 ) ), f.x ), mix( speck( cell + vec2( 0, 1 ) ), speck( cell + vec2( 1, 1 ) ), f.x ), f.y );
  }
  float blotch( vec2 p ) { return cloud( p ) * 0.52 + cloud( p * 2.3 + 7.1 ) * 0.30 + cloud( p * 5.9 + 3.7 ) * 0.18; }
  float beside( vec2 p, vec2 low, vec2 high ) { return length( max( max( low - p, p - high ), 0.0 ) ); }
  float drops( vec2 p, float rarity ) {
    vec2 cell = floor( p );
    vec2 centre = cell + 0.3 + 0.4 * vec2( speck( cell + 1.7 ), speck( cell + 9.2 ) );
    float size = 0.06 + 0.16 * speck( cell + 4.4 );
    float ragged = 0.16 * ( cloud( p * 5.0 ) - 0.3 ) + 0.05 * cloud( p * 17.0 );
    return step( rarity, speck( cell ) ) * ( 1.0 - smoothstep( size * 0.55, size, length( p - centre ) + ragged ) );
  }
  vec3 dirtTint = vec3( 0.42, 0.33, 0.22 );
  float dirt = 0.0;
void main() {`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
        {
          vec3 nonPerturbed = normalize( cross( dFdx( vWorld ), dFdy( vWorld ) ) );
          ${o}
          dirt = clamp( dirt, 0.0, 0.72 );
          diffuseColor.rgb *= mix( vec3( 1.0 ), dirtTint, dirt );
          roughnessFactor = mix( roughnessFactor, 0.80, dirt * 0.75 );
        }`)},e.customProgramCacheKey=()=>`${i.call(e)}-grime-${e.name}-${t}`}var eC=64,tC=1/120,nC=Q.toHalfFloat,rC=class{constructor(e,t,n,r){this.width=e,this.depth=t,this.damping=r,this.kx=(n*tC/(e/eC))**2,this.kz=(n*tC/(t/eC))**2;let i=Math.min(1,.45/(this.kx+this.kz));this.kx*=i,this.kz*=i,this.height=new Float32Array(4096),this.motion=new Float32Array(4096),this.texels=new Uint16Array(4096),this.texture=new ic(this.texels,eC,eC,ee,_),this.texture.minFilter=this.texture.magFilter=s,this.texture.needsUpdate=!0,this.pending=0,this.energy=0}poke(e,t,n,r=.05){let i=Math.ceil(r*eC*2),[a,o]=[e*eC,t*eC];for(let e=Math.max(1,Math.floor(o-i));e<Math.min(63,o+i);e++)for(let t=Math.max(1,Math.floor(a-i));t<Math.min(63,a+i);t++){let i=Math.hypot(t-a,e-o)/(r*eC);this.motion[e*eC+t]-=n*(1-i*i)*Math.exp(-i*i)}this.energy=1}advance(e){if(this.energy<1e-4)return;this.pending=Math.min(this.pending+e,.05);let{height:t,motion:n,kx:r,kz:i}=this,a=Math.exp(-this.damping*tC);for(;this.pending>=tC;this.pending-=tC){for(let e=0;e<eC;e++)for(let o=0;o<eC;o++){let s=e*eC+o,c=t[s],l=o?t[s-1]:c,u=o<63?t[s+1]:c,d=e?t[s-eC]:c,f=e<63?t[s+eC]:c;n[s]=(n[s]+(l+u-2*c)*r+(d+f-2*c)*i)*a}for(let e=0;e<t.length;e++)t[e]=(t[e]+n[e])*.9995}let o=0;for(let e=0;e<t.length;e++)o=Math.max(o,Math.abs(t[e]),Math.abs(n[e])),this.texels[e]=nC(t[e]*1e3);this.energy=+(o>2e-6),this.texture.needsUpdate=!0}},iC=`
  uniform sampler2D waves;
  varying vec3 vWorld;
  varying vec2 vUv;
  void main() {
    vUv = uv;
    vec4 world = modelMatrix * vec4( position, 1.0 );
    world.y += textureLod( waves, uv, 0.0 ).r * 0.001;
    vWorld = world.xyz;
    gl_Position = projectionMatrix * viewMatrix * world;
  }`,aC={tank:`
    uniform vec3 tank;
    float travel( vec3 start, vec3 ray ) {
      vec3 safe = mix( ray, vec3( 1e-5 ), vec3( lessThan( abs( ray ), vec3( 1e-5 ) ) ) );
      vec3 far = max( ( vec3( tank.x, 0.0, tank.z ) - start ) / safe, ( vec3( - tank.x, - tank.y, - tank.z ) - start ) / safe );
      if ( ray.y > 0.0 ) far.y = 1.0;
      return max( min( min( far.x, far.y ), far.z ), 0.0 );
    }
    vec3 wall( vec3 hit, vec3 start ) {
      vec3 steel = vec3( 0.46, 0.44, 0.41 ) * ( 0.8 + 0.3 * grain( hit.xz * vec2( 14.0, 190.0 ) ) );
      float across = hit.z / tank.z * 2.0;
      float bars = abs( fract( across ) - 0.5 );
      float loops = step( abs( hit.x ), tank.x - 0.035 ) * step( abs( across ), 1.9 );
      float element = ( 1.0 - smoothstep( 0.03, 0.12, bars ) ) * loops * step( hit.y, - tank.y + 0.004 );
      float corner = min( tank.x - abs( hit.x ), tank.z - abs( hit.z ) );
      return mix( steel, vec3( 0.07, 0.06, 0.055 ), element * 0.34 ) * mix( 0.55, 1.0, smoothstep( 0.0, 0.035, corner ) );
    }
    vec2 meniscus( vec3 start ) {
      vec2 gap = vec2( tank.x, tank.z ) - abs( start.xz );
      return sign( start.xz ) * exp( - gap * 420.0 ) * 0.9;
    }`},oC=class{constructor({shape:e,position:t,extent:n,surroundings:r,room:i,light:a,bend:o,absorb:s,body:c,cloudy:l,speed:u=.32,damping:d=1.6,shapeUniforms:f}){this.ripples=new rC(n.x,n.y,u,d);let p=new nf(1,1,40,40);p.rotateX(-Math.PI/2).scale(n.x,1,n.y),this.uniforms={...i,...f,surroundings:r,waves:{value:this.ripples.texture},origin:{value:t.clone()},extent:{value:n},light:{value:a},absorb:{value:s},body:{value:c},cloudy:{value:l},bend:{value:o},time:{value:0},simmer:{value:0},frying:{value:new er}},this.mesh=new Z(p,new mf({uniforms:this.uniforms,vertexShader:iC,fragmentShader:`float pow2( float x ) { return x * x; }
${(e=>`
  uniform sampler2D waves;
  uniform samplerCube surroundings;
  uniform vec3 origin;
  uniform vec2 extent;
  uniform vec3 light;
  uniform vec3 absorb;
  uniform vec3 body;
  uniform float cloudy;
  uniform float bend;
  uniform float time;
  uniform float simmer;
  uniform vec4 frying;
  varying vec3 vWorld;
  varying vec2 vUv;
  ${ix}
  float hash( vec2 p ) { return fract( sin( dot( p, vec2( 127.1, 311.7 ) ) ) * 43758.5453 ); }
  float grain( vec2 p ) {
    vec2 cell = floor( p ), f = fract( p );
    f = f * f * ( 3.0 - 2.0 * f );
    return mix( mix( hash( cell ), hash( cell + vec2( 1, 0 ) ), f.x ), mix( hash( cell + vec2( 0, 1 ) ), hash( cell + vec2( 1, 1 ) ), f.x ), f.y );
  }
  ${aC[e]}

  vec4 bubble( vec2 p, float size, float seed, float amount ) {
    vec2 q = p / size;
    vec2 cell = floor( q );
    float beat = time * ( 0.9 + hash( cell + seed ) * 1.6 ) + hash( cell + seed + 5.0 ) * 9.0;
    float life = fract( beat );
    vec2 pick = cell + floor( beat ) * 13.7 + seed;
    vec2 centre = 0.5 + 0.44 * ( vec2( hash( pick ), hash( pick + 3.1 ) ) - 0.5 );
    float radius = ( 0.16 + 0.24 * hash( pick + 7.7 ) ) * smoothstep( 0.0, 0.25, life );
    vec2 off = ( fract( q ) - centre ) / max( radius, 0.001 );
    float inside = step( hash( pick + 1.3 ), amount ) * step( life, 0.93 ) * ( 1.0 - smoothstep( 0.92, 1.0, length( off ) ) );
    return vec4( off, inside, smoothstep( 0.55, 0.95, length( off ) ) * inside );
  }

  void main() {
    vec3 local = vWorld - origin;
    vec2 cell = vec2( 1.0 / ${eC}.0 );
    float here = texture2D( waves, vUv ).r;
    float east = texture2D( waves, vUv + vec2( cell.x, 0.0 ) ).r, west = texture2D( waves, vUv - vec2( cell.x, 0.0 ) ).r;
    float north = texture2D( waves, vUv + vec2( 0.0, cell.y ) ).r, south = texture2D( waves, vUv - vec2( 0.0, cell.y ) ).r;
    vec2 slope = 0.001 * vec2( ( east - west ) / ( 2.0 * cell.x * extent.x ), - ( north - south ) / ( 2.0 * cell.y * extent.y ) );
    float focus = - ( east + west + north + south - 4.0 * here );

    if ( simmer > 0.0 ) {
      vec2 p = local.xz * 34.0;
      float a = grain( p + vec2( time * 0.5, - time * 0.35 ) ), b = grain( p + vec2( 0.35 + time * 0.5, - time * 0.35 ) ), c = grain( p + vec2( time * 0.5, 0.35 - time * 0.35 ) );
      slope += simmer * vec2( b - a, c - a ) * 0.10;
    }

    slope += meniscus( local );

    float edge = 0.0, froth = 0.0;
    if ( frying.x > 0.0 ) {
      vec2 zone = abs( local.xz - vec2( frying.z, 0.0 ) ) / vec2( 0.165, 0.092 );
      float amount = frying.x * ( 1.0 - smoothstep( 0.65, 1.18, max( zone.x, zone.y ) + 0.30 * ( grain( local.xz * 60.0 ) - 0.5 ) ) );
      vec4 big = bubble( local.xz, 0.0115, 1.0, amount * 0.75 );
      vec4 mid = bubble( local.xz + 0.013, 0.0068, 17.0, amount * 0.95 );
      vec4 tiny = bubble( local.xz + 0.031, 0.0038, 41.0, amount );
      vec4 seen = big.z > 0.0 ? big : mid.z > 0.0 ? mid : tiny;
      slope += seen.xy * seen.z * 0.85;
      edge = seen.w;
      froth = amount * 0.22 + seen.z * 0.10;
    }

    vec3 normal = normalize( vec3( - slope.x, 1.0, - slope.y ) );
    vec3 view = normalize( vWorld - cameraPosition );
    vec3 ray = refract( view, normal, 1.0 / bend );
    float path = travel( local, ray );
    vec3 hit = local + ray * path;
    float shimmer = simmer * ( pow( 1.0 - abs( 2.0 * grain( hit.xz * 55.0 + vec2( time * 0.30, 0.0 ) ) - 1.0 ), 5.0 ) + pow( 1.0 - abs( 2.0 * grain( hit.zx * 47.0 - vec2( time * 0.26, 3.0 ) ) - 1.0 ), 5.0 ) - 0.35 );
    float bright = clamp( 1.0 + focus * 9.0 + shimmer * 0.9, 0.55, 2.4 );
    vec3 colour = wall( hit, local ) * light * bright * exp( - absorb * path * 1.7 );
    colour += body * light * ( 1.0 - exp( - cloudy * path ) );

    colour = mix( colour, body * light * 1.8 + vec3( 0.20, 0.13, 0.05 ) * light, froth );
    colour += edge * light * vec3( 0.42, 0.28, 0.12 );

    vec3 bounce = reflect( view, normal );
    bounce.y = abs( bounce.y );
    float base = 2.2 * pow2( ( bend - 1.0 ) / ( bend + 1.0 ) );
    float fresnel = base + ( 1.0 - base ) * pow( 1.0 - clamp( dot( - view, normal ), 0.0, 1.0 ), 5.0 );
    vec3 mirrored = min( textureCube( surroundings, boxProject( bounce, vWorld, probeCustomer ) ).rgb, vec3( 14.0 ) );
    gl_FragColor = vec4( mix( colour, mirrored, fresnel ), 1.0 );
  }`)(e)}`})),this.mesh.position.copy(t),this.extent=n}poke(e,t,n){this.ripples.poke((e.x-this.mesh.position.x)/this.extent.x+.5,.5-(e.z-this.mesh.position.z)/this.extent.y,t,n)}pokeAnywhere(e,t){this.ripples.poke(.2+Math.random()*.6,.2+Math.random()*.6,e,t)}update(e,t){this.uniforms.time.value=t%600,this.ripples.advance(e)}};function sC(e,t,n){let r=new K,i=new K,a=0;for(let o of e){let e=o.geometry.getAttribute(`position`),s=o.geometry.getAttribute(`baked`);if(s)for(let c=0;c<e.count;c++)i.fromBufferAttribute(e,c).applyMatrix4(o.matrixWorld).distanceTo(t)>n||(r.x+=s.getX(c)**2*16,r.y+=s.getY(c)**2*16,r.z+=s.getZ(c)**2*16,a++)}return a?r.divideScalar(a):r.setScalar(.5)}var cC=.395,lC=.9355,uC=new W(.452,.222),dC=.1,fC=1.9,pC=.168,mC={z:-3.195,low:1.034,high:1.215},hC={z:-2.905,low:.864,high:1.047},gC=24,_C=[.85,1.35],vC=2.2,yC=6,bC=60,xC=[[0,new Y(1.3,2.05,3.6)],[1,new Y(1,1,1)],[1.5,new Y(.55,.4,.34)],[vC,new Y(.13,.09,.1)]],SC=new Y(1,.16,.01),CC=new Y(.05,1,.16),wC=U.smoothstep;function TC({z:e,low:t,high:n},r,i){let a=a=>a.x>r&&a.x<i&&a.y>t&&a.y<n&&Math.abs(a.z-e)<.105;return(e,t,n)=>a(e)&&a(t)&&a(n)}var EC=class{constructor({shop:e,smallProps:t,camera:n,ambience:r,steam:i,droplets:a}){Object.assign(this,{camera:n,ambience:r,steam:i,droplets:a}),this.caster=new mh,this.frustum=new bc;let o=this.takeApart(e);this.wells=[hC,mC].map(n=>this.fill(n,o,e,t))}takeApart(e){let t=[];e.traverse(e=>e.isMesh&&t.push(e));let n={wires:[],fries:[],afloat:[],lamps:new Map};for(let e of t){let{name:t,lightMap:r}=e.material;if(r&&(t===`chrome`||t===`black`)){let t=l7(e,TC(mC,.19,.8));t&&n.wires.push(t),l7(e,TC(hC,.19,.8))}else if(e.geometry.getAttribute(`baked`)){let t=l7(e,TC(mC,.15,.56));t&&n.fries.push(t);let r=l7(e,TC(hC,.15,.56));r&&n.afloat.push(r)}else if(t===`indicator`)for(let t of[mC,hC])n.lamps.set(t,l7(e,e=>e.x>.13&&e.x<.15&&e.y>1.07&&e.y<1.09&&Math.abs(e.z-t.z)<.08))}let r=n.wires.map(({material:e})=>ox(Object.assign(e.clone(),{lightMap:null}),`volume`));return n.wires.forEach((e,t)=>e.material=r[t]),n}fill(e,t,n,r){let i=e===hC,a=new oC({shape:`tank`,position:new K(cC,lC,e.z),extent:uC,surroundings:T8.staffSharp,room:{...E8,probeCustomer:E8.probeStaff},light:sC(r,new K(.35,1.07,-3.195),.16).multiplyScalar(1.15),bend:1.47,absorb:new K(.7,3.3,17),body:new K(.42,.2,.035),cloudy:1.7,speed:.2,damping:3.2,shapeUniforms:{tank:{value:new K(uC.x/2,dC,uC.y/2)}}});a.uniforms.frying.value.set(0,0,-.04500000000000004,0),n.add(a.mesh);let o=new si,s=new si;o.position.z=e.z-mC.z,s.position.z=e.z-hC.z;let c=[],l=(e,t,n=e.material)=>{let r=new Z(e.geometry,n);r.applyMatrix4(e.matrix),r.frustumCulled=!1,t.add(r)};for(let e of t.wires)l(e,o);for(let[e,n]of[[t.fries,o],[t.afloat,s]])for(let t of e){let e=ox(t.material.clone(),`vertex`);c.push(e),l(t,n,e)}let u=new Z(new Sl(.33,.12,.19).translate(.35,1.09,mC.z)),d=new Z(new Sl(.28,.07,.05).translate(.65,1.175,mC.z));for(let e of[u,d])e.visible=!1,o.add(e);n.add(o,s);let f=t.lamps.get(e);return f.material=new ts,n.add(f),{place:e,liquid:a,basket:o,afloat:s,potato:c,lamp:f,boxes:[u,d],lowered:i,height:i?-.168:0,speed:0,doneness:+!!i,tended:!1,boil:+!!i,dripping:0,unseen:0,ready:!1}}get pools(){return this.wells.map(({liquid:e,place:t})=>({hot:!0,middle:new W(cC,t.z),half:new W(uC.x/2,uC.y/2),square:!0,level:()=>lC,whirl:()=>0,poke:t=>e.poke(t,.001,.05)}))}under(e){return this.caster.ray.copy(e),this.wells.flatMap(e=>{let t=this.caster.intersectObjects(e.boxes)[0];return t&&t.distance<fC?{distance:t.distance,swings:!0,act:()=>this.toggle(e)}:[]}).sort((e,t)=>e.distance-t.distance)[0]??null}toggle(e){e.lowered=!e.lowered,e.tended=!0,e.dripping=e.lowered?0:yC,this.ambience.clink(e.liquid.mesh.position,.6)}move(e,t){let n=e.height;e.speed+=(((e.lowered?-.168:0)-e.height)*60-e.speed*13)*t,e.height+=e.speed*t;let r=-.168*.55;if(n>r&&e.height<=r){this.ambience.sizzle(e.liquid.mesh.position);for(let t=0;t<5;t++)e.liquid.pokeAnywhere(9e-4,.05)}e.basket.position.y=e.height,e.afloat.visible=e.height<-.168*.93}drip(e,t){if(e.dripping-=t,Math.random()>t*26*(e.dripping/yC)**2)return;let n=new K(.21+Math.random()*.28,1.037+e.height,e.place.z+(Math.random()-.5)*.16);n.y<.9555||this.droplets.throw(n,new K,{colour:0xc87a1e,size:.0019,floor:lC,landed:t=>e.liquid.poke(t,5e-4,.03)})}cook(e,t){e.lowered&&e.height<-.1008&&(e.tended||e.doneness<1)&&(e.doneness=Math.min(vC,e.doneness+t/gC));let n=Math.max(1,xC.findIndex(([t])=>t>=e.doneness)),[[r,i],[a,o]]=[xC[n-1],xC[n]];for(let{color:t}of e.potato)t.lerpColors(i,o,(e.doneness-r)/(a-r));let s=e.lowered&&e.tended&&e.doneness>_C[0]&&e.doneness<_C[1];s&&!e.ready&&this.ambience.ding(e.lamp.position.clone().set(.142,1.08,e.place.z)),e.ready=s,e.lamp.material.color.copy(s?CC:SC).multiplyScalar(4)}refillUnseen(e,t){if(e.lowered||e.doneness===0)return void(e.unseen=0);e.unseen=this.frustum.intersectsSphere(new to(e.liquid.mesh.position,.4))?0:e.unseen+t,e.unseen>bC&&(e.doneness=0)}update(e,t){this.frustum.setFromProjectionMatrix(new J().multiplyMatrices(this.camera.projectionMatrix,this.camera.matrixWorldInverse));let n=0;for(let r of this.wells){let{liquid:i,doneness:a}=r;this.move(r,e),this.cook(r,e),this.refillUnseen(r,e),r.dripping>0&&this.drip(r,e);let o=wC(-r.height,pC*.5,pC*.9);r.boil=U.damp(r.boil,o*(.72+.28*(1-wC(a,0,1))),o?5:1.6,e),n=Math.max(n,r.boil),i.uniforms.simmer.value=.45+.55*r.boil,i.uniforms.frying.value.x=r.boil;let s=this.camera.position.distanceToSquared(i.mesh.position)<9;s&&Math.random()<e*30*r.boil&&i.pokeAnywhere(6e-5+Math.random()*8e-5,.03);let c=wC(a,_C[1],vC)*o;s&&Math.random()<e*(r.tended?3.5*r.boil+9*c:.8*r.boil)&&this.steam.release(new K(.24+Math.random()*.24,.9655,r.place.z+(Math.random()-.5)*.14),c,.026+Math.random()*.02),i.update(s?e:0,t)}this.ambience.frying(n)}},ew={equator:.0145,height:.052},tw={radius:.092,height:.074,equator:.0175,hinge:.031,crease:.012,spacing:.069},nw=24,rw=new K(0,1,0);function iw(e,t){let n=e-tw.hinge,{crease:r}=tw;return n<=-r?{lift:0,slope:0}:n>=r?{lift:t*n,slope:t}:{lift:t*(n+r)**2/(4*r),slope:t*(n+r)/(2*r)}}var aw=`
  attribute vec4 part;
  attribute float toasted;
  attribute vec4 pose;
  attribute vec2 covered;
  attribute float carried;
  ${y5}
  varying vec4 vPart;
  varying float vToasted;
  varying vec4 vPose;
  varying vec2 vCovered;
  varying vec3 vLocal;
  vec2 lipAt( float x ) {
    float past = x - ${tw.hinge};
    float crease = ${tw.crease};
    float eased = clamp( past + crease, 0.0, 2.0 * crease );
    return pose.x * part.r * vec2( eased * eased / ( 4.0 * crease ) + max( past - crease, 0.0 ), eased / ( 2.0 * crease ) );
  }`,ow=`
  float kind = vPart.g;
  bool crumbSide = kind < 0.15;
  bool seed = kind > 0.15 && kind < 0.8;
  vec3 dough = diffuseColor.rgb;
  float patchy = dot( dough, vec3( 0.4, 0.4, 0.2 ) );
  if ( seed ) dough = kind > 0.45 ? vec3( 0.80, 0.64, 0.38 ) : vec3( 0.028, 0.024, 0.026 );
  if ( crumbSide ) dough = mix( dough, vec3( 0.52, 0.27, 0.10 ), smoothstep( 0.965, 0.99, vPart.b ) );
  float toast = vToasted;
  float raised = smoothstep( 0.018, 0.066, vLocal.y );
  float uneven = 0.5 + 0.5 * sin( vLocal.x * 61.0 + 2.0 * sin( vLocal.z * 47.0 ) ) * sin( vLocal.z * 53.0 + 1.3 );
  float exposed = crumbSide ? 0.30 * smoothstep( 0.50, 1.0, vPart.b ) : 0.55 + 0.30 * raised + 0.25 * uneven - 0.9 * ( patchy - 0.36 );
  float golden = smoothstep( 0.0, 1.0, toast ) * clamp( exposed, 0.0, 1.0 );
  float dark = smoothstep( 0.55, 1.5, toast + 0.5 * ( exposed - 0.75 ) ) * ( crumbSide ? 0.25 : 1.0 );
  float charred = smoothstep( 1.4, 2.6, toast + 0.35 * ( exposed - 0.7 ) );
  if ( ! crumbSide && ! seed ) dough = mix( dough * vec3( 0.55, 0.58, 0.62 ) + vec3( 0.34, 0.255, 0.150 ), dough, smoothstep( 0.0, 0.8, toast ) );
  dough = mix( dough, dough * vec3( 0.86, 0.62, 0.36 ), golden );
  dough = mix( dough, vec3( 0.20, 0.075, 0.022 ), dark * 0.62 );
  dough = mix( dough, vec3( 0.014, 0.011, 0.010 ), charred * ( crumbSide ? 0.75 : 0.96 ) );
  float dusty = vPose.z * smoothstep( 0.0, 0.5, vPose.z + ( crumbSide ? - 0.25 : 0.15 ) * uneven + 0.25 * raised );
  diffuseColor.rgb = mix( dough, vec3( 0.90, 0.885, 0.84 ), dusty );`,sw=`
  float gap = max( vLocal.x - ${tw.hinge}, 0.0 ) * vPose.x;
  float enclosed = vPart.g < 0.15 ? 0.06 + 0.94 * smoothstep( 0.0, 0.026, gap ) : 1.0;
  float under = mix( 1.0, smoothstep( - 0.004, 0.016, vLocal.y ), vCovered.x * 0.88 );
  float over = mix( 1.0, 1.0 - smoothstep( 0.046, 0.073, vLocal.y ), vCovered.y * 0.94 );
  float side = vPart.g < 0.15 ? 1.0 : 0.62 + 0.38 * smoothstep( 0.0, 0.048, vLocal.y );
  baked *= enclosed * under * over * side;
  float reach = dot( baked, vec3( 0.3, 0.55, 0.15 ) );
  float fromAbove = 0.30 + 1.0 * smoothstep( - 0.25, 1.0, facingWorld.y );
  baked = mix( baked, vec3( 1.35, 0.92, 0.52 ) * ( 0.05 + reach * 1.25 ) * fromAbove, vPose.y * 0.85 );`,cw=.24,lw=.8,uw=class{constructor(e){this.index=e,this.position=new K(0,-5,0),this.quaternion=new G,this.up=new K,this.goal={position:new K(0,-5,0),quaternion:new G},this.renew()}renew(){Object.assign(this,{filled:0,offered:!1,toast:0,heat:0,slit:0,gape:0,gapeSpeed:0,gapeGoal:0,above:0,below:0,glow:0,inviting:!1,inOven:!1,warmth:0,powder:0,carried:!1,adrift:!1,support:null,stiffness:11})}get raw(){return this.toast<.05&&this.slit===0&&this.powder<.05}lay(e,t,n,r=0){this.goal.position.set(e,t,n),this.goal.quaternion.setFromAxisAngle(rw,r),this.support=t,this.route=null}slide(e,t,n,r){this.lay(t,n,r),this.route={via:e,end:this.goal.position.clone()},this.goal.position.copy(e)}get bottom(){return this.position.y+Math.min(0,this.up.set(0,1,0).applyQuaternion(this.quaternion).y)*tw.height}settle(){this.position.copy(this.goal.position),this.quaternion.copy(this.goal.quaternion)}update(e){this.route&&this.position.distanceTo(this.route.via)<.05&&(this.goal.position.copy(this.route.end),this.route=null);let t=1-Math.exp(-this.stiffness*e);this.adrift||(this.position.lerp(this.goal.position,t),this.quaternion.slerp(this.goal.quaternion,t));let n=Math.max(this.gapeGoal,this.offered?lw:0,this.filled*cw);this.gapeSpeed+=((n-this.gape)*130-this.gapeSpeed*13)*e,this.gape=Math.max(0,this.gape+this.gapeSpeed*e),this.glow=U.lerp(this.glow,+!!this.inviting,1-Math.exp(-10*e)),this.warmth=U.lerp(this.warmth,+!!this.inOven,1-Math.exp(-6*e)),this.heat=Math.max(0,this.heat-e/24)}},dw={vertexShader:`attribute float strength; varying float vStrength; varying vec2 vAt;
    void main() { vStrength = strength; vAt = position.xz; gl_Position = projectionMatrix * viewMatrix * instanceMatrix * vec4( position, 1.0 ); }`,fragmentShader:`varying float vStrength; varying vec2 vAt;
    void main() { gl_FragColor = vec4( 0.0, 0.0, 0.0, vStrength * ( 1.0 - smoothstep( 0.60, 1.0, length( vAt ) ) ) ); }`},fw=class{constructor(e,t,n){let r=t.getObjectByName(`loaf`),i=function(e){let[t,n]=[e.getAttribute(`position`),e.getAttribute(`normal`)],r=tw.equator/ew.equator,i=(tw.height-tw.equator)/(ew.height-ew.equator),a=new K;for(let e=0;e<t.count;e++){let o=t.getY(e)-ew.equator,s=o>0?i:r;t.setY(e,tw.equator+o*s),a.fromBufferAttribute(n,e),a.y/=s,n.setXYZ(e,...a.normalize())}return e}(r.geometry.clone());this.dome=function(e){let t=e.getAttribute(`position`),n=Array(25).fill(0);for(let e=0;e<t.count;e++){let r=Math.min(nw,Math.round(Math.hypot(t.getX(e),t.getZ(e))/tw.radius*nw));n[r]=Math.max(n[r],t.getY(e))}for(let e=23;e>=0;e--)n[e]=Math.max(n[e],n[e+1]);return n}(i),i.setAttribute(`part`,i.getAttribute(`color`)),i.deleteAttribute(`color`),this.loaves=Array.from({length:n},(e,t)=>new uw(t)),this.attributes={};for(let[e,t]of[[`toasted`,1],[`pose`,4],[`covered`,2],[`carried`,1]])this.attributes[e]=new cc(new Float32Array(n*t),t).setUsage(_t),i.setAttribute(e,this.attributes[e]);this.mesh=new gc(i,function(e){let t=e.clone();t.vertexColors=!1,t.side=0;for(let e of[t.map,t.normalMap])e.anisotropy=8;t.normalScale.setScalar(.8),ox(t,`volume`,{shade:sw});let n=t.onBeforeCompile;return t.onBeforeCompile=e=>{n(e),Object.assign(e.uniforms,b5),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>${aw}`).replace(`#include <project_vertex>`,`#include <project_vertex>${x5(`carried`)}`).replace(`#include <beginnormal_vertex>`,`#include <beginnormal_vertex>
        objectNormal.x -= lipAt( position.x ).y * objectNormal.y;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
        vPart = part; vToasted = toasted; vPose = pose; vCovered = covered; vLocal = position;
        transformed.y += lipAt( position.x ).x;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec4 vPart; varying float vToasted; varying vec4 vPose; varying vec2 vCovered; varying vec3 vLocal;`).replace(`#include <map_fragment>`,`#include <map_fragment>${ow}`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
roughnessFactor = mix( crumbSide ? 0.95 : seed ? 0.45 : roughnessFactor, 0.9, charred );`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
totalEmissiveRadiance += diffuseColor.rgb * vec3( 1.0, 0.66, 0.34 ) * vPose.w * 0.16;`)},t.customProgramCacheKey=()=>`bread`,t}(r.material),n);let a=new nf(2,2).rotateX(-Math.PI/2);this.strength=new cc(new Float32Array(n),1).setUsage(_t),a.setAttribute(`strength`,this.strength),this.shadows=new gc(a,new mf({...dw,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),n),this.mesh.frustumCulled=this.shadows.frustumCulled=!1,e.add(this.mesh,this.shadows),this.matrix=new J,this.flat=new G}domeAt(e){let t=Math.min(e/tw.radius,1)*nw,n=Math.min(23,Math.floor(t));return U.lerp(this.dome[n],this.dome[n+1],t-n)}update(e){let{toasted:t,pose:n,covered:r,carried:i}=this.attributes,a=new K(1,1,1);for(let o of this.loaves){let s=o.index;o.update(e),this.mesh.setMatrixAt(s,this.matrix.compose(o.position,o.quaternion,a)),t.setX(s,o.toast),n.setXYZW(s,o.gape,o.warmth,o.powder,o.glow),r.setXY(s,o.below,o.above),i.setX(s,+!!o.carried);let c=o.support===null?1:o.bottom-o.support;this.strength.setX(s,o.support===null?0:.85*Math.exp(-Math.max(c,0)*26));let l=.128+Math.max(c,0)*.35;this.shadows.setMatrixAt(s,this.matrix.compose(new K(o.position.x,(o.support??-5)+.0012,o.position.z),this.flat,new K(l,1,l)))}for(let e of[t,n,r,i,this.strength,this.mesh.instanceMatrix,this.shadows.instanceMatrix])e.needsUpdate=!0}},pw=new K(.4,.9152,-3.965),mw=new K(.19,-.17,-.4),hw=.0165,gw=tw.radius-tw.hinge,_w=.55,vw=110;function yw(e,t){let n=e.clone().normalize(),r=t.clone().addScaledVector(n,-t.dot(n)).normalize();return new G().setFromRotationMatrix(new J().makeBasis(n,new K().crossVectors(r,n),r))}var bw=yw(new K(-1,0,0),new K(0,0,-1)),xw=yw(new K(0,0,1),new K(-1,0,0)),Sw=yw(new K(-.42,.42,-.72),new K(-.5,-.9,-.2)),Cw=class{constructor(e,t,n,r){Object.assign(this,{camera:t,ambience:r}),this.mesh=n.getObjectByName(`breadknife`),this.materials=[],this.mesh.traverse(e=>{e.isMesh&&(e.material=e.material.clone(),e.frustumCulled=!1,ox(e.material,`volume`),this.materials.push(e.material))}),this.carried=S5(this.materials),this.mesh.position.copy(pw),this.mesh.quaternion.copy(bw);let i=new mf({transparent:!0,depthWrite:!1,uniforms:{strength:{value:.6}},vertexShader:`varying vec2 vAt; void main() { vAt = position.xz / vec2( 0.185, 0.026 ); gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 ); }`,fragmentShader:`uniform float strength; varying vec2 vAt; void main() { vec2 d = max( abs( vAt ) - vec2( 0.86, 0.25 ), 0.0 ) / vec2( 0.14, 0.75 ); gl_FragColor = vec4( 0.0, 0.0, 0.0, strength * ( 1.0 - smoothstep( 0.0, 1.0, length( d ) ) ) ); }`});this.shadow=new Z(new nf(.37,.052).rotateX(-Math.PI/2),i),this.shadow.position.set(pw.x-.043,.9062,pw.z),e.add(this.mesh,this.shadow),this.box=new Z(new Sl(.4,.05,.075)),this.box.position.set(pw.x-.04,pw.y+.01,pw.z-.01),this.box.updateMatrixWorld(),this.held=!1,this.inviting=!1,this.glow=0,this.phase=0,this.goal={position:new K,quaternion:new G},this.scatterCrumbs(e)}scatterCrumbs(e){let t=new gf({color:0xffffff,roughness:.95});ox(t,`volume`),this.crumbs=new gc(new tf(1,0),t,vw),this.crumbs.frustumCulled=!1,this.bits=Array.from({length:vw},()=>({position:new K(0,-5,0),velocity:new K,floor:-5,size:new K,turn:new G}));let n=new Y;this.bits.forEach((e,t)=>this.crumbs.setColorAt(t,Math.random()<.6?n.setRGB(.76,.6,.36):n.setRGB(.42,.2,.07))),this.nextCrumb=0,this.falling=!0,e.add(this.crumbs)}dropCrumb(e,t){let n=this.bits[this.nextCrumb];this.nextCrumb=(this.nextCrumb+1)%vw;let r=5e-4+Math.random()**3*.0017;n.position.copy(e).add(new K(Math.random()*.006,0,(Math.random()-.5)*.12)),n.velocity.set((Math.random()-.1)*.24,Math.random()*.15,(Math.random()-.5)*.22),n.size.set(r*(.7+Math.random()),r,r*(.7+Math.random())),n.turn.random(),n.floor=t+r*.6,this.falling=!0}updateCrumbs(e){if(!this.falling)return;this.falling=!1;let t=new J;this.bits.forEach((n,r)=>{n.position.y>n.floor&&(n.velocity.y-=9.81*e,n.position.addScaledVector(n.velocity,e),n.position.y=Math.max(n.position.y,n.floor),this.falling=!0),this.crumbs.setMatrixAt(r,t.compose(n.position,n.turn,n.size))}),this.crumbs.instanceMatrix.needsUpdate=!0}toggle(){this.held=!this.held,this.held&&this.onTake?.(),this.ambience.clack()}saw(e,t){let{position:n,quaternion:r}=this.goal,i=Math.sin(this.phase),a=tw.radius+.004-e.slit*gw;if(n.set(e.position.x+a+hw,e.position.y+tw.equator,e.position.z-.1075+i*.03),r.copy(xw),!(this.mesh.position.distanceTo(n)<.03&&this.mesh.quaternion.angleTo(r)<.12))return!1;this.phase+=t*13;let o=Math.abs(Math.cos(this.phase));return e.slit=Math.min(1,e.slit+t*_w*(.4+o)),Math.random()<t*34*o&&this.dropCrumb(new K(e.position.x+Math.max(a,.05),e.position.y+tw.equator,e.position.z),e.support),this.pace=o,!0}update(e,t,n){let{goal:r,mesh:i,camera:a}=this;this.pace=0;let o=n&&this.saw(n,e);!n&&this.held?(r.position.copy(mw),r.position.x*=Math.min(1,a.aspect*.85),r.position.y+=Math.sin(t*1.4)*.002,r.position.applyMatrix4(a.matrixWorld),r.quaternion.copy(Sw).premultiply(a.quaternion)):this.held||(r.position.copy(pw),r.quaternion.copy(bw));let s=1-Math.exp(-(o?40:this.held?15:9)*e);i.position.lerp(r.position,s),i.quaternion.slerp(r.quaternion,s),this.carried.value=!o&&(this.held||i.position.distanceTo(pw)>.15)?1:0,this.ambience.sawing(i.position,this.pace),this.shadow.material.uniforms.strength.value=.6*Math.exp(-i.position.distanceTo(pw)*40),this.glow=U.lerp(this.glow,+!!this.inviting,1-Math.exp(-10*e));for(let e of this.materials)e.emissive.set(0xffc27a),e.emissiveIntensity=this.glow*.12;return this.updateCrumbs(e),o}},ww=new K(.565,.955,-2.36),Tw=-Math.PI/2,Ew=.9854,eT=[-2.262,-2.458],tT=.43,nT=14,rT=[.85,1.4],iT=new Y(1,.16,.01),aT=new Y(.05,1,.16),oT=U.smoothstep,sT=class{constructor(e,{door:t,glass:n,elements:r},i,a){Object.assign(this,{ambience:i,steam:a,elements:r}),this.hinge=new si,this.hinge.position.copy(ww),e.add(this.hinge),this.materials=[];for(let e of[t,n])e.removeFromParent(),e.position.copy(ww).negate(),e.traverse(e=>e.matrixAutoUpdate=!0),this.hinge.add(e);t.traverse(e=>e.isMesh&&this.materials.push(e.material)),this.doorBox=new Z(new Sl(.06,.25,.43).translate(.02,.125,0)),this.doorBox.visible=!1,this.hinge.add(this.doorBox),this.lamp=new Z(new af(.0055,16,10).scale(.5,1,1),new ts),this.lamp.position.set(.561,1.244,-2.34),e.add(this.lamp),this.elementGlow=r.map(e=>e.emissiveIntensity),this.slots=eT.map(e=>({z:e,loaf:null})),Object.assign(this,{angle:0,speed:0,open:!1,fresh:!1,glow:0,inviting:!1,ready:!1})}get loaves(){return this.slots.flatMap(({loaf:e})=>e??[])}get shut(){return!this.open&&this.angle>-.03}freeSlot(e){return this.slots.filter(({loaf:e})=>!e).sort((t,n)=>Math.abs(t.z-e.z)-Math.abs(n.z-e.z))[0]}place(e,t){t.loaf=e,e.slide(new K(.8,1.0154,t.z),tT,Ew,t.z),e.gapeGoal=e.slit>=1?.16:0,e.below=1,e.inOven=!0,this.fresh=!0}remove(e){this.slots.find(t=>t.loaf===e).loaf=null,e.inOven=!1,this.loaves.length||(this.fresh=!1)}toggle(){if(this.open=!this.open,this.open){this.ambience.latch(ww);let e=Math.max(0,...this.loaves.map(({toast:e})=>e));if(e>.2)for(let t=0;t<10;t++)this.vent(oT(e,1.4,2.3),Math.random()*.4)}else this.fresh=!1}swing(e){let t=this.open?Tw:0,n=this.angle;this.speed+=((t-this.angle)*34-this.speed*10.5)*e,this.angle=U.clamp(this.angle+this.speed*e,Tw,0),!this.open&&this.angle>-.03&&n<=-.03&&this.ambience.thud(ww),(this.angle===Tw||this.angle===0)&&(this.speed=0),this.hinge.rotation.z=this.angle}vent(e,t=0){this.steam.release(new K(.585-t*.2,1.195-t*.1,ww.z+(Math.random()-.5)*.36),e,.022+Math.random()*.018)}update(e,t){this.swing(e);let{loaves:n}=this,r=0;for(let t of n)t.position.distanceTo(t.goal.position)<.02&&(t.toast=Math.min(3,t.toast+e*(this.shut?1:.12)/nT)),t.heat=Math.min(1,t.heat+e*.4),r=Math.max(r,t.toast);let i=oT(r,1.4,2.3);n.length&&this.shut&&Math.random()<e*(.8*Math.min(r,1)+13*i)&&this.vent(i);let a=n.some(({toast:e})=>e>rT[0])&&!n.some(({toast:e})=>e>=rT[1]);a&&!this.ready&&this.ambience.ding(this.lamp.position),this.ready=a,this.lamp.material.color.copy(a?aT:iT).multiplyScalar(a?5:3),this.elements.forEach((e,n)=>e.emissiveIntensity=this.elementGlow[n]*(1+.03*Math.sin(t*5.1))),this.glow=U.lerp(this.glow,+!!this.inviting,1-Math.exp(-10*e));for(let e of this.materials)e.emissive.set(0xffc27a),e.emissiveIntensity=this.glow*.06}},cT=90,lT={vertexShader:`
    attribute vec4 puff;
    varying vec2 vAt;
    varying float vAge;
    varying float vSmoke;
    varying float vSeed;
    void main() {
      vAt = position.xy;
      vAge = puff.x; vSmoke = puff.y; vSeed = puff.z;
      vec4 centre = viewMatrix * vec4( instanceMatrix[ 3 ].xyz, 1.0 );
      centre.xy += position.xy * puff.w;
      gl_Position = projectionMatrix * centre;
    }`,fragmentShader:`
    varying vec2 vAt;
    varying float vAge;
    varying float vSmoke;
    varying float vSeed;
    float hash( vec2 p ) { return fract( sin( dot( p, vec2( 127.1, 311.7 ) ) ) * 43758.5453 ); }
    float cloud( vec2 p ) { vec2 c = floor( p ), f = fract( p ); f = f * f * ( 3.0 - 2.0 * f );
      return mix( mix( hash( c ), hash( c + vec2( 1, 0 ) ), f.x ), mix( hash( c + vec2( 0, 1 ) ), hash( c + vec2( 1, 1 ) ), f.x ), f.y ); }
    void main() {
      vec2 p = vAt * 1.7 + vSeed * 40.0;
      float wisp = cloud( p + vec2( 0.0, - vAge * 1.6 ) ) * 0.55 + cloud( p * 2.3 + vAge ) * 0.30 + cloud( p * 4.9 ) * 0.15;
      float body = 1.0 - smoothstep( 0.25, 1.0, length( vAt ) );
      float fade = smoothstep( 0.0, 0.16, vAge ) * ( 1.0 - smoothstep( 0.35, 1.0, vAge ) );
      float alpha = body * fade * smoothstep( 0.30, 0.75, wisp ) * mix( 0.17, 0.42, vSmoke );
      gl_FragColor = vec4( mix( vec3( 0.50, 0.46, 0.42 ), vec3( 0.13, 0.12, 0.115 ), vSmoke ), alpha );
    }`},uT=class{constructor(e){let t=new nf(2,2);this.puff=new cc(new Float32Array(360),4).setUsage(_t),t.setAttribute(`puff`,this.puff),this.mesh=new gc(t,new mf({...lT,transparent:!0,depthWrite:!1}),cT),this.mesh.frustumCulled=!1,this.mesh.renderOrder=3,e.add(this.mesh),this.puffs=Array.from({length:cT},()=>({age:1,life:1,position:new K,velocity:new K,smoke:0,size:0,seed:0})),this.next=0,this.matrix=new J}release(e,t=0,n=.03){let r=this.puffs[this.next];this.next=(this.next+1)%cT,r.position.copy(e),r.velocity.set((Math.random()-.35)*.05,.1+Math.random()*.08,(Math.random()-.5)*.05),Object.assign(r,{age:0,life:1.5+Math.random()*1.3+t,smoke:t,size:n,seed:Math.random()})}update(e,t){this.puffs.forEach((n,r)=>{n.age=Math.min(1,n.age+e/n.life);let i=n.age<1;i&&(n.velocity.x+=Math.sin(t*1.7+n.seed*9+n.position.y*7)*.05*e,n.position.addScaledVector(n.velocity,e)),this.puff.setXYZW(r,n.age,n.smoke,n.seed,i?n.size*(1+n.age*2.6):0),this.mesh.setMatrixAt(r,this.matrix.makeTranslation(n.position))}),this.puff.needsUpdate=this.mesh.instanceMatrix.needsUpdate=!0}},dT=7,fT={vertexShader:`
    uniform float time;
    uniform float head;
    uniform float tail;
    varying vec3 vNormalWorld;
    varying vec3 vWorld;
    varying float vFall;
    void main() {
      vFall = uv.y;
      float slim = mix( 1.0, 0.66, sqrt( vFall ) );
      float wobble = 1.0 + 0.05 * vFall * sin( vFall * 30.0 - time * 34.0 ) + 0.06 * sin( uv.x * 12.566 + vFall * 14.0 - time * 9.0 );
      vec3 p = position;
      p.xz *= slim * wobble;
      p.x += 0.0012 * vFall * sin( time * 11.0 );
      vNormalWorld = normal;
      vec4 world = modelMatrix * vec4( p, 1.0 );
      vWorld = world.xyz;
      gl_Position = projectionMatrix * viewMatrix * world;
    }`,fragmentShader:`
    uniform float time;
    uniform float head;
    uniform float tail;
    uniform vec3 light;
    uniform samplerCube surroundings;
    varying vec3 vNormalWorld;
    varying vec3 vWorld;
    varying float vFall;
    void main() {
      if ( vFall > head || vFall < tail ) discard;
      vec3 view = normalize( vWorld - cameraPosition );
      vec3 normal = normalize( normalize( vNormalWorld ) + vec3( 0.0, 0.22 * vFall * sin( vFall * 30.0 - time * 34.0 ) + 0.08 * sin( vFall * 71.0 - time * 60.0 ), 0.0 ) );
      float facing = abs( dot( view, normal ) );
      float fresnel = 0.03 + 0.97 * pow( 1.0 - facing, 4.0 );
      vec3 through = textureCube( surroundings, refract( view, normal, 0.75 ) ).rgb;
      vec3 mirrored = min( textureCube( surroundings, reflect( view, normal ) ).rgb, vec3( 12.0 ) );
      vec3 colour = mix( mix( through, light * 0.75, 0.35 ), mirrored, fresnel );
      gl_FragColor = vec4( colour, mix( 0.50, 0.95, 1.0 - facing * facing ) );
    }`},pT=class{constructor({nozzle:e,fall:t,radius:n,light:r,surroundings:i,time:a}){let o=new wl(n,n,t,18,48,!0).translate(0,-t/2,0),s=o.getAttribute(`uv`);for(let e=0;e<s.count;e++)s.setY(e,1-s.getY(e));this.head={value:0},this.tail={value:1},this.mesh=new Z(o,new mf({...fT,transparent:!0,depthWrite:!1,uniforms:{time:a,head:this.head,tail:this.tail,light:{value:r},surroundings:i}})),this.mesh.position.copy(e),this.mesh.visible=!1,this.running=!1}toggle(){this.running=!this.running,this.running&&(this.head.value=this.tail.value=0)}get landing(){return this.head.value>=1&&this.tail.value<1}update(e){let{head:t,tail:n}=this;this.running?t.value=Math.min(1,t.value+e*dT):n.value=Math.min(1,n.value+e*dT),this.mesh.visible=n.value<1&&t.value>0}},mT=1.8,hT={centre:new K(.365,.9122,-4.3),half:new K(.195,.165,.2)},gT=new K(.32,1.128,-4.3),_T=.0078,vT={foot:new K(.09,.955,-4.3),tip:new K(.13,.985,-4.37),radius:.0075,turn:-.75};function yT(e){let t=e.onBeforeCompile,n=e.customProgramCacheKey,{centre:r,half:i}=hT,a=e=>`abs( vWorld.${e} - ( ${r[e].toFixed(4)} ) ) < ${i[e].toFixed(4)}`;return e.onBeforeCompile=(n,i)=>{t.call(e,n,i),n.fragmentShader=n.fragmentShader.replace(`#include <clipping_planes_fragment>`,`#include <clipping_planes_fragment>
      if ( ${a(`x`)} && ${a(`z`)} && vWorld.y > 0.70 && vWorld.y < ${r.y.toFixed(4)} ) discard;`)},e.customProgramCacheKey=()=>`${n.call(e)}-sink`,e}var bT={vertexShader:`varying vec3 vWorld; void main() { vWorld = ( modelMatrix * vec4( position, 1.0 ) ).xyz; gl_Position = projectionMatrix * viewMatrix * vec4( vWorld, 1.0 ); }`,fragmentShader:`
    uniform vec3 origin;
    uniform vec3 halfSize;
    uniform vec3 light;
    uniform vec3 nozzle;
    uniform mat4 projectionMatrix;
    uniform float time;
    uniform float wet;
    uniform float drumming;
    uniform samplerCube surroundings;
    varying vec3 vWorld;
    const vec2 DRAIN = vec2( 0.055, 0.0 );
    float hash( vec2 p ) { return fract( sin( dot( p, vec2( 127.1, 311.7 ) ) ) * 43758.5453 ); }
    float grain( vec2 p ) { vec2 c = floor( p ), f = fract( p ); f = f * f * ( 3.0 - 2.0 * f );
      return mix( mix( hash( c ), hash( c + vec2( 1, 0 ) ), f.x ), mix( hash( c + vec2( 0, 1 ) ), hash( c + vec2( 1, 1 ) ), f.x ), f.y ); }
    float surfaceAt( vec2 p ) {
      float r = length( p - nozzle.xz );
      float rings = sin( r * 330.0 - time * 46.0 ) * exp( - r * 20.0 ) * smoothstep( 0.008, 0.03, r );
      float jump = 0.052 + 0.007 * grain( vec2( atan( p.y - nozzle.z, p.x - nozzle.x ) * 2.0, time * 5.0 ) );
      float ridge = exp( - pow( ( r - jump ) / 0.007, 2.0 ) );
      vec2 along = normalize( DRAIN - p + 1e-4 ) * 0.05;
      float running = 0.0;
      for ( float turn = 0.0; turn < 2.0; turn ++ ) {
        float age = time * 1.7 + turn * 0.5, share = fract( age );
        vec2 q = p - along * ( share - 0.5 ) + 3.7 * floor( age ) + turn * 9.1;
        running += ( grain( q * 38.0 ) + 0.3 * grain( q * 90.0 ) ) * ( 1.0 - abs( share * 2.0 - 1.0 ) );
      }
      return drumming * ( rings * 0.0006 + ridge * 0.0026 ) + running * 0.0010 * smoothstep( jump * 0.8, jump * 1.3, r + 1.0 - drumming );
    }
    vec3 roomAlong( vec3 from, vec3 ray, float blur, vec3 steel ) {
      vec2 leaving = abs( from.xz + ray.xz * ( - from.y / max( ray.y, 1e-3 ) ) ) / halfSize.xz;
      float open = step( 0.0, ray.y ) * ( 1.0 - smoothstep( 0.86, 1.10 + blur * 0.05, max( leaving.x, leaving.y ) ) );
      return mix( steel * light * 0.42, min( textureLod( surroundings, ray, blur ).rgb, vec3( 9.0 ) ), open );
    }
    void main() {
      vec3 start = vWorld - origin;
      vec3 view = normalize( vWorld - cameraPosition );
      vec3 safe = mix( view, vec3( 1e-5 ), vec3( lessThan( abs( view ), vec3( 1e-5 ) ) ) );
      vec3 far = max( ( halfSize - start ) / safe, ( - halfSize - start ) / safe );
      if ( view.y > 0.0 ) far.y = 1e3;
      float path = min( min( far.x, far.y ), far.z );
      vec3 hit = start + view * path;

      vec3 gap = vec3( halfSize.x - abs( hit.x ), hit.y + halfSize.y, halfSize.z - abs( hit.z ) );
      vec3 bend = 1.0 - smoothstep( vec3( 0.0 ), vec3( 0.036 ), gap );
      vec3 normal = normalize( vec3( - sign( hit.x ) * bend.x, bend.y, - sign( hit.z ) * bend.z ) + 1e-4 );
      float ground = smoothstep( 0.6, 0.97, normal.y );
      float brushed = grain( ( ground > 0.5 ? hit.xz : hit.y * vec2( 1.0, 0.0 ) + ( hit.x + hit.z ) * vec2( 0.0, 1.0 ) ) * vec2( 26.0, 620.0 ) );
      normal = normalize( normal + vec3( 0.0, 0.0, 0.05 ) * ( brushed - 0.5 ) );

      float r = length( hit.xz - DRAIN );
      float flange = ground * ( 1.0 - smoothstep( 0.041, 0.043, r ) );
      vec2 around = vec2( atan( hit.z - DRAIN.y, hit.x - DRAIN.x ), r );
      float inner = length( vec2( ( fract( around.x / 6.28318 * 6.0 ) - 0.5 ) * 6.28318 / 6.0 * 0.013, r - 0.013 ) );
      float outer = length( vec2( ( fract( around.x / 6.28318 * 12.0 ) - 0.5 ) * 6.28318 / 12.0 * 0.024, r - 0.024 ) );
      float holes = flange * ( 1.0 - smoothstep( 0.0028, 0.0036, min( inner, outer ) ) );
      float groove = ground * exp( - pow( ( r - 0.042 ) / 0.0016, 2.0 ) ) + flange * exp( - pow( ( r - 0.033 ) / 0.0012, 2.0 ) ) * 0.6;

      float film = wet * ground;
      vec2 slope = vec2( 0.0 );
      if ( film > 0.001 ) {
        float e = 0.0025, here = surfaceAt( hit.xz );
        slope = vec2( surfaceAt( hit.xz + vec2( e, 0.0 ) ) - here, surfaceAt( hit.xz + vec2( 0.0, e ) ) - here ) / e;
      }
      vec3 watery = normalize( normal + vec3( - slope.x, 0.0, - slope.y ) * film );

      vec3 steel = vec3( 0.60, 0.59, 0.57 ) * ( 0.90 + 0.16 * brushed ) * mix( 1.0, 1.15, flange );
      steel *= 1.0 - 0.18 * ground * smoothstep( 0.45, 0.75, grain( hit.xz * 38.0 ) );
      float depth = - hit.y / halfSize.y;
      float sky = mix( 1.0, 0.50, depth ) * mix( 1.0, 0.62, max( bend.x * bend.y, bend.z * bend.y ) );
      vec3 mirrored = roomAlong( hit, reflect( view, watery ), mix( 4.6, 3.6, film ), steel );
      vec3 colour = mix( steel * light * sky, steel * mirrored * 1.25, 0.52 );
      colour *= 1.0 - 0.65 * groove;
      colour = mix( colour, vec3( 0.006 ), holes );
      float shine = 0.025 + 0.975 * pow( 1.0 - clamp( dot( - view, watery ), 0.0, 1.0 ), 5.0 );
      colour = mix( colour, min( roomAlong( hit, reflect( view, watery ), 1.0, steel ), light * 2.5 ), film * shine );
      colour *= 1.0 + film * clamp( ( slope.x + slope.y ) * 0.9, - 0.35, 0.8 );

      gl_FragColor = vec4( colour, 1.0 );
      vec4 clip = projectionMatrix * viewMatrix * vec4( origin + hit, 1.0 );
      gl_FragDepth = clip.z / clip.w * 0.5 + 0.5;
    }`},xT=class{drain=new W(hT.centre.x+.055,hT.centre.z);constructor({scene:e,shop:t,ambience:n}){this.ambience=n;let{centre:r,half:i}=hT,a=cb(new K(r.x,1,r.z)).clone(),o=new K(a.r,a.g,a.b);this.time={value:0},this.stream=new pT({nozzle:gT,fall:gT.y-r.y+i.y,radius:_T,light:o,surroundings:T8.staffSharp,time:this.time}),this.wet={value:0},this.drumming={value:0},this.basin=new Z(new nf(i.x*2,i.z*2).rotateX(-Math.PI/2),new mf({...bT,uniforms:{origin:{value:r},halfSize:{value:i},light:{value:o},nozzle:{value:gT.clone().sub(r)},time:this.time,wet:this.wet,drumming:this.drumming,surroundings:T8.staffSharp}})),this.basin.position.copy(r),e.add(this.basin,this.stream.mesh),this.hangLever(e,t);let s=({x:e,y:t,z:n})=>Math.abs(e-r.x)<i.x+.001&&Math.abs(n-r.z)<i.z+.001&&Math.abs(t-r.y)<.002;t.traverse(e=>e.isMesh&&e.material.name===`black`&&e.material.lightMap&&l7(e,(e,t,n)=>s(e)&&s(t)&&s(n))),this.boxes=[[[.34,.36,.16],[.21,1.1,-4.31]],[[i.x*2,.02,i.z*2],r.toArray()]].map(([e,t])=>{let n=new Z(new Sl(...e));return n.position.fromArray(t),n.updateMatrixWorld(),n}),this.caster=new mh}hangLever(e,t){let n=new wh(vT.foot,vT.tip),r=new K,i=e=>n.closestPointToPoint(e,!0,r).distanceTo(e)<vT.radius,a=[];t.traverse(e=>e.isMesh&&e.material.name===`chrome`&&e.material.lightMap&&a.push(e)),this.lever=new si,this.lever.position.copy(vT.foot);for(let e of a){let t=l7(e,(e,t,n)=>i(e)&&i(t)&&i(n));t&&(t.position.sub(vT.foot),this.lever.add(t))}e.add(this.lever)}under(e){this.caster.ray.copy(e);let t=this.caster.intersectObjects(this.boxes)[0];return t&&t.distance<mT?{distance:t.distance,vessel:t.object===this.boxes[1],act:()=>this.toggle()}:null}toggle(){this.stream.toggle(),this.ambience.tick(vT.foot),this.ambience.steelSink(hT.centre,this.stream.running)}update(e,t){this.time.value=t%600,this.stream.update(e);let{landing:n,running:r}=this.stream;this.drumming.value=U.damp(this.drumming.value,+!!n,9,e),this.wet.value=U.clamp(this.wet.value+e*(n?3:-.35),0,1),this.lever.rotation.y=U.damp(this.lever.rotation.y,r?vT.turn:0,14,e)}},ST=9.81,CT=1/240,wT=12,TT=5,ET=.6,eE=.22,tE=.5,nE=6e-4,rE=new K(0,.033,0),iE={flat:1/.0042,over:1/.0026},aE=.16,oE=.03,sE=1400,cE=.0022,lE=.3,uE=12,dE=2.6,fE=new K(0,1,0),pE=(e,t,n,r)=>Array.from({length:e},(i,a)=>{let o=a/e*Math.PI*2;return{at:new K(Math.cos(o)*t,n,Math.sin(o)*t),radius:r}}),mE=[...pE(10,.07,.022,.022),...pE(8,.055,.036,.028),{at:new K(0,.037,0),radius:.037}],hE=({position:e,quaternion:t})=>mE.map(({at:n,radius:r})=>({at:n.clone().applyQuaternion(t).add(e),radius:r})),gE=new K,_E=new K,vE=new K,yE=new K,bE=new K,xE=new G,SE=new G,CE=class{constructor({solids:e,player:t,ambience:n,loaves:r}){Object.assign(this,{solids:e,player:t,ambience:n,loaves:r}),this.bodies=[],this.scraps=this.drinks=null,this.spits=[]}has(e){return this.bodies.some(t=>t.loaf===e)}get lying(){return this.bodies.map(({loaf:e})=>e)}drop(e,t,n){e.goal.position.copy(t),e.goal.quaternion.setFromAxisAngle(fE,Math.random()*Math.PI*2),Object.assign(e,{support:null,route:null,stiffness:15,above:0,below:0,gapeGoal:e.slit>=1?.12:0}),this.bodies.push({loaf:e,reaching:0,spin:new K().randomDirection().multiplyScalar(n),velocity:new K,asleep:!1,calm:0,falling:0,leaning:[],wet:null})}take(e){let t=this.bodies.find(t=>t.loaf===e);t&&(this.unblock(t),e.adrift=!1,this.bodies.splice(this.bodies.indexOf(t),1))}release(e){let{loaf:t}=e;t.adrift=!0,e.reaching=null,e.middle=rE.clone().applyQuaternion(t.quaternion).add(t.position),this.surround(e);for(let t=0;t<8&&this.touching(e).some(({depth:e})=>e>.004);t++)e.middle.y+=.02,this.settlePose(e)}surround(e){let{x:t,y:n,z:r}=e.middle,i=[];for(let{a:e,b:a,c:o}of this.solids.near(t-aE,r-aE,t+aE,r+aE)){let s=[Math.min(e.x,a.x,o.x),Math.min(e.y,a.y,o.y),Math.min(e.z,a.z,o.z),Math.max(e.x,a.x,o.x),Math.max(e.y,a.y,o.y),Math.max(e.z,a.z,o.z)];s[0]>t+aE||s[3]<t-aE||s[1]>n+aE||s[4]<n-aE||s[2]>r+aE||s[5]<r-aE||i.push({box:s,size:s[3]-s[0]+(s[4]-s[1])+(s[5]-s[2]),triangle:new na(e.clone(),a.clone(),o.clone())})}i.length>sE&&(i.sort((e,t)=>t.size-e.size).length=sE),e.around=i,e.gatheredAt=e.middle.clone(),e.things=this.thingsNear(e)}thingsNear({loaf:e,middle:t}){let n=this.loaves.filter(n=>n!==e&&!n.carried&&n.position.distanceTo(t)<.36).map(e=>({thing:e,moving:this.bodies.some(t=>t.loaf===e&&!t.asleep),balls:hE(e)})),r=this.drinks.standing().filter(({position:e})=>e.distanceTo(t)<.42).map(e=>{let{radius:t,height:n}=this.drinks.kinds[e.kind],r=Math.ceil(n/t);return{thing:e,moving:!1,balls:Array.from({length:r},(i,a)=>({radius:t,at:e.position.clone().add(new K(0,U.lerp(t,n-t,a/(r-1)),0))}))}});return[...n,...r]}touching(e){let t=[],{middle:n,loaf:r,around:i,things:a}=e,o=(e,r,i,a,o)=>t.push({normal:i.clone(),depth:a,arm:e.clone().addScaledVector(i,-r).sub(n),thing:o,pressed:0});for(let{at:e,radius:n}of hE(r)){let r=t.length,{x:s,y:c,z:l}=e;for(let{box:a,triangle:u}of i){if(a[0]>s+n||a[3]<s-n||a[1]>c+n||a[4]<c-n||a[2]>l+n||a[5]<l-n)continue;u.closestPointToPoint(e,gE);let i=_E.subVectors(e,gE).length();if(i>=n||i<1e-6||this.overBasin(gE))continue;_E.divideScalar(i);let d=t.slice(r).find(({normal:e})=>e.dot(_E)>.92);d?n-i>d.depth&&(d.depth=n-i,d.normal.copy(_E)):o(e,n,_E,n-i)}this.meetBasin(e,n,o);for(let{thing:t,balls:r}of a)for(let i of r){let r=_E.subVectors(e,i.at).length();r<n+i.radius&&r>1e-6&&o(e,n,_E.divideScalar(r),n+i.radius-r,t)}for(let t of this.spits){let{axis:r,height:i}=t;if(c<r.y||c>r.y+i)continue;_E.set(s-r.x,0,l-r.z);let a=_E.length(),u=t.radiusAt(Math.atan2(-_E.z,_E.x),c-r.y)+n-a;u>0&&o(e,n,_E.divideScalar(a),u)}}return t}overBasin({x:e,y:t,z:n}){let{centre:r,half:i}=hT;return Math.abs(e-r.x)<i.x&&Math.abs(n-r.z)<i.z&&t>.7&&t<r.y+.002}meetBasin({x:e,y:t,z:n},r,i){let{centre:a,half:o}=hT,[s,c]=[e-a.x,n-a.z];if(Math.abs(s)>o.x||Math.abs(c)>o.z||t>a.y+r||t<a.y-o.y-.1)return;let l=new K(e,t,n),u=Math.max(0,t-a.y);for(let[e,t]of[[o.x-Math.abs(s),new K(-Math.sign(s),0,0)],[o.z-Math.abs(c),new K(0,0,-Math.sign(c))]]){let n=Math.hypot(e,u);n<r&&i(l,r,t.multiplyScalar(e).setY(u).normalize(),r-n)}let d=t-(a.y-o.y);d<r&&i(l,r,fE,r-d)}strike({velocity:e,spin:t,loaf:n},r,i){e.add(i),this.spinBy(bE.crossVectors(r,i),n.quaternion),t.add(bE)}spinBy(e,t){return e.applyQuaternion(SE.copy(t).invert()),e.set(e.x*iE.over,e.y*iE.flat,e.z*iE.over),e.applyQuaternion(t)}yielding(e,t,n){return 1+this.spinBy(bE.crossVectors(e,t),n).cross(e).dot(t)}spitOn(e,t){return this.spits.map(n=>n.intersect(e,t)).filter(Boolean).sort((e,t)=>e.distance-t.distance)[0]}overWater({x:e,y:t,z:n}){return this.scraps.pools.some(r=>this.scraps.swims(r,e,n)&&Math.abs(r.level()-t)<.2)}float(e){let{velocity:t,spin:n,middle:r,loaf:i}=e,a=null;for(let{at:o,radius:s}of hE(i)){let i=this.scraps.pools.find(e=>this.scraps.swims(e,o.x,o.z)&&o.y-s<e.level()&&o.y>e.level()-.2);if(!i)continue;a=i;let c=Math.min(1,(i.level()-o.y+s)/(2*s)),l=o.sub(r);vE.crossVectors(n,l).add(t).multiplyScalar(-4*c*CT),vE.y+=ST*dE*c*CT,this.strike(e,l,vE.divideScalar(mE.length))}if(a&&a!==e.wet){for(let{at:e}of hE(i))this.scraps.swims(a,e.x,e.z)&&a.poke(e.setY(a.level()));this.ambience.splat(r,!a.hot),a.hot&&this.ambience.sizzle(r)}e.wet=a??e.wet,e.level=a?.level()}step(e){let{velocity:t,spin:n,middle:r,loaf:i}=e;t.y-=ST*CT,this.float(e);let a=this.touching(e),o=0;for(let e of a){let{normal:r,arm:a}=e,s=-vE.crossVectors(n,a).add(t).dot(r);o=Math.max(o,s),e.leave=s>tE?s*eE:0,e.give=this.yielding(a,r,i.quaternion)}for(let r=0;r<TT;r++)for(let r of a){let{normal:a,arm:o,leave:s,give:c}=r,l=vE.crossVectors(n,o).add(t).dot(a),u=Math.max(0,r.pressed+(s-l)/c);this.strike(e,o,yE.copy(a).multiplyScalar(u-r.pressed)),r.pressed=u,vE.crossVectors(n,o).add(t).addScaledVector(a,-vE.dot(a));let d=vE.length();if(d<1e-5)continue;vE.divideScalar(d);let f=Math.min(ET*u/TT,d/this.yielding(o,vE,i.quaternion));this.strike(e,o,yE.copy(vE).multiplyScalar(-f))}a.length&&(n.multiplyScalar(Math.exp(-3.5*CT)),t.multiplyScalar(Math.exp(-.8*CT))),yE.set(0,0,0);for(let{normal:e,depth:t}of a)yE.addScaledVector(e,Math.max(0,t-nE-yE.dot(e))*.25);r.addScaledVector(t,CT).add(yE),xE.set(n.x*CT/2,n.y*CT/2,n.z*CT/2,1).normalize(),i.quaternion.premultiply(xE).normalize(),this.settlePose(e),o>.45&&e.falling-(e.heard??-1)>.09&&(e.heard=e.falling,this.ambience.pat(r,Math.min(1,o*.6))),e.calm=t.lengthSq()+n.lengthSq()*.004<cE&&(a.length||e.level!==void 0)?e.calm+CT:0,e.leaning=a.flatMap(({thing:e})=>e??[])}settlePose({loaf:e,middle:t}){e.position.copy(rE).applyQuaternion(e.quaternion).negate().add(t),e.goal.position.copy(e.position),e.goal.quaternion.copy(e.quaternion)}rest(e){let{loaf:t,middle:n}=e;e.asleep=!0,e.velocity.set(0,0,0),e.spin.set(0,0,0),e.leaning=[...new Set(e.leaning)].map(e=>({thing:e,position:e.position.clone()}));let{centre:r,half:i}=hT,a=Math.abs(n.x-r.x)<i.x&&Math.abs(n.z-r.z)<i.z&&n.y<r.y+.03?r.y-i.y:this.solids.under(n.x,n.y,n.z,.09)?.point.y,o=fE.clone().applyQuaternion(t.quaternion).y>.97,s=a!==void 0&&e.level===void 0&&!e.leaning.length;Object.assign(t,{support:s?a:null,below:s&&o?1:0}),a<.3&&this.block(e)}wake(e){this.unblock(e),Object.assign(e,{asleep:!1,calm:0,falling:0}),Object.assign(e.loaf,{support:null,below:0}),this.surround(e)}block(e){e.barrier={x:e.middle.x,z:e.middle.z,dx:1,dz:0,length:0,thickness:tw.radius},this.player.barriers.push(e.barrier)}unblock(e){e.barrier&&=(this.player.barriers.splice(this.player.barriers.indexOf(e.barrier),1),null)}unsettled({leaning:e,level:t,wet:n}){return t!==void 0&&Math.abs(n.level()-t)>.004||e.some(({thing:e,position:t})=>e.carried||e===this.drinks.hand||e.position.distanceTo(t)>.006)}update(e,t){for(let n of[...this.bodies]){let{loaf:r}=n;if(n.reaching!==null){n.reaching+=e,(r.position.distanceTo(r.goal.position)<.025||n.reaching>.6)&&this.release(n);continue}if(n.wet?.hot&&n.level!==void 0&&(r.toast=Math.min(2.4,r.toast+e/14)),n.asleep){this.unsettled(n)&&this.wake(n);continue}n.things.some(({moving:e})=>e)&&(n.things=this.thingsNear(n));let i=Math.min(wT,Math.max(1,Math.round(e/CT)));for(let e=0;e<i;e++)n.middle.distanceTo(n.gatheredAt)>oE&&this.surround(n),this.step(n);n.falling+=e,n.middle.y<-1?(this.take(r),t(r)):(n.calm>lE||n.falling>uE)&&this.rest(n)}}},wE=1.75,TE=1.3468,EE=[{x:1.8,z:-2.01,y:TE,full:3},{x:1.8,z:-2.206,y:TE,full:3},{x:1.8,z:-2.402,y:TE,full:2},{x:1.95,z:-1.02,y:.9425,full:4}],eD=20,tD={surface:.045,water:.1,floor:.32,side:tw.radius+.02},nD=.3,rD=2.5,iD=new K(.42,.9355,-3.7),aD=new K(0,-.175,-.4),oD=new K(-.175,-.155,-.4),sD=(()=>{let e=new K(.42,.8,.2).normalize(),t=new K(-.4,.1,.9);return t.addScaledVector(e,-t.dot(e)).normalize(),new G().setFromRotationMatrix(new J().makeBasis(e,t,new K().crossVectors(e,t)))})();function cD(e,t){let n=new Z(new Sl(...e));return n.position.copy(t),n.updateMatrixWorld(),n}var lD=class{constructor({scene:e,camera:t,model:n,ovenParts:r,solids:i,player:a,ambience:o,rightHandBusy:s,handTaken:c}){Object.assign(this,{camera:t,solids:i,ambience:o,rightHandBusy:s,handTaken:c}),this.steam=new uT(e),this.oven=new sT(e,r,o,this.steam),this.knife=new Cw(e,t,n,o);let l=EE.reduce((e,{full:t})=>e+t,0);this.batch=new fw(e,n,l+eD),this.spare=[...this.batch.loaves],this.tumble=new CE({solids:i,player:a,ambience:o,loaves:this.batch.loaves}),this.columns=EE.map(e=>({...e,loaves:[],box:cD([.19,1,.19],new K(e.x,e.y,e.z))})),this.columns.forEach(e=>this.stock(e)),this.hand=null,this.aside=0,this.onBoard=null,this.aim=new W,this.cutting=!1,this.caster=new mh,this.boxes={board:cD([.4,.06,.4],new K(.4,.935,-3.7)),oven:cD([.51,.37,.43],new K(.304,1.1,-2.36)),loaf:new Z(new Sl(.19,tw.height,.19))},this.frustum=new bc,this.shape=new Z(new wl(tw.radius*.8,tw.radius,tw.height,32))}stock(e){for(;e.loaves.length<e.full&&this.spare.length;){let t=this.spare.pop();t.renew(),e.loaves.push(t);let n=e.loaves.length-1,r=()=>(Math.random()-.5)*.008;t.lay(e.x+r(),e.y+n*tw.spacing,e.z+r(),Math.random()*Math.PI*2),t.settle()}this.arrange(e)}arrange(e){e.loaves.forEach((t,n)=>{t.below=1,t.above=+(n<e.loaves.length-1),t.support=n?null:e.y});let t=Math.max(e.loaves.length*tw.spacing,.03);e.box.scale.y=t,e.box.position.y=e.y+t/2,e.box.updateMatrixWorld()}restockUnseen(){let e=this.columns.filter(({loaves:e})=>!e.length);if(!(!e.length||this.spare.length<5)){this.frustum.setFromProjectionMatrix(new J().multiplyMatrices(this.camera.projectionMatrix,this.camera.matrixWorldInverse));for(let t of e)this.frustum.intersectsSphere(new to(new K(t.x,t.y+.08,t.z),.25))||this.stock(t)}}hold(e){this.tumble.take(e),this.hand=e,Object.assign(e,{support:null,route:null,above:0,below:0,gapeGoal:e.slit>=1?.44:0}),this.ambience.pat(e.position,.6)}letGo(e=1){let t=this.hand;return this.hand=null,t.stiffness=11,e&&this.ambience.pat(t.goal.position,e),t}columnTarget(e){return!this.hand&&!this.handTaken()&&e.loaves.length?{loaf:e.loaves.at(-1),act:()=>{this.hold(e.loaves.pop()),this.arrange(e)}}:this.hand?.raw&&e.loaves.length<6?{loaf:e.loaves.at(-1),act:()=>{let t=this.letGo();e.loaves.push(t),t.lay(e.x,e.y+(e.loaves.length-1)*tw.spacing,e.z,Math.random()*6),this.arrange(e)}}:null}boardTarget(){let e=this.onBoard;return e?this.knife.held&&e.slit<1?{loaf:e,press:e=>{this.aim.copy(e),this.cutting=!0}}:this.hand||this.handTaken()?null:{loaf:e,act:()=>{this.onBoard=null,this.hold(e)}}:this.hand&&{act:()=>{this.onBoard=this.letGo(),this.onBoard.lay(iD.x,iD.y,iD.z),Object.assign(this.onBoard,{below:1,gapeGoal:this.onBoard.slit>=1?.34:0})}}}ovenTarget(e){let{oven:t}=this,n={door:!0,act:()=>t.toggle()};if(!t.open)return n;let r=t.slots.find(t=>t.loaf&&this.hit(this.loafBox((e=>new K(tT,Ew+tw.height/2,e.z))(t)),e));if(this.hand){let r=this.hit(this.boxes.oven,e)?.point,i=r&&t.freeSlot(r);return i?{door:!1,act:()=>t.place(this.letGo(),i)}:n}return r&&!t.fresh&&!this.handTaken()?{loaf:r.loaf,act:()=>{let{loaf:e}=r;t.remove(e),this.hold(e)}}:n}loafBox(e){return this.boxes.loaf.position.copy(e),this.boxes.loaf.updateMatrixWorld(),this.boxes.loaf}hit(e,t){return this.caster.ray.copy(t),this.caster.intersectObject(e)[0]}fit(e){return this.shape.quaternion.copy(e.quaternion),this.shape.position.set(0,tw.height/2,0).applyQuaternion(e.quaternion).add(e.position),this.shape.updateMatrixWorld(),this.shape}loafOn(e,t=this.batch.loaves){this.caster.ray.copy(e);let n=null;for(let e of t){if(e.carried||e.inOven)continue;let t=this.caster.intersectObject(this.fit(e))[0];t&&!(n?.distance<=t.distance)&&(n={loaf:e,distance:t.distance,point:t.point})}return n}strayUnder(e){if(this.hand||this.handTaken()||!this.solids.ready)return null;let t=this.loafOn(e,this.tumble.lying);return!t||t.distance>rD||this.solids.hit(e,t.distance-.03)?null:{loaf:t.loaf,distance:t.distance,act:()=>this.hold(t.loaf)}}dropUnder(e){if(!this.hand||!this.solids.ready)return null;let t=this.solids.hit(e,rD),n=this.loafOn(e),r=this.tumble.spitOn(e,t?.distance??rD);if(r&&!(n?.distance<r.distance))return this.tossing(r.distance,e.at(r.distance-tD.side,new K),.3);let i=n&&n.distance<(t?.distance??rD);if(!i&&!t)return null;let{distance:a,point:o}=i?n:t,s=o.clone();return i?s.y=n.loaf.position.y+tw.height:Math.abs(t.normal.y)<.7&&s.addScaledVector(t.normal,(t.normal.dot(e.direction)>0?-1:1)*tD.side),s.y+=this.tumble.overWater(s)?tD.water:s.y<nD?tD.floor:tD.surface,this.tossing(a,s,o.y<nD?2.5:.3)}tossing(e,t,n){return{distance:e,drops:!0,act:()=>this.tumble.drop(this.letGo(0),t,n)}}knifeTarget(){return{knife:!0,act:()=>{this.knife.toggle()}}}under(e){let t=[...this.columns.map(e=>[e.box,()=>this.columnTarget(e)]),[this.boxes.board,()=>this.boardTarget()],[this.boxes.oven,()=>this.ovenTarget(e)],[this.oven.doorBox,()=>this.ovenTarget(e)],[this.knife.box,()=>this.knifeTarget()]];this.onBoard&&t.push([this.loafBox(new K(iD.x,iD.y+tw.height/2,iD.z)),()=>this.boardTarget()]);let n=null;for(let[r,i]of t){let t=this.hit(r,e);if(!t||t.distance>wE||n&&n.distance<=t.distance)continue;let a=i();a&&(n={...a,distance:t.distance})}let r=this.strayUnder(e);return r&&!(n?.distance<=r.distance)&&(n=r),(n??=this.dropUnder(e))&&(n.over=this.pointedAt(n,e)),n}pointedAt({loaf:e,knife:t,door:n},r){return e?u9(this.fit(e),r):t?u9(this.knife.mesh,r):!!(n&&this.hit(this.oven.doorBox,r))}handOver(){let e=this.letGo();return e.goal.quaternion.setFromEuler(new mr(Math.PI/2,0,0)),{thing:e,gone:()=>this.discard(e)}}discard(e){e.lay(0,-5,0),e.settle(),this.spare.push(e)}release(){this.cutting=!1}update(e,t,n){for(let e of this.batch.loaves)e.inviting=n?.loaf===e&&n.over,e.carried=e===this.hand;this.oven.inviting=!!(n?.door&&n.over),this.knife.inviting=!!(n?.knife&&n.over),this.oven.update(e,t);let r=this.cutting&&this.onBoard;if(r){this.caster.setFromCamera(this.aim,this.camera);let n=this.hit(this.loafBox(new K(iD.x,iD.y+tw.height/2,iD.z)),this.caster.ray.clone()),i=this.knife.update(e,t,n&&r.slit<1?r:null);r.goal.position.z=iD.z+(i?Math.sin(this.knife.phase)*.0022:0),r.slit>=1?(this.cutting=!1,r.gapeGoal=.34):r.gapeGoal=r.slit*.1}else this.knife.update(e,t,null);if(this.hand){let{goal:n}=this.hand;this.aside=U.lerp(this.aside,+!!this.rightHandBusy(),1-Math.exp(-9*e)),n.position.lerpVectors(aD,oD,this.aside),n.position.x*=Math.min(1,this.camera.aspect*.8),n.position.y+=Math.sin(t*1.4+1)*.002,n.position.applyMatrix4(this.camera.matrixWorld),n.quaternion.copy(sD).premultiply(this.camera.quaternion);let r=this.hand.position.distanceTo(n.position);this.hand.stiffness=U.lerp(this.hand.stiffness,r<.05?26:12,1-Math.exp(-6*e))}for(let t of this.batch.loaves)if(t.heat>.05&&!this.oven.loaves.includes(t)&&Math.random()<e*7*t.heat){let e=new K((Math.random()-.5)*.12,.03,(Math.random()-.5)*.12).applyQuaternion(t.quaternion).add(t.position);this.steam.release(e,U.smoothstep(t.toast,1.6,2.6)*.8,.02)}this.tumble.update(e,e=>this.discard(e)),this.batch.update(e),this.steam.update(e,t),this.restockUnseen()}},uD=class{constructor(){this.camera=new pm,this.target=new nr(1,1,{type:_,generateMipmaps:!0,minFilter:l,samples:0}),T8.mirror.value=this.target.texture,this.eye=new K,this.aim=new K}resize(e,t){this.target.setSize(Math.ceil(e/3),Math.ceil(t/3))}render(e,t,n,r){let{camera:i,eye:a,aim:o}=this;n.updateMatrixWorld(),a.setFromMatrixPosition(n.matrixWorld),o.set(0,0,-1).transformDirection(n.matrixWorld),i.position.set(a.x,-a.y,a.z),i.up.set(0,1,0).transformDirection(n.matrixWorld),i.up.y*=-1,i.up.negate(),i.lookAt(a.x+o.x,-a.y-o.y,a.z+o.z),i.projectionMatrix.copy(n.projectionMatrix),i.projectionMatrixInverse.copy(n.projectionMatrixInverse),i.updateMatrixWorld(),T8.mirrorMatrix.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(i.projectionMatrix).multiply(i.matrixWorldInverse);let s=r.filter(e=>e.visible);s.forEach(e=>e.visible=!1),e.setRenderTarget(this.target),e.render(t,i),e.setRenderTarget(null),s.forEach(e=>e.visible=!0)}},dD={neon:{value:0},deskLamp:{value:0}},fD=/vec3 baked = [^;]+;/;function pD(e,t,n,r){let i=e.onBeforeCompile,a=e.customProgramCacheKey;e.onBeforeCompile=(a,o)=>{i.call(e,a,o),a.uniforms[t]=n,a.fragmentShader=a.fragmentShader.replace(`#include <common>`,`#include <common>
uniform float ${t};`).replace(fD,e=>`${e}
${r}`)},e.customProgramCacheKey=()=>`${a.call(e)}-${t}`}var mD=e=>pD(e,`neonOff`,dD.neon,`
  float besideNeon = length( max( abs( vWorld - vec3( 4.56, 1.86, - 2.12 ) ) - vec3( 0.05, 0.12, 0.88 ), 0.0 ) );
  baked.r = mix( baked.r, min( baked.r, baked.g * 1.32 ), neonOff * ( 1.0 - smoothstep( 0.25, 0.75, besideNeon ) ) );`),hD=e=>pD(e,`deskLampOff`,dD.deskLamp,`
  vec3 fromLamp = vWorld - vec3( - 1.73, 1.13, - 4.21 );
  vec3 lampRay = normalize( fromLamp );
  float inCone = smoothstep( 0.61, 0.80, dot( lampRay, normalize( vec3( - 0.25, - 1.0, - 0.10 ) ) ) );
  float facingLamp = max( dot( - lampRay, normalize( cross( dFdx( vWorld ), dFdy( vWorld ) ) ) ), 0.0 );
  vec3 thrown = vec3( 0.177, 0.127, 0.074 ) * inCone * facingLamp / max( dot( fromLamp, fromLamp ), 0.02 );
  baked -= min( thrown, baked * 0.8 ) * deskLampOff;`),gD=3,_D=9.81,vD={x:.045,y:1.564,z:[-3.56,-3.73,-3.9],radius:[.05,.042,.05],length:.3},yD=2,bD=(e,t,n=0)=>{let r=new Z(new Sl(...t));return r.position.set(...e),r.rotation.z=n,r.updateMatrixWorld(),r},xD=e=>e>.9?1:e<.08||e>.16&&e<.4||e>.52&&e<.62?.04:.75,SD=e=>Math.min(1,e*6),CD=class{constructor({scene:e,shop:t,backroom:n,solids:r,ambience:i}){Object.assign(this,{solids:r,ambience:i}),this.caster=new mh;let a=new Map;for(let e of[t,n])e.traverse(e=>e.isMesh&&a.set(e.material.name,e.material));let o=(e,t,n,{rise:r=SD,sound:i,dark:o})=>{let s=a.get(e);return s.setValues({map:null,...t}),{material:s,target:n,rise:r,sound:i,dark:o,full:s.emissiveIntensity,on:!0,since:1/0}},s=e=>i.button(e);this.tv=o(`tv_screen`,{color:328966,roughness:.18,metalness:0},bD([4.485,2.13,-4.66],[.05,.58,1]),{sound:s}),this.devices=[this.tv,o(`neon`,{color:0xc9a9a2,roughness:.25,metalness:0},bD([4.555,1.86,-2.12],[.05,.26,1.78]),{dark:dD.neon,rise:xD,sound:(e,t)=>i.neon(e,t)}),o(`register_screen`,{color:328966,roughness:.2,metalness:0},bD([1.715,1.145,-4.36],[.05,.26,.38],-.42),{sound:s}),o(`br_bulb`,{color:0xe8e2d6,roughness:.3,metalness:0},bD([-1.71,1.18,-4.18],[.2,.17,.2]),{dark:dD.deskLamp,sound:s})],this.ladles=this.unhook(e,t)}unhook(e,t){let n=[];return t.traverse(e=>e.isMesh&&e.material.name===`chrome`&&e.geometry.getAttribute(`baked`)&&n.push(e)),vD.z.map((t,r)=>{let i=new si;i.position.set(vD.x,vD.y,t);let a=e=>e.x>.02&&e.x<.19&&e.y>1.18&&e.y<1.6&&Math.abs(e.z-t)<.07;for(let e of n){let t=l7(e,(e,t,n)=>a(e)&&a(t)&&a(n));t&&(t.position.sub(i.position),i.add(t))}let o=new Z(new Sl(.13,.36,.09).translate(.05,-.17,0));return o.visible=!1,i.add(o),e.add(i),{hook:i,target:o,radius:vD.radius[r],angle:0,speed:0}})}switch(e){e.on=!e.on,e.since=0,e.sound(e.target.position,e.on)}nudge(e,t){e.speed+=t*yD*(.85+Math.random()*.3),this.ambience.clink(e.hook.position,.35)}under(e){this.caster.ray.copy(e);let t=[];for(let e of this.devices){let n=this.caster.intersectObject(e.target)[0];n&&t.push({distance:n.distance,act:()=>this.switch(e)})}for(let e of this.ladles){let n=this.caster.intersectObject(e.target)[0];n&&t.push({distance:n.distance,act:()=>this.nudge(e,n.point.z>e.hook.position.z?1:-1)})}let n=t.sort((e,t)=>e.distance-t.distance)[0];return!n||n.distance>gD||!this.solids.ready||this.solids.hit(e,n.distance-.03)?null:n}swing(e){let t=Math.max(1,Math.ceil(e/.006));for(let n=0;n<t;n++){for(let n of this.ladles)n.speed+=(-(_D/vD.length)*Math.sin(n.angle)-n.speed*.55)*(e/t),n.angle+=n.speed*(e/t);for(let e=0;e<this.ladles.length-1;e++)this.knock(this.ladles[e],this.ladles[e+1])}for(let{hook:e,angle:t}of this.ladles)e.rotation.x=t}knock(e,t){let n=e.hook.position.z-t.hook.position.z-e.radius-t.radius,r=e.angle-t.angle-n/vD.length;if(r<=0)return;e.angle-=r/2,t.angle+=r/2;let i=e.speed-t.speed;i<=0||(e.speed-=i*.92,t.speed+=i*.92,i>.12&&this.ambience.clink(e.hook.position,Math.min(.9,i*.5)))}update(e){for(let t of this.devices){t.since+=e;let n=t.on?t.rise(t.since):Math.max(0,1-t.since*14);t.material.emissiveIntensity=t.full*n,t.dark&&(t.dark.value=1-n)}this.swing(e)}},wD=1.66,TD=.2,ED=1.55,eO=2.7,tO=.72,nO=.0021,rO={KeyW:[0,1],ArrowUp:[0,1],KeyS:[0,-1],ArrowDown:[0,-1],KeyA:[-1,0],ArrowLeft:[-1,0],KeyD:[1,0],ArrowRight:[1,0]},iO=class{constructor(e,t,n){this.camera=e,this.colliders=t.map(([e,t,n,r])=>({x0:e,x1:n,z0:-r,z1:-t})),this.onStep=n,this.position=new W(3.72,-.95),this.velocity=new W,this.yaw=.42,this.pitch=-.06,this.travelled=0,this.pressed=new Set,this.stick=new W,this.barriers=[],e.rotation.order=`YXZ`,addEventListener(`keydown`,e=>{e.metaKey||e.ctrlKey||(this.pressed.add(e.code),e.code in rO&&e.preventDefault())}),addEventListener(`keyup`,e=>this.pressed.delete(e.code)),addEventListener(`blur`,()=>this.pressed.clear())}look(e,t){this.yaw-=e*nO,this.pitch=U.clamp(this.pitch-t*nO,-1.45,1.45)}update(e){let t=this.stick.x,n=this.stick.y;for(let e of this.pressed){let r=rO[e];r&&(t+=r[0],n+=r[1])}let r=this.pressed.has(`ShiftLeft`)||this.pressed.has(`ShiftRight`),i=(r?eO:ED)/Math.max(1,Math.hypot(t,n)),a=Math.sin(this.yaw),o=Math.cos(this.yaw),s=1-Math.exp(-11*e);this.velocity.x+=((t*o-n*a)*i-this.velocity.x)*s,this.velocity.y+=((-t*a-n*o)*i-this.velocity.y)*s;let c=this.position.clone(),l=Math.ceil(this.velocity.length()*e/.05)||1;for(let t=0;t<l;t++)this.position.addScaledVector(this.velocity,e/l),this.pushOut();for(let e=0;e<3;e++)this.avoidBarriers(),this.pushOut();let u=this.position.distanceTo(c),d=Math.floor(this.travelled/tO);this.travelled+=u,Math.floor(this.travelled/tO)!==d&&this.onStep(r);let f=Math.min(u/Math.max(e,1e-4)/ED,1);this.pace=U.lerp(this.pace??0,f,1-Math.exp(-8*e));let p=this.travelled/tO*Math.PI,m=Math.abs(Math.sin(p))*.018*this.pace,h=Math.cos(p)*.008*this.pace;this.camera.position.set(this.position.x+o*h,wD+m,this.position.y-a*h),this.camera.rotation.set(this.pitch,this.yaw,0)}avoidBarriers(){let{position:e}=this;for(let{x:t,z:n,dx:r,dz:i,length:a,thickness:o}of this.barriers){let s=U.clamp((e.x-t)*r+(e.y-n)*i,0,a),c=e.x-(t+r*s),l=e.y-(n+i*s),u=Math.hypot(c,l),d=TD+o;if(u>=d)continue;let f=(d-u)/(u||1);e.x+=u?c*f:-i*d,e.y+=u?l*f:r*d}}pushOut(){let{position:e}=this;for(let{x0:t,x1:n,z0:r,z1:i}of this.colliders){if(e.x>t&&e.x<n&&e.y>r&&e.y<i){let[a,o]=[[t-TD-e.x,0],[n+TD-e.x,0],[0,r-TD-e.y],[0,i+TD-e.y]].reduce((e,t)=>Math.hypot(...e)<Math.hypot(...t)?e:t);e.x+=a,e.y+=o;continue}let a=e.x-U.clamp(e.x,t,n),o=e.y-U.clamp(e.y,r,i),s=Math.hypot(a,o);s<TD&&s>0&&(e.x+=a/s*(TD-s),e.y+=o/s*(TD-s))}}},aO=9.81,oO=3,sO=.74,cO=.012,lO=.003,uO=.05,dO=36,fO=144,pO=.0035,mO={start:.05,least:.9,friction:.22,off:1.15},hO=new K(0,1,0),gO=e=>cb(e).toArray().map(e=>e*.62),_O=()=>new G().setFromAxisAngle(hO,Math.random()*Math.PI*2),vO=(e,t)=>{let n=e.clone().add(new K((Math.random()-.5)*t,0,(Math.random()-.5)*t)).normalize();return Math.random()<.45&&n.negate(),new G().setFromUnitVectors(hO,n).multiply(_O())},yO=class{constructor({flakes:e,surfaces:t,solids:n,kitchen:r,sink:i,pools:a,ambience:o}){Object.assign(this,{flakes:e,surfaces:t,solids:n,kitchen:r,sink:i,pools:a,ambience:o}),this.falling=[],this.wet=[],this.inBread=[],this.heaps=new Map,this.at=new K,this.turn=new G}grab(e,t){let n=this.flakes.gather(e,.072,72,t);for(let e of n)e.heap&&this.heaps.set(e.heap,Math.max(0,this.heaps.get(e.heap)-lO)),e.heap=null;return this.wet=this.wet.filter(({piece:e})=>!e.held),this.inBread=this.inBread.filter(({piece:e})=>!e.held),this.countFillings(),n}countFillings(){for(let e of this.kitchen.batch.loaves)e.filled=this.inBread.filter(t=>t.loaf===e).length/dO}hasRoom(e){return e.slit>=1&&e.filled*dO+36<fO}release(e){let t=!1;for(let n of e){if(n.gone)continue;this.flakes.show(n,!1),this.flakes.slacken(n);let{x:e,y:r,z:i}=n.position,a=this.surfaces.find(({axis:t})=>e>fS.x0&&e<fS.x1&&Math.abs(i-t.z)<fS.halfDepth&&r>fS.y);if(a){this.flakes.returnTo(n,a);continue}let o=this.landing(e+(Math.random()-.5)*.07,r,i+(Math.random()-.5)*.07);if(!o){this.flakes.vanish(n);continue}n.held=!1,n.resting=!0;let s=Math.sqrt(2*Math.max(.01,r-o.point.y)/aO);this.falling.push({piece:n,landing:o,speed:Math.random()*.15,delay:Math.random()*.07,sounds:!t,settle:0,drift:new W(o.point.x-e,o.point.z-i).divideScalar(s),axis:new K().randomDirection(),spin:2+Math.random()*7}),t=!0}}landing(e,t,n){let r=this.breadUnder(e,t,n);if(r)return{point:new K(e,this.topOf(r,e,n)+pO,n),normal:hO,loaf:r};let{centre:i,half:a}=hT,o=(e,t,n)=>U.clamp(e,t-n+.03,t+n-.03);if(t>i.y&&Math.abs(e-i.x)<a.x&&Math.abs(n-i.z)<a.z)return this.onTop({point:new K(o(e,i.x,a.x),i.y-a.y,o(n,i.z,a.z)),normal:hO,basin:!0});let s=t,c=null;for(let t=0;t<14;t++){let t=this.solids.under(e,s,n,oO);if(!t)break;c=t;let r=this.pools.find(r=>this.swims(r,e,n)&&r.level()>t.point.y-.004);if(r)return{point:new K(e,r.level(),n),normal:hO,pool:r};if(t.normal.y>sO)break;let i=Math.hypot(t.normal.x,t.normal.z);e+=t.normal.x/i*.016,n+=t.normal.z/i*.016,s=t.point.y+.012}return c&&this.onTop(c)}topOf({position:e,quaternion:t,gape:n},r,i){let a=new K(r-e.x,0,i-e.z).applyQuaternion(t.clone().invert());return e.y+this.kitchen.batch.domeAt(Math.hypot(a.x,a.z))+iw(a.x,n).lift}breadUnder(e,t,n){let{loaves:r}=this.kitchen.batch,i=r.filter(({position:r,quaternion:i,carried:a})=>!a&&hO.clone().applyQuaternion(i).y>.9&&r.y<t&&Math.hypot(r.x-e,r.z-n)<tw.radius).sort((e,t)=>t.position.y-e.position.y)[0];if(!i)return null;let a=t-this.topOf(i,e,n);return a>0&&this.solids.under(e,t,n,a)?null:i}slideOff(e,t){let{piece:n,landing:{loaf:r}}=e,{position:i}=r;if(!e.slide){let t=new W(this.at.x-i.x,this.at.z-i.z),n=t.length();n<.012&&t.set(Math.random()-.5,Math.random()-.5),e.slide={out:t.normalize(),far:n,speed:mO.start,from:i.clone(),yaw:_O()},e.sounds&&this.ambience.splat(this.at,!1)}let{slide:a}=e,{out:o}=a,s=e=>this.topOf(r,i.x+o.x*e,i.z+o.y*e),c=Math.atan2(s(a.far-.004)-s(a.far+.004),.008),l=r.carried||a.from.distanceTo(i)>.01;if(!l&&a.far<tw.radius*.97&&c<mO.off){a.speed+=Math.max(mO.least,aO*(Math.sin(c)-mO.friction*Math.cos(c)))*t,a.far+=a.speed*Math.cos(c)*t;let e=new K(o.x*Math.sin(c),Math.cos(c),o.y*Math.sin(c));return this.at.set(i.x+o.x*a.far,s(a.far),i.z+o.y*a.far).addScaledVector(e,pO),this.turn.setFromUnitVectors(hO,e).multiply(a.yaw),this.flakes.place(n,this.at.lerpVectors(n.position,this.at,1-Math.exp(-40*t)),n.quaternion.clone().slerp(this.turn,1-Math.exp(-18*t))),!0}let{x:u,y:d,z:f}=this.at,p=l?0:tw.radius-a.far+.016+Math.random()*.045,m=this.landing(u+o.x*p,d,f+o.y*p);if(!m)return this.flakes.vanish(n),!1;let h=Math.sqrt(2*Math.max(.01,d-m.point.y)/aO);return e.drift.set(m.point.x-u,m.point.z-f).divideScalar(h),Object.assign(e,{landing:m,slide:null,speed:0,sounds:!1}),!0}swims({middle:e,half:t,square:n},r,i){let[a,o]=[Math.abs(r-e.x)/t.x,Math.abs(i-e.y)/t.y];return n?Math.max(a,o)<1:Math.hypot(a,o)<1.15}onTop(e){let{point:t,normal:n}=e,r=[t.x,t.y*.2,t.z].map(e=>Math.round(e/cO)).join(),i=Math.min(this.heaps.get(r)??0,uO);return this.heaps.set(r,i+lO),{...e,heap:r,ground:t.y,point:t.clone().addScaledVector(n,.003+i)}}stuff(e,t){let n=Math.round(t.filled*dO);e.filter(({gone:e})=>!e).forEach((e,r)=>{let i=(n+r)/fO,a=tw.hinge+.01+.058*Math.sqrt(Math.random()),o=Math.sqrt(Math.max(4e-4,.098**2-a**2))*.88,s=new K(a,.1+i*3.1%.86,(Math.random()*2-1)*o);Object.assign(e,{held:!1,resting:!0}),this.flakes.slacken(e),this.flakes.show(e,!1),this.inBread.push({piece:e,loaf:t,spot:s,turn:vO(hO,.5),blend:-r*.015,start:e.position.clone(),startTurn:e.quaternion.clone()})}),this.countFillings(),this.ambience.splat(t.position,!1)}update(e,t){this.falling=this.falling.filter(t=>!t.piece.gone&&!t.piece.held&&this.fall(t,e)),this.wet=this.wet.filter(n=>!n.piece.gone&&this.drift(n,e,t)),this.follow(e)}fall(e,t){let{piece:n,landing:r}=e;if((e.delay-=t)>0)return!0;if(this.at.copy(n.position),this.at.y>r.point.y&&!e.settle)return e.speed+=aO*t,this.at.y=Math.max(r.point.y,this.at.y-e.speed*t),this.at.x+=e.drift.x*t,this.at.z+=e.drift.y*t,this.turn.setFromAxisAngle(e.axis,e.spin*t).multiply(n.quaternion),this.flakes.place(n,this.at,this.turn),!0;if(r.loaf)return this.slideOff(e,t);e.settle||(e.end=vO(r.normal,r.pool?.15:.45),r.ground!==void 0&&this.flakes.cast(n,r.point,e.end,r.ground,r.normal),r.pool&&r.pool.poke(r.point),e.sounds&&this.ambience.splat(r.point,r.pool&&!r.pool.hot),e.sounds&&r.pool?.hot&&this.ambience.sizzle(r.point),this.flakes.relight(n,gO(r.point.clone().addScaledVector(hO,.03)),r.basin?.7:.9)),e.settle+=t;let i=1-Math.exp(-24*t);if(this.flakes.place(n,this.at.lerp(r.point,i),this.turn.copy(n.quaternion).slerp(e.end,i)),e.settle<.3)return!0;n.heap=r.heap;let a=r.pool??this.pools.find(e=>this.swims(e,r.point.x,r.point.z)&&Math.abs(r.point.y-.77)<.08);return(a||r.basin)&&this.wet.push({piece:n,pool:a,basin:r.basin,floor:r.pool?-1/0:r.point.y,ground:r.ground,phase:Math.random()*6}),!1}drift({piece:e,pool:t,basin:n,floor:r,ground:i,phase:a},o,s){if(this.at.copy(e.position),n){if(!this.sink.stream.landing)return!0;let{x:t,y:n}=this.sink.drain,[r,c]=[t-this.at.x,n-this.at.z],l=Math.hypot(r,c);return l<.016+a*.004||(this.at.x+=r/l*o*.035,this.at.z+=c/l*o*.035,this.flakes.place(e,this.at,this.turn.setFromAxisAngle(hO,Math.sin(s*7+a)*o*1.5).multiply(e.quaternion)),this.flakes.cast(e,e.position,e.quaternion,i)),!0}let c=t.whirl(),[l,u]=[this.at.x-t.middle.x,this.at.z-t.middle.y];if(c>.02){let n=c*o*6,r=Math.exp(-c*o*1.5);if([l,u]=[(l*Math.cos(n)-u*Math.sin(n))*r,(l*Math.sin(n)+u*Math.cos(n))*r],t.swallows&&Math.hypot(l,u)<.022&&c>.3)return this.flakes.vanish(e),!1}let d=t.level(),f=Math.max(r,d+.0012+Math.sin(s*2.1+a)*6e-4);return f===this.at.y&&c<=.02||(this.flakes.lift(e),this.at.set(t.middle.x+l,f,t.middle.y+u),this.flakes.place(e,this.at,this.turn.setFromAxisAngle(hO,(c*6+.05)*o).multiply(e.quaternion))),!0}follow(e){let t=!1;for(let n of this.inBread){let{piece:r,loaf:i,spot:a,turn:o}=n;if(r.gone||i.position.y<-1){r.gone||this.flakes.vanish(r),t=!0;continue}if(n.blend>=1&&n.gape===i.gape&&n.carried===i.carried&&n.last?.equals(i.position))continue;let{lift:s,slope:c}=iw(a.x,i.gape);if(this.at.set(a.x,tw.equator+.0025+s*a.y*.92,a.z),this.turn.setFromAxisAngle(new K(0,0,1),Math.atan(c*a.y)).multiply(o),this.at.applyQuaternion(i.quaternion).add(i.position),this.turn.premultiply(i.quaternion),n.blend<1){n.blend=Math.min(1,n.blend+e*4.5);let t=U.smoothstep(n.blend,0,1);this.at.lerpVectors(n.start,this.at,t),this.turn.slerpQuaternions(n.startTurn,this.turn.clone(),t)}if(this.flakes.place(r,this.at,this.turn),this.flakes.show(r,i.carried),n.blend>=1&&(!n.last||n.last.distanceTo(i.position)>.002)){let e=U.smoothstep(Math.hypot(a.x,a.z),.05,.092);this.flakes.relight(r,gO(this.at),.4+.5*e)}Object.assign(n,{gape:i.gape,carried:i.carried,last:i.position.clone()})}t&&(this.inBread=this.inBread.filter(({piece:e})=>!e.gone),this.countFillings())}},bO=1.75,xO=new K(.36,.905,-2.06),SO=.1,CO=.315,wO=new K(.2,-.15,-.42),TO=1.4,EO=16,ek=.062,tk={radius:.04,behind:.0062,lean:.17},nk=.001,rk=[...Array.from({length:36},(e,t)=>new K(Math.cos(t/36*Math.PI*2)*.0505,Math.sin(t/36*Math.PI*2)*.0505,-.001)),...Array.from({length:17},(e,t)=>t/16*Math.PI).map(e=>new K(Math.cos(e)*.057,-Math.sin(e)*.057,.001)),...[-.08,-.12,-.16,-.2,-.24].flatMap(e=>[-.02,.02].map(t=>new K(t,e,.028)))],ik={most:3,apart:.28,starved:.2,shortest:.055,longest:.08,clearOfNeck:[.016,.027,.038]},ak=class{constructor({scene:e,camera:t,model:n,surfaces:r,flakes:i,ambience:a,environment:o}){Object.assign(this,{scene:e,camera:t,surfaces:r,flakes:i,ambience:a}),this.tool=n.getObjectByName(`slicer`),this.dock=n.getObjectByName(`dock`),this.dock.position.copy(xO),this.dock.rotation.y=Math.PI/2,this.materials=[],n.traverse(e=>{if(!e.isMesh)return;e.frustumCulled=!1,e.material=e.material.clone(),e.material.envMap=o;let t=this.tool.getObjectById(e.id)!==void 0;e.material.envMapIntensity=t?.9:.5,t||Object.assign(e.material,{metalness:.3,roughness:.75}).color.multiplyScalar(.35),this.materials.push({material:e.material,inTool:t})}),this.carried=S5(this.materials.filter(({inTool:e})=>e).map(({material:e})=>e)),e.add(this.dock,this.tool),this.rest={position:xO.clone().add(new K(0,CO,0)),quaternion:new G().setFromEuler(new mr(0,Math.PI/2,0))},this.tool.position.copy(this.rest.position),this.tool.quaternion.copy(this.rest.quaternion),this.target=function(e,t){let n=new Z(new Sl(...e));return n.position.copy(t),n.updateMatrixWorld(),n}([.24,.42,.24],xO.clone().add(new K(0,.2,0))),this.addShadow(),this.held=!1,this.pressing=!1,this.aim=new W,this.caster=new mh,this.volume=0,this.allowance=0,this.strips=[],this.sinceStrip=0,this.goal={position:new K,quaternion:new G},this.basis=new J,this.glow=0}addShadow(){let e=document.createElement(`canvas`);e.width=e.height=64;let t=e.getContext(`2d`),n=t.createRadialGradient(32,32,4,32,32,32);n.addColorStop(0,`rgba(0,0,0,0.75)`),n.addColorStop(.55,`rgba(0,0,0,0.42)`),n.addColorStop(1,`rgba(0,0,0,0)`),t.fillStyle=n,t.fillRect(0,0,64,64);let r=new Z(new nf(.17,.24).rotateX(-Math.PI/2),new ts({map:new vl(e),transparent:!0,depthWrite:!1}));r.position.copy(xO).add(new K(0,.0015,0)),this.scene.add(r)}castFrom(e){return this.camera.updateMatrixWorld(),this.caster.setFromCamera(e,this.camera),this.caster.ray}under(e){this.caster.ray.copy(e);let t=this.caster.intersectObject(this.target)[0],n=this.meatOn(e);return t&&t.distance<bO&&!(n&&n.distance<t.distance)?{holder:!0,over:u9(this.held?this.dock:this.tool,e),distance:t.distance,act:()=>this.toggle()}:this.held&&n?{distance:n.distance,press:e=>this.press(e)}:null}meatOn(e){let t=null;for(let n of this.surfaces){let r=n.intersect(e,bO);r&&(!t||r.distance<t.distance)&&(t={...r,surface:n})}return t}toggle(){this.held=!this.held,this.held&&this.onTake?.(),this.pressing=!1,this.ambience.clack()}press(e){this.aim.copy(e),this.pressing=this.held}release(){this.pressing=!1,this.surfaces.forEach(e=>e.release())}update(e,t,n){this.surfaces.forEach(e=>e.uniforms.cutTime.value=t);let r=this.pressing?this.meatOn(this.castFrom(this.aim)):null,i=0,a=!1;if(r){this.lay(r,t);let e=this.tool.position.distanceTo(this.goal.position)<.035;a=e,e||this.breakOff(()=>!0)}else this.held?this.carry(t):(this.goal.position.copy(this.rest.position),this.goal.quaternion.copy(this.rest.quaternion));this.carried.value=!a&&(this.held||this.tool.position.distanceTo(this.rest.position)>SO)?1:0;let o=1-Math.exp(-(r?17:this.held?15:9)*e);if(this.tool.position.lerp(this.goal.position,o),this.tool.quaternion.slerp(this.goal.quaternion,o),this.pressing&&this.tool.position.addScaledVector(new K(Math.sin(t*190),Math.sin(t*233),Math.sin(t*271)),a?35e-5:15e-5),a){let{normal:n}=this.contactFrame;n.set(0,0,1).applyQuaternion(this.tool.quaternion),this.tool.position.addScaledVector(n,this.sunkBy(r.surface,this.tool)),i=this.cut(r,e,t)}r||this.breakOff(()=>!0),this.ambience.motor(this.pressing,i),this.flakes.update(e);let s=!!(n?.holder&&n.over);this.glow=U.lerp(this.glow,+!!s,1-Math.exp(-10*e));for(let{material:e,inTool:t}of this.materials)e.emissive.set(0xffc27a),e.emissiveIntensity=t===!this.held?this.glow*.16:0}carry(e){let{camera:t,goal:n}=this;n.position.copy(wO),n.position.x*=Math.min(1,t.aspect*.85),n.position.y+=Math.sin(e*1.4)*.002,n.position.applyMatrix4(t.matrixWorld),n.quaternion.setFromEuler(new mr(-.32,.5,.3)).premultiply(t.quaternion)}lay({surface:e,angle:t,y:n},r){let i=U.clamp(n,bb*.6,e.height-bb*.5),{radius:a,slope:o}=e.contact(t,i,r),s=new K(Math.cos(t),0,-Math.sin(t)),c=s.clone().addScaledVector(new K(0,1,0),-o).normalize();this.goal.position.copy(e.axis).addScaledVector(s,a+.001),this.goal.position.y+=i;let l=new K().setFromMatrixColumn(this.camera.matrixWorld,0),u=new K(0,-1,0).addScaledVector(l,.75);u.addScaledVector(c,-u.dot(c)).normalize();let d=u.negate(),f=new K().crossVectors(d,c);this.goal.quaternion.setFromRotationMatrix(this.basis.makeBasis(f,d,c));let p=l.addScaledVector(s,-l.dot(s)).setY(0).normalize().negate();this.goal.position.addScaledVector(c,this.sunkBy(e,this.goal)),this.contactFrame={outward:s,normal:c,up:d,height:i,free:p}}sunkBy(e,{position:t,quaternion:n}){let r=new K,i=0;for(let a of rk)r.copy(a).applyQuaternion(n).add(t).sub(e.axis),r.y<0||r.y>e.height||(i=Math.max(i,e.radiusAt(Math.atan2(-r.z,r.x),r.y)-Math.hypot(r.x,r.z)));return Math.max(0,i-nk)}cut({surface:e,angle:t},n,r){let{outward:i,height:a}=this.contactFrame,o=e.shave(t,a,r);for(this.volume=Math.min(this.volume+o,40),this.allowance=Math.min(this.allowance+n*EO,2),this.growStrips({surface:e,outward:i,removed:o},n,r);this.volume>TO&&this.allowance>=1;){this.volume-=TO*(.7+Math.random()*.7),--this.allowance;let t=.65+Math.random()*.6,n=this.flakes.add(e,this.goal.position,i,{size:t,length:hS*t}),r=U.lerp(ik.clearOfNeck[0],ik.clearOfNeck[2],Math.random());this.letSlip(n,this.tuckUnder(n,r,(Math.random()-.5)*.3,n.length*.8),11)}return o}growStrips({surface:e,outward:t,removed:n},r,i){if(this.sinceStrip+=r,this.unfed=n?0:(this.unfed??0)+r,this.breakOff(({piece:t,limit:n})=>t.surface!==e||t.length>=n||this.unfed>ik.starved),n&&this.strips.length<ik.most&&this.sinceStrip>ik.apart){this.sinceStrip=0;let n=this.flakes.add(e,this.goal.position,t,{size:.8+Math.random()*.35,length:.006});n.hanging=!0;let r=this.strips.map(({slot:e})=>e);this.strips.push({piece:n,slot:[0,1,2].find(e=>!r.includes(e)),limit:U.lerp(ik.shortest,ik.longest,Math.random()),speed:.055+Math.random()*.03,phase:Math.random()*6})}for(let e of this.strips){let{piece:t,slot:n,speed:a,phase:o}=e,s=this.unfed?0:a*r;t.length+=s,this.volume=Math.max(0,this.volume-s/hS*TO),e.way=this.tuckUnder(t,ik.clearOfNeck[n],.05+Math.sin(i*9+o)*.04,0)}}tuckUnder(e,t,n,r){let{outward:i,normal:a,free:o}=this.contactFrame,s=new K(0,-1,0).addScaledVector(a,a.y).normalize(),c=Math.sqrt(tk.radius**2-t**2),l=this.tool.position.clone().addScaledVector(o,t).addScaledVector(s,c-r).addScaledVector(a,-tk.behind-r*tk.lean),u=s.clone().addScaledVector(a,tk.lean).addScaledVector(o,n).normalize();return this.flakes.tuck(e,l,u,a),{along:u,distance:Math.sqrt(ek**2-t**2)-c+r,outward:i,aside:o}}letSlip(e,t,n){this.flakes.slip(e,{...t,tumble:n})}breakOff(e){this.strips=this.strips.filter(t=>!t.way||!e(t)||(this.letSlip(t.piece,t.way,5),!1))}};function ok(e,t,n=()=>Math.random()*2-1){let r=e.createBuffer(1,e.sampleRate*t,e.sampleRate),i=r.getChannelData(0);for(let t=0;t<i.length;t++)i[t]=n(t/e.sampleRate);return r}function sk(){let e=0;return()=>(Math.random()<9e-4&&(e=.4+Math.random()*.6),e*=.985,(Math.random()*2-1)*(.1+e))}var ck=class{start(){if(this.context)return;let e=this.context=new AudioContext;this.master=e.createGain(),this.master.gain.setValueAtTime(0,e.currentTime),this.master.gain.linearRampToValueAtTime(.75,e.currentTime+2.5),this.master.connect(e.destination),this.white=ok(e,3);for(let e of[3.33,4.11])this.hum([e,.4,-7],e===3.33?50:49.4);this.loop(ok(e,4,sk()),[.4,1.3,-1.3],`highpass`,2600,.3),this.oil=this.loop(ok(e,5,sk()),[.4,1,-3.05],`bandpass`,3800,.2),this.loop(this.white,[.5,2.3,-2.2],`lowpass`,420,.1),this.loop(this.white,[2,1.5,1.5],`lowpass`,130,.35)}panner([e,t,n]){let r=new PannerNode(this.context,{panningModel:`HRTF`,distanceModel:`inverse`,refDistance:.8,rolloffFactor:1.4,positionX:e,positionY:t,positionZ:n});return r.connect(this.master),r}loop(e,t,n,r,i){let a=new AudioBufferSourceNode(this.context,{buffer:e,loop:!0}),o=new BiquadFilterNode(this.context,{type:n,frequency:r,Q:.6}),s=new GainNode(this.context,{gain:i});return a.connect(o).connect(s).connect(this.panner(t)),a.start(),s}frying(e){this.oil?.gain.setTargetAtTime(.012+.24*e,this.context.currentTime,.12)}hum(e,t){let n=this.panner(e);for(let[e,r]of[[1,.05],[2,.06],[4,.014],[6,.006]]){let i=new OscillatorNode(this.context,{frequency:t*e});i.connect(new GainNode(this.context,{gain:r})).connect(n),i.start()}}motor(e,t){if(!this.context)return;if(!this.drive){let e=new GainNode(this.context,{gain:0}),t=new BiquadFilterNode(this.context,{type:`lowpass`,frequency:1500,Q:.8});this.whine=[147,294.6,589].map((e,n)=>{let r=new OscillatorNode(this.context,{type:n?`triangle`:`sawtooth`,frequency:e});return r.connect(new GainNode(this.context,{gain:[.1,.07,.025][n]})).connect(t),r.start(),{oscillator:r,frequency:e}}),t.connect(e).connect(this.master);let n=new GainNode(this.context,{gain:0}),r=new AudioBufferSourceNode(this.context,{buffer:this.white,loop:!0});r.connect(new BiquadFilterNode(this.context,{type:`bandpass`,frequency:2100,Q:.7})).connect(n).connect(this.master),r.start(),this.drive={gain:e,wet:n}}let n=this.context.currentTime;this.drive.gain.gain.setTargetAtTime(e?.42:0,n,e?.05:.12),this.drive.wet.gain.setTargetAtTime(t?.075:0,n,.06);for(let{oscillator:r,frequency:i}of this.whine)r.frequency.setTargetAtTime(i*(e?t?.9:1:.4),n,.12)}burst(e,{type:t,from:n,to:r,volume:i,attack:a,hold:o,release:s,Q:c=.7}){let{context:l}=this,u=l.currentTime,d=new AudioBufferSourceNode(l,{buffer:this.white,loop:!0,loopEnd:3}),f=new BiquadFilterNode(l,{type:t,frequency:n,Q:c});f.frequency.linearRampToValueAtTime(r,u+a+o+s);let p=new GainNode(l,{gain:0});p.gain.linearRampToValueAtTime(i,u+a),p.gain.setValueAtTime(i,u+a+o),p.gain.exponentialRampToValueAtTime(8e-4,u+a+o+s),d.connect(f).connect(p).connect(this.panner(e.toArray())),d.start(u,Math.random()*2),d.stop(u+a+o+s+.05)}flush(e){this.context&&(this.burst(e,{type:`lowpass`,from:2600,to:700,volume:.85,attack:.18,hold:2.4,release:1.9}),this.burst(e,{type:`bandpass`,from:900,to:260,volume:.9,attack:1.2,hold:1.3,release:1.2,Q:2.5}),this.burst(e,{type:`highpass`,from:2400,to:3600,volume:.1,attack:3.2,hold:2.6,release:2}))}door(e,t){this.context&&(t&&this.latch(e),this.burst(e,{type:`bandpass`,from:t?420:560,to:t?640:380,volume:.1,attack:.2,hold:.25,release:.4,Q:9}))}faucet(e,t,n){this.context&&this.held(e,t,`bandpass`,1900,.5).setTargetAtTime(n?.3:0,this.context.currentTime,n?.1:.05)}steelSink(e,t){this.context&&(this.faucet(`sink`,e,t),this.held(`drumming`,e,`bandpass`,620,3).setTargetAtTime(t?.34:0,this.context.currentTime,t?.1:.05))}clink(e,t){this.context&&(this.burst(e,{type:`bandpass`,from:2900,to:2300,volume:.42*t,attack:.002,hold:.004,release:.07,Q:8}),this.pat(e,t))}held(e,t,n,r,i=.7){if(this.loops??={},!this.loops[e]){let a=new AudioBufferSourceNode(this.context,{buffer:this.white,loop:!0}),o=new GainNode(this.context,{gain:0});a.connect(new BiquadFilterNode(this.context,{type:n,frequency:r,Q:i})).connect(o).connect(this.panner(t.toArray())),a.start(),this.loops[e]=o.gain}return this.loops[e]}sawing(e,t){this.context&&(t||this.loops?.saw)&&this.held(`saw`,e,`bandpass`,2700,.9).setTargetAtTime(t*.34,this.context.currentTime,.018)}spray(e,t){if(!this.context||t<.01&&!this.loops?.spray)return;let n=this.context.currentTime;this.held(`spray`,e,`highpass`,1500,.4).setTargetAtTime(t*.42,n,.03),this.held(`gust`,e,`bandpass`,520,.6).setTargetAtTime(t*.75,n,.05)}tick(e){this.context&&this.burst(e,{type:`bandpass`,from:3400,to:2600,volume:.16,attack:.001,hold:.002,release:.028,Q:7})}button(e){this.context&&(this.burst(e,{type:`bandpass`,from:1500,to:900,volume:.6,attack:.002,hold:.008,release:.06,Q:3}),this.burst(e,{type:`lowpass`,from:500,to:180,volume:.6,attack:.05,hold:.02,release:.12}))}squirt(e){this.context&&(this.burst(e,{type:`bandpass`,from:700,to:1900,volume:.3,attack:.05,hold:.06,release:.12,Q:3}),this.burst(e,{type:`lowpass`,from:700,to:300,volume:.35,attack:.004,hold:.01,release:.07}))}splat(e,t){this.context&&(this.burst(e,{type:`lowpass`,from:900,to:260,volume:.5,attack:.004,hold:.014,release:.1}),t&&this.burst(e,{type:`bandpass`,from:420,to:1300,volume:.45,attack:.02,hold:.03,release:.16,Q:4}))}sizzle(e){this.context&&this.burst(e,{type:`highpass`,from:3800,to:5200,volume:.3,attack:.03,hold:.7,release:1.8})}neon(e,t){if(this.context&&(this.button(e),t))for(let t=0;t<3;t++)setTimeout(()=>this.burst(e,{type:`bandpass`,from:2400,to:1700,volume:.1,attack:.002,hold:.03,release:.05,Q:5}),[80,400,620][t])}open(e,t){if(this.context){if(t===`can`)this.burst(e,{type:`bandpass`,from:3200,to:1500,volume:.9,attack:.001,hold:.008,release:.035,Q:2}),this.burst(e,{type:`highpass`,from:5200,to:3600,volume:.42,attack:.012,hold:.09,release:.55});else if(t===`bottle`)this.burst(e,{type:`bandpass`,from:2100,to:2600,volume:.3,attack:.004,hold:.02,release:.06,Q:3}),this.burst(e,{type:`highpass`,from:4200,to:6200,volume:.32,attack:.05,hold:.25,release:.7});else for(let t=0;t<6;t++)setTimeout(()=>this.burst(e,{type:`highpass`,from:2600+Math.random()*1800,to:3800,volume:.16,attack:.003,hold:.02,release:.05}),t*110+Math.random()*50)}}unseal(e){this.context&&(this.burst(e,{type:`bandpass`,from:380,to:900,volume:.5,attack:.012,hold:.04,release:.16,Q:1.2}),this.burst(e,{type:`lowpass`,from:300,to:120,volume:.6,attack:.004,hold:.02,release:.12}))}thud(e){this.context&&(this.burst(e,{type:`lowpass`,from:480,to:120,volume:1,attack:.004,hold:.02,release:.15}),this.burst(e,{type:`bandpass`,from:1700,to:1300,volume:.45,attack:.002,hold:.01,release:.12,Q:6}))}pat(e,t){this.context&&this.burst(e,{type:`lowpass`,from:520,to:200,volume:.45*t,attack:.008,hold:.012,release:.09})}ding(e){if(!this.context)return;let t=this.context.currentTime,n=this.panner(e.toArray());for(let[e,r,i]of[[2093,.34,1.5],[5640,.1,.5],[4190,.07,.9]]){let a=new OscillatorNode(this.context,{frequency:e}),o=new GainNode(this.context,{gain:r});o.gain.exponentialRampToValueAtTime(4e-4,t+i),a.connect(o).connect(n),a.start(t),a.stop(t+i)}}latch(e){this.context&&(this.burst(e,{type:`lowpass`,from:420,to:160,volume:1.1,attack:.004,hold:.012,release:.13}),this.burst(e,{type:`bandpass`,from:2300,to:1700,volume:.35,attack:.002,hold:.006,release:.05,Q:4}))}clack(){if(!this.context)return;let e=this.context.currentTime;for(let[t,n]of[[1900,.1],[3130,.06],[640,.12]]){let r=new OscillatorNode(this.context,{frequency:t}),i=new GainNode(this.context,{gain:n});i.gain.exponentialRampToValueAtTime(5e-4,e+.11),r.connect(i).connect(this.master),r.start(e),r.stop(e+.12)}}step(e){if(!this.context)return;let t=this.context.currentTime,n=new AudioBufferSourceNode(this.context,{buffer:this.white,playbackRate:.8+Math.random()*.3}),r=new BiquadFilterNode(this.context,{type:`lowpass`,frequency:420+Math.random()*260}),i=new GainNode(this.context,{gain:0});i.gain.setValueAtTime(0,t),i.gain.linearRampToValueAtTime(e?.24:.14,t+.006),i.gain.exponentialRampToValueAtTime(8e-4,t+.13),n.connect(r).connect(i).connect(this.master),n.start(t,Math.random()*2,.2)}follow(e){if(!this.context)return;let{listener:t}=this.context,n=e.matrixWorld.elements;t.positionX?([t.positionX.value,t.positionY.value,t.positionZ.value]=[n[12],n[13],n[14]],[t.forwardX.value,t.forwardY.value,t.forwardZ.value]=[-n[8],-n[9],-n[10]]):(t.setPosition(n[12],n[13],n[14]),t.setOrientation(-n[8],-n[9],-n[10],0,1,0))}},lk=.05,uk={x:-4.4,z:-10.7},dk=181,fk=218,pk=3,mk=/door|glass(left|right)|hour|minute|second|spit_|pump|flush/,hk=.004,gk=[0,.03,.06,.09,.12],_k=[{x:1.8,z:-2.206,wide:.1,deep:.3,low:1.3,high:1.7},{x:1.95,z:-1.02,wide:.1,deep:.1,low:.9,high:1.4},{x:.4,z:-3.7,wide:.2,deep:.2,low:.9,high:1.2},{x:.36,z:-3.975,wide:.2,deep:.03,low:.9,high:.95},{x:.45,z:-1.305,wide:.17,deep:.05,low:.9,high:.97},{x:.36,z:-2.06,wide:.07,deep:.07,low:.9,high:1.4},{x:.36,z:-3.05,wide:.32,deep:.3,low:.9,high:1.3},{x:.365,z:-4.3,wide:.22,deep:.23,low:.9,high:1.2},{x:2.795,z:-7.18,wide:.15,deep:.19,low:.6,high:1.2}];function*vk(e,t,n,r,i){let[a,o,s,c]=[e.column(t),e.row(n),e.column(r),e.row(i)];for(let t=o;t<=c;t++)for(let n=a;n<=s;n++)yield*e.inCell(t*dk+n)}var yk=class{constructor(e,t){this.meshes=[];for(let t of e)t.traverse(e=>{if(!e.geometry?.index)return;let t=!1;for(let n=e;n;n=n.parent)t||=mk.test(n.name);t||this.meshes.push(e)});this.free=[..._k,...t.map(({mesh:e})=>({x:e.position.x,z:e.position.z,wide:.13,deep:.13,low:.9,high:.9+w8[Object.keys(w8)[0]].height+.2}))],this.ignored=new Map,this.ready=!1,this.gathering=this.sort(),this.triangle=new na,this.normal=new K}column(e){return U.clamp(Math.floor((e-uk.x)/lk),0,180)}row(e){return U.clamp(Math.floor((e-uk.z)/lk),0,217)}gather(){if(this.ready)return;let e=performance.now()+pk;for(;performance.now()<e;)if(this.gathering.next().done)return void(this.ready=!0)}*sort(){this.parts=[];let e=0;for(let t of this.meshes){let n=t.geometry.getAttribute(`position`),r=new Float32Array(n.count*3),i=new K;for(let e=0;e<n.count;e++)i.fromBufferAttribute(n,e).applyMatrix4(t.matrixWorld).toArray(r,e*3),e%4096==0&&(yield);let a=t.geometry.index.array.slice();this.parts.push({first:e,points:r,index:a,ignored:this.ignored.get(t)}),e+=a.length/3}this.starts=new Uint32Array(39459);for(let e of[!1,!0]){if(e){for(let e=0;e<39458;e++)this.starts[e+1]+=this.starts[e];this.members=new Uint32Array(this.starts[39458]),this.next=this.starts.slice()}for(let{first:t,points:n,index:r,ignored:i}of this.parts)for(let a=0;a<r.length/3;a++){if(a%2048==0&&(yield),i?.[a])continue;let[o,s,c]=[r[a*3]*3,r[a*3+1]*3,r[a*3+2]*3],l=this.column(Math.min(n[o],n[s],n[c])),u=this.column(Math.max(n[o],n[s],n[c])),d=this.row(Math.min(n[o+2],n[s+2],n[c+2])),f=this.row(Math.max(n[o+2],n[s+2],n[c+2]));for(let n=d;n<=f;n++)for(let r=l;r<=u;r++){let i=n*dk+r;e?this.members[this.next[i]++]=t+a:this.starts[i+1]++}}}}*near(e,t,n,r){let[i,a,o,s]=[this.column(e),this.row(t),this.column(n),this.row(r)],c=new Set;for(let e=a;e<=s;e++)for(let t=i;t<=o;t++){let n=e*dk+t;for(let e=this.starts[n];e<this.starts[n+1];e++)c.has(this.members[e])||(c.add(this.members[e]),yield this.corners(this.members[e]))}}*inCell(e){for(let t=this.starts[e];t<this.starts[e+1];t++)yield this.corners(this.members[t])}corners(e){let t=0,n=this.parts.length-1;for(;t<n;){let r=t+n+1>>1;this.parts[r].first<=e?t=r:n=r-1}let{first:r,points:i,index:a}=this.parts[t],{a:o,b:s,c}=this.triangle,l=(e-r)*3;return o.fromArray(i,a[l]*3),s.fromArray(i,a[l+1]*3),c.fromArray(i,a[l+2]*3),this.triangle}hit(e,t){let{origin:n,direction:r}=e,[i,a]=[this.column(n.x),this.row(n.z)],[o,s]=[Math.sign(r.x),Math.sign(r.z)],c=(e,t,n,r,i)=>i?(n+(r+ +(i>0))*lk-e)/t:1/0,l=new K,u=null;for(;;){let d=c(n.x,r.x,uk.x,i,o),f=c(n.z,r.z,uk.z,a,s),p=Math.min(d,f);for(let{a:r,b:o,c:s}of this.inCell(a*dk+i)){if(!e.intersectTriangle(r,o,s,!1,l))continue;let i=l.distanceTo(n);i<t&&(!u||i<u.distance)&&(u={distance:i,point:l.clone(),normal:na.getNormal(r,o,s,new K)})}if(u&&u.distance<=p||p>t||(d<f?i+=o:a+=s,i<0||i>=dk||a<0||a>=fk))return u}}under(e,t,n,r){let i=this.hit(this.down.set(this.above.set(e,t,n),bk),r);return i?.normal.y<0&&i.normal.negate(),i}below(e,t,n,r){let i=this.under(e,t,n,r);return i&&Math.abs(i.normal.y)>.95?i.point.y:null}down=new es;above=new K;clear(e,t,n,r,i){for(let{a,b:o,c:s}of vk(this,e-n,t-n,e+n,t+n)){if(Math.max(a.y,o.y,s.y)<r||Math.min(a.y,o.y,s.y)>i)continue;let c=[a.clone(),o.clone(),s.clone()];for(let[e,t]of[[r,1],[i,-1]])c=c.flatMap((n,r)=>{let i=c[(r+1)%c.length],[a,o]=[(n.y-e)*t,(i.y-e)*t],s=a>=0?[n]:[];return a*o<0?[...s,n.clone().lerp(i,a/(a-o))]:s});if(c.length&&xk(c,e,t)<n)return!1}return!0}stands(e,t,n,r,i,a){let o=({x:a,z:o,wide:s,deep:c,low:l,high:u})=>l<t+i&&u>t&&Math.hypot(Math.max(Math.abs(e-a)-s,0),Math.max(Math.abs(n-o)-c,0))<r+.002;if(a.some(o)||this.free.some(o))return null;let s=this.below(e,t+.03,n,.06);if(s===null)return null;for(let i=0;i<4;i++){let a=this.below(e+Math.cos(i*1.571)*r*.85,t+.03,n+Math.sin(i*1.571)*r*.85,.06);if(a===null||Math.abs(a-s)>hk)return null}return this.clear(e,n,r,s+hk+.002,s+i)?new K(e,s,n):null}spotNear({point:e,normal:t},n,r,i,a){let o=e.clone();if(Math.abs(t.y)<.7){let e=Math.sign(-t.dot(n.direction))||1;o.addScaledVector(t,e*(r+.01));let i=this.below(o.x,o.y+.01,o.z,.35);if(i===null)return null;o.y=i}for(let e of gk)for(let t=0;t<(e?10:1);t++){let n=t*.628+e*9,s=this.stands(o.x+Math.cos(n)*e,o.y,o.z+Math.sin(n)*e,r,i,a);if(s)return s}return null}},bk=new K(0,-1,0);function xk(e,t,n){let r=1/0,i=!1;return e.forEach((a,o)=>{let s=e[(o+1)%e.length],[c,l]=[s.x-a.x,s.z-a.z],u=U.clamp(((t-a.x)*c+(n-a.z)*l)/(c*c+l*l||1),0,1);r=Math.min(r,Math.hypot(a.x+c*u-t,a.z+l*u-n)),a.z>n!=s.z>n&&t<a.x+(n-a.z)/l*c&&(i=!i)}),i?0:r}var Sk=.92,Ck=1/30,wk=5e-4,Tk=class{constructor(e){this.element=e,this.unstacked=e.querySelector(`.bare`),this.slots=[...e.querySelectorAll(`#count > path`)],this.parts=[],this.loaded=0,this.shown=0,this.show(),this.then=performance.now(),requestAnimationFrame(this.tick)}async load(e,t,n){let r={size:n,done:0};this.parts.push(r);let i=await e.loadAsync(t,e=>this.advance(r,Math.min(1,e.loaded/n)*Sk));return this.advance(r,1),i}advance(e,t){e.done=Math.max(e.done,t);let n=this.parts.reduce((e,{size:t})=>e+t,0);this.loaded=Math.max(this.loaded,this.parts.reduce((e,{size:t,done:n})=>e+t*n,0)/n)}tick=e=>{let t=Math.min((e-this.then)/1e3,Ck);this.then=e,this.shown+=(this.loaded-this.shown)*(1-Math.exp(-4*t)),this.loaded-this.shown<wk&&(this.shown=this.loaded),this.show(),this.element.isConnected&&requestAnimationFrame(this.tick)};show(){this.unstacked.style.transform=`scaleY(${1-this.shown})`;let e=Math.floor(this.shown*100+1e-6);e!==this.percent&&(this.percent=e,this.element.setAttribute(`aria-valuenow`,e),[...`${e}%`.padStart(this.slots.length)].forEach((e,t)=>{let n=this.element.querySelector(`#count${e.charCodeAt(0)}`);this.slots[t].setAttribute(`d`,n?.getAttribute(`d`)??``)}))}leave(){this.loaded=this.shown=1,this.show(),this.element.addEventListener(`transitionend`,({target:e})=>e===this.element&&this.element.remove()),this.element.classList.add(`done`)}},Ek=4,eA=.0046,tA=[-.36,-.12,.12,.36],nA=9,rA=.62,iA=.45,aA={turn:12,curl:180,ess:2800,twist:8e5},oA=new K(1,0,0),sA=new K(0,-1,0),cA=new K,lA=new K,uA=new K,dA=new G,fA=new K,pA=new K,mA=(e,t,n)=>e+512+(t+512)*1024+(n+512)*1048576,hA=class{constructor(e,{depthInArm:t,nearest:n,centre:r,reach:i}){Object.assign(this,{strips:e,depthInArm:t,nearest:n,centre:r,reach:i});for(let t of e)t.flat=1,t.radius=Math.max(...t.corners.map(e=>e.length()))*1.15,t.world=t.corners.map(e=>e.clone()),t.beads=tA.map(()=>new K)}step(e,t){this.centreUp(e);for(let t of this.strips)t.flat=U.damp(t.flat,rA,nA,e),this.gather(t,e),this.sag(t,e),t.moved=!0;for(let e=0;e<Ek;e++){this.pushApart();for(let e of this.strips)this.pushOffArms(e,t)}let n=this.strips;for(let e=0;e<16&&n.length;e++)n=n.filter(e=>this.pushOffArms(e,t))}centreUp(e){let{strips:t,centre:n}=this,r=(1-Math.exp(-9*e))/t.length;fA.set(0,0,0);for(let{at:e}of t)fA.add(e);let[i,a]=[(n.y*t.length-fA.y)*r,(n.z*t.length-fA.z)*r];for(let{at:e}of t)e.y+=i,e.z+=a}gather({at:e},t){let n=(e.y-this.centre.y)/this.reach.y,r=(e.z-this.centre.z)/this.reach.z,i=Math.hypot(n,r);if(i<=1)return;let a=(1-Math.exp(-9*t))*(1-1/i);e.y-=n*this.reach.y*a,e.z-=r*this.reach.z*a}sag({flex:e,facing:t},n){let r=iA*pA.set(0,1,0).applyQuaternion(t).dot(sA),i=1-Math.exp(-2.5*n);e.x+=(r-e.x)*i,e.y-=e.y*i,e.z-=e.z*i}pushApart(){let{strips:e}=this;for(let{beads:t,at:n,facing:r,length:i,flex:a}of e)t.forEach((e,t)=>oS(e.set(tA[t]*i,0,0),i,a).applyQuaternion(r).add(n));let t=new Map;for(let n of e)n.beads.forEach((e,r)=>{let[i,a,o]=[e.x,e.y,e.z].map(e=>Math.floor(e/eA));for(let e=0;e<27;e++){let s=t.get(mA(i+e%3-1,a+Math.floor(e/3)%3-1,o+Math.floor(e/9)-1));if(s)for(let e of s)e.strip!==n&&this.part(n,r,e.strip,e.m)}}),n.beads.forEach((e,r)=>{let i=mA(...[e.x,e.y,e.z].map(e=>Math.floor(e/eA)));t.has(i)?t.get(i).push({strip:n,m:r}):t.set(i,[{strip:n,m:r}])})}part(e,t,n,r){let[i,a]=[e.beads[t],n.beads[r]],o=uA.subVectors(i,a).length();o>=eA||o<1e-6||(uA.multiplyScalar((eA-o)/o/4),this.push(e,i,uA,tA[t],0),this.push(n,a,uA.negate(),tA[r],0))}pushOffArms(e,t){let n=!1;for(let r of[1,-1]){let{deepest:i,depth:a}=this.deepestIn(e,r,t);if(!i)continue;let o=e.corners[e.world.indexOf(i)];this.push(e,i,fA.copy(oA).multiplyScalar(-r*a),o.x/e.length,o.z),n=!0}return n}deepestIn(e,t,n){let r=null,i=0,[a,o]=[Math.cos(n),Math.sin(n)];if(t*e.at.x*a+e.at.z*o+e.radius<this.nearest)return{deepest:r,depth:i};e.moved&&this.trace(e);for(let n of e.world){let e=this.depthInArm(n,t,a,o);e>i&&([r,i]=[n,e])}return{deepest:r,depth:i}}trace(e){let{corners:t,world:n,at:r,facing:i,flat:a,length:o,flex:s}=e;e.moved=!1,t.forEach((e,t)=>oS(n[t].set(e.x,e.y*a,e.z),o,s).applyQuaternion(i).add(r))}push(e,t,n,r,i){let{at:a,facing:o,flex:s,length:c}=e,l=n.length();cA.subVectors(t,a),lA.crossVectors(cA,n).divideScalar(l);let u=pA.set(0,1,0).applyQuaternion(o).dot(n)/l,d=u*(r*r-1/12),f=u*(r*r*r-.15*r),p=u*i*r,m=aA.turn/c**2,h=l/(1+lA.lengthSq()*m+aA.curl*d**2+aA.ess*f**2+aA.twist*p**2);a.addScaledVector(n,h/l),s.x+=aA.curl*d*h/c,s.y+=aA.ess*f*h/c,s.z+=aA.twist*p*h,function(e){e.x=U.clamp(e.x,-aS.x,aS.x),e.y=U.clamp(e.y,-aS.y,aS.y),e.z=U.clamp(e.z,-aS.z,aS.z)}(s),e.moved=!0;let g=lA.multiplyScalar(m*h);dA.set(g.x/2,g.y/2,g.z/2,1).normalize(),o.premultiply(dA).normalize()}jam(e){let t=0;for(let n of this.strips)for(let r of[1,-1]){let{deepest:i,depth:a}=this.deepestIn(n,r,e);a>0&&(t=Math.max(t,a/Math.max(.05,-i.z)))}return t}},gA=.27,_A=.001,vA=.78,yA=10,bA=[.25,.5,.75],xA=new Y(1,1,1),SA=new Y(.66,.52,.38);function CA(e){let t=U.smoothstep(e,.8,.9),n=Math.sqrt(Math.max(0,1-Math.max(0,(e-.93)/.07)**2.4)),r=1+.07*t*Math.cos(e*230);return{half:(.0068+.0016*Math.sin(e*Math.PI)+.0075*t)*r*Math.max(n,.12),middle:.007+.0115*Math.sin(Math.min(1,e*1.1)*Math.PI)+.004*t,cupped:.006,scoop:t}}function wA(e,t,n){let{half:r,middle:i,cupped:a,scoop:o}=CA(e),s=U.lerp(4,2,o),c=Math.abs(t)**s,l=7e-4*o*t*t*(1+Math.cos(e*230)),u=a*s*Math.abs(t)**(s-1)*Math.sign(t)/r,d=Math.hypot(1,u);return[i-a*c+l+n/d,t*r+n*u/d,-e*gA]}function TA(e,t,n,r){let i=[],a=[],o=[],s=[],c=[];for(let e=0;e<=yA;e++)c.push([e/yA*2-1,0,0]);for(let e of bA)c.push([1,e,Math.sin(e*Math.PI)]);for(let e=yA;e>=0;e--)c.push([e/yA*2-1,1,0]);for(let e of bA)c.push([-1,1-e,Math.sin(e*Math.PI)]);let l=c.length;for(let s of e){let[e,l]=[t(s),n(s)];c.forEach(([t,n,c],u)=>{let[d,f,p]=wA(s,t,U.lerp(e,l,n));i.push(d,f+t*c*(l-e)*.5,p),a.push(s*gA/.09,(t*.5+n*.37)*.3),o.push(...r(s,t))})}let u=(e.length-1)*l;for(let t=0;t<e.length-1;t++)for(let e=0;e<l;e++){let[n,r]=[t*l+e,t*l+(e+1)%l];s.push(n,r,n+l,r,r+l,n+l)}for(let e=0;e<yA;e++){let[t,n]=[e,e+1],[r,i]=[21+bA.length-e,20+bA.length-e];s.push(t,r,n,n,r,i,u+t,u+n,u+r,u+n,u+i,u+r)}let d=new fo;return d.setAttribute(`position`,new X(i,3)),d.setAttribute(`uv`,new X(a,2)),d.setAttribute(`color`,new X(o,3)),d.setIndex(s),d.computeVertexNormals(),d}var EA=(e,t,n)=>Array.from({length:n+1},(r,i)=>U.lerp(e,t,i/n));function ej(e,t,n,r){let[i,a]=[Math.ceil(e/n),Math.ceil(t/r)],o=Float32Array.from({length:i*a},()=>Math.random());return(e,t)=>{let[s,c]=[e/n,t/r],[l,u]=[Math.floor(s),Math.floor(c)],d=(e,t)=>o[t%a*i+e%i],[f,p]=[U.smoothstep(s-l,0,1),U.smoothstep(c-u,0,1)];return U.lerp(U.lerp(d(l,u),d(l+1,u),f),U.lerp(d(l,u+1),d(l+1,u+1),f),p)}}function tj(e,t,n,r){let i=new Uint8Array(e*t*4);for(let n=0;n<t;n++)for(let t=0;t<e;t++)i.set([...r(t,n).map(e=>U.clamp(e,0,1)*255),255],(n*e+t)*4);let a=new ic(i,e,t);return Object.assign(a,{wrapS:tu,wrapT:tu,minFilter:l,magFilter:s,generateMipmaps:!0,anisotropy:8,colorSpace:n,needsUpdate:!0}),a}var nj=1.9,rj={position:new K(.62,.9225,-1.305),forward:new K(-1,-.03,0)},ij=new K(.185,-.205,-.27),aj=new K(-.3,.1,-1),oj={shut:.012,idle:.085,wide:.27},sj={thick:.02,high:.033,long:.034},cj={at:gA*.95,inside:.01},lj={side:.0015,edge:.0065,tip:.0065},uj=140,dj=.7,fj=.018,pj=.7,mj={ground:.085,water:.17,bread:.012},hj=141+Math.ceil(lj.tip/gA*uj),gj=Math.ceil(lj.edge/gA*uj),_j=Array.from({length:hj},(e,t)=>CA(Math.min(1,t/uj))),vj=_j.map(({half:e,middle:t,cupped:n},r)=>{let i=_j.slice(Math.max(0,r-3),r+4);return{narrow:Math.min(...i.map(e=>e.half)),middle:Math.min(...i.map(e=>e.middle))-lj.side,cupped:n,beside:Math.max(..._j.slice(Math.max(0,r-gj),r+gj+1).map(e=>e.half))+lj.edge}}),yj=Math.min(...vj.slice(Math.floor(uj*.6)).map(({middle:e,cupped:t})=>e-t));function bj({x:e,y:t,z:n},r,i,a){let o=r*e*i+n*a,s=vj[Math.round((r*e*a-n*i)/gA*uj)];if(!s||o<s.middle-s.cupped||Math.abs(t)>s.beside)return 0;let c=Math.min(1,Math.abs(t)/s.narrow);return Math.max(0,o-s.middle+s.cupped*c*c)}function xj(e,t=new K(0,1,0)){let n=e.clone().normalize().negate(),r=new K().crossVectors(t,n).normalize();return new G().setFromRotationMatrix(new J().makeBasis(r,new K().crossVectors(n,r),n))}var Sj=xj(rj.forward),Cj=class{constructor({scene:e,camera:t,slicer:n,scraps:r,solids:i,ambience:a}){Object.assign(this,{camera:t,slicer:n,scraps:r,solids:i,ambience:a});let o=function(){let[e,t]=[512,256],[n,r,i,a]=[ej(e,t,64,1),ej(e,t,256,2),ej(e,t,64,32),ej(e,t,16,16)],o=(e,t)=>.6*n(e,t)+.4*r(e,t),s=(e,t)=>U.smoothstep(.7*i(e,t)+.3*a(e,t),.48,.72);return new gf({metalness:1,roughness:1,color:0xcfd0cf,vertexColors:!0,bumpScale:.12,map:tj(e,t,ft,(e,t)=>[1,.985,.95].map((n,r)=>n*(.93+.07*o(e,t)-s(e,t)*[.07,.1,.15][r]))),roughnessMap:tj(e,t,``,(e,t)=>[0,.2+.1*o(e,t)+.22*s(e,t),1]),bumpMap:tj(e,t,``,(e,t)=>[o(e,t),0,0])})}(),s=new gf({color:0xb9b9b6,metalness:1,roughness:.22,side:2}),c=function(){let[e,t]=[ej(256,256,2,2),ej(256,256,32,32)];return new gf({color:1776412,roughness:1,bumpScale:.25,roughnessMap:tj(256,256,``,(n,r)=>[0,.46+.1*e(n,r)+.22*t(n,r),1]),bumpMap:tj(256,256,``,(t,n)=>[e(t,n),0,0])})}();this.materials=[o,s,c],this.materials.forEach(e=>ox(e,`volume`)),this.carried=S5(this.materials),this.body=new si;let[l,u]=[function(){let e=e=>_A+6e-4*U.smoothstep(e,.58,.61)*(1-U.smoothstep(e,.74,.78)),t=(e,t)=>{let n=.5+.5*Math.sin(e*61+t*2.3)*Math.sin(e*37-t*4.1);return xA.clone().lerp(SA,U.smoothstep(e+n*.07,.86,1.05)*.8)};return TA([...EA(0,vA,44).slice(0,-1),...EA(vA,1,84)],()=>0,e,t)}(),function(){let[e,t]=[.1,.56],n=n=>{let r=Math.min(n-e,t-n)/.018,i=Math.sqrt(1-(1-Math.min(1,Math.max(0,r)))**2),a=U.smoothstep(n,.2,.22)*(1-U.smoothstep(n,.46,.48));return .0012000000000000001+.0019*i+5e-4*a*Math.sin(n*260)};return TA([...EA(e,e+.018,6).slice(0,-1),...EA(e+.018,t-.018,150).slice(0,-1),...EA(t-.018,t,6)],()=>_A,n,()=>xA)}()];this.arms=[1,-1].map(e=>{let t=new si,n=new si;return n.scale.x=e,n.add(new Z(l,o),new Z(u,c)),t.add(n),this.body.add(t),{arm:t,side:e}}),this.body.add(...function(){let e=new wl(.0078,.0078,.0134,28,1,!0,-Math.PI/2,Math.PI),t=new wl(.0017,.0017,.017,16),n=[1,-1].map(e=>new af(.003,18,8,0,Math.PI*2,0,Math.PI/2).scale(1,.55,1).rotateX(e>0?0:Math.PI).translate(0,e*.0082,0)),r=new cu(Array.from({length:73},(e,t)=>{let n=t/12*Math.PI*2;return new K(Math.cos(n)*.0036,(t/72-.5)*.0105,Math.sin(n)*.0036)})),i=new cu([[.0012,.007],[.0022,.012],[.0078,.018],[.0086,.026],[0,.0325],[-.0086,.026],[-.0078,.018],[-.0022,.012],[-.0012,.007]].map(([e,t])=>new K(e,0,t)));return[e,t,...n,new of(r,120,75e-5,8),new of(i,72,.0011,10)]}().map(e=>new Z(e,s))),this.body.traverse(e=>e.frustumCulled=!1),this.body.position.copy(rj.position),this.body.quaternion.copy(Sj),e.add(this.body),this.shadow=new Z(new nf(.31,.075).rotateX(-Math.PI/2),new mf({transparent:!0,depthWrite:!1,uniforms:{strength:{value:0}},vertexShader:`varying vec2 vAt; void main() { vAt = uv * 2.0 - 1.0; gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 ); }`,fragmentShader:`uniform float strength; varying vec2 vAt; void main() { gl_FragColor = vec4( 0.0, 0.0, 0.0, strength * ( 1.0 - smoothstep( 0.2, 1.0, abs( vAt.y ) ) ) * ( 1.0 - smoothstep( 0.8, 1.0, abs( vAt.x ) ) ) ); }`})),this.shadow.position.set(rj.position.x-gA/2,.9062,rj.position.z),e.add(this.shadow),this.box=new Z(new Sl(.32,.05,.1)),this.box.position.set(rj.position.x-gA/2,.925,rj.position.z),this.box.updateMatrixWorld(),this.caster=new mh,this.goal={position:new K,quaternion:new G},this.held=!1,this.clump=[],this.squeezing=0,this.task=null,this.tossed=[],this.spread=oj.shut,this.grip=oj.shut,this.glow=0,this.sinceLit=0}get tip(){return new K(0,0,-gA*.94).applyQuaternion(this.body.quaternion).add(this.body.position)}get hand(){return this.clump.length>0}handOver(){let e={position:this.tip,goal:{position:new K}},t=e.position.clone(),n=this.clump.map(({piece:e})=>({piece:e,offset:e.position.clone().sub(t)}));this.clump=[];let r={thing:e,pieces:n};return this.tossed.push(r),{thing:e,gone:()=>{n.forEach(({piece:e})=>e.gone||this.scraps.flakes.vanish(e)),this.tossed.splice(this.tossed.indexOf(r),1)}}}toggle(){this.held=!this.held,this.task=null,this.held?this.onTake?.():this.letFall(),this.ambience.clink(this.body.position,.8)}letFall(){this.scraps.release(this.clump.map(({piece:e})=>e)),this.clump=[]}under(e){this.caster.ray.copy(e);let t=this.caster.intersectObject(this.box)[0];return t&&t.distance<nj&&!this.clump.length?{distance:t.distance,tongs:!0,act:()=>this.toggle()}:!this.held||this.task||!this.solids.ready?null:this.clump.length?this.dropUnder(e):this.meatUnder(e)}meatUnder(e){let t=this.scraps.flakes.along(e,nj);if(!t)return null;let{piece:n,distance:r}=t;return!this.scraps.wet.some(e=>e.basin&&e.piece===n)&&this.solids.hit(e,r-.03)||this.slicer.meatOn(e)?.distance<r?null:{distance:r,meat:!0,act:()=>this.reach({point:n.position.clone(),grab:!0})}}dropUnder(e){if(this.caster.intersectObject(this.bin.box).length)return null;let{scraps:t}=this,{kitchen:n}=t;if(n.hand&&n.under(e))return null;let r=n.onBoard;if(r&&t.hasRoom(r)){let e=this.caster.intersectObject(n.loafBox(r.position.clone().setY(r.position.y+.03)))[0];if(e?.distance<nj)return{distance:e.distance,meat:!0,loaf:r,over:!0,act:()=>this.reach({loaf:r,point:r.position.clone().add(new K(.085,.04,0))})}}let i=this.solids.hit(e,nj),a=n.loafOn(e);if(a&&a.distance<Math.min(nj,i?.distance??1/0)){let e=a.point.clone().setY(a.loaf.position.y+tw.height+mj.ground);return{distance:a.distance,meat:!0,act:()=>this.reach({point:e})}}let o=this.slicer.meatOn(e);if(o&&o.distance<(i?.distance??1/0))return{distance:o.distance,meat:!0,act:()=>this.reach({point:e.at(o.distance-.05,new K)})};if(!i)return null;let s=i.normal.dot(e.direction)>0?-1:1,c=i.point.clone();Math.abs(i.normal.y)<.7&&c.addScaledVector(i.normal,s*.035);let l=t.pools.some(e=>t.swims(e,c.x,c.z)&&Math.abs(e.level()-c.y)<.2);return c.y+=l?mj.water:mj.ground,{distance:i.distance,meat:!0,act:()=>this.reach({point:c})}}reach(e){this.task={...e,seconds:0,done:!1,linger:.13}}lean({point:e,loaf:t}){let{goal:n,camera:r}=this,i=e.clone().sub(r.position).setY(0).normalize();i.y=t?-.35:-1.15,n.quaternion.copy(xj(i)),n.position.copy(e).addScaledVector(i.normalize(),-gA*.94)}carry(e){let{goal:t,camera:n}=this;t.position.copy(ij),t.position.x*=Math.min(1,n.aspect*.85),t.position.y+=Math.sin(e*1.4)*.002,t.position.applyMatrix4(n.matrixWorld),t.quaternion.copy(xj(aj)).premultiply(n.quaternion)}work(e){let{task:t}=this;if(t.seconds+=e,!(!t.done&&this.body.position.distanceTo(this.goal.position)>fj&&t.seconds<pj)){if(t.arrived=!0,!t.done){if(!t.grab&&this.spread<oj.wide*.8)return;t.done=!0,t.grab?this.close(t.point):t.loaf?(this.scraps.stuff(this.clump.map(({piece:e})=>e),t.loaf),this.clump=[]):this.letFall(),this.ambience.clink(t.point,.35)}t.linger-=e,t.linger<0&&(this.task=null)}}close(e){let t=this.body.quaternion.clone().invert(),n=e=>({piece:e,length:e.length,flex:e.flex,corners:function(e){let{geometry:t}=e.shape.mesh,n=t.getAttribute(`position`),[r,i]=[e.length/hS,e.size];return t.userData.touching.map(e=>new K(n.getX(e)*r,n.getY(e)*i,n.getZ(e)*i))}(e),at:e.position.clone().sub(this.body.position).applyQuaternion(t),facing:t.clone().multiply(e.quaternion)}),[r,i]=[Math.cos(this.spread),Math.sin(this.spread)],a=new K,o=e=>{let{corners:t,at:o,facing:s}=n(e);return t.every(t=>(a.copy(t),oS(a,e.length,e.flex).applyQuaternion(s).add(o),!bj(a,1,r,i)&&!bj(a,-1,r,i)))};this.clump=this.scraps.grab(e,o).map(n);let s=sj.thick*Math.cbrt(this.clump.length/72);this.grip=Math.max(.004,(s-cj.inside)/cj.at),this.squeeze=new hA(this.clump,{depthInArm:bj,nearest:yj,centre:new K(0,-.005,-cj.at),reach:new K(0,sj.high,sj.long)}),this.squeezing=dj}press(e){if(!(this.squeezing<=0||!this.clump.length)){this.squeeze.step(e,this.spread);for(let e=1/0,t=0;e>0&&t<14;t++)this.spread+=e=this.squeeze.jam(this.spread)*1.05}}carryClump(e){if(this.clump=this.clump.filter(({piece:e})=>!e.gone),!this.clump.length)return;let t=new K,n=new G;this.sinceLit+=e;let r=this.sinceLit>.15;r&&(this.sinceLit=0);let i=r&&cb(this.tip).toArray().map(e=>e*.8);for(let e of this.clump)t.copy(e.at).applyQuaternion(this.body.quaternion).add(this.body.position),n.copy(e.facing).premultiply(this.body.quaternion),this.scraps.flakes.place(e.piece,t,n,1,e.flat),this.squeezing>0&&this.scraps.flakes.flex(e.piece),this.scraps.flakes.show(e.piece,this.carried.value>0),r&&this.scraps.flakes.relight(e.piece,i,.42+.58*Math.min(1,Math.hypot(e.at.y/sj.high,(e.at.z+cj.at)/sj.long))**1.5)}spreadWanted(e){let{task:t}=this;return t?.grab?t.done?this.grip:oj.wide:t?t.arrived?oj.wide:this.grip:this.clump.length?this.grip:this.held?e?.meat?oj.wide:oj.idle:oj.shut}update(e,t,n){let{goal:r,body:i,task:a}=this;a?this.lean(a):this.held?this.carry(t):(r.position.copy(rj.position),r.quaternion.copy(Sj));let o=1-Math.exp(-(this.held?15:9)*e);i.position.lerp(r.position,o),i.quaternion.slerp(r.quaternion,o),a&&this.work(e);let s=i.position.distanceTo(rj.position);this.carried.value=!a&&(this.held||s>.15)?1:0;let c=this.spreadWanted(n);this.spread=U.damp(this.spread,c,22,e),this.press(e);for(let{arm:e,side:t}of this.arms)e.rotation.y=-t*this.spread;this.carryClump(e),this.squeezing-=e;for(let{thing:t,pieces:n}of this.tossed){t.position.lerp(t.goal.position,1-Math.exp(-11*e));for(let{piece:e,offset:r}of n)e.gone||this.scraps.flakes.place(e,t.position.clone().add(r),e.quaternion)}this.shadow.material.uniforms.strength.value=.6*Math.exp(-s*40);for(let e of this.scraps.kitchen.batch.loaves)e.offered=e===a?.loaf||!!n?.meat&&e===n.loaf;this.glow=U.damp(this.glow,n?.tongs&&!this.held?1:0,10,e);for(let e of this.materials)e.emissive.set(0xffc27a).multiplyScalar(this.glow*.045)}},wj=160,Tj=1/360,Ej=8,eM=.25,tM=150,nM=320,rM=new K(2.1,2.44,-8.55),iM=5,aM=`
  uniform vec3 sections[ 8 ];
  uniform vec2 span;
  uniform vec2 extent;
  uniform vec3 toLamp;
  uniform float relief;
  float outside( vec3 p ) {
    float k = clamp( ( p.y - span.x ) / ( span.y - span.x ), 0.0, 1.0 ) * 7.0;
    int low = int( min( k, 6.0 ) );
    vec3 s = mix( sections[ low ], sections[ low + 1 ], k - float( low ) );
    return max( length( vec2( p.x / s.x, ( p.z - s.z ) / s.y ) ) - 1.0, ( span.x - p.y ) * 40.0 );
  }
  float travel( vec3 start, vec3 ray ) {
    float near = 0.0, far = 0.0;
    for ( int i = 0; i < 24; i ++ ) {
      far += 0.012;
      if ( outside( start + ray * far ) > 0.0 ) break;
      near = far;
    }
    for ( int i = 0; i < 8; i ++ ) {
      float middle = 0.5 * ( near + far );
      if ( outside( start + ray * middle ) > 0.0 ) far = middle; else near = middle;
    }
    return near;
  }
  vec3 onSurface( vec2 at ) { return vec3( ( at.x - 0.5 ) * extent.x, 0.0, ( 0.5 - at.y ) * extent.y ); }
  vec2 slopeAt( sampler2D water, vec2 at ) {
    vec2 cell = vec2( 1.0 / ${wj}.0 );
    float east = texture2D( water, at + vec2( cell.x, 0.0 ) ).r, west = texture2D( water, at - vec2( cell.x, 0.0 ) ).r;
    float north = texture2D( water, at + vec2( 0.0, cell.y ) ).r, south = texture2D( water, at - vec2( 0.0, cell.y ) ).r;
    return 0.001 * relief * vec2( ( east - west ) / ( 2.0 * cell.x * extent.x ), - ( north - south ) / ( 2.0 * cell.y * extent.y ) );
  }`,oM=`varying vec2 at; void main() { at = uv; gl_Position = vec4( position.xy, 0.0, 1.0 ); }`,sM=`
  uniform sampler2D water;
  uniform vec2 pull;
  uniform float swirl;
  uniform float foam;
  uniform float centre;
  uniform float time;
  uniform float drag;
  varying vec2 at;
  ${aM}
  float hash( vec2 p ) { return fract( sin( dot( p, vec2( 127.1, 311.7 ) ) ) * 43758.5453 ); }
  float grain( vec2 p ) { vec2 c = floor( p ), f = fract( p ); f = f * f * ( 3.0 - 2.0 * f );
    return mix( mix( hash( c ), hash( c + vec2( 1, 0 ) ), f.x ), mix( hash( c + vec2( 0, 1 ) ), hash( c + vec2( 1, 1 ) ), f.x ), f.y ); }
  float beside( vec2 where, float own ) { return outside( onSurface( where ) ) > 0.0 ? own : texture2D( water, where ).r; }
  void main() {
    vec4 state = texture2D( water, at );
    vec3 p = onSurface( at );
    vec2 cell = vec2( 1.0 / ${wj}.0 );
    if ( outside( p ) > 0.0 ) { gl_FragColor = vec4( texture2D( water, at + normalize( 0.5 - at ) * cell * 1.5 ).r, 0.0, 0.0, 0.0 ); return; }
    float across = beside( at + vec2( cell.x, 0.0 ), state.r ) + beside( at - vec2( cell.x, 0.0 ), state.r ) - 2.0 * state.r;
    float along = beside( at + vec2( 0.0, cell.y ), state.r ) + beside( at - vec2( 0.0, cell.y ), state.r ) - 2.0 * state.r;
    state.g = ( state.g + across * pull.x + along * pull.y ) * drag;

    vec2 around = p.xz - vec2( 0.0, centre );
    float r = length( around ) + 1e-4;
    vec2 sideways = vec2( - around.y, around.x ) / r;
    if ( swirl > 0.001 ) {
      float funnel = - 15.0 * exp( - r * r / 0.0011 ) + 3.0 * smoothstep( 0.03, 0.10, r );
      float arms = sin( atan( around.y, around.x ) * 3.0 + 34.0 * sqrt( r ) + time * 13.0 ) * 2.6 * smoothstep( 0.012, 0.05, r );
      float chop = ( grain( p.xz * 95.0 + time * vec2( 3.1, - 2.3 ) ) - 0.5 ) * 6.0;
      state.g += ( swirl * ( funnel + arms + chop ) - state.r ) * 0.0040 * swirl;
    }
    state.r = ( state.r + state.g ) * 0.99985;

    float turning = swirl * 0.55 * smoothstep( 0.0, 0.03, r ) / ( 1.0 + r * 9.0 );
    vec2 back = p.xz - ( sideways * turning - around / r * swirl * 0.06 ) * ${Tj.toFixed(6)};
    float carried = texture2D( water, vec2( back.x / extent.x + 0.5, 0.5 - back.y / extent.y ) ).b;
    float rim = smoothstep( - 0.42, - 0.05, outside( p ) );
    float churned = foam * ( 0.25 + 1.1 * rim ) * smoothstep( 0.42, 0.75, grain( p.xz * 60.0 - time * vec2( 4.0, 2.7 ) ) );
    state.b = clamp( carried * 0.9975 + churned * 0.012, 0.0, 1.0 );
    gl_FragColor = state;
  }`,cM=`
  uniform sampler2D water;
  uniform vec4 fall;
  varying vec2 at;
  ${aM}
  void main() {
    vec4 state = texture2D( water, at );
    float near = max( 0.0, 1.0 - length( ( at - fall.xy ) * extent ) / fall.z );
    state.r -= fall.w * ( 0.5 - 0.5 * cos( near * 3.14159265 ) );
    gl_FragColor = state;
  }`,lM={vertexShader:`
    uniform sampler2D water;
    uniform bool resting;
    varying vec3 vCalm;
    varying vec3 vBent;
    ${aM}
    void main() {
      vec3 start = onSurface( uv );
      if ( outside( start ) > 0.0 ) { gl_Position = vec4( 2.0, 2.0, 2.0, 1.0 ); return; }
      vec2 slope = resting ? vec2( 0.0 ) : slopeAt( water, uv );
      vec3 straight = refract( - toLamp, vec3( 0.0, 1.0, 0.0 ), 0.75 );
      vec3 bent = refract( - toLamp, normalize( vec3( - slope.x, 1.0, - slope.y ) ), 0.75 );
      vCalm = start + straight * travel( start, straight );
      vBent = start + bent * travel( start, bent );
      gl_Position = vec4( vBent.x / extent.x * 2.0, - vBent.z / extent.y * 2.0, 0.0, 1.0 );
    }`,fragmentShader:`
    varying vec3 vCalm;
    varying vec3 vBent;
    void main() {
      float calm = length( cross( dFdx( vCalm ), dFdy( vCalm ) ) );
      float bent = length( cross( dFdx( vBent ), dFdy( vBent ) ) );
      gl_FragColor = vec4( min( calm / max( bent, 1e-9 ), 9.0 ), 0.0, 0.0, 1.0 );
    }`},uM={vertexShader:`
    uniform sampler2D water;
    varying vec3 vWorld;
    varying vec2 vUv;
    void main() {
      vUv = uv;
      vec4 world = modelMatrix * vec4( position, 1.0 );
      world.y += textureLod( water, uv, 0.0 ).r * 0.001;
      vWorld = world.xyz;
      gl_Position = projectionMatrix * viewMatrix * world;
    }`,fragmentShader:`
    uniform sampler2D water;
    uniform sampler2D caustic;
    uniform sampler2D restingCaustic;
    uniform samplerCube surroundings;
    uniform vec3 origin;
    uniform vec3 light;
    uniform vec3 absorb;
    uniform vec2 throat;
    uniform vec3 plughole;
    uniform float shore;
    varying vec3 vWorld;
    varying vec2 vUv;
    ${ix}
    ${aM}
    float hash( vec2 p ) { return fract( sin( dot( p, vec2( 127.1, 311.7 ) ) ) * 43758.5453 ); }
    float bubbles( vec2 p ) {
      vec2 cell = floor( p );
      float nearest = 1.0;
      for ( int x = - 1; x <= 1; x ++ ) for ( int y = - 1; y <= 1; y ++ ) {
        vec2 c = cell + vec2( x, y );
        nearest = min( nearest, length( p - c - 0.2 - 0.6 * vec2( hash( c ), hash( c + 5.3 ) ) ) / ( 0.35 + 0.45 * hash( c + 9.1 ) ) );
      }
      return smoothstep( 1.0, 0.55, nearest ) * ( 0.72 + 0.28 * smoothstep( 0.35, 0.75, nearest ) );
    }
    vec3 porcelain( vec3 hit, float path ) {
      float depth = smoothstep( span.x - throat.x * 0.25, span.x + throat.x, hit.y );
      float drain = 1.0 - smoothstep( 0.55, 1.05, length( ( hit.xz - vec2( 0.0, sections[ 0 ].z ) ) / max( sections[ 0 ].xy, vec2( 0.004 ) ) ) * ( 1.0 + 0.6 * depth ) );
      float plug = 1.0 - smoothstep( plughole.z * 0.82, plughole.z * 1.05 + 1e-4, length( hit.xz - plughole.xy ) );
      vec2 landing = vec2( hit.x / extent.x + 0.5, 0.5 - hit.z / extent.y );
      float focused = ( texture2D( caustic, landing ).r + 0.15 ) / ( texture2D( restingCaustic, landing ).r + 0.15 );
      float lit = mix( throat.y, 1.0, depth ) * ( 0.26 + 0.74 * focused );
      return vec3( 0.87, 0.86, 0.82 ) * light * lit * mix( 1.0, 0.10, max( plug, drain * step( 0.02, throat.x ) ) ) * exp( - absorb * ( path + max( - hit.y, 0.0 ) ) );
    }
    vec3 seenAlong( vec3 start, vec3 ray ) {
      float path = travel( start, ray );
      return porcelain( start + ray * path, path );
    }
    void main() {
      vec3 local = vWorld - origin;
      vec4 state = texture2D( water, vUv );
      vec2 slope = slopeAt( water, vUv );
      float toWall = outside( vec3( local.x, 0.0, local.z ) );
      slope += normalize( local.xz + 1e-5 ) * smoothstep( - 0.035, 0.0, toWall ) * 0.55;
      vec3 normal = normalize( vec3( - slope.x, 1.0, - slope.y ) );
      vec3 view = normalize( vWorld - cameraPosition );
      vec3 through = vec3(
        seenAlong( local, refract( view, normal, 1.0 / 1.329 ) ).r,
        seenAlong( local, refract( view, normal, 1.0 / 1.333 ) ).g,
        seenAlong( local, refract( view, normal, 1.0 / 1.340 ) ).b );
      vec3 bounce = reflect( view, normal );
      bounce.y = abs( bounce.y );
      vec3 mirrored = min( textureCube( surroundings, boxProject( bounce, vWorld, probeCustomer ) ).rgb, vec3( 16.0 ) );
      float fresnel = 0.022 + 0.978 * pow( 1.0 - clamp( dot( - view, normal ), 0.0, 1.0 ), 5.0 );
      vec3 colour = mix( through, mirrored, fresnel );
      float froth = smoothstep( 0.03, 0.62, state.b );
      if ( froth > 0.0 ) {
        float cells = max( bubbles( local.xz * 210.0 ) * smoothstep( 0.10, 0.45, froth ), bubbles( local.xz * 430.0 + 3.0 ) * smoothstep( 0.0, 0.7, froth ) );
        colour = mix( colour, vec3( 0.93, 0.95, 0.95 ) * light * ( 0.80 + 0.25 * normal.x ), clamp( cells * 0.75 + froth * froth * 0.80, 0.0, 0.94 ) );
      }
      float shallow = travel( vec3( local.x, 0.0, local.z ), vec3( 0.0, - 1.0, 0.0 ) );
      gl_FragColor = vec4( colour, smoothstep( 0.0, shore, shallow ) );
    }`},dM=class{constructor({renderer:e,position:t,extent:n,surroundings:r,room:i,light:a,absorb:o,sections:s,span:c,throat:l,plughole:u=new K,shore:d=.004,relief:f=1,damping:p=1.1}){this.renderer=e,this.extent=n;let m={type:_,depthBuffer:!1};this.states=[0,1].map(()=>new nr(wj,wj,m)),[this.light,this.restingLight]=[0,1].map(()=>new nr(nM,nM,m));let h=Math.min(1,.48/this.stiffness(n.x,n.y).reduce((e,t)=>e+t)),[g,v]=this.stiffness(n.x,n.y).map(e=>e*h);this.uniforms={...i,surroundings:r,sections:{value:s},span:{value:c},throat:{value:l},plughole:{value:u},shore:{value:d},relief:{value:f},extent:{value:n},toLamp:{value:rM.clone().sub(t).normalize()},water:{value:null},caustic:{value:this.light.texture},restingCaustic:{value:this.restingLight.texture},resting:{value:!1},origin:{value:t.clone()},light:{value:a},absorb:{value:o},pull:{value:new W(g,v)},drag:{value:Math.exp(-p*Tj)},swirl:{value:0},foam:{value:0},centre:{value:0},time:{value:0},fall:{value:new er}};let y=e=>new p6(new mf({uniforms:this.uniforms,vertexShader:oM,fragmentShader:e,depthTest:!1,depthWrite:!1}));this.simulation=y(sM),this.dropping=y(cM),this.rays=new Z(new nf(1,1,tM,tM),new mf({uniforms:this.uniforms,...lM,side:2,depthTest:!1,depthWrite:!1,transparent:!0,blending:5,blendSrc:201,blendDst:201})),this.rays.frustumCulled=!1,this.camera=new lm;let b=new Cl(.5,96).rotateX(-Math.PI/2).scale(n.x,1,n.y);this.mesh=new Z(b,new mf({uniforms:this.uniforms,...uM,transparent:!0})),this.mesh.position.copy(t),this.falls=[],this.pending=0,this.restless=iM,this.uniforms.water.value=this.states[0].texture,this.uniforms.resting.value=!0,this.castLight(this.restingLight),this.uniforms.resting.value=!1}castLight(e){let{renderer:t}=this,{autoClear:n}=t;t.setRenderTarget(e),t.clear(),t.autoClear=!1,t.render(this.rays,this.camera),t.autoClear=n,t.setRenderTarget(null)}stiffness(e,t){return[e,t].map(e=>(eM*Tj/(e/wj))**2)}poke(e,t,n){this.falls.push(new er((e.x-this.mesh.position.x)/this.extent.x+.5,.5-(e.z-this.mesh.position.z)/this.extent.y,n*this.extent.x,t*1e3))}pokeAnywhere(e,t){let{x:n,z:r}=this.mesh.position;this.poke({x:n+(Math.random()-.5)*this.extent.x*.6,z:r+(Math.random()-.5)*this.extent.y*.6},e,t)}pass(e){let[t,n]=this.states;this.uniforms.water.value=t.texture,this.renderer.setRenderTarget(n),e.render(this.renderer),this.states.reverse()}update(e,t){let{uniforms:n,renderer:r}=this;if((this.falls.length||n.swirl.value>.001||n.foam.value>.001)&&(this.restless=iM),this.restless<=0)return;this.restless-=e,n.time.value=t%600;let i=r.getRenderTarget();for(let e of this.falls)n.fall.value.copy(e),this.pass(this.dropping);for(this.falls.length=0,this.pending=Math.min(this.pending+e,Ej*Tj);this.pending>=Tj;this.pending-=Tj)this.pass(this.simulation);n.water.value=this.states[0].texture,this.castLight(this.light),r.setRenderTarget(i)}},fM=-.012,pM=[[.751,.018,.018],[.757,.05,.06],[.764,.068,.09],[.771,.082,.114],[.778,.092,.129],[.785,.097,.137],[.792,.101,.144],[.799,.105,.15]],mM=class{constructor({x:e,y:t,wall:n,spout:r,basin:i},a,o,s,c){this.ambience=s,this.suds=0,this.depth=0,this.nozzle=new K(n-r[0],r[1],-t);let l=new K(e,i,-t),u=sC(o,l,.16),d=new K(1.3,1.2,1.08),f=pM[0][0]-i;this.level=i,this.pool=new dM({renderer:c,position:l,light:d,extent:new W(.21,.3),surroundings:T8.washroomSharp,room:tx,absorb:new K(2.2,.7,.5),damping:1.6,relief:2.4,sections:pM.map(([,e,t])=>new K(e,t,0)),span:new W(f,pM.at(-1)[0]-i),throat:new W(.004,.8),plughole:new K(0,0,.021)}),this.stream=new pT({nozzle:this.nozzle,fall:this.nozzle.y-i,radius:.0062,light:u,surroundings:T8.washroomSharp,time:this.pool.uniforms.time}),this.pool.mesh.visible=!1,a.add(this.pool.mesh,this.stream.mesh)}get running(){return this.stream.running}toggle(){this.stream.toggle(),this.ambience.faucet(`basin`,this.nozzle,this.running)}update(e,t){this.stream.update(e);let{landing:n}=this.stream;this.depth=U.clamp(this.depth+e*(n?.22:-.16),0,1);let{mesh:r,uniforms:i}=this.pool;if(r.visible=this.depth>.01,r.visible){if(r.position.y=this.level+fM*(1-U.smoothstep(this.depth,0,1)),i.swirl.value=n?0:.22*this.depth,i.foam.value=n?.05+.75*this.suds:0,n){let e=this.nozzle.clone();e.x+=(Math.random()-.5)*.012,e.z+=(Math.random()-.5)*.012,this.pool.poke(e,.0014+Math.random()*.0018,.06)}this.pool.update(e,t)}}},hM=320,gM={across:.092,along:.132},_M=new K(1.3,1.2,1.08),vM=.07,yM={vertexShader:`
    attribute vec3 bubble;
    varying vec3 vWorld;
    varying vec3 vFacing;
    varying vec3 vBubble;
    void main() {
      vec4 world = modelMatrix * instanceMatrix * vec4( position, 1.0 );
      vWorld = world.xyz;
      vFacing = position;
      vBubble = bubble;
      gl_Position = projectionMatrix * viewMatrix * world;
    }`,fragmentShader:`
    uniform samplerCube surroundings;
    uniform vec3 light;
    uniform float time;
    varying vec3 vWorld;
    varying vec3 vFacing;
    varying vec3 vBubble;
    ${ix}
    void main() {
      vec3 normal = normalize( vFacing );
      vec3 view = normalize( vWorld - cameraPosition );
      float facing = abs( dot( view, normal ) );
      float edge = pow( 1.0 - facing, 3.0 );
      vec3 front = min( textureCube( surroundings, boxProject( reflect( view, normal ), vWorld, probeCustomer ) ).rgb, vec3( 14.0 ) );
      vec3 behind = min( textureCube( surroundings, boxProject( reflect( view, - normal * vec3( 1.0, - 1.0, 1.0 ) ), vWorld, probeCustomer ) ).rgb, vec3( 14.0 ) );
      float film = 1.3 + 1.1 * normal.y + 0.5 * sin( normal.x * 4.0 + vBubble.x * 20.0 + time * 0.9 ) + 0.35 * sin( normal.z * 6.0 - time * 0.6 );
      vec3 rainbow = 0.5 + 0.5 * cos( 6.28318 * ( film * ( 0.55 + 0.45 * facing ) * vec3( 1.0, 1.22, 1.45 ) + vBubble.x ) );
      vec3 sheen = ( front + behind * 0.45 ) * mix( vec3( 1.0 ), rainbow * 1.6, 0.65 ) * ( 0.045 + 0.75 * edge );
      float rim = smoothstep( 0.62, 0.16, facing );
      float milky = vBubble.y * ( 0.30 + 0.45 * rim );
      vec3 colour = sheen + vec3( 0.96, 0.95, 0.95 ) * light * milky * ( 0.62 + 0.38 * normal.y ) * ( 1.0 - 0.42 * rim );
      float cover = clamp( milky + 0.05 + 0.40 * edge, 0.0, 1.0 );
      gl_FragColor = vec4( colour, cover ) * vBubble.z;
    }`},bM=class{constructor(e,t){this.faucet=t;let n=new tf(1,3);this.look=new cc(new Float32Array(hM*3),3).setUsage(_t),n.setAttribute(`bubble`,this.look),this.uniforms={...tx,surroundings:T8.washroomSharp,light:{value:_M},time:{value:0}},this.mesh=new gc(n,new mf({...yM,uniforms:this.uniforms,transparent:!0,depthWrite:!1,premultipliedAlpha:!0}),hM),this.mesh.frustumCulled=!1,this.mesh.renderOrder=2,this.mesh.count=0,e.add(this.mesh),this.bubbles=[],this.lather=0,this.matrix=new J,this.upright=new G,this.scale=new K}feed(e){this.lather=Math.min(1,this.lather+e)}whip(e){if(this.bubbles.length>=hM)return;let{nozzle:t,pool:n}=this.faucet,r=Math.random()*Math.PI*2,i=.01+Math.random()*.022;this.bubbles.push({position:new K(t.x+Math.cos(r)*i,n.mesh.position.y+(e?.012:0),t.z+Math.sin(r)*i),velocity:e?new K((Math.random()-.65)*.09,.1+Math.random()*.1,(Math.random()-.5)*.1):new K(Math.cos(r),0,Math.sin(r)).multiplyScalar(.05+Math.random()*.1),size:e?.004+Math.random()**2*.009:.0016+Math.random()**3*.0085,life:e?2.5+Math.random()*4:3+Math.random()*7,airborne:e,grown:0,popping:0,tint:Math.random(),lift:Math.random()**2})}update(e){let{pool:t,running:n,depth:r}=this.faucet,i=n&&r>.15;if(i&&this.lather>.02){let t=this.lather*e;for(let e=t*240;e>Math.random();e--)this.whip(!1);Math.random()<t*3.2&&this.whip(!0)}i&&(this.lather=Math.max(0,this.lather-e/9)),this.faucet.suds=this.lather,this.uniforms.time.value+=e;let a=t.mesh.position;for(let t of this.bubbles)t.grown=Math.min(1,t.grown+e*6),t.life-=e,t.airborne?this.drift(t,e):this.float(t,a,r,e),t.life<0&&(t.popping+=e);this.huddle(e),this.bubbles=this.bubbles.filter(({popping:e})=>e<vM),this.draw()}drift(e,t){let{position:n,velocity:r,size:i,tint:a}=e,o=this.uniforms.time.value;r.y+=(.075-i*4-r.y)*t*.8,r.x+=(Math.sin(o*1.1+a*30)*.035-r.x)*t*.7,r.z+=(Math.cos(o*.8+a*50)*.045-r.z)*t*.7,n.addScaledVector(r,t)}float(e,t,n,r){let{position:i,velocity:a,size:o,lift:s}=e;a.multiplyScalar(Math.exp(-2.2*r));let c=i.x-t.x,l=i.z-t.z;this.faucet.running||(a.x+=(-c*.8-l*1.6)*r*n,a.z+=(-l*.8+c*1.6)*r*n,n<.05&&(e.life-=r*2)),i.addScaledVector(a,r);let u=.55+.45*n,d=Math.hypot((i.x-t.x)/(gM.across*u),(i.z-t.z)/(gM.along*u));d>1&&(i.x=t.x+(i.x-t.x)/d,i.z=t.z+(i.z-t.z)/d),i.y=t.y+o*(.35+.9*s*Math.min(1,e.crowd??0))}huddle(e){let t=this.bubbles.filter(({airborne:e})=>!e);for(let e of t)e.crowd=0;for(let n=0;n<t.length;n++){let r=t[n];for(let i=n+1;i<t.length;i++){let n=t[i],a=r.position.x-n.position.x,o=r.position.z-n.position.z,s=r.size+n.size,c=a*a+o*o;if(c>s*s*4)continue;let l=Math.sqrt(c)||1e-5;r.crowd+=.2,n.crowd+=.2;let u=(l<s*.8?1.4:-.25)*e*s/l;r.position.x+=a*u,r.position.z+=o*u,n.position.x-=a*u,n.position.z-=o*u}}}draw(){this.mesh.count=this.bubbles.length,this.mesh.visible=this.mesh.count>0,this.bubbles.forEach((e,t)=>{let n=e.popping/vM;this.scale.setScalar(e.size*e.grown*(1+.35*n)),this.mesh.setMatrixAt(t,this.matrix.compose(e.position,this.upright,this.scale)),this.look.setXYZ(t,e.tint,+!e.airborne,1-n)}),this.mesh.instanceMatrix.needsUpdate=this.look.needsUpdate=!0}},xM=40,SM=14,CM=.42,wM=11,TM=.3,EM=4.2,eN=.075,tN={x:.205,back:.1,front:.13,half:.166},nN=[[0,.7515],[.1,.7525],[.3,.7565],[.55,.7655],[.75,.778],[.9,.797],[1,.82],[1.12,.848]],rN=new K(1.3,1.2,1.08),iN=new K(-.25,.95,.18).normalize();function aN(e){let t=Math.max(1,nN.findIndex(([t])=>t>=e)),[[n,r],[i,a]]=[nN[t-1],nN[t]];return U.lerp(r,a,U.clamp((e-n)/(i-n),0,1))}var oN={vertexShader:`
    varying vec3 vWorld;
    void main() {
      vec4 world = modelMatrix * vec4( position, 1.0 );
      vWorld = world.xyz;
      gl_Position = projectionMatrix * viewMatrix * world;
    }`,fragmentShader:`
    uniform vec4 beads[ ${xM} ];
    uniform int beadCount;
    uniform vec4 threadFrom[ ${SM} ];
    uniform vec4 threadTo[ ${SM} ];
    uniform int threadCount;
    uniform vec3 low;
    uniform vec3 high;
    uniform vec3 light;
    uniform vec3 toLamp;
    uniform float pixel;
    uniform mat4 projectionMatrix;
    uniform samplerCube surroundings;
    varying vec3 vWorld;
    ${ix}
    float melt( float a, float b ) {
      float h = max( 0.0070 - abs( a - b ), 0.0 ) / 0.0070;
      return min( a, b ) - h * h * 0.0070 * 0.25;
    }
    float gel( vec3 p ) {
      float d = 1.0;
      for ( int i = 0; i < beadCount; i ++ ) d = melt( d, length( p - beads[ i ].xyz ) - beads[ i ].w );
      for ( int i = 0; i < threadCount; i ++ ) {
        vec3 along = threadTo[ i ].xyz - threadFrom[ i ].xyz, from = p - threadFrom[ i ].xyz;
        float h = clamp( dot( from, along ) / max( dot( along, along ), 1e-9 ), 0.0, 1.0 );
        d = melt( d, length( from - along * h ) - mix( threadFrom[ i ].w, threadTo[ i ].w, h ) );
      }
      return d;
    }
    vec3 normalAt( vec3 p ) {
      vec2 e = vec2( 0.0004, - 0.0004 );
      return normalize( e.xyy * gel( p + e.xyy ) + e.yyx * gel( p + e.yyx ) + e.yxy * gel( p + e.yxy ) + e.xxx * gel( p + e.xxx ) );
    }
    void main() {
      vec3 ray = normalize( vWorld - cameraPosition );
      vec3 a = ( low - cameraPosition ) / ray, b = ( high - cameraPosition ) / ray;
      vec3 near = min( a, b ), far = max( a, b );
      float t = max( max( max( near.x, near.y ), near.z ), 0.0 ), end = min( min( far.x, far.y ), far.z );
      float closest = 1e3, at = t;
      for ( int i = 0; i < 44; i ++ ) {
        float d = gel( cameraPosition + ray * t );
        float relative = d / ( t * pixel );
        if ( relative < closest ) { closest = relative; at = t; }
        if ( d < 0.00012 || t > end ) break;
        t += max( d * 0.9, 0.00015 );
      }
      float cover = 1.0 - smoothstep( 0.3, 1.3, closest );
      if ( cover < 0.02 ) discard;
      vec3 p = cameraPosition + ray * at;
      vec3 normal = normalAt( p );
      vec3 inward = refract( ray, normal, 1.0 / 1.40 );
      float depth = 0.0;
      for ( int i = 1; i <= 7; i ++ ) depth += clamp( 0.5 - gel( p + inward * float( i ) * 0.0018 ) / 0.0024, 0.0, 1.0 ) * 0.0018;
      vec3 stained = exp( - vec3( 8.0, 175.0, 92.0 ) * ( depth + 0.0012 ) );
      float wrap = 0.62 + 0.38 * dot( normal, toLamp );
      vec3 milk = vec3( 0.84, 0.27, 0.41 ) * light * wrap;
      vec3 clear = vec3( 0.86, 0.84, 0.80 ) * light * stained * ( 0.85 + 0.35 * pow( max( dot( inward, - toLamp ), 0.0 ), 2.0 ) );
      vec3 colour = mix( clear, milk, 1.0 - exp( - depth * 85.0 ) ) * mix( 0.62, 1.0, smoothstep( 0.0, 0.55, normal.y ) );
      vec3 mirrored = min( textureCube( surroundings, boxProject( reflect( ray, normal ), p, probeCustomer ) ).rgb, vec3( 14.0 ) );
      float fresnel = 0.028 + 0.972 * pow( 1.0 - max( dot( - ray, normal ), 0.0 ), 5.0 );
      float glint = pow( max( dot( reflect( ray, normal ), toLamp ), 0.0 ), 260.0 ) * 5.0;
      gl_FragColor = vec4( mix( colour, mirrored, fresnel ) + glint, cover );
      vec4 clip = projectionMatrix * viewMatrix * vec4( p, 1.0 );
      gl_FragDepth = clip.z / clip.w * 0.5 + 0.5;
    }`},sN=class{constructor({y:e,wall:t,soap:n},r,i,a){Object.assign(this,{faucet:i,ambience:a}),this.pump=r.getObjectByName(`wcpump`),this.pump.traverse(e=>e.matrixAutoUpdate=!0),this.spout=new K(t-n[1],n[2]-.003,-(e+n[0])),this.drain=new K(t-tN.x,0,-e),this.box=new Z(new Sl(.15,.24,.13)),this.box.position.set(t-.07,1.065,this.spout.z),this.box.updateMatrixWorld();let o=e=>Array.from({length:e},()=>new er);this.uniforms={beads:{value:o(xM)},beadCount:{value:0},threadFrom:{value:o(SM)},threadTo:{value:o(SM)},threadCount:{value:0},low:{value:new K},high:{value:new K},light:{value:rN},toLamp:{value:iN},pixel:{value:.001},surroundings:T8.washroomSharp,...tx},this.gel=new Z(new Sl(1,1,1),new mf({...oN,uniforms:this.uniforms,transparent:!0,side:1})),this.gel.frustumCulled=!1,this.gel.visible=!1,this.gel.onBeforeRender=(e,t,n)=>{this.uniforms.pixel.value=2/(n.projectionMatrix.elements[5]*(e.getRenderTarget()?.height??innerHeight)),this.uniforms.pixel.needsUpdate=!0},r.add(this.gel),this.suds=new bM(r,i),this.beads=[],this.toEmit=0,this.pushed=1/0}push(){this.pushed<CM*.7||(this.pushed=0,this.toEmit=wM,this.last=null,this.landed=!1,this.ambience.squirt(this.spout))}emit(){let e=1-this.toEmit/wM,t=this.toEmit===1;--this.toEmit;let n=this.spout.clone();n.x+=(Math.random()-.5)*6e-4;let r={position:n,falling:!0,speed:.1,held:t?.9+Math.random()*.8:0,ahead:this.last,size:t?.0022:.003+.0022*Math.sin(Math.PI*Math.min(1,e+.15)),pace:.45+Math.random()*.9,flat:0,side:Math.random()*Math.PI*2};this.last=r,this.beads.push(r),this.beads.length>xM&&this.beads.shift()}update(e){this.pushed+=e;let t=Math.min(1,this.pushed/CM);for(this.pump.position.x=.011*Math.sin(Math.PI*Math.min(1,t*1.05))**.7||0;this.toEmit>0&&this.pushed>=.05+(1-this.toEmit/wM)*TM;)this.emit();for(let t of this.beads)(t.falling?this.fall:this.creep).call(this,t,e);this.spread(e),this.beads=this.beads.filter(({size:e})=>e>7e-4),this.draw(),this.suds.update(e)}inBasin({x:e,z:t}){let n=e-this.drain.x,r=t-this.drain.z;return Math.hypot(n/(n>0?tN.back:tN.front),r/tN.half)}fall(e,t){if(e.held>0){e.held-=t,e.position.y=this.spout.y-e.size*.6;return}e.speed+=EM*t,e.position.y-=e.speed*t;let n=aN(this.inBasin(e.position));e.position.y>n+e.size*.5||(e.position.y=n,e.position.x+=Math.cos(e.side)*.0035,e.position.z+=Math.sin(e.side)*.0035,e.falling=!1,this.landed||this.ambience.pat(e.position,.35),this.landed=!0)}creep(e,t){let{position:n}=e,r=this.faucet.running;e.flat=Math.min(1,e.flat+t*4);let i=this.inBasin(n),a=Math.min(1,t*e.pace*(r?.75:.03+.085*i)/Math.max(i,.02));n.x-=(n.x-this.drain.x)*a,n.z-=(n.z-this.drain.z)*a,r?(e.size-=t*.0024,this.suds.feed(t*.16)):i<.1&&(e.size-=t*.0016)}spread(e){let t=this.beads.filter(({falling:e})=>!e);for(let n=0;n<t.length;n++)for(let r=n+1;r<t.length;r++){let[i,a]=[t[n],t[r]],o=i.position.x-a.position.x,s=i.position.z-a.position.z,c=Math.hypot(o,s)||1e-5,l=(i.size+a.size)*.85-c;if(l<=0)continue;let u=Math.min(1,e*5)*l*.5/c;i.position.x+=o*u,i.position.z+=s*u,a.position.x-=o*u,a.position.z-=s*u}for(let e of t)e.position.y=aN(this.inBasin(e.position))}draw(){let{beads:e,beadCount:t,threadFrom:n,threadTo:r,threadCount:i,low:a,high:o}=this.uniforms;if(this.gel.visible=this.beads.length>0,!this.gel.visible)return;a.value.setScalar(1/0),o.value.setScalar(-1/0),this.beads.forEach(({position:t,size:n,flat:r},i)=>{let s=n*(.78+.97*r);e.value[i].set(t.x,t.y+n*(.5-.9*r),t.z,s),a.value.min(t),o.value.max(t)}),t.value=this.beads.length;let s=0;for(let e of this.beads){let{ahead:t}=e;if(!t||!e.falling||s===SM)continue;let i=e.position.distanceTo(t.position);if(i>eN||t.size<.001){e.ahead=null;continue}let a=1/Math.sqrt(1+i/.014),o=1-(i/eN)**3;n.value[s].set(...e.position,e.size*a*o),r.value[s].set(...t.position,t.size*a*o),s++}i.value=s,a.value.subScalar(.016),o.value.addScalar(.016),this.gel.position.addVectors(a.value,o.value).multiplyScalar(.5),this.gel.scale.subVectors(o.value,a.value),this.gel.updateMatrix()}},cN=8.5,lN=new K(1.7,.42,.34),uN=-7.42,dN=U.smoothstep,fN=(e,t,n,r,i)=>dN(e,t,n)*(1-dN(e,r,i)),pN={vertexShader:`
    varying vec2 vUv;
    varying vec3 vNormalWorld;
    varying vec3 vWorld;
    void main() {
      vUv = uv;
      vNormalWorld = normal;
      vec4 world = modelMatrix * vec4( position, 1.0 );
      vWorld = world.xyz;
      gl_Position = projectionMatrix * viewMatrix * world;
    }`,fragmentShader:`
    uniform float time;
    uniform float flow;
    uniform vec3 light;
    uniform samplerCube surroundings;
    varying vec2 vUv;
    varying vec3 vNormalWorld;
    varying vec3 vWorld;
    float hash( vec2 p ) { return fract( sin( dot( p, vec2( 127.1, 311.7 ) ) ) * 43758.5453 ); }
    float grain( vec2 p ) {
      vec2 cell = floor( p ), f = fract( p );
      cell.x = mod( cell.x, 64.0 );
      vec2 next = vec2( mod( cell.x + 1.0, 64.0 ), cell.y );
      f = f * f * ( 3.0 - 2.0 * f );
      return mix( mix( hash( cell ), hash( next ), f.x ), mix( hash( cell + vec2( 0, 1 ) ), hash( next + vec2( 0, 1 ) ), f.x ), f.y );
    }
    float film( vec2 p ) {
      float slant = p.x * 64.0 + p.y * 5.0;
      return grain( vec2( slant, p.y * 3.0 + time * 6.5 ) ) * 0.6 + grain( vec2( slant * 2.0, p.y * 7.0 + time * 10.0 ) ) * 0.4;
    }
    void main() {
      float thick = film( vUv );
      float dx = film( vUv + vec2( 0.004, 0.0 ) ) - thick, dy = film( vUv + vec2( 0.0, 0.03 ) ) - thick;
      vec3 normal = normalize( vNormalWorld );
      vec3 along = normalize( cross( normal, vec3( 0.0, 1.0, 0.0 ) ) );
      normal = normalize( normal + along * dx * 1.6 + vec3( 0.0, dy * 1.0, 0.0 ) );
      vec3 view = normalize( vWorld - cameraPosition );
      vec3 mirrored = min( textureCube( surroundings, reflect( view, normal ) ).rgb, vec3( 9.0 ) );
      float fresnel = 0.03 + 0.97 * pow( 1.0 - abs( dot( view, normal ) ), 5.0 );
      float cover = flow * smoothstep( 0.62 - 0.42 * flow, 0.80 - 0.30 * flow, thick + ( vUv.y - 0.5 ) * 0.25 );
      float white = smoothstep( 0.62, 0.86, thick );
      vec3 colour = light * mix( vec3( 0.66, 0.72, 0.72 ), vec3( 0.95 ), white ) + mirrored * fresnel;
      gl_FragColor = vec4( colour, cover * mix( 0.34, 0.80, white ) );
    }`};function mN({x:e,wall:t,rings:n}){let r=[],i=[],a=[],o=n.length-1;n.forEach(([n,a,s,c],l)=>{for(let u=0;u<=72;u++){let d=u/72*Math.PI*2;r.push(e+(s-.002)*Math.cos(d),n,-(t-a)+(c-.002)*Math.sin(d)),i.push(u/72,l/o)}});for(let e=0;e<o;e++)for(let t=0;t<72;t++){let n=e*73+t;a.push(n,n+1,n+72+1,n+1,n+72+2,n+72+1)}let s=new fo;return s.setAttribute(`position`,new X(r,3)),s.setAttribute(`uv`,new X(i,2)),s.setIndex(a),s.computeVertexNormals(),s}function hN(e,t){let n=new Z(new Sl(...e));return n.position.set(...t),n.updateMatrixWorld(),n}var gN=class{constructor(e,t,n,r,i){Object.assign(this,{liquid:e,sheet:t,drop:n,position:r,ambience:i}),this.level=e.mesh.position.y,this.elapsed=1/0}start(e=1){this.elapsed<6.5||(this.amount=e,this.elapsed=0,this.ambience.flush(this.position))}update(e){if(this.elapsed>cN)return;this.elapsed+=e;let t=this.elapsed,{uniforms:n,mesh:r}=this.liquid,i=fN(t,.05,.35,2.9,4.3)+.35*fN(t,3.6,4.4,6,7.6),a=this.drop*this.amount*(.3*fN(t,.1,.9,1.1,1.8)-fN(t,1.1,2.7,3.7,6.9));if(r.position.y=this.level+a,n.origin.value.y=this.originLift===void 0?r.position.y:this.originLift,n.swirl.value=this.amount*fN(t,.4,1.5,3,4.6),n.foam.value=this.amount*fN(t,.15,.6,2.7,4.2),this.sheet&&(this.sheet.material.uniforms.flow.value=Math.min(i,1),this.sheet.visible=i>.002),i>.05)for(let e=0;e<2;e++)this.liquid.pokeAnywhere(.0016*i*(Math.random()-.4),.1)}},_N=class{constructor({scene:e,model:t,shapes:n,ambience:r,player:i,fixtures:a,renderer:o}){Object.assign(this,{scene:e,model:t,ambience:r,player:i,renderer:o});let{hinge:s,width:c}=n.door;this.door=new T6({scene:e,player:i,leaves:[t.getObjectByName(`door`)],hinge:[s[0],-s[1]],closed:new K(1,0,0),turn:1,width:c,sounds:{move:(e,t)=>r.door(e,t),shut:e=>r.latch(e)}}),this.fillToilet(n.toilet,a),this.fillUrinal(n.urinal,a),this.faucet=new mM(n.sink,t,a,r,o),this.soap=new sN(n.sink,t,this.faucet,r),this.buttons=[`big`,`small`].map(e=>{let n=t.getObjectByName(`wcflush${e}`);return n.traverse(e=>e.matrixAutoUpdate=!0),{node:n,since:1/0}});let l=-(n.toilet.wall-.02),u={act:null};this.targets=[{box:this.door.box,act:()=>this.door.toggle(),reach:2,swings:!0},{box:hN([2.75,2.5,.1],[.375,1.25,-7.455]),...u},{box:hN([3.1,2.5,.1],[4.05,1.25,-7.455]),...u},{box:hN([.155,.19,.05],[n.toilet.x-.046,1.012,l]),act:()=>this.flushToilet(0),reach:2},{box:hN([.11,.19,.05],[n.toilet.x+.0865,1.012,l]),act:()=>this.flushToilet(1),reach:2},{box:this.soap.box,act:()=>this.soap.push(),reach:1.8},{box:hN([.38,.4,.54],[n.toilet.x,.22,-(n.toilet.wall-.27)]),act:()=>this.flushToilet(0),reach:2,vessel:!0},{box:hN([.34,.92,.36],[n.urinal.x+.01,1,-n.urinal.y]),act:()=>this.urinalFlush.start(),reach:1.8,vessel:!0},{box:hN([.36,.3,.46],[2.82,.88,-n.sink.y]),act:()=>this.faucet.toggle(),reach:1.8,vessel:!0}],this.caster=new mh,this.nextDrip=2}flushToilet(e){this.buttons[e].since=0,this.ambience.button(this.buttons[e].node.getWorldPosition(new K).set(2.42,1,-9.41)),this.toiletFlush.start(e?.6:1)}fillToilet(e,t){let n=new K(e.x,e.level,-(e.wall-.283)),r=sC(t,n,.17),i=e.sections.map(([t,r,i])=>new K(t,r,-(e.wall-i)-n.z));this.toilet=new dM({renderer:this.renderer,position:n,light:r,extent:new W(.215,.29),surroundings:T8.washroomSharp,room:tx,absorb:lN,sections:i,span:new W(e.low-e.level,e.high-e.level),throat:new W(.075,.42)}),this.toilet.uniforms.centre.value=i[1].z;let a=new Z(mN(e),new mf({...pN,transparent:!0,depthWrite:!1,side:2,uniforms:{time:this.toilet.uniforms.time,flow:{value:0},light:{value:r},surroundings:T8.washroomSharp}}));a.visible=!1,this.model.add(this.toilet.mesh,a),this.toiletFlush=new gN(this.toilet,a,.085,n,this.ambience),this.toiletFlush.originLift=e.level}fillUrinal(e,t){let n=new K(e.x,e.level,-e.y),r=[.01,.022,.036,.05,.062,.074,.086,.098];this.urinal=new dM({renderer:this.renderer,position:n,light:sC(t,n,.14),extent:new W(.2,.2),surroundings:T8.washroomSharp,room:tx,absorb:new K(1,2,7),sections:r.map(e=>new K(e,e,0)),span:new W(-.02,.01),throat:new W(.006,.8)}),this.model.add(this.urinal.mesh),this.urinalFlush=new gN(this.urinal,null,.012,n,this.ambience)}get pools(){let e=(e,t,n=e.mesh.position)=>({middle:new W(n.x,n.z),half:t,level:()=>e.mesh.visible?e.mesh.position.y:-1/0,whirl:()=>e.uniforms.swirl.value,poke:t=>e.poke(t,.0045,.07)});return[{...e(this.toilet,new W(.075,.105)),swallows:!0},e(this.urinal,new W(.06,.06)),{...e(this.faucet.pool,new W(.095,.14)),whirl:()=>0}]}get inside(){return this.player.position.y<uN}get sealed(){return this.inside&&this.door.shut}under(e){this.caster.ray.copy(e);let t=null;for(let e of this.targets){let n=this.caster.intersectObject(e.box)[0];n&&(!t||n.distance<t.distance)&&(t={distance:n.distance,target:e})}if(!t)return null;let{act:n,reach:r,swings:i,vessel:a}=t.target;return{distance:t.distance,act:t.distance<r?n:null,swings:i,vessel:a}}pressButtons(e){for(let t of this.buttons)t.since+=e,t.node.position.z=-.0048*fN(t.since,0,.07,.2,.42)}update(e,t){this.door.update(e),this.pressButtons(e),this.soap.update(e);let n=this.inside||!this.door.shut;this.model.visible=n,this.toiletFlush.update(e),this.urinalFlush.update(e),this.faucet.update(e,t),n&&(t>this.nextDrip&&(this.nextDrip=t+1.2+Math.random()*2.2,this.toilet.poke(new K(this.toilet.mesh.position.x+.02,0,this.toilet.mesh.position.z-.06),.0032,.085),Math.random()<.5&&this.urinal.pokeAnywhere(8e-4,.08)),Math.random()<e*3&&this.toilet.pokeAnywhere(5e-4,.09),this.toilet.update(e,t),this.urinal.update(e,t))}},vN=new Y(.012,.016,.032),yN=/^(veg|yellow_onion|potted_plant|plastic_bottle|bread|crumb|meat|lemon|oil)/,bN=matchMedia(`(pointer: coarse)`).matches||new URLSearchParams(location.search).has(`lite`),xN=`/doner-simulator/assets`,SN=`${xN}/web`,CN=bN?`${xN}/lite`:SN,wN=new Cy({antialias:!1,powerPreference:`high-performance`});wN.toneMapping=6,wN.toneMappingExposure=1.3,document.body.append(wN.domElement);var TN=new e;TN.background=vN;var EN=new pm(64,1,.04,120),eP=new Tk(document.querySelector(`#splash`)),tP=new s4,nP=new d4().setDRACOLoader(new t2().setDecoderPath(`/doner-simulator/draco/`)),rP=new Cp().setResponseType(`json`),iP=new Cp().setResponseType(`arraybuffer`),aP=(e,t)=>eP.load(e,t,{"backroom.glb":31523228,"bread.glb":0xa2bdf0,"colliders.json":1241,"extinguisher.glb":0xff460,"light_backroom.exr":0x9afb71,"light_fix.exr":33726010,"light_shell.exr":0xdb593e,"light_spit_haehnchen.exr":225655,"light_spit_kalb.exr":235448,"light_street.exr":50254981,"light_volume.bin":1385328,"light_wc.exr":8991421,"liquids.json":1957,"shop.glb":0x978e244,"slicer.glb":1096396,"street.glb":91993288,"wc.glb":5337884,"lite/backroom.glb":3927232,"lite/bread.glb":134112,"lite/light_backroom.exr":2883638,"lite/light_fix.exr":9591695,"lite/light_shell.exr":4037442,"lite/light_spit_haehnchen.exr":225655,"lite/light_spit_kalb.exr":235448,"lite/light_street.exr":0xd8b41c,"lite/light_wc.exr":2518665,"lite/shop.glb":0xaa5874,"lite/street.glb":5623140,"lite/wc.glb":556744,"web/backroom.glb":9132736,"web/bread.glb":6515528,"web/light_backroom.exr":3591572,"web/light_fix.exr":0xba9fe0,"web/light_shell.exr":4536644,"web/light_spit_haehnchen.exr":124388,"web/light_spit_kalb.exr":123705,"web/light_street.exr":18347250,"web/light_wc.exr":3038220,"web/shop.glb":52630612,"web/street.glb":23628172,"web/wc.glb":2372036}[t.slice(xN.length+1)]);async function oP(e){let t=await aP(tP,`${CN}/light_${e}.exr`);return t.minFilter=t.magFilter=s,t}function sP(e){return e.channel=1,e.repeat.y=-1,e.offset.y=1,e}var cP=/^(shell|fix|vtx|emit|glass|ovendoor|ovenglass|spit_\w+|street|streetvtx|streetemit|wc|wcvtx|wcemit|wcmirror|wcpump|wcflush(big|small)|door|back|backvtx|backemit|backdoor|backscreen|fridge(door|glass)(left|right)|(clock|back)(hour|minute|second))$/,lP=/door|hour$|minute$|second$|pump$|flush/;function uP(e){for(let t=e;t;t=t.parent)if(cP.test(t.name))return t.name}function dP(e){for(let t of[e.map,e.normalMap,e.roughnessMap,e.emissiveMap])t&&(t.anisotropy=bN?4:16)}function fP(e){e.geometry.setAttribute(`baked`,e.geometry.getAttribute(`color`)),e.geometry.deleteAttribute(`color`)}var pP={wc_tile:`walltile`,wc_floor:`floor`,wc_plaster:`plaster`};function mP({room:e,lightmap:t,setting:n,shop:r}){let i={surfaces:[],fixtures:[],mirror:null},a=new Map;r.traverse(e=>e.isMesh&&a.set(e.material.name,e.material));let o=[];e.traverse(e=>e.isMesh&&o.push(e));for(let e of o){let r=uP(e),o=e.material=e.material.clone();o.vertexColors=!1;let s=a.get(pP[o.name]??o.name);if(s)for(let e of[`map`,`normalMap`,`roughnessMap`,`metalnessMap`])o[e]&&s[e]&&(o[e]=s[e]);if(dP(o),o.name===`wc_tile`&&o.normalScale.setScalar(.45),r===`wcmirror`)i.mirror=e;else if(r===`wc`||r===`back`)o.lightMap=t,ox(o,`shell`,{setting:n}),ES(o),s8(o),r===`back`&&hD(o),i.surfaces.push(o);else if(!/emit|screen/.test(r)){fP(e);let t=/door$/.test(r),a=lP.test(r);ox(o,`vertex`,{setting:t?`shop`:n}),ES(o,{moving:a}),s8(o),r===`backvtx`&&hD(o),o.name===`paper`&&(o.side=2),t||i.surfaces.push(o),a||i.fixtures.push(e)}}return i}var hP={name:`MirrorGlass`,uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`uniform mat4 textureMatrix; varying vec4 vMirror; varying vec2 vUv;
    void main() { vUv = uv; vMirror = textureMatrix * vec4( position, 1.0 ); gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 ); }`,fragmentShader:`uniform vec3 color; uniform sampler2D tDiffuse; varying vec4 vMirror; varying vec2 vUv;
    float hash( vec2 p ) { return fract( sin( dot( p, vec2( 127.1, 311.7 ) ) ) * 43758.5453 ); }
    float cloud( vec2 p ) { vec2 c = floor( p ), f = fract( p ); f = f * f * ( 3.0 - 2.0 * f );
      return mix( mix( hash( c ), hash( c + vec2( 1, 0 ) ), f.x ), mix( hash( c + vec2( 0, 1 ) ), hash( c + vec2( 1, 1 ) ), f.x ), f.y ); }
    void main() {
      vec3 seen = texture2DProj( tDiffuse, vMirror ).rgb * color;
      float film = smoothstep( 0.45, 0.85, cloud( vUv * 6.0 ) * 0.6 + cloud( vUv * 17.0 ) * 0.4 ) * 0.10;
      vec2 cell = floor( vUv * vec2( 26.0, 34.0 ) );
      float drop = step( 0.90, hash( cell ) ) * ( 1.0 - smoothstep( 0.10, 0.16, length( fract( vUv * vec2( 26.0, 34.0 ) ) - 0.3 - 0.4 * hash( cell + 3.0 ) ) ) ) * ( 1.0 - vUv.y ) * 0.35;
      gl_FragColor = vec4( mix( seen, vec3( 0.42, 0.40, 0.36 ), film + drop ), 1.0 );
    }`},gP={uniforms:{tDiffuse:{value:null},time:{value:0}},vertexShader:`varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4( position.xy, 0.0, 1.0 ); }`,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform float time;
    varying vec2 vUv;
    void main() {
      vec2 centered = vUv - 0.5;
      float edge = dot( centered, centered );
      vec2 fringe = centered * edge * 0.0035;
      vec3 color = vec3( texture2D( tDiffuse, vUv + fringe ).r, texture2D( tDiffuse, vUv ).g, texture2D( tDiffuse, vUv - fringe ).b );
      float luma = dot( color, vec3( 0.2126, 0.7152, 0.0722 ) );
      color = mix( vec3( luma ), color, 1.22 );
      color = mix( color, color * color * ( 3.0 - 2.0 * color ), 0.32 );
      color *= 1.0 - edge * 0.42;
      float grain = fract( sin( dot( gl_FragCoord.xy + fract( time ) * 91.7, vec2( 12.9898, 78.233 ) ) ) * 43758.5453 ) - 0.5;
      color += grain * 0.005 * ( 1.0 - luma * 0.6 );
      gl_FragColor = vec4( color, 1.0 );
    }`},_P=new nr(1,1,{type:_,samples:4,depthTexture:new yl(1,1)}),vP=new _6(wN,new nr(1,1,{type:_})),yP=new C6(new W(1,1),.022,.6,1.6),bP=new m6(gP);vP.addPass(new x6(_P.texture)),vP.addPass(yP),vP.addPass(new y6),vP.addPass(bP);var xP=new uD,SP=Math.min(devicePixelRatio,1.5),CP=Math.min(devicePixelRatio,.9),wP=SP;function TP(){EN.aspect=innerWidth/innerHeight,EN.fov=EN.aspect<1?78:64,EN.updateProjectionMatrix();for(let e of[wN,vP])e.setPixelRatio(wP),e.setSize(innerWidth,innerHeight);_P.setSize(Math.round(innerWidth*wP),Math.round(innerHeight*wP)),yP.setSize(innerWidth*wP/2,innerHeight*wP/2),xP.resize(innerWidth*wP,innerHeight*wP)}var EP={frames:0,since:0,calm:0,ceiling:SP};addEventListener(`resize`,TP),TP();var eF=await async function(){let[e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h]=await Promise.all([aP(nP,`${CN}/shop.glb`),oP(`shell`),oP(`fix`),oP(`street`),oP(`spit_kalb`),oP(`spit_haehnchen`),aP(nP,`${CN}/street.glb`),aP(nP,`${xN}/slicer.glb`),aP(rP,`${xN}/colliders.json`),oP(`wc`),aP(nP,`${CN}/wc.glb`),aP(rP,`${xN}/liquids.json`),aP(nP,`${CN}/bread.glb`),oP(`backroom`),aP(nP,`${CN}/backroom.glb`),aP(nP,`${xN}/extinguisher.glb`),aP(iP,`${xN}/light_volume.bin`).then(ib)]),g={shell:sP(t),fix:sP(n),street:sP(r),wc:sP(l),back:sP(p)},_={spit_kalb:i,spit_haehnchen:a};return{shop:e.scene,street:o.scene,slicer:s.scene,washroom:u.scene,bread:f.scene,backroom:m.scene,extinguisher:h.scene,shapes:d,lightmaps:g,spitLights:_,colliders:c}}();TN.add(eF.shop),eF.shop.updateMatrixWorld(!0);var tF=function({shop:e,lightmaps:t,spitLights:n}){let r={spits:[],burners:[],elements:[],unmirrored:[],glass:[],small:[],broadcast:null},i=new mf({transparent:!0,depthWrite:!1,side:2,blending:5,blendSrc:201,blendDst:205,uniforms:{...E8,...a8,customerSharp:T8.customerSharp,staffSharp:T8.staffSharp},vertexShader:`
      varying vec3 vWorld;
      varying vec3 vFacing;
      varying vec3 vDust;
      void main() {
        vDust = position;
        vec4 world = modelMatrix * vec4( position, 1.0 );
        vWorld = world.xyz;
        vFacing = mat3( modelMatrix ) * normal;
        gl_Position = projectionMatrix * viewMatrix * world;
      }`,fragmentShader:`
      varying vec3 vWorld;
      varying vec3 vFacing;
      varying vec3 vDust;
      ${o8}
      uniform samplerCube customerSharp;
      uniform samplerCube staffSharp;
      ${ix}
      float hash( vec2 p ) { return fract( sin( dot( p, vec2( 127.1, 311.7 ) ) ) * 43758.5453 ); }
      float smudge( vec2 p ) {
        float total = 0.0, weight = 0.5;
        for ( int i = 0; i < 4; i ++ ) {
          vec2 cell = floor( p ), f = fract( p );
          f = f * f * ( 3.0 - 2.0 * f );
          total += weight * mix( mix( hash( cell ), hash( cell + vec2( 1, 0 ) ), f.x ), mix( hash( cell + vec2( 0, 1 ) ), hash( cell + vec2( 1, 1 ) ), f.x ), f.y );
          p *= 2.3; weight *= 0.5;
        }
        return total;
      }
      void main() {
        vec3 view = normalize( vWorld - cameraPosition );
        vec3 facing = normalize( vFacing );
        facing = faceforward( facing, view, facing );
        float grazing = 1.0 - clamp( dot( - view, facing ), 0.0, 1.0 );
        float fresnel = 0.075 + 0.90 * pow( grazing, 5.0 );
        vec3 bounce = reflect( view, facing );
        vec3 mirrored = mix( textureCube( customerSharp, boxProject( bounce, vWorld, probeCustomer ) ).rgb,
                             textureCube( staffSharp, boxProject( bounce, vWorld, probeStaff ) ).rgb, staffSide( vWorld ) );
        float grease = smoothstep( 0.52, 0.80, smudge( vec2( vWorld.x + vWorld.z, vWorld.y ) * 9.0 ) ) * 0.044;
        float dusted = powderAt( vDust );
        gl_FragColor = mix( vec4( min( mirrored, vec3( 8.0 ) ) * fresnel + grease * vec3( 0.55, 0.5, 0.44 ), fresnel + grease ), vec4( vec3( 0.62, 0.59, 0.53 ), 1.0 ), dusted );
      }`}),a=[];e.traverse(e=>e.isMesh&&a.push(e));for(let e of a){let a=uP(e),o=e.material=e.material.clone();if(o.vertexColors=!1,o.side=o.name.startsWith(`plastic_crate`)?2:0,dP(o),o.name===`steel`&&(o.normalScale.setScalar(.3),o.roughness=.78),o.name===`walltile`&&o.normalScale.setScalar(.45),o.name===`oil`&&(e.visible=!1),yN.test(o.name)&&r.unmirrored.push(e),e.matrixAutoUpdate=!1,e.updateMatrix(),a===`shell`||a===`fix`){o.lightMap=t[a];let n=o.name===`floor`;ox(o,`shell`,{mirrored:n}),ES(o),s8(o),n||mD(o),o.name===`steel`&&yT(o),n&&r.unmirrored.push(e)}else if(a===`vtx`||lP.test(a))fP(e),r.small.push(e),o.name.includes(`leaves`)&&(o.side=2,o.transparent=!1,o.alphaTest=.5),o.emissive.getHex()===0&&(ox(o,`vertex`),ES(o,{moving:a!==`vtx`}),s8(o),a===`vtx`&&E7(o));else if(/glass/.test(a))r.glass.push(e),e.renderOrder=1,e.material=o.map?new ts({map:o.map,transparent:!0,depthWrite:!1,side:2,color:new Y().setScalar(.32)}):i;else if(a===`emit`)o.name===`burner`&&r.burners.push(o),o.name===`oven_element`&&r.elements.push(o),o.name===`tv_screen`&&(r.broadcast=new CS(o.emissiveMap),o.emissiveMap=r.broadcast.texture);else if(a in w8){let{height:t,speed:i}=w8[a],s=new xb(e,t,n[a]);s.speed=i,ox(o,`spit`,{spit:s.uniforms}),s8(o,e.position.clone()),e.matrixAutoUpdate=!0,e.frustumCulled=!1,r.spits.push({mesh:e,speed:i,surface:s})}}return r}(eF);TN.add(eF.street),eF.street.updateMatrixWorld(!0);var nF=function({street:e,lightmaps:t}){let n={surfaces:[],small:[],lampGlow:null},r=[];e.traverse(e=>e.isMesh&&r.push(e));for(let e of r){let r=e.material=e.material.clone();r.vertexColors=!1,dP(r),e.matrixAutoUpdate=!1;let i=uP(e);i===`streetemit`?r.name===`lamp_glow`&&(n.lampGlow=r):(n.surfaces.push(r),i===`street`?(r.lightMap=t.street,ox(r,`shell`,{setting:`street`})):(fP(e),ox(r,`vertex`,{setting:`street`}),n.small.push(e)))}return n}(eF);tF.unmirrored.push(...nF.small),TN.add(eF.washroom),eF.washroom.updateMatrixWorld(!0),TN.add(eF.backroom),eF.backroom.updateMatrixWorld(!0);var rF=mP({room:eF.washroom,lightmap:eF.lightmaps.wc,setting:`washroom`,shop:eF.shop}),iF=mP({room:eF.backroom,lightmap:eF.lightmaps.back,setting:`backroom`,shop:eF.shop});(function(e,t,n,r){let i=new r_(wN),a=[p8,m8,_8,b8,C8].map(e=>{let t=new rg(bN?512:1024,{type:_,generateMipmaps:!0,minFilter:l}),n=new Em(.05,100,t);return n.position.copy(e),TN.add(n),{cube:n,target:t}});e.forEach(e=>e.visible=!1);let o=wN.toneMapping;wN.toneMapping=0;for(let e=0;e<3;e++){a.forEach(({cube:e})=>e.update(wN,TN));let[e,o,s,c,l]=a.map(({target:e})=>i.fromCubemap(e.texture).texture);TN.environment=e,T8.staffMap.value=o,T8.streetMap.value=s,T8.washroomMap.value=c,T8.backroomMap.value=l,t.forEach(e=>e.envMap=s),n.forEach(e=>e.envMap=c),r.forEach(e=>e.envMap=l)}wN.toneMapping=o,e.forEach(e=>e.visible=!0),T8.customerSharp.value=a[0].target.texture,T8.staffSharp.value=a[1].target.texture,T8.washroomSharp.value=a[3].target.texture,T8.backroomSharp.value=a[4].target.texture,a.forEach(({cube:e})=>TN.remove(e))})([...tF.glass,...tF.spits.map(({mesh:e})=>e)],nF.surfaces,rF.surfaces,iF.surfaces),nb.washroomLight.value.setFromVector3(sC(rF.fixtures,b8,1.5)),nb.backroomLight.value.setFromVector3(sC(iF.fixtures,C8,1.5)),tF.unmirrored.push(function(e){let t=new ra().setFromObject(e),n=t.getSize(new K),r=bN?512:1024,i=new b6(new nf(n.z,n.y),{textureWidth:Math.round(r*n.z/n.y),textureHeight:r,color:0xf0f4f2,shader:hP,multisample:4});return t.getCenter(i.position),i.rotation.y=-Math.PI/2,e.parent.add(i),e.visible=!1,i}(rF.mirror));var aF=new ck;for(let e of[`pointerdown`,`keydown`])addEventListener(e,()=>aF.start(),{once:!0});var oF=new iO(EN,eF.colliders,e=>aF.step(e)),sF=tF.spits.map(({surface:e})=>e),cF=new ak({scene:TN,camera:EN,surfaces:sF,ambience:aF,model:eF.slicer,flakes:new bS(TN),environment:T8.staffMap.value}),lF=new yk([eF.shop,eF.washroom,eF.backroom],tF.spits),uF=new _N({scene:TN,model:eF.washroom,shapes:eF.shapes,ambience:aF,player:oF,fixtures:rF.fixtures,renderer:wN}),dF=new px({scene:TN,model:eF.backroom,player:oF,ambience:aF}),fF=new g5({scene:TN,shop:eF.shop,player:oF,ambience:aF}),pF=[new s5(eF.shop,`clock`,aF),new s5(eF.backroom,`back`,aF)],mF=()=>cF.held||hF.knife.held||xF.held||TF.held,hF=new lD({scene:TN,camera:EN,model:eF.bread,ovenParts:{door:eF.shop.getObjectByName(`ovendoor`),glass:eF.shop.getObjectByName(`ovenglass`),elements:tF.elements},solids:lF,player:oF,ambience:aF,rightHandBusy:mF,handTaken:()=>vF.hand}),gF=new xT({scene:TN,shop:eF.shop,ambience:aF}),_F=new c9(TN),vF=new a9({scene:TN,camera:EN,shop:eF.shop,fridges:fF,solids:lF,player:oF,ambience:aF,droplets:_F,steam:hF.steam,rightHandBusy:mF,handTaken:()=>hF.hand}),yF=[uF.door,dF.door,...fF.doors].map(({leaf:e})=>({node:e,bounds:new ra().setFromObject(e),offset:new K})),bF=tF.spits.map(({mesh:e})=>({node:e,bounds:new ra().setFromBufferAttribute(e.geometry.getAttribute(`position`)).expandByScalar(.01),offset:e.position.clone()})),xF=new iS({scene:TN,camera:EN,renderer:wN,view:_P,model:eF.extinguisher,ambience:aF,movers:[...yF,...bF],kitchen:hF,panes:fF.panes}),SF=new EC({shop:eF.shop,smallProps:tF.small,camera:EN,ambience:aF,steam:hF.steam,droplets:_F}),CF=new CD({scene:TN,shop:eF.shop,backroom:eF.backroom,solids:lF,ambience:aF}),wF=new yO({flakes:cF.flakes,surfaces:sF,solids:lF,kitchen:hF,sink:gF,ambience:aF,pools:[...uF.pools,...SF.pools]});Object.assign(hF.tumble,{scraps:wF,drinks:vF,spits:sF});var TF=new Cj({scene:TN,camera:EN,slicer:cF,scraps:wF,solids:lF,ambience:aF}),EF=new n5({scene:TN,ambience:aF,hands:[TF,hF,vF]});TF.bin=EF;var eI=(...e)=>e.forEach(e=>e.held&&e.toggle()),tI=[cF,hF.knife,xF,TF];for(let e of tI)e.onTake=()=>eI(...tI.filter(t=>t!==e));tF.unmirrored.push(hF.batch.mesh,hF.batch.shadows,hF.steam.mesh,hF.knife.crumbs,xF.cloud,gF.basin,_F.mesh,cF.flakes.shadows);var nI=new f5({places:[uF,dF,fF,gF,vF,EF,SF,CF],kitchen:hF,extinguisher:xF,tongs:TF,element:wN.domElement,player:oF,slicer:cF,pad:document.querySelector(`#pad`),reticle:document.querySelector(`#reticle`)});function rI(e,t){eF.shop.visible=!0,xP.render(wN,TN,e,tF.unmirrored),wN.setRenderTarget(t),wN.render(TN,e),wN.setRenderTarget(null)}var iI=tF.burners.map(e=>e.emissiveIntensity),aI=nF.lampGlow?.emissiveIntensity,oI=new th;wN.setAnimationLoop(function(e){(function(e){EP.frames++;let t=e-EP.since;if(t<1500)return;let n=EP.frames*1e3/t;if(EP.frames=0,EP.since=e,t>3e3||e<6e3)return;let r=n<48;EP.calm=r?0:EP.calm+1,r&&(EP.ceiling=Math.max(CP,wP-.1));let i=r||EP.calm>=3&&wP<EP.ceiling?U.clamp(wP+(r?-.15:.1),CP,EP.ceiling):wP;i!==wP&&(wP=i,EP.calm=0,TP())})(e),oI.update(e);let t=U.clamp(oI.getDelta(),0,.1),n=oI.getElapsed();oF.update(t),aF.follow(EN);for(let{mesh:e,speed:n}of tF.spits)e.rotation.y+=n*t;let r=nI.update();cF.update(t,n,r),hF.update(t,n,r),xF.update(t,n,r),uF.update(t,n),dF.update(t,n),fF.update(t),gF.update(t,n),vF.update(t,n,r),EF.update(t,r),TF.update(t,n,r),wF.update(t,n),lF.gather(),pF.forEach(e=>e.update(EN.position)),SF.update(t,n),CF.update(t),_F.update(t),dF.film(wN,t,rI);let i=!uF.sealed&&!dF.sealed;eF.shop.visible=eF.street.visible=i,tF.burners.forEach((e,t)=>e.emissiveIntensity=iI[t]*(1+.025*Math.sin(n*7.3)*Math.sin(n*3.1))),nF.lampGlow&&(nF.lampGlow.emissiveIntensity=aI*(Math.sin(n*.37)>.82&&Math.sin(n*41)*Math.sin(n*17.3)>.1?.35:1)),CF.tv.on&&tF.broadcast?.update(n),bP.uniforms.time.value=n,i&&xP.render(wN,TN,EN,tF.unmirrored),function(e){v5.value.setFromMatrixPosition(e.matrixWorld)}(EN),wN.setRenderTarget(_P),wN.render(TN,EN),wN.setRenderTarget(null),xF.afterDrawing(t),vP.render()}),wN.domElement.classList.add(`ready`),eP.leave();